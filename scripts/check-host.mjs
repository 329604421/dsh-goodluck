/**
 * Host 契约判据 —— 用假 ctx 把 lib/host.js 的 apply() 跑起来，
 * 然后**真实调用**每条 HTTP 路由与每个 Agent 工具，检查返回结构。
 *
 * 为什么需要这一层：
 *   · check-dsh.mjs 验的是浏览器里的 UI，它走 mock-bridge，永远碰不到 lib/api.js；
 *   · smoke.mjs 验的是 service 方法，绕过路由与工具注册；
 *   · 于是「路由路径写错 / 工具 schema 与实现不一致 / 技能没注册上」这类问题
 *     两边都测不到，只能等真机踩。
 *
 * 用法：node scripts/check-host.mjs
 */
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

/* 数据目录必须在 import 之前指好：Store 在构造时读 DSH_HOME */
const DIR = mkdtempSync(join(tmpdir(), 'goodluck-host-'))
process.env.DSH_HOME = join(DIR, 'home')

const { apply } = await import('../lib/host.js')

let pass = 0
let fail = 0
const ok = (label, cond, detail = '') => {
  if (cond) pass++
  else fail++
  console.log(`${cond ? 'PASS' : 'FAIL'}  ${label}${detail ? '  — ' + detail : ''}`)
}

/* ------------------------------------------------------------ 假宿主 */
const routes = []
const tools = new Map()
const skills = new Map()
const scheduleCalls = { created: [], edited: [] }
/* 假宿主 Schedule 复刻 @deepseek-ai/dsh-schedule 0.3 的真实契约（2026-12-16）：
   ① create 的 timing 必须恰好 { kind:'daily', daily:{ time:'HH:mm:ss', time_zone } }；
     time 摊在顶层 / 不带秒都会在真机抛 invalid_rule —— 之前假实现只记录不校验，
     于是「自动化任务建不出来」这种缺陷判据全绿。
   ② view 命中返回 { ...task, status, scheduledAt }（scheduledAt 在顶层）；
     查不到返回 { id, code:'schedule_not_found' }（truthy，不能当成功）。 */
const schedules = new Map()
let schedSeq = 0
const schedScheduledAt = '2026-12-12T01:30:00.000Z'
function validateScheduleCreate(args) {
  const timing = args?.timing
  const keys = timing && typeof timing === 'object' ? Object.keys(timing).sort().join(',') : ''
  if (keys !== 'daily,kind' || timing.kind !== 'daily') {
    throw new Error('invalid_rule: timing must contain exactly kind and its matching selector.')
  }
  const d = timing.daily
  if (!d || typeof d !== 'object' || Object.keys(d).sort().join(',') !== 'time,time_zone') {
    throw new Error('invalid_rule: daily must contain exactly time and time_zone.')
  }
  if (!/^\d{2}:\d{2}:\d{2}$/.test(String(d.time))) {
    throw new Error('invalid_rule: daily.time must use HH:mm:ss with optional 1-3 fractional digits.')
  }
  if (typeof d.time_zone !== 'string' || !d.time_zone) throw new Error('invalid_time_zone: time_zone must be a string.')
  if (!args?.title || !args?.prompt) throw new Error('invalid_prompt: title and prompt must be non-empty.')
  if (args?.target?.kind !== 'new_once' || !args?.target?.create || typeof args.target.create !== 'object') {
    throw new Error('invalid_rule: target must be new_once with create object.')
  }
}
let rejectNext = false

