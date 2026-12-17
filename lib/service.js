/**
 * 好运夹 goodluck+ —— 唯一操作层（Host 服务）。
 *
 * 设计纪律（方案 P4/P5）：
 *   · 页面按钮走 HTTP、Agent 走工具，两边都调这里的同一个方法；
 *   · 所有"算"都在 shared/core.js（纯函数），这里只做「校验 → 落库 → 回执」；
 *   · 票不存派生状态，中奖/命中一律现算 —— 不信任何存进去的状态字段。
 */
import { randomUUID } from 'node:crypto'
import '../shared/core.js'

const C = globalThis.GL_CORE

const TYPE_NAME = { ssq: '双色球', dlt: '大乐透' }
const STATUS_CN = { pending: '待开奖', not_win: '未中奖', won: '待兑奖', redeemed: '已兑奖' }

/** 本地日期 YYYY-MM-DD（不碰 UTC，避免跨时区偏一天） */
export function todayStr(now = new Date()) {
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`
}

export class ServiceError extends Error {
  constructor(code, message, details) {
    super(message)
    this.name = 'ServiceError'
    this.code = code
    this.details = details
  }
}

export class GoodluckService {
  /**
   * @param {import('./store.js').Store} store
   * @param {{ onScheduleChange?: (enabled: boolean, time: string) => Promise<any> }} [hooks]
   */
  constructor(store, hooks = {}) {
    this.store = store
    this.hooks = hooks
    this.subscribers = new Set()
    /* db 里存过休市日历/期号锚点覆盖就立刻生效（否则 2027 春节只能改代码） */
    const saved = store.read().calendar
    if (saved) {
      const r = C.setCalendar(saved)
      if (!r.ok) this.notify('calendar-invalid', { errs: r.errs })
    }
  }

  /* ---------------------------------------------------------------- 订阅 */

  subscribe(fn) {
    this.subscribers.add(fn)
    return () => this.subscribers.delete(fn)
  }

  notify(kind, payload) {
    for (const fn of this.subscribers) {
      try {
        fn({ kind, payload })
      } catch {
        /* 订阅者异常不影响主流程 */
      }
    }
  }

  /* ---------------------------------------------------------------- 快照 */

  /** 给客户端的完整快照（形状与原型 data.js 的 GL_DATA 对齐）。 */
  snapshot(now = new Date()) {
    this.purgeExpiredDrafts(now)          // 过期草稿顺手清掉，别让它挤掉还没核对的
    const db = this.store.read()
    const today = todayStr(now)
    const lastMonday = C.mondayOf(C.parseDate(today))
    const firstMonday = C.addDays(lastMonday, -53 * 7)
    return {
      schemaVersion: db.schemaVersion,
      installedAt: db.installedAt,
      TODAY: today,
      WEEKS: 54,
      WINDOW_FROM: C.fmtDate(firstMonday),
      WINDOW_TO: C.fmtDate(C.addDays(lastMonday, 6)),
      profile: db.profile,
      draws: db.draws,
      tickets: db.tickets,
      status: { ssq: this.statusOf('ssq', today), dlt: this.statusOf('dlt', today) },
      recommendations: db.recommendations,
      drafts: db.drafts.filter((d) => !isExpired(d, now)),
      syncLog: db.syncLog.slice(0, 200),
      automation: { ...db.automation, nextRunAt: nextRunAtISO(db.automation, now) },
      lunar: this.lunarOf(now),
      calendar: C.getCalendar(),
      dataPath: this.store.dataPath,
    }
  }

  /** 休市日历 + 期号锚点自检（设置页与工具都用这一份，避免两边口径不同） */
  marketCalendar() {
    return {
      ...C.getCalendar(),
      anchorsCheck: ['ssq', 'dlt'].map((t) => C.issueAnchorStatus(t)).filter(Boolean),
    }
  }

  /**
   * 覆盖休市日历 / 期号锚点（方案 R5）。
   * 每年春节、国庆的休市日期由财政部公告，写死在代码里必然过期；
   * 过期一次就多算一个开奖日 ⇒ 之后期号整体 +1 ⇒ 未开奖先结算。
   */
  setMarketCalendar(patch) {
    const r = C.setCalendar(patch || {})
    if (!r.ok) throw new ServiceError('bad-input', r.errs.join('；'), { errs: r.errs })
    this.store.update((d) => {
      d.calendar = { marketClosed: r.calendar.marketClosed, anchors: r.calendar.anchors }
      this.pushLog(d, {
        kind: 'draw',
        ok: true,
        detail: `更新开奖日历：休市 ${r.calendar.marketClosed.length} 段`,
      })
    })
    this.notify('calendar', r.calendar)
    return this.marketCalendar()
  }

  /** 本期状态：下一个开奖日 + 该期是否已购 + 奖池（取最近一期公告的下期奖池）。 */
  statusOf(type, today = todayStr()) {
    const rule = C.RULES[type]
    const drawDate = C.nextDrawDate(type, today)
    const period = C.issueOfDate(type, drawDate) || ''
    const db = this.store.read()
    const mine = db.tickets.filter((t) => t.lotteryType === type && t.period === period)
    const latest = this.latestDraw(type)
    /* 停售时刻：开奖日当天的 saleEndTime（方案 §6.1 的 saleEndAt / countdown）。
       注意「已停售」只在**当天**成立 —— 早先客户端直接用 new Date() 比字符串，
       一打开就显示"已停售"，所以这里把判断留给调用方按 now 比 ISO 时间。 */
    const saleEndAt = `${drawDate}T${rule.saleEndTime}:00+08:00`
    return {
      lotteryType: type,
      name: rule.name,
      period,
      drawDate,
      saleEndTime: rule.saleEndTime,
      saleEndAt,
      drawTime: rule.drawTime,
      poolAmountCent: latest?.prizePoolCent ?? null,
      purchased: mine.length > 0,
      purchasedCount: mine.length,
      /* 上一期已同步的开奖（模型回答"上期开了什么号"时不用再调一次 list） */
      latest: latest
        ? {
            period: latest.period,
            drawDate: latest.drawDate,
            redBalls: latest.redBalls,
            blueBalls: latest.blueBalls,
            prizePoolCent: latest.prizePoolCent ?? null,
            confidence: latest.confidence || null,
          }
        : null,
      /* 与 latest 同义的平铺字段：方案 §6.1 写的名字是 winningNumbers */
      winningNumbers: latest ? [...latest.redBalls, ...latest.blueBalls] : [],
    }
  }

  latestDraw(type) {
    const draws = Object.values(this.store.read().draws).filter((d) => d.lotteryType === type)
    if (!draws.length) return null
    return draws.sort((a, b) => (a.drawDate < b.drawDate ? 1 : -1))[0]
  }

  /* ---------------------------------------------------------------- 写入：票 */

  /**
   * 保存一张票（手工录入 / 草稿确认 / 导入共用）。
   * @param {object} input { lotteryType, period, drawDate, bets:[{red,blue,mult}], source, draftId?, externalId?, createdAt? }
   */
  saveTicket(input) {
    const ticket = this.validateTicket(input)
    this.store.update((d) => {
      d.tickets.unshift(ticket)
      if (input.draftId) d.drafts = d.drafts.filter((x) => x.id !== input.draftId)
      this.pushLog(d, {
        kind: input.draftId ? 'intake' : 'intake',
        lotteryType: ticket.lotteryType,
        period: ticket.period,
        ok: true,
        detail: input.draftId
          ? `确认 AI 草稿 ${input.draftId}：${ticket.betCount} 注 / ${C.yuan(ticket.totalAmountCent)}`
          : `手工录入：${ticket.betCount} 注 / ${C.yuan(ticket.totalAmountCent)}`,
      })
    })
    this.notify('ticket', ticket)
    return ticket
  }

  /** 校验 + 规范化（不落库），供 saveTicket / 草稿预览共用。 */
  validateTicket(input) {
    if (!input || typeof input !== 'object') throw new ServiceError('bad-input', '缺少票面数据')
    const type = input.lotteryType
    if (type !== 'ssq' && type !== 'dlt') throw new ServiceError('bad-input', '彩种只能是 ssq 或 dlt')
    const rule = C.RULES[type]
    const betsIn = Array.isArray(input.bets) ? input.bets : []
    if (!betsIn.length) throw new ServiceError('bad-input', '至少需要一注')

    const bets = betsIn.map((bet, i) => {
      const v = C.validateBet(type, bet?.red || [], bet?.blue || [])
      if (!v.ok) throw new ServiceError('bad-balls', `注 ${i + 1}：${v.errs[0]}`, { bet: i + 1, errs: v.errs })
      const mult = Math.max(1, Math.trunc(Number(bet.mult) || 1))
      return { index: i + 1, red: v.red, blue: v.blue, mult }
    })

    let drawDate = String(input.drawDate || '').trim()
    if (!/^\d{4}-\d{2}-\d{2}$/.test(drawDate)) throw new ServiceError('bad-input', '开奖日需为 YYYY-MM-DD')
    const derivedPeriod = C.issueOfDate(type, drawDate)
    if (!derivedPeriod) {
      throw new ServiceError('bad-date', `${drawDate} 不是${rule.name}开奖日（或处于休市期）`)
    }
    const period = C.normalizeIssue(input.period || derivedPeriod, type)
    if (period !== derivedPeriod) {
      throw new ServiceError('bad-period', `期号与开奖日对不上：${drawDate} 属于第 ${derivedPeriod} 期，收到 ${period}`)
    }

    // 防期号错位：票面开奖日晚于已落库的该期开奖日 → 拒绝（方案 §1.3-8）
    const draw = this.store.read().draws[`${type}:${period}`]
    if (draw && drawDate > draw.drawDate) {
      throw new ServiceError('bad-period', `第 ${period} 期开奖日为 ${draw.drawDate}，票面 ${drawDate} 晚于它`)
    }

    const totalAmountCent = bets.reduce((s, b) => s + rule.unitCent * b.mult, 0)
    if (input.totalAmountCent != null && Number(input.totalAmountCent) !== totalAmountCent) {
      throw new ServiceError(
        'bad-amount',
        `金额校验失败：按 ${bets.length} 注 × 倍数应为 ${C.yuan(totalAmountCent)}，收到 ${C.yuan(Number(input.totalAmountCent))}`,
      )
    }

    return {
      id: input.id || `T-${Date.now().toString(36)}-${randomUUID().slice(0, 6)}`,
      externalId: input.externalId || null,
      lotteryType: type,
      period,
      drawDate,
      bets,
      betCount: bets.length,
      totalUnits: bets.reduce((s, b) => s + b.mult, 0),
      multiplier: Math.max(1, Math.trunc(Number(input.multiplier) || 1)),
      totalAmountCent,
      source: input.source === 'photo' || input.source === 'import' ? input.source : 'manual',
      createdAt: input.createdAt || new Date().toISOString(),
    }
  }

  deleteTicket(id) {
    const db = this.store.read()
    const idx = db.tickets.findIndex((t) => t.id === id)
    if (idx < 0) throw new ServiceError('not-found', '票据不存在')
    this.store.update((d) => {
      d.tickets.splice(idx, 1)
      this.pushLog(d, { kind: 'intake', ok: true, detail: `删除票据 ${id}` })
    })
    this.notify('ticket-deleted', { id })
    return { ok: true }
  }

  /** 标记已兑奖（幂等）：写票上的 redeemedAt。 */
  markRedeemed(id) {
    const db = this.store.read()
    const ticket = db.tickets.find((t) => t.id === id)
    if (!ticket) throw new ServiceError('not-found', '票据不存在')
    if (ticket.redeemedAt) return { ok: true, already: true }
    this.store.update((d) => {
      const t = d.tickets.find((x) => x.id === id)
      t.redeemedAt = new Date().toISOString()
      this.pushLog(d, {
        kind: 'redeem',
        lotteryType: t.lotteryType,
        period: t.period,
        ok: true,
        detail: `标记已兑奖 ${TYPE_NAME[t.lotteryType]} 第 ${t.period} 期`,
      })
    })
    this.notify('redemption', { id })
    return { ok: true }
  }

  /* ---------------------------------------------------------------- 草稿（AI 识别结果） */

  /**
   * 清掉过期草稿（方案 §5.1：24h 过期，Host 启动时清理）。
   * 以前只在 snapshot 里「过滤显示」，db 里越攒越多 —— 攒到 20 条上限后
   * stageDraft 会把还没核对的草稿挤掉，用户以为 AI 没识别成功。
   */
  purgeExpiredDrafts(now = new Date()) {
    const db = this.store.read()
    const stale = db.drafts.filter((d) => isExpired(d, now))
    if (!stale.length) return 0
    this.store.update((d) => {
      d.drafts = d.drafts.filter((x) => !isExpired(x, now))
      this.pushLog(d, {
        kind: 'intake',
        ok: true,
        detail: `清理 ${stale.length} 条过期草稿（超过 24h 未核对）`,
      })
    })
    this.notify('draft-purged', { count: stale.length })
    return stale.length
  }

  stageDraft(input) {
    const ticket = this.validateTicket({ ...input, source: 'photo' })
    const now = new Date()
    const draft = {
      id: `D-${now.getTime().toString(36)}-${randomUUID().slice(0, 4)}`,
      source: 'photo',
      batchId: String(input.batchId || ''),
      createdAt: now.toISOString(),
      expiresAt: new Date(now.getTime() + 24 * 3600 * 1000).toISOString(),
      confidenceNote: String(input.confidenceNote || ''),
      payload: {
        lotteryType: ticket.lotteryType,
        period: ticket.period,
        drawDate: ticket.drawDate,
        multiplier: ticket.multiplier,
        bets: ticket.bets,
        totalAmountCent: ticket.totalAmountCent,
      },
    }
    this.store.update((d) => {
      // 同一批次重复提交只做一次（方案附录 A 的 batchId 语义）
      if (draft.batchId) d.drafts = d.drafts.filter((x) => x.batchId !== draft.batchId)
      d.drafts.unshift(draft)
      d.drafts = d.drafts.slice(0, 20)
      this.pushLog(d, {
        kind: 'intake',
        lotteryType: draft.payload.lotteryType,
        period: draft.payload.period,
        ok: true,
        detail: `AI 生成草稿 ${draft.id}：${draft.payload.bets.length} 注，待用户核对`,
      })
    })
    this.notify('draft', draft)
    return draft
  }

  confirmDraft(draftId, patch) {
    const db = this.store.read()
    const draft = db.drafts.find((d) => d.id === draftId) || db.drafts[0]
    if (!draft) throw new ServiceError('not-found', '草稿不存在或已过期')
    const payload = { ...draft.payload, ...(patch || {}) }
    return this.saveTicket({ ...payload, id: patch?.id, source: 'photo', draftId: draft.id })
  }

  discardDraft(draftId) {
    this.store.update((d) => {
      d.drafts = d.drafts.filter((x) => x.id !== draftId)
    })
    this.notify('draft-discarded', { id: draftId })
    return { ok: true }
  }

  /* ---------------------------------------------------------------- 开奖 */

  /**
   * 写一期开奖（幂等 upsert）。
   * @param {object} input { lotteryType, period, drawDate, redBalls, blueBalls, prizePoolCent, poolBeforeCent, sourceUrl, sourceTitle, confidence, externalId }
   */
  upsertDraw(input) {
    const type = input?.lotteryType
    if (type !== 'ssq' && type !== 'dlt') throw new ServiceError('bad-input', '彩种只能是 ssq 或 dlt')
    const rule = C.RULES[type]
    const v = C.validateBet(type, input.redBalls || input.red || [], input.blueBalls || input.blue || [])
    if (!v.ok) throw new ServiceError('bad-balls', v.errs[0], { errs: v.errs })

    const drawDate = String(input.drawDate || '').trim()
    if (!/^\d{4}-\d{2}-\d{2}$/.test(drawDate)) throw new ServiceError('bad-input', '开奖日需为 YYYY-MM-DD')
    const derived = C.issueOfDate(type, drawDate)
    if (!derived) throw new ServiceError('bad-date', `${drawDate} 不是${rule.name}开奖日`)
    const period = C.normalizeIssue(input.period || derived, type)
    if (period !== derived) {
      throw new ServiceError('bad-period', `开奖日 ${drawDate} 属于第 ${derived} 期，收到 ${period}`)
    }

    /* 摇奖前奖池：显式传入 → 已有记录（幂等重写不降级）→ 上一期公告的「下期奖池」→ 未知 */
    const pool = this.resolvePoolBefore(type, period, drawDate, input.poolBeforeCent)

    const record = {
      lotteryType: type,
      period,
      drawDate,
      redBalls: v.red,
      blueBalls: v.blue,
      prizePoolCent: Number.isFinite(Number(input.prizePoolCent)) ? Number(input.prizePoolCent) : null,
      poolBeforeCent: pool.cent,
      poolBeforeSource: pool.source,
      sourceTitle: String(input.sourceTitle || ''),
      sourceUrl: String(input.sourceUrl || ''),
      confidence: input.confidence === 'single' ? 'single' : 'multi',
      externalId: input.externalId || null,
      syncedAt: new Date().toISOString(),
    }
    this.store.update((d) => {
      d.draws[`${type}:${period}`] = record
      /* 自动任务开着时，同步成功就记一笔「上次执行」—— 否则设置页永远是「—」，
         用户没法判断自动更新到底跑没跑过。 */
      if (d.automation && d.automation.enabled) d.automation.lastRunAt = new Date().toISOString()
      this.pushLog(d, {
        kind: 'draw',
        lotteryType: type,
        period,
        ok: true,
        detail: `${record.confidence === 'multi' ? '2 源一致' : '单一来源'}；红 ${v.red.join(' ')} 蓝 ${v.blue.join(' ')}`,
      })
    })
    const settled = this.settle(type, period)
    this.notify('draw', { record, settled })
    return {
      draw: record,
      settled,
      poolTier: C.poolTierOf(record),
      poolTierKnown: pool.source !== 'unknown',
      poolTierNote: poolTierNote(type, pool.source, C.poolTierOf(record)),
    }
  }

  /**
   * 摇奖前奖池解析（方案 R7）。四种来源按可信度排序，返回分值与来源标记。
   * @returns {{cent:number|null, source:'explicit'|'existing'|'prevDraw'|'unknown'}}
   */
  resolvePoolBefore(type, period, drawDate, explicit) {
    if (explicit !== null && explicit !== undefined && explicit !== '' && Number.isFinite(Number(explicit))) {
      return { cent: Number(explicit), source: 'explicit' }
    }
    const db = this.store.read()
    const existing = db.draws[`${type}:${period}`]
    if (existing && Number.isFinite(Number(existing.poolBeforeCent)) && Number(existing.poolBeforeCent) > 0) {
      return { cent: Number(existing.poolBeforeCent), source: 'existing' }
    }
    /* 上一期公告的「下期奖池」= 本期摇奖前奖池（同一笔钱，官方口径） */
    const prev = Object.values(db.draws)
      .filter((d) => d.lotteryType === type && d.drawDate < drawDate && Number(d.prizePoolCent) > 0)
      .sort((a, b) => (a.drawDate < b.drawDate ? 1 : -1))[0]
    if (prev) return { cent: Number(prev.prizePoolCent), source: 'prevDraw' }
    return { cent: null, source: 'unknown' }
  }

  /** 该期已开奖后，给出本地所有相关票的结算摘要（派生，不落状态）。 */
  settle(type, period) {
    const db = this.store.read()
    const draw = db.draws[`${type}:${period}`]
    if (!draw) return []
    const tier = C.poolTierOf(draw)
    const mine = db.tickets.filter((t) => t.lotteryType === type && t.period === period)
    return mine.map((ticket) => {
      let winCent = 0
      let best = null
      let bestRank = Infinity
      for (const bet of ticket.bets) {
        const m = C.matchBalls(bet, draw)
        const prize = C.judgePrize(type, m.matchedRed, m.matchedBlue, tier)
        winCent += prize.amountCent * (bet.mult || 1)
        if (prize.level && prize.rank < bestRank) {
          bestRank = prize.rank
          best = prize.level
        }
      }
      return {
        ticketId: ticket.id,
        period,
        status: best ? 'won' : 'not_win',
        prizeLevel: best,
        winAmountCent: winCent,
      }
    })
  }

  /* ---------------------------------------------------------------- 配置 */

  saveProfile(patch) {
    const allowed = ['name', 'gender', 'birth', 'lotteryType', 'divinationSystem']
    const clean = {}
    for (const k of allowed) if (patch && patch[k] !== undefined) clean[k] = patch[k]
    if (clean.birth && !/^\d{4}-\d{2}-\d{2}$/.test(clean.birth)) throw new ServiceError('bad-input', '生日需为 YYYY-MM-DD')
    if (clean.lotteryType && !['ssq', 'dlt'].includes(clean.lotteryType)) throw new ServiceError('bad-input', '彩种非法')
    const profile = this.store.update((d) => Object.assign(d.profile, clean))
    this.notify('profile', profile)
    return profile
  }

  /** 保存 2 体系 × 2 彩种的推荐（号码二次合法化，越界剔除/不足补齐）。 */
  saveRecommendations(list) {
    if (!Array.isArray(list) || !list.length) throw new ServiceError('bad-input', '推荐列表为空')
    const saved = list.map(normalizeRecommendation)
    this.store.update((d) => {
      const today = todayStr()
      // 同一天同 (彩种, 体系) 覆盖；保留其它日期的历史
      d.recommendations = d.recommendations.filter((r) => !(r.date === today && saved.some((s) => s.lotteryType === r.lotteryType && s.system === r.system)))
      d.recommendations.unshift(...saved.map((s) => ({ ...s, createdAt: new Date().toISOString() })))
      this.pushLog(d, { kind: 'recommend', ok: true, detail: `保存 ${saved.length} 组推荐` })
    })
    this.notify('recommendation', saved)
    return { saved }
  }

  /* ---------------------------------------------------------------- 导入 / 导出 / 清空 */

  /**
   * 云端迁移包导入（方案 §5.5）。逐条复核，不一致整张拒收并列出原因。
   * @param {{profile?:object, tickets?:object[], draws?:object[]}} bundle
   * @param {'merge'|'replace'} mode
   */
  importBundle(bundle, mode = 'merge') {
    if (!bundle || typeof bundle !== 'object') throw new ServiceError('bad-input', '导出文件格式不对')
    const report = { tickets: 0, skipped: 0, rejected: [], draws: 0, recommendations: 0, totalWinCent: 0, mode }
    const db = this.store.read()
    const seenTicket = new Set(db.tickets.map((t) => t.externalId).filter(Boolean))
    const fingerprint = new Set(db.tickets.map(ticketFingerprint))

    const tickets = Array.isArray(bundle.tickets) ? bundle.tickets : []
    const draws = Array.isArray(bundle.draws) ? bundle.draws : []
    const recommendations = Array.isArray(bundle.recommendations) ? bundle.recommendations : []

    const accepted = []
    for (const raw of tickets) {
      try {
        if (mode === 'merge' && raw.externalId && seenTicket.has(String(raw.externalId))) {
          report.skipped++
          continue
        }
        const ticket = this.validateTicket({
          lotteryType: raw.lotteryType,
          period: raw.period,
          drawDate: raw.drawDate,
          bets: raw.bets,
          totalAmountCent: raw.totalAmountCent,
          multiplier: raw.multiplier,
          source: 'import',
          externalId: raw.externalId != null ? String(raw.externalId) : null,
          createdAt: raw.createdAt,
        })
        const fp = ticketFingerprint(ticket)
        if (mode === 'merge' && fingerprint.has(fp)) {
          report.skipped++
          continue
        }
        fingerprint.add(fp)
        if (ticket.externalId) seenTicket.add(ticket.externalId)
        accepted.push(ticket)
        report.tickets++
      } catch (err) {
        report.rejected.push({
          externalId: raw?.externalId ?? null,
          period: raw?.period ?? null,
          reason: err?.message || String(err),
        })
      }
    }

    const acceptedDraws = []
    for (const raw of draws) {
      try {
        const draw = this.validateDrawForImport(raw)
        acceptedDraws.push(draw)
        report.draws++
      } catch (err) {
        report.rejected.push({
          externalId: raw?.externalId ?? null,
          period: raw?.period ?? null,
          reason: `开奖：${err?.message || String(err)}`,
        })
      }
    }

    /* 推荐也一起恢复 —— 验收清单要求「导出 → 清空 → 导入 复原」，
       早先只导票与开奖，清空后推荐就永久丢了。 */
    const acceptedRecs = []
    for (const raw of recommendations) {
      try {
        acceptedRecs.push(normalizeRecommendation(raw))
        report.recommendations++
      } catch (err) {
        report.rejected.push({ period: raw?.date ?? null, reason: `推荐：${err?.message || String(err)}` })
      }
    }

    /* 导出文件里带了休市日历就一起恢复（否则换机后 2027 春节又要重配一遍） */
    const calResult = bundle.calendar ? C.setCalendar(bundle.calendar) : null

    this.store.update((d) => {
      if (mode === 'replace') {
        d.tickets = []
        d.draws = {}
        d.recommendations = []
      }
      if (calResult && calResult.ok) {
        d.calendar = { marketClosed: calResult.calendar.marketClosed, anchors: calResult.calendar.anchors }
      }
      d.tickets.unshift(...accepted)
      for (const draw of acceptedDraws) d.draws[`${draw.lotteryType}:${draw.period}`] = draw
      if (acceptedRecs.length) {
        const seen = new Set(d.recommendations.map((r) => `${r.date}:${r.lotteryType}:${r.system}`))
        d.recommendations.push(...acceptedRecs.filter((r) => !seen.has(`${r.date}:${r.lotteryType}:${r.system}`)).map((r) => ({ ...r, createdAt: new Date().toISOString() })))
      }
      if (bundle.profile) Object.assign(d.profile, pickProfile(bundle.profile))
      d.lastImport = { at: new Date().toISOString(), ...report, rejected: report.rejected.slice(0, 50) }
      this.pushLog(d, {
        kind: 'import',
        ok: true,
        detail: `导入 ${report.tickets} 张票 / ${report.draws} 期开奖 / ${report.recommendations} 组推荐；跳过 ${report.skipped}；拒收 ${report.rejected.length}`,
      })
    })

    // 导入后按本地开奖重算中奖总额（不信云端状态）
    for (const draw of acceptedDraws) {
      for (const row of this.settle(draw.lotteryType, draw.period)) report.totalWinCent += row.winAmountCent
    }
    this.notify('import', report)
    return report
  }

  validateDrawForImport(raw) {
    const type = raw?.lotteryType
    if (type !== 'ssq' && type !== 'dlt') throw new ServiceError('bad-input', '彩种非法')
    const v = C.validateBet(type, raw.redBalls || raw.red || [], raw.blueBalls || raw.blue || [])
    if (!v.ok) throw new ServiceError('bad-balls', v.errs[0])
    const drawDate = String(raw.drawDate || '')
    const derived = C.issueOfDate(type, drawDate)
    if (!derived) throw new ServiceError('bad-date', `${drawDate} 不是开奖日`)
    const period = C.normalizeIssue(raw.period || derived, type)
    if (period !== derived) throw new ServiceError('bad-period', `期号与开奖日不符（应为 ${derived}）`)
    return {
      lotteryType: type,
      period,
      drawDate,
      redBalls: v.red,
      blueBalls: v.blue,
      prizePoolCent: Number.isFinite(Number(raw.prizePoolCent)) ? Number(raw.prizePoolCent) : null,
      poolBeforeCent: Number.isFinite(Number(raw.poolBeforeCent)) ? Number(raw.poolBeforeCent) : null,
      sourceTitle: String(raw.sourceTitle || ''),
      sourceUrl: String(raw.sourceUrl || ''),
      confidence: raw.confidence === 'single' ? 'single' : 'multi',
      externalId: raw.externalId != null ? String(raw.externalId) : null,
      syncedAt: new Date().toISOString(),
    }
  }

  exportBundle() {
    const db = this.store.read()
    return {
      version: 1,
      exportedAt: new Date().toISOString(),
      profile: db.profile,
      tickets: db.tickets,
      draws: Object.values(db.draws),
      recommendations: db.recommendations,
      calendar: db.calendar,
    }
  }

  /** 上一次迁移的对账报告（设置页与工具共用）。 */
  importReport() {
    const db = this.store.read()
    return {
      lastImport: db.lastImport || null,
      totals: {
        tickets: db.tickets.length,
        draws: Object.keys(db.draws).length,
        recommendations: db.recommendations.length,
        winAmountCent: this.ticketViews().reduce((s, t) => s + (t.winAmountCent || 0), 0),
      },
    }
  }

  clearAll() {
    this.store.update((d) => {
      d.tickets = []
      d.draws = {}
      d.recommendations = []
      d.drafts = []
      d.syncLog = []
      d.lastImport = null
    })
    this.notify('clear', {})
    return { ok: true }
  }

  /* ---------------------------------------------------------------- 自动化（schedule） */

  automation() {
    return this.store.read().automation
  }

  /**
   * 自动化的真实状态：本地记录 + **宿主 Schedule 的自动化任务清单**。
   * 只信本地记录会骗人 —— 用户在 DSH 自动化页面把任务删了/暂停了，
   * 插件这边还显示「已开启 · 下次 09:30」，等于给了个假的安全感。
   *
   * ★ 2026-12-16：优先用 `schedule.list()` 读**任务清单**（与 DSH 自动化页同一份数据），
   *   按「同 id 或同标题且 active」找任务：
   *   · 清单里存在 active 任务 → hostTaskExists=true（即使本地 scheduleId 旧了，也顺手修回）；
   *   · 清单可用但没有 active 任务（没建 / 被删 / 被暂停）→ hostTaskExists=false；
   *   · 旧版 DSH 没 list / 调用失败 → 退回 view(scheduleId) 的老路径。
   *   页面据此决定「每日自动更新」按钮显不显示：任务在就隐藏，不在就显示。
   */
  async automationStatus() {
    const a = this.store.read().automation
    const title = a.title || '好运夹 · 每日开奖更新'
    const out = {
      ...a,
      nextRunAt: nextRunAtISO(a),
      hostNextRunAt: null,
      lastDeliveryAt: null,
      hostStatus: null,
      scheduleMissing: false,
      hostTaskExists: false,
      hostTaskId: null,
      hostTaskChecked: false,
    }
    const listed = this.hooks.listSchedules ? await this.hooks.listSchedules() : null
    if (Array.isArray(listed)) {
      out.hostTaskChecked = true
      const match = listed.find((t) => t && t.status === 'active' && a.scheduleId && t.id === a.scheduleId)
        || listed.find((t) => t && t.status === 'active' && t.title === title)
      if (match) {
        out.hostTaskExists = true
        out.hostTaskId = match.id || a.scheduleId || null
        out.hostStatus = match.status
        const view = out.hostTaskId && this.hooks.viewSchedule ? await this.hooks.viewSchedule(out.hostTaskId) : null
        out.hostNextRunAt = match.scheduledAt || view?.scheduledAt || view?.record?.scheduledAt || null
        out.lastDeliveryAt = view?.lastDelivery?.scheduledAt || match.lastDelivery?.scheduledAt || null
        if (out.hostNextRunAt) out.nextRunAt = out.hostNextRunAt
        if (out.hostTaskId && out.hostTaskId !== a.scheduleId) {
          out.scheduleId = out.hostTaskId
          this.store.update((d) => {
            d.automation.scheduleId = out.hostTaskId
            return d.automation
          })
        }
        return out
      }
      if (!a.enabled) {
        out.nextRunAt = null
        return out
      }
      out.scheduleMissing = true
      out.nextRunAt = null
      return out
    }
    /* 清单不可用（老版本 DSH / schedule.list 抛错）：退回 view(scheduleId) */
    if (!a.enabled || !a.scheduleId) {
      if (!a.enabled) out.nextRunAt = null
      return out
    }
    const view = this.hooks.viewSchedule ? await this.hooks.viewSchedule(a.scheduleId) : null
    if (!view) {
      out.scheduleMissing = true
      out.nextRunAt = null
      return out
    }
    out.hostTaskExists = true
    out.hostTaskId = a.scheduleId
    out.hostStatus = view.status || null
    /* 真实 Schedule 的 view 结果把 scheduledAt 放在顶层（automation.js 已过滤 not_found）；
       保留 view.record 兜底是为了兼容旧假数据 / 老版本。 */
    out.hostNextRunAt = view.scheduledAt || view.record?.scheduledAt || null
    out.lastDeliveryAt = view.lastDelivery?.scheduledAt || null
    if (out.hostNextRunAt) out.nextRunAt = out.hostNextRunAt
    if (out.hostStatus && out.hostStatus !== 'active') out.scheduleMissing = true
    return out
  }

  async setAutomation(enabled, time = '09:30') {
    const wantTime = assertHm(time)
    if (enabled) {
      /* 开启 / 改时间：统一走幂等的 ensure（已有 active 任务且时间一致就保留，不换 task id） */
      return this.ensureAutomation(wantTime)
    }
    const st = await this.automationStatus()
    const cur = this.store.read().automation
    const ids = [...new Set([cur.scheduleId, st.hostTaskId].filter(Boolean))]
    if (this.hooks.onScheduleChange) {
      for (const id of ids) await this.hooks.onScheduleChange(false, wantTime, cur.title, id)
    }
    const next = this.store.update((d) => {
      Object.assign(d.automation, { enabled: false, time: wantTime, scheduleId: null })
      return d.automation
    })
    this.notify('automation', next)
    return next
  }

  /**
   * 确保每日自动更新任务真实存在（幂等）—— 给「每日自动更新」按钮、lottery_automation 工具用。
   *   · 清单里已有 active 任务且时间一致 → 保留（不改 task id、不丢投递历史；本地缺 id 顺手补上）；
   *   · 没开 / 被用户从 DSH 自动化页删掉 / 暂停 / 时间变了 → 清旧建新并写回本地记录；
   *   · 返回 { created, ...automationStatus() }，created=true 表示本次新建或重建了任务。
   */
  async ensureAutomation(time) {
    const current = this.store.read().automation
    const wantTime = time === undefined || time === null || String(time).trim() === ''
      ? (current.time || '09:30')
      : assertHm(time)
    if (!this.hooks.onScheduleChange) {
      throw new ServiceError('no-schedule', '当前 DSH 组合没有 Schedule 服务，无法创建自动任务')
    }
    const st = await this.automationStatus()
    const keep = st.hostTaskExists === true && st.hostStatus === 'active' && current.time === wantTime
    let created = false
    if (keep) {
      if (!current.enabled || (st.hostTaskId && st.hostTaskId !== current.scheduleId)) {
        const next = this.store.update((d) => {
          Object.assign(d.automation, { enabled: true, time: wantTime, scheduleId: st.hostTaskId || d.automation.scheduleId })
          return d.automation
        })
        this.notify('automation', next)
      }
    } else {
      /* 清单里若有另一条 active 同名任务（id 跟本地记录不同），先删掉再建，避免重复 */
      if (st.hostTaskId && st.hostTaskId !== current.scheduleId && this.hooks.removeSchedule) {
        await this.hooks.removeSchedule(st.hostTaskId)
      }
      const scheduleId = await this.hooks.onScheduleChange(true, wantTime, current.title, current.scheduleId)
      const next = this.store.update((d) => {
        Object.assign(d.automation, { enabled: true, time: wantTime, scheduleId: scheduleId || null })
        return d.automation
      })
      this.notify('automation', next)
      created = true
    }
    const status = await this.automationStatus()
    return { created, ...status }
  }

  markAutomationRun(at = new Date().toISOString()) {
    return this.store.update((d) => {
      d.automation.lastRunAt = at
      return d.automation
    })
  }

  /** 轻量修订号：页面轮询它，变了才拉整份快照（避免 8s 一次重绘日历）。 */
  revision() {
    const db = this.store.read()
    const lastLog = db.syncLog[0]?.id || ''
    return [
      db.tickets.length,
      Object.keys(db.draws).length,
      db.drafts.length,
      db.recommendations.length,
      lastLog,
      db.automation.enabled ? 1 : 0,
      db.automation.time,
    ].join(':')
  }

  /* ---------------------------------------------------------------- 派生视图（工具与页面共用） */

  /**
   * 票据派生视图：命中数 / 奖级 / 金额 / 状态 / 兑奖信息全部现算。
   * @param {{id?:string, status?:string, lotteryType?:string, limit?:number}} [filter]
   */
  ticketViews(filter = {}) {
    const db = this.store.read()
    const today = todayStr()
    let list = db.tickets
    if (filter.id) list = list.filter((t) => t.id === filter.id)
    if (filter.lotteryType) list = list.filter((t) => t.lotteryType === filter.lotteryType)
    if (filter.month) list = list.filter((t) => String(t.drawDate).slice(0, 7) === filter.month)

    const rows = list.map((ticket) => {
      const draw = db.draws[`${ticket.lotteryType}:${ticket.period}`] || null
      const tier = C.poolTierOf(draw)
      let winCent = 0
      let best = null
      let bestRank = Infinity
      const bets = ticket.bets.map((bet) => {
        const m = C.matchBalls(bet, draw)
        const prize = draw ? C.judgePrize(ticket.lotteryType, m.matchedRed, m.matchedBlue, tier) : { level: null, amountCent: 0, rank: -1 }
        winCent += prize.amountCent * (bet.mult || 1)
        if (prize.level && prize.rank < bestRank) {
          bestRank = prize.rank
          best = prize.level
        }
        return { index: bet.index, red: bet.red, blue: bet.blue, mult: bet.mult, matchedRed: m.matchedRed, matchedBlue: m.matchedBlue, prizeLevel: prize.level }
      })
      let status = 'pending'
      if (draw) status = best ? 'won' : 'not_win'
      if (status === 'won' && ticket.redeemedAt) status = 'redeemed'
      const redeem = draw && (winCent || best) ? C.redeemInfo(ticket.drawDate, winCent) : null
      const daysLeft = redeem ? C.diffDays(today, redeem.deadlineDate) : null
      /* 60 天兑奖期已过、又没标记已兑奖的中奖票按「已兑奖」归并（原先是「已弃奖」，
         用户确认该状态无用，前后端一起去掉）。 */
      if (status === 'won' && daysLeft != null && daysLeft < 0) status = 'redeemed'
      return {
        id: ticket.id,
        lotteryType: ticket.lotteryType,
        lotteryName: TYPE_NAME[ticket.lotteryType],
        period: ticket.period,
        drawDate: ticket.drawDate,
        bets,
        betCount: ticket.betCount,
        totalUnits: bets.reduce((s, b) => s + (b.mult || 1), 0),
        totalAmountCent: ticket.totalAmountCent,
        status,
        statusText: STATUS_CN[status],
        winAmountCent: winCent,
        prizeLevel: best,
        deadlineDate: redeem?.deadlineDate ?? null,
        daysLeft,
        channel: redeem?.channel ?? null,
        poolTier: draw ? tier : null,
        poolTierKnown: draw ? (draw.poolBeforeSource ? draw.poolBeforeSource !== 'unknown' : draw.poolBeforeCent != null) : null,
        source: ticket.source,
        draw: draw ? { redBalls: draw.redBalls, blueBalls: draw.blueBalls, drawDate: draw.drawDate } : null,
      }
    }).sort((a, b) => (a.drawDate < b.drawDate ? 1 : a.drawDate > b.drawDate ? -1 : 0))

    if (filter.status) return rows.filter((r) => r.status === filter.status)
    return filter.limit ? rows.slice(0, filter.limit) : rows
  }

  /**
   * 开奖列表。默认最近 12 期；给 from/to（YYYY-MM-DD，含端点）就按区间取 ——
   * 方案 §6.1 的 listDraws({from,to,type}) 是日历与「某段时间开了什么」的入口。
   */
  listDraws({ lotteryType, from, to, limit = 12 } = {}) {
    let list = Object.values(this.store.read().draws)
    if (lotteryType) list = list.filter((d) => d.lotteryType === lotteryType)
    if (from) list = list.filter((d) => d.drawDate >= from)
    if (to) list = list.filter((d) => d.drawDate <= to)
    list.sort((a, b) => (a.drawDate < b.drawDate ? 1 : -1))
    /* 给了区间就返回整个区间（limit 只在没给区间时生效），否则日历会被截断 */
    return from || to ? list : list.slice(0, limit)
  }

  /** 已开奖日已过但仍无开奖记录的期（给「更新开奖」用）。 */
  pendingPeriods(today = todayStr()) {
    const db = this.store.read()
    const seen = new Map()
    for (const t of db.tickets) {
      const key = `${t.lotteryType}:${t.period}`
      if (db.draws[key] || seen.has(key)) continue
      if (t.drawDate >= today) continue
      seen.set(key, { lotteryType: t.lotteryType, period: t.period, drawDate: t.drawDate, ticketCount: 0 })
    }
    for (const t of db.tickets) {
      const key = `${t.lotteryType}:${t.period}`
      const row = seen.get(key)
      if (row) row.ticketCount++
    }
    return [...seen.values()].sort((a, b) => (a.drawDate < b.drawDate ? -1 : 1))
  }

  /** 月度统计（口径与小程序一致：按 drawDate 落月、按「彩种+期号」去重）。 */
  monthStats(monthInput, now = new Date()) {
    const db = this.store.read()
    const curYear = now.getFullYear()
    const curMonth = now.getMonth() + 1
    const parse = (s) => {
      const m = /^(\d{4})-(\d{1,2})$/.exec(String(s || '').trim())
      if (!m) return null
      const year = Number(m[1])
      const month = Number(m[2])
      return year >= 2000 && year <= 2100 && month >= 1 && month <= 12 ? { year, month } : null
    }
    const requested = parse(monthInput)
    const target = requested && (requested.year < curYear || (requested.year === curYear && requested.month <= curMonth))
      ? requested
      : { year: curYear, month: curMonth }
    const key = `${target.year}-${String(target.month).padStart(2, '0')}`
    const inMonth = db.tickets.filter((t) => String(t.drawDate).slice(0, 7) === key)
    const periods = new Set(inMonth.map((t) => `${t.lotteryType}:${C.normalizeIssue(t.period, t.lotteryType)}`))
    const spent = inMonth.reduce((s, t) => s + (t.totalAmountCent || 0), 0)
    const viewRows = this.ticketViews().filter((t) => String(t.drawDate).slice(0, 7) === key)
    const won = viewRows.filter((t) => t.winAmountCent > 0 || t.prizeLevel)
    const months = [...new Set(db.tickets.map((t) => String(t.drawDate).slice(0, 7)).filter(Boolean))].sort().reverse()
    const idx = months.indexOf(key)
    return {
      month: key,
      monthLabel: `${target.year} 年 ${target.month} 月`,
      isCurrentMonth: key === `${curYear}-${String(curMonth).padStart(2, '0')}`,
      purchasedPeriods: periods.size,
      totalSpent: spent,
      winCount: won.length,
      totalWon: won.reduce((s, t) => s + (t.winAmountCent || 0), 0),
      availableMonths: months,
      /* 翻月按钮的可用性（方案 §6.1）：months 是倒序，所以 prev 是更早、next 是更晚。
         只有一期数据的月份本身也在 months 里，所以用 indexOf 判断而不是长度。 */
      hasPrev: idx >= 0 && idx < months.length - 1,
      hasNext: idx > 0,
      prevMonth: idx >= 0 && idx < months.length - 1 ? months[idx + 1] : null,
      nextMonth: idx > 0 ? months[idx - 1] : null,
    }
  }

  /** 日历聚合（工具用；页面直接用快照里的原始 tickets/draws 自己算）。 */
  calendarData(weeks = 54, now = new Date()) {
    const db = this.store.read()
    const today = todayStr(now)
    const lastMonday = C.mondayOf(C.parseDate(today))
    const from = C.fmtDate(C.addDays(lastMonday, -(weeks - 1) * 7))
    const to = C.fmtDate(C.addDays(lastMonday, 6))
    const days = {}
    for (const t of db.tickets) {
      if (t.drawDate < from || t.drawDate > to) continue
      const day = (days[t.drawDate] ||= { date: t.drawDate, amountCent: 0, ticketCount: 0, winAmountCent: 0 })
      day.amountCent += t.totalAmountCent || 0
      day.ticketCount++
    }
    for (const row of this.ticketViews()) {
      const day = days[row.drawDate]
      if (day) day.winAmountCent += row.winAmountCent || 0
    }
    for (const d of Object.values(db.draws)) {
      if (!d.drawDate || d.drawDate < from || d.drawDate > to) continue
      const day = (days[d.drawDate] ||= { date: d.drawDate, amountCent: 0, ticketCount: 0, winAmountCent: 0 })
      day[`draw_${d.lotteryType}`] = d.period
    }
    return { from, to, weeks, today, days }
  }

  /** 概览汇总（工具用）。 */
  overview(now = new Date()) {
    const rows = this.ticketViews()
    const today = todayStr(now)
    return {
      today,
      tickets: rows.length,
      draws: Object.keys(this.store.read().draws).length,
      pendingDraw: rows.filter((t) => t.status === 'pending').length,
      pendingRedeem: rows.filter((t) => t.status === 'won').length,
      redeemed: rows.filter((t) => t.status === 'redeemed').length,
      totalSpentCent: rows.reduce((s, t) => s + t.totalAmountCent, 0),
      totalWonCent: rows.reduce((s, t) => s + t.winAmountCent, 0),
      month: this.monthStats(undefined, now),
      pendingPeriods: this.pendingPeriods(today),
      automation: { ...this.store.read().automation, nextRunAt: nextRunAtISO(this.store.read().automation, now) },
    }
  }

  /* ---------------------------------------------------------------- 内部 */

  pushLog(db, entry) {
    db.syncLog.unshift({ id: `S-${Date.now().toString(36)}`, at: new Date().toISOString(), ...entry })
    if (db.syncLog.length > 200) db.syncLog.length = 200
  }

  /**
   * 农历：农历月日 + 年干支 + 日干支 + 生肖 + 星座，全部本地算（不调外部接口）。
   * 日干支是五行推命的取数依据 —— 年干支一年才变一次，只有它等于没有。
   * 1900 年之前没有数据表，返回 supported:false 而不是瞎算。
   */
  lunarOf(now = new Date()) {
    const date = todayStr(now)
    const constellation = constellationOf(now.getMonth() + 1, now.getDate())
    const l = C.solarToLunar(date)
    if (!l) {
      return {
        date, supported: false, lunar: '', lunarFull: '', ganZhi: '', dayGanZhi: '',
        zodiac: '', constellation, note: '1900 年前的日期没有内置农历表，推荐里会跳过农历依据',
      }
    }
    return {
      date,
      supported: true,
      lunarYear: l.lunarYear,
      lunar: l.text,                       // 冬月初三
      lunarFull: `${l.yearGanZhi}年${l.text}`,
      lunarMonth: l.month,
      lunarDay: l.day,
      isLeap: l.isLeap,
      ganZhi: `${l.yearGanZhi}年`,          // 丙午年
      dayGanZhi: `${l.dayGanZhi}日`,        // 己未日
      zodiac: l.zodiac,
      constellation,
    }
  }
}

/* ------------------------------------------------------------------ 工具函数 */

function isExpired(draft, now) {
  return draft?.expiresAt ? new Date(draft.expiresAt).getTime() < now.getTime() : false
}

/**
 * 奖池档位的人话说明（只对大乐透有意义；双色球固定奖不分档）。
 * 方案 R7：档位未知时按 base 算，但必须如实告诉用户，不能装作算准了。
 */
function poolTierNote(type, source, tier) {
  if (type !== 'dlt') return ''
  if (source === 'explicit') return `奖池档位：${tier === 'high' ? '高奖池（≥8 亿）' : '基础档'}（按公告的摇奖前奖池）`
  if (source === 'existing') return `奖池档位：${tier === 'high' ? '高奖池（≥8 亿）' : '基础档'}（沿用已存记录）`
  if (source === 'prevDraw') return `奖池档位：${tier === 'high' ? '高奖池（≥8 亿）' : '基础档'}（由上一期公告的「下期奖池」推得）`
  return '奖池档位未知，固定奖按基础档计算；如需精确请补充摇奖前奖池'
}

/** 校验自动更新时间 HH:MM（00:00 ~ 23:59），返回去空格后的串；不合法抛可读原因。 */
function assertHm(time) {
  const t = String(time ?? '').trim()
  if (!/^\d{2}:\d{2}$/.test(t)) throw new ServiceError('bad-input', '时间需为 HH:MM')
  const [hh, mm] = t.split(':').map(Number)
  if (hh > 23 || mm > 59) throw new ServiceError('bad-input', '时间不合法（00:00 ~ 23:59）')
  return t
}

/** 下次执行时间（本地 09:30 这类固定时刻；关闭时返回 null）。 */
function nextRunAtISO(automation, now = new Date()) {
  if (!automation?.enabled) return null
  const [hh, mm] = String(automation.time || '09:30').split(':').map(Number)
  const next = new Date(now.getFullYear(), now.getMonth(), now.getDate(), hh || 9, mm || 30, 0, 0)
  if (next.getTime() <= now.getTime()) next.setDate(next.getDate() + 1)
  return next.toISOString()
}

function sanitize(balls, max, count) {
  const list = [...new Set((Array.isArray(balls) ? balls : []).map((x) => String(Number(x)).padStart(2, '0')).filter((x) => Number(x) >= 1 && Number(x) <= max))].sort()
  let i = 1
  while (list.length < count) {
    const v = String((Number(list[list.length - 1] ?? '0') + i) % max + 1).padStart(2, '0')
    if (!list.includes(v)) list.push(v)
    list.sort()
    i++
  }
  return list.slice(0, count)
}

function ticketFingerprint(t) {
  return `${t.lotteryType}:${t.period}:${t.bets.map((b) => `${b.red.join(',')}|${b.blue.join(',')}|${b.mult}`).join(';')}`
}

/** 单条推荐的合法化（越界剔除、去重、排序、不足补齐）；保存与迁移共用同一份。 */
function normalizeRecommendation(item) {
  const type = item && item.lotteryType
  if (type !== 'ssq' && type !== 'dlt') throw new ServiceError('bad-input', '彩种只能是 ssq 或 dlt')
  if (item.system !== 'astrology' && item.system !== 'iching') throw new ServiceError('bad-input', '体系只能是 astrology 或 iching')
  const rule = C.RULES[type]
  return {
    date: String(item.date || todayStr()),
    lotteryType: type,
    system: item.system,
    systemName: item.systemName || (item.system === 'astrology' ? '星座占星' : '五行推命'),
    redBalls: sanitize(item.redBalls, rule.redMax, rule.redCount),
    blueBalls: sanitize(item.blueBalls, rule.blueMax, rule.blueCount),
    summary: String(item.summary || ''),
    detail: String(item.detail || ''),
  }
}

function pickProfile(p) {
  const out = {}
  for (const k of ['name', 'gender', 'birth', 'lotteryType', 'divinationSystem']) if (p[k] !== undefined) out[k] = p[k]
  return out
}

function constellationOf(month, day) {
  const edges = [20, 19, 21, 20, 21, 22, 23, 23, 23, 24, 23, 22]
  const names = ['摩羯座', '水瓶座', '双鱼座', '白羊座', '金牛座', '双子座', '巨蟹座', '狮子座', '处女座', '天秤座', '天蝎座', '射手座', '摩羯座']
  return day < edges[month - 1] ? names[month - 1] : names[month]
}

export { STATUS_CN, TYPE_NAME }