const ctx = {
  webServer: {
    register(spec) {
      /* ★★ 必须复刻真实实现（DSH app.asar 里的 WebServer.register）：
             const table = route.kind === 'exact' ? this.exact : this.prefixes
             if (table.has(route.path)) throw new Error(`webserver: duplicate ${kind} route "${path}"`)
         也就是 exact 表**按 path 唯一、不看 method**。
         假 ctx 若只 push 不校验，同 path 注册两次（GET 一条 + POST 一条）会静默全绿，
         而真机上 registerRoutes 抛错 ⇒ ctx.effect 抛错 ⇒ **整个 Host 半边不加载**，
         页面只看到一句「请求失败（HTTP 400）」。2026-12-11 就是这么翻的车。 */
      const dup = routes.find((r) => r.kind === spec.kind && r.path === spec.path)
      if (dup) throw new Error(`webserver: duplicate ${spec.kind} route "${spec.path}"`)
      routes.push(spec)
      return () => {}
    },
  },
  connection: {
    requestRejection() {
      if (!rejectNext) return undefined
      rejectNext = false
      return 403
    },
  },
  tools: {
    register(def) {
      tools.set(def.name, def)
      return () => {}
    },
  },
  skills: {
    register(def) {
      /* DSH 新版 skills.get() 的 validateDefinition：source 必须是字符串。
         假宿主不复刻 ⇒ 2026-12-15 真机 /lottery-intake 报
         `loaded skill "lottery-intake" source must be a string` 而判据全绿。 */
      if (typeof def.source !== 'string') throw new Error(`loaded skill "${def.name}" source must be a string`)
      if (typeof def.content !== 'string') throw new Error(`loaded skill "${def.name}" content must be a string`)
      skills.set(def.name, def)
      return () => {}
    },
  },
  schedule: {
    async create(args) {
      validateScheduleCreate(args)
      scheduleCalls.created.push(args)
      const id = `sch-test-${++schedSeq}`
      const task = {
        id,
        kind: 'daily',
        title: args.title,
        prompt: args.prompt,
        time: args.timing.daily.time,
        timeZone: args.timing.daily.time_zone,
        scheduledAt: schedScheduledAt,
        status: 'active',
        target: args.target,
      }
      schedules.set(id, task)
      return { ...task }
    },
    async edit(args) {
      scheduleCalls.edited.push(args)
      if (!schedules.has(args.id)) return { id: args.id, code: 'schedule_not_found' }
      if (args.action === 'delete') {
        schedules.delete(args.id)
        return { id: args.id, deleted: true }
      }
      return { ...schedules.get(args.id) }
    },
    async view({ id }) {
      const task = schedules.get(id)
      if (!task || task.status !== 'active') return { id, code: 'schedule_not_found' }
      return { ...task, lastDelivery: { scheduledAt: '2026-12-11T01:30:00.000Z' } }
    },
    /* 复刻真实 ScheduleService.list 的返回形状：{ items, shown, total, limit, offset } */
    async list(request = {}) {
      const limit = Number(request.limit) > 0 ? Number(request.limit) : 100
      const offset = Number(request.offset) > 0 ? Number(request.offset) : 0
      const items = [...schedules.values()]
        .filter((t) => request.active === undefined || (t.status === 'active') === !!request.active)
        .map((t) => ({ ...t }))
      const page = items.slice(offset, offset + limit)
      return { items: page, shown: page.length, total: items.length, limit, offset }
    },
  },
  logger: { info() {}, warn() {}, error() {} },
  effect(fn) {
    const dispose = fn()
    return () => {
      if (typeof dispose === 'function') dispose()
    }
  },
  inject() {},
  on() {},
}

let applyErr = null
try {
  apply(ctx)
} catch (err) {
  applyErr = err
}
ok('apply() 跑完（Host 半边加载成功）', !applyErr, applyErr?.message)

/* 真机症状是「页面只显示 请求失败（HTTP 400）」—— 那是 Host 没起来，
   不是网络问题。这条断言把「为什么没起来」直接摆出来。 */
if (applyErr) {
  console.log('')
  console.log(`断言 ${pass}/${pass + fail} 通过（apply 失败，后续断言无法进行）`)
  try { rmSync(DIR, { recursive: true, force: true }) } catch { /* ignore */ }
  process.exit(1)
}

const dupPaths = routes.map((r) => r.path).filter((p, i, a) => a.indexOf(p) !== i)
ok('路由表无重复 path（exact 表按 path 唯一，method 必须收进同一 handler）',
  dupPaths.length === 0, dupPaths.join(', ') || `${routes.length} 条唯一`)

/* ------------------------------------------------------------ 调用工具 */
const makeReq = (method, url, body) => {
  const chunks = body === undefined ? [] : [Buffer.from(JSON.stringify(body), 'utf8')]
  return {
    method,
    url,
    async *[Symbol.asyncIterator]() {
      for (const c of chunks) yield c
    },
  }
}
const makeRes = () => {
  const res = {
    statusCode: 200,
    headers: {},
    chunks: [],
    setHeader(k, v) { res.headers[k.toLowerCase()] = v },
    end(buf) { if (buf !== undefined) res.chunks.push(Buffer.isBuffer(buf) ? buf : Buffer.from(String(buf))) },
    get text() { return Buffer.concat(res.chunks).toString('utf8') },
    get json() { try { return JSON.parse(res.text) } catch { return null } },
  }
  return res
}

/** 一条 path 只有一个注册项（方法在 handler 内部分发）。
 *  ⚠️ 匹配用 pathname（注册时不含查询串），但 req.url 必须是**完整**串，
 *  否则 handler 里的 q(req,'weeks') 永远拿到 fallback —— 这会伪装成产品 bug。 */
const call = async (path, method = 'GET', body) => {
  const pathname = path.split('?')[0]
  const r = routes.find((x) => x.path === pathname)
  if (!r) return { status: 404, json: null, text: 'no route' }
  const req = makeReq(method, path, body)
  const res = makeRes()
  await r.handler(req, res)
  return { status: res.statusCode, json: res.json, text: res.text, headers: res.headers }
}
const callTool = async (name, args) => {
  const def = tools.get(name)
  if (!def) throw new Error(`工具未注册：${name}`)
  return def.execute(args)
}

/* ------------------------------------------------------------ 1. 注册面 */
ok('注册 6 个 Agent 工具', tools.size === 6, [...tools.keys()].join(', '))
ok('注册了每日自动更新工具 lottery_automation', tools.has('lottery_automation'))
ok('注册 4 个内嵌技能', skills.size === 4, [...skills.keys()].join(', '))
ok('注册了迁移工具 lottery_import', tools.has('lottery_import'))
ok('注册了迁移技能 lottery-migrate', skills.has('lottery-migrate'))
ok('技能正文里 {{ROOT}} 已被替换成真实路径',
  ![...skills.values()].some((s) => /\{\{ROOT\}\}|<ROOT>/.test(s.content)),
  [...skills.keys()].join(','))
ok('每个技能都有 resourceBase 目录',
  [...skills.values()].every((s) => s.resourceBase && s.resourceBase.kind === 'directory'))
ok('每个技能都有字符串 source（DSH 新版 SkillRegistration 必填）',
  [...skills.values()].every((s) => typeof s.source === 'string' && s.source.length > 0),
  [...new Set([...skills.values()].map((s) => s.source))].join(','))

const expectPaths = [
  '/goodluck/api/health', '/goodluck/api/version', '/goodluck/api/snapshot',
  '/goodluck/api/overview', '/goodluck/api/calendar', '/goodluck/api/tickets',
  '/goodluck/api/recommendations', '/goodluck/api/automation',
  '/goodluck/api/market-calendar', '/goodluck/api/ticket', '/goodluck/api/ticket/confirm',
  '/goodluck/api/ticket/delete', '/goodluck/api/ticket/redeem', '/goodluck/api/draft/stage',
  '/goodluck/api/draft/discard', '/goodluck/api/drafts', '/goodluck/api/profile',
  '/goodluck/api/import', '/goodluck/api/export', '/goodluck/api/clear',
  '/goodluck/api/client-log',
]
const missing = expectPaths.filter((p) => !routes.some((r) => r.path === p))
ok(`方案 §6.3 的路由全部注册（${expectPaths.length} 条）`, missing.length === 0, missing.join(', ') || `实际 ${routes.length} 条`)

/* ------------------------------------------------------------ 2. 读接口 */
const health = await call('/goodluck/api/health')
ok('GET /health 返回数据路径', health.status === 200 && /db\.json$/.test(health.json?.data?.dataPath || ''), health.json?.data?.dataPath)

const snap = await call('/goodluck/api/snapshot')
ok('GET /snapshot 空库可用', snap.json?.ok === true && Array.isArray(snap.json.data.tickets) && !!snap.json.data.status.ssq.period,
  snap.json?.data?.status?.ssq?.period)
ok('snapshot 带休市日历（客户端要用同一份）', !!snap.json?.data?.calendar?.marketClosed?.length)
ok('snapshot 带农历（含日干支）', !!snap.json?.data?.lunar?.dayGanZhi, snap.json?.data?.lunar?.lunar)

const ov = await call('/goodluck/api/overview')
ok('GET /overview 返回汇总', ov.json?.ok === true && typeof ov.json.data.tickets === 'number')

const cal = await call('/goodluck/api/calendar?weeks=12')
ok('GET /calendar?weeks=12 只给 12 周', cal.json?.ok === true && cal.json.data.weeks === 12)

const calBad = await call('/goodluck/api/calendar?weeks=abc')
ok('GET /calendar 的非法 weeks 回落 54 周', calBad.json?.data?.weeks === 54, String(calBad.json?.data?.weeks))

const prof = await call('/goodluck/api/profile')
ok('GET /profile 返回配置', prof.json?.ok === true && prof.json.data.lotteryType === 'ssq')

const recs = await call('/goodluck/api/recommendations')
ok('GET /recommendations 返回今日 + 历史两个桶',
  Array.isArray(recs.json?.data?.list) && Array.isArray(recs.json?.data?.history))

const drafts0 = await call('/goodluck/api/drafts')
ok('GET /drafts 空库返回空数组', drafts0.json?.ok === true && Array.isArray(drafts0.json.data.drafts) && drafts0.json.data.count === 0)

/* 方案 §6.1 的 getStatus 契约：saleEndAt / countdown / winningNumbers 必须能拿到 */
const st0 = snap.json?.data?.status?.ssq
ok('status 带 saleEndAt（开奖日 + 停售时刻）',
  /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:00\+08:00$/.test(st0?.saleEndAt || ''), st0?.saleEndAt)
ok('status 带 winningNumbers 字段（空库时为空数组）',
  Array.isArray(st0?.winningNumbers) && st0.winningNumbers.length === 0)

const auto0 = await call('/goodluck/api/automation')
ok('GET /automation 未开启且清单无任务：不报缺失、hostTaskExists=false',
  auto0.json?.data?.enabled === false && auto0.json?.data?.scheduleMissing === false
  && auto0.json?.data?.hostTaskChecked === true && auto0.json?.data?.hostTaskExists === false)

const mcal = await call('/goodluck/api/market-calendar')
ok('GET /market-calendar 带锚点自检', mcal.json?.data?.anchorsCheck?.every((a) => a.ok === true),
  JSON.stringify(mcal.json?.data?.anchorsCheck?.map((a) => a.actual)))

/* ------------------------------------------------------------ 3. 写接口 */
const period = snap.json.data.status.ssq.period
const created = await call('/goodluck/api/ticket', 'POST', {
  lotteryType: 'ssq',
  period,
  drawDate: snap.json.data.status.ssq.drawDate,
  bets: [{ red: ['01', '02', '03', '04', '05', '06'], blue: ['07'], mult: 1 }],
})
ok('POST /ticket 落库成功', created.json?.ok === true && created.json.data.ticket.period === period, period)

const listed = await call(`/goodluck/api/tickets?month=${snap.json.data.status.ssq.drawDate.slice(0, 7)}`)
ok('GET /tickets?month= 能按开奖月过滤', listed.json?.data?.tickets?.length === 1, String(listed.json?.data?.tickets?.length))

const listedOther = await call('/goodluck/api/tickets?month=2020-01')
ok('GET /tickets?month= 过滤到空也正常', listedOther.json?.data?.tickets?.length === 0)

const bad = await call('/goodluck/api/ticket', 'POST', {
  lotteryType: 'ssq', period, drawDate: snap.json.data.status.ssq.drawDate,
  bets: [{ red: ['01', '02'], blue: ['07'] }],
})
ok('POST /ticket 号码不合法 → 400 + 可执行原因',
  bad.status === 400 && bad.json?.ok === false && /红球需 6 个/.test(bad.json.message), bad.json?.message)

rejectNext = true
const rejected = await call('/goodluck/api/snapshot')
ok('connection 拒绝时路由直接 403（信任校验生效）', rejected.status === 403, String(rejected.status))

/* 方法收进同一 handler 后，405 由 handler 自己发；Allow 头要正确，否则调试时看不出该用哪个方法 */
const wrongMethod = await call('/goodluck/api/snapshot', 'POST', {})
ok('只注册 GET 的路径收到 POST → 405 + Allow 头',
  wrongMethod.status === 405 && /GET/.test(wrongMethod.headers?.allow || ''),
  `${wrongMethod.status} allow=${wrongMethod.headers?.allow}`)

/* ------------------------------------------------------------ 4. 自动化 */
const on = await call('/goodluck/api/automation', 'POST', { enabled: true, time: '08:15' })
ok('POST /automation 开启 → 建宿主任务', on.json?.ok === true && scheduleCalls.created.length === 1)
{
  const t0 = scheduleCalls.created[0]?.timing
  const t0keys = t0 && typeof t0 === 'object' ? Object.keys(t0).sort().join(',') : ''
  ok('建任务 timing 对齐真实 Schedule：恰好 { kind:"daily", daily:{ time:"08:15:00", time_zone:"Asia/Shanghai" } }',
    t0?.kind === 'daily' && t0keys === 'daily,kind' && t0.daily?.time === '08:15:00' && t0.daily?.time_zone === 'Asia/Shanghai',
    JSON.stringify(t0))
}
ok('任务目标为 new_once + create（复用同一会话）',
  scheduleCalls.created[0]?.target?.kind === 'new_once' && typeof scheduleCalls.created[0]?.target?.create === 'object')

const auto1 = await call('/goodluck/api/automation')
ok('GET /automation 读到宿主真实下次执行时间（view 的顶层 scheduledAt）',
  auto1.json?.data?.hostNextRunAt === '2026-12-12T01:30:00.000Z', auto1.json?.data?.hostNextRunAt)
ok('GET /automation 读到最近一次投递回执',
  auto1.json?.data?.lastDeliveryAt === '2026-12-11T01:30:00.000Z')
ok('GET /automation 用任务清单确认任务存在（hostTaskExists=true + hostTaskId）',
  auto1.json?.data?.hostTaskExists === true && auto1.json?.data?.hostTaskId === [...schedules.keys()][0]
  && auto1.json?.data?.scheduleMissing === false,
  JSON.stringify({ exists: auto1.json?.data?.hostTaskExists, id: auto1.json?.data?.hostTaskId }))

/* 本地 scheduleId 丢了 / 换成了另一条同名任务：清单能识别并修回 scheduleId，不误报缺失 */
{
  const oldId = [...schedules.keys()][0]
  const oldTask = schedules.get(oldId)
  schedules.clear()
  schedules.set('sch-external-9', { ...oldTask, id: 'sch-external-9', status: 'active' })
  const healed = await call('/goodluck/api/automation')
  ok('宿主清单里已有同名 active 任务 → 识别存在并修回本地 scheduleId',
    healed.json?.data?.hostTaskExists === true && healed.json?.data?.hostTaskId === 'sch-external-9'
    && healed.json?.data?.scheduleMissing === false && healed.json?.data?.scheduleId === 'sch-external-9',
    JSON.stringify({ exists: healed.json?.data?.hostTaskExists, id: healed.json?.data?.hostTaskId }))
  schedules.get('sch-external-9').status = 'paused'
  const paused = await call('/goodluck/api/automation')
  ok('宿主任务被暂停 → hostTaskExists=false（不算已创建，页面会显示「每日自动更新」按钮）',
    paused.json?.data?.hostTaskExists === false && paused.json?.data?.scheduleMissing === true,
    JSON.stringify({ exists: paused.json?.data?.hostTaskExists, missing: paused.json?.data?.scheduleMissing }))
}

/* 用户在 DSH 自动化页删掉任务 → view 返回 { id, code:'schedule_not_found' }，必须报 scheduleMissing */
schedules.clear()
const autoMiss = await call('/goodluck/api/automation')
ok('宿主任务被删 → scheduleMissing=true（不把 not_found 当正常）',
  autoMiss.json?.data?.scheduleMissing === true && autoMiss.json?.data?.hostNextRunAt === null,
  JSON.stringify({ missing: autoMiss.json?.data?.scheduleMissing, status: autoMiss.json?.data?.hostStatus }))

/* 工具 lottery_automation：ensure / status / disable */
const autoEnsure = await callTool('lottery_automation', { action: 'ensure' })
ok('工具 lottery_automation.ensure：任务缺失时新建（enabled=true, created=true）',
  autoEnsure.ok === true && autoEnsure.created === true && autoEnsure.enabled === true && schedules.size === 1,
  JSON.stringify({ ok: autoEnsure.ok, created: autoEnsure.created, enabled: autoEnsure.enabled, n: schedules.size }))
const createdBeforeKeep = scheduleCalls.created.length
const autoKeep = await callTool('lottery_automation', { action: 'ensure' })
ok('工具 lottery_automation.ensure 幂等：有效时原样保留（不重建、不换 task id）',
  autoKeep.ok === true && autoKeep.created === false && scheduleCalls.created.length === createdBeforeKeep && schedules.size === 1,
  JSON.stringify({ created: autoKeep.created, calls: scheduleCalls.created.length }))
const autoStat = await callTool('lottery_automation', { action: 'status' })
ok('工具 lottery_automation.status 返回宿主真实状态',
  autoStat.ok === true && autoStat.enabled === true && autoStat.hostStatus === 'active' && autoStat.scheduleMissing === false)
const autoOff = await callTool('lottery_automation', { action: 'disable' })
ok('工具 lottery_automation.disable 关闭并删除宿主任务',
  autoOff.ok === true && autoOff.enabled === false && schedules.size === 0)
const onAgain = await call('/goodluck/api/automation', 'POST', { enabled: true, time: '08:15' })
ok('再次开启可重建宿主任务', onAgain.json?.ok === true && schedules.size === 1)

const off = await call('/goodluck/api/automation', 'POST', { enabled: false, time: '08:15' })
ok('POST /automation 关闭 → 删除宿主任务',
  off.json?.ok === true && scheduleCalls.edited.some((e) => e.action === 'delete') && schedules.size === 0)

const badTime = await call('/goodluck/api/automation', 'POST', { enabled: true, time: '25:00' })
ok('非法时间被拒收', badTime.status === 400 && /不合法/.test(badTime.json?.message || ''), badTime.json?.message)

/* ------------------------------------------------------------ 5. 工具 */
const staged = await callTool('lottery_record', {
  action: 'stage',
  lotteryType: 'dlt',
  period: (await import('../shared/core.js'), globalThis.GL_CORE.issueOfDate('dlt', '2026-12-05')),
  drawDate: '2026-12-05',
  bets: [{ red: ['05', '12', '19', '26', '33'], blue: ['04', '09'], mult: 2 }],
  batchId: 'host-check-1',
})
ok('工具 lottery_record.stage 生成草稿', staged.ok === true && staged.draft.payload.totalAmountCent === 400)

const confirmed = await callTool('lottery_record', { action: 'confirm_draft', draftId: staged.draft.id })
ok('工具 lottery_record.confirm_draft 落库', confirmed.ok === true && confirmed.ticket.betCount === 1)

const upserted = await callTool('lottery_draw', {
  action: 'upsert', lotteryType: 'dlt', period: '2026140', drawDate: '2026-12-07',
  redBalls: ['06', '07', '08', '09', '10'], blueBalls: ['03', '04'],
  prizePoolCent: 90000000000, confidence: 'multi',
})
ok('工具 lottery_draw.upsert 返回结算摘要与档位说明',
  upserted.ok === true && Array.isArray(upserted.settled) && typeof upserted.poolTierNote === 'string',
  upserted.poolTierNote)

const calTool = await callTool('lottery_draw', { action: 'calendar' })
ok('工具 lottery_draw.calendar 能读休市日历', calTool.ok === true && calTool.calendar.marketClosed.length > 0)

/* 写完一期开奖后：status 要能直接给出上期号码（模型回答"上期开了什么"不用再调 list） */
const stTool = await callTool('lottery_draw', { action: 'status' })
ok('工具 lottery_draw.status 带上一期开奖号码',
  stTool.status?.dlt?.latest?.period === '2026140'
  && stTool.status.dlt.winningNumbers.length === 7,
  JSON.stringify(stTool.status?.dlt?.winningNumbers))

const listedDraws = await callTool('lottery_draw', { action: 'list', from: '2026-12-01', to: '2026-12-31' })
ok('工具 lottery_draw.list 支持 from/to 区间', listedDraws.ok === true && listedDraws.draws.length === 1,
  String(listedDraws.draws?.length))
const listedEmpty = await callTool('lottery_draw', { action: 'list', from: '2020-01-01', to: '2020-01-31' })
ok('工具 lottery_draw.list 区间外返回空', listedEmpty.ok === true && listedEmpty.draws.length === 0)

const monthTool = await callTool('lottery_stats', { action: 'month' })
ok('工具 lottery_stats.month 带翻月可用性（hasPrev/hasNext）',
  monthTool.ok === true && typeof monthTool.stats?.hasPrev === 'boolean'
  && typeof monthTool.stats?.hasNext === 'boolean',
  JSON.stringify({ p: monthTool.stats?.hasPrev, n: monthTool.stats?.hasNext, m: monthTool.stats?.month }))

const setCal = await callTool('lottery_draw', {
  action: 'set_calendar',
  marketClosed: [{ from: '2027-02-05', to: '2027-02-11', label: '2027 春节休市' }],
})
ok('工具 lottery_draw.set_calendar 能写休市日历', setCal.ok === true && setCal.calendar.marketClosed.length === 1)
await callTool('lottery_draw', {
  action: 'set_calendar',
  marketClosed: [
    { from: '2026-02-14', to: '2026-02-23', label: '春节休市' },
    { from: '2026-10-01', to: '2026-10-04', label: '国庆休市' },
  ],
})

const imp = await callTool('lottery_import', {
  action: 'import',
  mode: 'merge',
  bundle: {
    profile: { name: '迁移测试' },
    tickets: [{
      externalId: 'cloud-1', lotteryType: 'ssq', period: '2026140', drawDate: '2026-12-06',
      bets: [{ red: ['01', '02', '03', '04', '05', '06'], blue: ['07'], mult: 1 }],
      totalAmountCent: 200,
    }],
    draws: [],
    recommendations: [{
      date: '2026-12-11', lotteryType: 'ssq', system: 'iching',
      redBalls: ['01', '02', '03', '04', '05', '06'], blueBalls: ['07'], summary: '测试',
    }],
  },
})
ok('工具 lottery_import.import 迁移票与推荐', imp.ok === true && imp.report.tickets === 1 && imp.report.recommendations === 1,
  JSON.stringify({ t: imp.report.tickets, r: imp.report.recommendations, rej: imp.report.rejected.length }))

const rep = await callTool('lottery_import', { action: 'report' })
ok('工具 lottery_import.report 读到对账报告', rep.ok === true && rep.lastImport?.tickets === 1)

const stats = await callTool('lottery_stats', { action: 'overview' })
ok('工具 lottery_stats.overview 可用', stats.ok === true && stats.overview.tickets >= 2)

const profTool = await callTool('lottery_profile', { action: 'get' })
ok('工具 lottery_profile.get 带农历干支', profTool.ok === true && !!profTool.lunar.dayGanZhi, profTool.lunar.lunarFull)

/* ------------------------------------------------------------ 6. 导出 / 清空 */
const exp = await call('/goodluck/api/export')
ok('GET /export 返回附件下载', exp.status === 200 && /attachment/.test(exp.headers?.['content-disposition'] || ''),
  exp.headers?.['content-disposition'])
const exported = JSON.parse(exp.text)
ok('导出内容含票 / 开奖 / 推荐', exported.tickets.length >= 2 && exported.draws.length >= 1 && exported.recommendations.length >= 1)

const cleared = await call('/goodluck/api/clear', 'POST', {})
ok('POST /clear 清空', cleared.json?.ok === true)

const afterClear = await call('/goodluck/api/snapshot')
ok('清空后票为 0', afterClear.json?.data?.tickets?.length === 0)

const reimport = await call('/goodluck/api/import', 'POST', { bundle: exported, mode: 'merge' })
ok('导出文件可原样导回（复原）',
  reimport.json?.ok === true && reimport.json.data.tickets >= 2 && reimport.json.data.recommendations >= 1,
  JSON.stringify({ t: reimport.json?.data?.tickets, r: reimport.json?.data?.recommendations }))

/* ------------------------------------------------------------ 收尾 */

/* 反向自检：判据自己能不能抓到重复注册？（防止假 ctx 又退化成"只记录、不校验"，
   那正是 2026-12-11 这次翻车的成因 —— 44 条断言全绿，真机 Host 根本没起来） */
let selfCaught = false
try {
  ctx.webServer.register({ kind: 'exact', path: '/goodluck/api/snapshot', handler: () => {} })
} catch (err) {
  selfCaught = /duplicate/.test(String(err?.message))
}
ok('反向自检：假 ctx 会拒绝同 path 重复注册', selfCaught)

let skillSelfCaught = false
try {
  ctx.skills.register({ name: 'lottery-intake', description: 'x', content: 'x' })
} catch (err) {
  skillSelfCaught = /source must be a string/.test(String(err?.message))
}
ok('反向自检：假 ctx 会拒绝缺 source 的技能注册', skillSelfCaught)

let flatTimingCaught = false
try {
  await ctx.schedule.create({
    title: 'x', prompt: 'y',
    timing: { kind: 'daily', time: '09:30', time_zone: 'Asia/Shanghai' },
    target: { kind: 'new_once', create: {} },
  })
} catch (err) {
  flatTimingCaught = /exactly kind/.test(String(err?.message))
}
ok('反向自检：假 Schedule 会拒收旧形状 timing（time 摊在顶层）', flatTimingCaught)

let noSecondsCaught = false
try {
  await ctx.schedule.create({
    title: 'x', prompt: 'y',
    timing: { kind: 'daily', daily: { time: '09:30', time_zone: 'Asia/Shanghai' } },
    target: { kind: 'new_once', create: {} },
  })
} catch (err) {
  noSecondsCaught = /HH:mm:ss/.test(String(err?.message))
}
ok('反向自检：假 Schedule 会拒收不带秒的 daily.time（"09:30"）', noSecondsCaught)

console.log('')
console.log(`断言 ${pass}/${pass + fail} 通过`)
try {
  rmSync(DIR, { recursive: true, force: true })
} catch {
  /* Windows 上偶发占用，忽略 */
}
process.exit(fail ? 1 : 0)
