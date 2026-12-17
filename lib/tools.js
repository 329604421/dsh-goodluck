/**
 * 好运夹 goodluck+ —— 6 个模型可见工具。
 *
 * 用普通对象注册（与已安装的 dsh-agent-todo 同款，不需要导入 @deepseek-ai/dsh-tools）：
 *   { name, description, parameters: <JSON Schema>, output: { schema, render }, execute }
 *
 * 纪律：页面与工具调同一个 service 方法；错误必须是可执行的中文原因。
 */
const RESULT_SCHEMA = { type: 'object', additionalProperties: true }

const render = (_args, value) => [{ type: 'text', text: JSON.stringify(value, null, 2) }]

const BET_SCHEMA = {
  type: 'object',
  additionalProperties: false,
  properties: {
    red: { type: 'array', items: { type: 'string' }, description: '红球/前区，两位字符串，如 "05"' },
    blue: { type: 'array', items: { type: 'string' }, description: '蓝球/后区，两位字符串' },
    mult: { type: 'integer', minimum: 1, description: '该注倍数，默认 1' },
  },
  required: ['red', 'blue'],
}

const TICKET_INPUT = {
  lotteryType: { type: 'string', enum: ['ssq', 'dlt'], description: '彩种：ssq 双色球 / dlt 大乐透' },
  period: { type: 'string', description: '期号（5 位或 7 位均可，内部归一化为 7 位）' },
  drawDate: { type: 'string', description: '票面开奖日 YYYY-MM-DD，必须是该彩种开奖日' },
  bets: { type: 'array', items: BET_SCHEMA, description: '注列表' },
  multiplier: { type: 'integer', minimum: 1, description: '整体倍数（每注倍数以 bets[].mult 为准）' },
  totalAmountCent: { type: 'integer', description: '可选：总金额（分）。传了就必须等于 注数×200×倍数，否则拒收' },
}

/**
 * @param {import('@deepseek-ai/cordis').Context} ctx
 * @param {import('./service.js').GoodluckService} service
 */
export function registerTools(ctx, service) {
  const disposers = []

  disposers.push(
    ctx.tools.register({
      name: 'lottery_record',
      description:
        '好运夹购彩记录工具。用于把彩票号码写进本机台账、查询/删除票据、标记兑奖。'
        + '\n\n用法约定：'
        + '\n- 拍照识别后**必须先 stage**（生成草稿），由用户在「录入」页核对后再 confirm_draft；只有用户明确说“直接保存”时才用 save_ticket。'
        + '\n- 号码一律两位字符串（"05"），红球个数分别为 双色球 6 / 大乐透 5，蓝球 1 / 2。'
        + '\n- 期号可以是 5 位（26096）或 7 位（2026096），内部会归一化；期号必须与开奖日自洽，否则会被拒收。'
        + '\n- 失败会返回具体原因（例如“注 1：红球需 6 个，当前 5 个”），请据此修正后重试。',
      parameters: {
        type: 'object',
        additionalProperties: false,
        properties: {
          action: {
            type: 'string',
            enum: ['stage', 'confirm_draft', 'save_ticket', 'list_tickets', 'get_ticket', 'delete_ticket', 'mark_redeemed'],
            description: '要执行的操作',
          },
          ...TICKET_INPUT,
          source: { type: 'string', enum: ['photo', 'manual'], description: 'save_ticket 时的来源，默认 manual' },
          draftId: { type: 'string', description: 'confirm_draft 时可指定草稿 id；省略则取最近一条草稿' },
          id: { type: 'string', description: 'get_ticket / delete_ticket / mark_redeemed 的票据 id' },
          status: { type: 'string', enum: ['pending', 'not_win', 'won', 'redeemed'], description: 'list_tickets 的状态筛选' },
          month: { type: 'string', description: 'list_tickets 的月份筛选，YYYY-MM（按开奖日落月）' },
          batchId: { type: 'string', description: 'stage 时用于去重的批次 id，形如 20261204-2231-intake' },
          confidenceNote: { type: 'string', description: 'stage 时给用户看的识别备注（例如「期号区域反光，按下一开奖日推算」）' },
          limit: { type: 'integer', minimum: 1, maximum: 100, description: 'list_tickets 返回条数上限，默认 20' },
        },
        required: ['action'],
      },
      output: { schema: RESULT_SCHEMA, render },
      async execute(args) {
        const input = args && typeof args === 'object' ? args : {}
        switch (input.action) {
          case 'stage': {
            const draft = service.stageDraft({
              lotteryType: input.lotteryType,
              period: input.period,
              drawDate: input.drawDate,
              bets: input.bets,
              multiplier: input.multiplier,
              totalAmountCent: input.totalAmountCent,
              batchId: input.batchId,
              confidenceNote: input.confidenceNote,
            })
            return {
              ok: true,
              draft,
              hint: '草稿已生成，请在「好运夹 → 录入」页核对并保存；用户说“直接保存”时才调 confirm_draft。',
            }
          }
          case 'confirm_draft':
            return { ok: true, ticket: service.confirmDraft(input.draftId) }
          case 'save_ticket':
            return {
              ok: true,
              ticket: service.saveTicket({
                lotteryType: input.lotteryType,
                period: input.period,
                drawDate: input.drawDate,
                bets: input.bets,
                multiplier: input.multiplier,
                totalAmountCent: input.totalAmountCent,
                source: input.source || 'manual',
              }),
            }
          case 'list_tickets':
            return { ok: true, tickets: service.ticketViews({ status: input.status, lotteryType: input.lotteryType, month: input.month, limit: input.limit }) }
          case 'get_ticket':
            return { ok: true, ticket: service.ticketViews({ id: input.id })[0] || null }
          case 'delete_ticket':
            return service.deleteTicket(input.id)
          case 'mark_redeemed':
            return service.markRedeemed(input.id)
          default:
            throw new Error(`未知 action：${input.action}`)
        }
      },
    }),
  )

  disposers.push(
    ctx.tools.register({
      name: 'lottery_draw',
      description:
        '好运夹开奖工具。用于查询当前期与开奖记录，或在**已取得可信来源**后写入一期开奖。'
        + '\n\n硬性要求：'
        + '\n- 只在 ≥2 个独立来源号码一致（或用户明确接受单一来源）时才 upsert；不要把预测号、开机号、试机号写进来。'
        + '\n- 双色球期号用 7 位（2026114），大乐透官方写法是 5 位（26114），写入时两种都接受。'
        + '\n- 开奖日必须是该彩种开奖日且不在休市期，否则会被拒收。'
        + '\n- upsert 会自动结算本地该期所有票并返回 settled 摘要，不需要另外调用结算。'
        + '\n- 返回里的 poolTierKnown=false 表示大乐透奖池档位未知（按基础档算），回复用户时要如实说明，不要装作算准了。',
      parameters: {
        type: 'object',
        additionalProperties: false,
        properties: {
          action: { type: 'string', enum: ['upsert', 'list', 'status', 'pending', 'calendar', 'set_calendar'], description: '要执行的操作；calendar 读休市日历，set_calendar 写入（每年春节前必须更新）' },
          lotteryType: { type: 'string', enum: ['ssq', 'dlt'], description: '彩种' },
          period: { type: 'string', description: '期号' },
          drawDate: { type: 'string', description: '开奖日 YYYY-MM-DD' },
          redBalls: { type: 'array', items: { type: 'string' }, description: '红球/前区' },
          blueBalls: { type: 'array', items: { type: 'string' }, description: '蓝球/后区' },
          marketClosed: {
            type: 'array',
            description: 'set_calendar：休市区间（整份替换，不是追加）。从官方公告读到的完整区间都要给上，漏一段就会多算开奖日。',
            items: {
              type: 'object',
              additionalProperties: false,
              properties: {
                from: { type: 'string', description: 'YYYY-MM-DD' },
                to: { type: 'string', description: 'YYYY-MM-DD' },
                label: { type: 'string', description: '例如「2027 春节休市」' },
              },
              required: ['from', 'to'],
            },
          },
          anchors: {
            type: 'object',
            description: 'set_calendar：期号锚点（可省略，省略则保持原值）。用于自检「年份+年内第 N 个开奖日」是否与官方一致。',
            additionalProperties: false,
            properties: {
              ssq: { type: 'object', additionalProperties: false, properties: { date: { type: 'string' }, issue: { type: 'string' } }, required: ['date', 'issue'] },
              dlt: { type: 'object', additionalProperties: false, properties: { date: { type: 'string' }, issue: { type: 'string' } }, required: ['date', 'issue'] },
            },
          },
          prizePoolCent: { type: 'integer', description: '公告里的“下期一等奖奖池累计金额”（分）' },
          poolBeforeCent: { type: 'integer', description: '摇奖前奖池（分），决定大乐透固定奖档位（≥8 亿 → 高奖池）。省略时工具会自动取上一期公告的「下期奖池」，仍取不到才按基础档算并在结果里标注 poolTierKnown=false' },
          sourceUrl: { type: 'string', description: '来源链接' },
          sourceTitle: { type: 'string', description: '来源标题' },
          confidence: { type: 'string', enum: ['multi', 'single'], description: 'multi = ≥2 源一致；single = 仅单一来源' },
          limit: { type: 'integer', minimum: 1, maximum: 100, description: 'list 返回条数，默认 12（给了 from/to 时忽略）' },
          from: { type: 'string', description: 'list：起始开奖日 YYYY-MM-DD（含）' },
          to: { type: 'string', description: 'list：结束开奖日 YYYY-MM-DD（含）' },
        },
        required: ['action'],
      },
      output: { schema: RESULT_SCHEMA, render },
      async execute(args) {
        const input = args && typeof args === 'object' ? args : {}
        switch (input.action) {
          case 'upsert':
            return { ok: true, ...service.upsertDraw(input) }
          case 'list':
            return {
              ok: true,
              draws: service.listDraws({
                lotteryType: input.lotteryType,
                from: input.from,
                to: input.to,
                limit: input.limit,
              }),
            }
          case 'status':
            return { ok: true, status: service.snapshot().status }
          case 'pending':
            return { ok: true, pending: service.pendingPeriods() }
          case 'calendar':
            return { ok: true, calendar: service.marketCalendar() }
          case 'set_calendar':
            return { ok: true, calendar: service.setMarketCalendar({ marketClosed: input.marketClosed, anchors: input.anchors }) }
          default:
            throw new Error(`未知 action：${input.action}`)
        }
      },
    }),
  )

  disposers.push(
    ctx.tools.register({
      name: 'lottery_stats',
      description:
        '好运夹统计工具。month 返回某月购彩统计（默认本月，含可切换月份列表）；calendar 返回 54 周日历所需的按日金额/开奖数据；overview 返回概览页一次性的汇总。',
      parameters: {
        type: 'object',
        additionalProperties: false,
        properties: {
          action: { type: 'string', enum: ['month', 'calendar', 'overview'], description: '要执行的操作' },
          month: { type: 'string', description: "YYYY-MM，仅 month 用；省略为当前月" },
          weeks: { type: 'integer', minimum: 4, maximum: 60, description: 'calendar 的周数，默认 54' },
        },
        required: ['action'],
      },
      output: { schema: RESULT_SCHEMA, render },
      async execute(args) {
        const input = args && typeof args === 'object' ? args : {}
        switch (input.action) {
          case 'month':
            return { ok: true, stats: service.monthStats(input.month) }
          case 'calendar':
            return { ok: true, calendar: service.calendarData(input.weeks || 54) }
          case 'overview':
            return { ok: true, overview: service.overview() }
          default:
            throw new Error(`未知 action：${input.action}`)
        }
      },
    }),
  )

  disposers.push(
    ctx.tools.register({
      name: 'lottery_profile',
      description:
        '好运夹配置与推荐工具。get 读取用户信息（姓名/性别/生日/彩种/推演体系）与今日农历'
        + '（农历月日、年干支、日干支、生肖、星座，均由 Host 本地算好，直接用不要另算）；save 修改；'
        + 'save_recommendation 保存 2 体系 × 2 彩种的推演号码（内部会做号码合法化：越界剔除、去重、不足补齐）。'
        + '\n注意：推荐仅供娱乐，必须原样返回免责声明，不得暗示提高中奖概率。',
      parameters: {
        type: 'object',
        additionalProperties: false,
        properties: {
          action: { type: 'string', enum: ['get', 'save', 'save_recommendation', 'list_recommendations'], description: '要执行的操作' },
          name: { type: 'string', description: '姓名' },
          gender: { type: 'string', enum: ['male', 'female'], description: '性别' },
          birth: { type: 'string', description: '生日 YYYY-MM-DD' },
          lotteryType: { type: 'string', enum: ['ssq', 'dlt'], description: '默认彩种' },
          divinationSystem: { type: 'string', enum: ['astrology', 'iching'], description: '默认推演体系' },
          list: {
            type: 'array',
            description: 'save_recommendation 的推荐列表（通常 4 条：2 体系 × 2 彩种）',
            items: {
              type: 'object',
              additionalProperties: false,
              properties: {
                lotteryType: { type: 'string', enum: ['ssq', 'dlt'] },
                system: { type: 'string', enum: ['astrology', 'iching'] },
                redBalls: { type: 'array', items: { type: 'string' } },
                blueBalls: { type: 'array', items: { type: 'string' } },
                summary: { type: 'string', description: '≤80 字推演结论' },
                detail: { type: 'string', description: '完整推演原文' },
              },
              required: ['lotteryType', 'system', 'redBalls', 'blueBalls', 'summary'],
            },
          },
        },
        required: ['action'],
      },
      output: { schema: RESULT_SCHEMA, render },
      async execute(args) {
        const input = args && typeof args === 'object' ? args : {}
        switch (input.action) {
          case 'get':
            return { ok: true, profile: service.snapshot().profile, lunar: service.snapshot().lunar }
          case 'save':
            return { ok: true, profile: service.saveProfile(input) }
          case 'save_recommendation':
            return { ok: true, ...service.saveRecommendations(input.list || []) }
          case 'list_recommendations':
            return { ok: true, recommendations: service.snapshot().recommendations }
          default:
            throw new Error(`未知 action：${input.action}`)
        }
      },
    }),
  )

  disposers.push(
    ctx.tools.register({
      name: 'lottery_import',
      description:
        '好运夹云端迁移工具：把从小程序后台导出的 goodluck-export-*.json 迁移进本地库，或读取上一次迁移的对账报告。'
        + '\n\n什么时候用：用户说「把导出的 json 导进来」「迁移小程序的旧数据」「上次迁移导了多少」。'
        + '\n什么时候不要用：日常录入彩票（用 lottery_record）、写开奖（用 lottery_draw）。这个工具只做整包迁移。'
        + '\n\n行为约定：'
        + '\n- 逐条复核：期号归一化 7 位、号码按彩种规则复算、金额用「注数 × 200 分 × 倍数」重算；**与文件不一致整张票拒收并给出原因，绝不静默改钱**。'
        + '\n- 幂等：externalId 或「彩种+期号+号码组合」已存在就跳过（mode=merge）；mode=replace 会先清空票与开奖再导。'
        + '\n- 开奖导入后重跑兑奖计算，不信云端的状态字段；导入文件带 calendar 时会一并恢复休市日历。'
        + '\n- 返回 report：tickets / skipped / rejected[] / draws / recommendations / totalWinCent。回复用户时把拒收原因讲清楚。',
      parameters: {
        type: 'object',
        additionalProperties: false,
        properties: {
          action: { type: 'string', enum: ['import', 'report'], description: 'import 执行迁移；report 读上一次对账报告与当前总量' },
          bundle: {
            type: 'object',
            additionalProperties: true,
            description: 'import：导出文件的完整 JSON 内容（不要传路径字符串，路径要先读成 JSON）',
          },
          mode: { type: 'string', enum: ['merge', 'replace'], description: 'import 的模式，默认 merge（保留本地已有数据）' },
        },
        required: ['action'],
      },
      output: { schema: RESULT_SCHEMA, render },
      async execute(args) {
        const input = args && typeof args === 'object' ? args : {}
        switch (input.action) {
          case 'import': {
            const report = service.importBundle(input.bundle, input.mode === 'replace' ? 'replace' : 'merge')
            return {
              ok: true,
              report,
              hint: report.rejected.length
                ? `有 ${report.rejected.length} 条被拒收，逐条看 rejected[].reason 再决定是否让用户修正原始数据`
                : '全部通过复核，已按本地开奖重算中奖状态',
            }
          }
          case 'report':
            return { ok: true, ...service.importReport() }
          default:
            throw new Error(`未知 action：${input.action}`)
        }
      },
    }),
  )

  disposers.push(
    ctx.tools.register({
      name: 'lottery_automation',
      description:
        '好运夹每日自动更新工具：查看 / 确保 / 关闭 DSH 的每日开奖自动更新任务。'
        + '\n\n约定：'
        + '\n- 任务是宿主 DSH 的 Schedule 任务，标题「好运夹 · 每日开奖更新」，每天 09:30 自动运行 /lottery-draw-sync。'
        + '\n- 同步完开奖后（即使这期没有待同步的期）默认调 action:"ensure"：已存在且有效就原样保留，没有 / 被删 / 被暂停才重建；不会重复创建。'
        + '\n- 返回 created=true 表示这次新建或重建了任务；回复用户时如实说明「已在 DSH 创建每日 09:30 自动更新任务」。'
        + '\n- 只有用户明确要求关闭自动更新时才用 action:"disable"。',
      parameters: {
        type: 'object',
        additionalProperties: false,
        properties: {
          action: { type: 'string', enum: ['status', 'ensure', 'disable'], description: 'status 只读状态；ensure 确保每日任务存在；disable 关闭并删除宿主任务' },
          time: { type: 'string', description: 'ensure 时的每日执行时间 HH:MM；省略则沿用已保存时间（默认 09:30）' },
        },
        required: ['action'],
      },
      output: { schema: RESULT_SCHEMA, render },
      async execute(args) {
        const input = args && typeof args === 'object' ? args : {}
        switch (input.action) {
          case 'status':
            return { ok: true, ...(await service.automationStatus()) }
          case 'ensure': {
            const res = await service.ensureAutomation(input.time)
            return {
              ok: true,
              ...res,
              hint: res.created
                ? `已在 DSH 新建每日 ${res.time} 自动更新任务「${res.title}」${res.nextRunAt ? `，下次执行 ${res.nextRunAt}` : ''}`
                : `每日 ${res.time} 自动更新任务「${res.title}」已存在且有效，无需重建`,
            }
          }
          case 'disable': {
            const cur = service.automation()
            const next = await service.setAutomation(false, cur.time || '09:30')
            return { ok: true, ...next, hint: '已关闭每日自动更新并删除 DSH 里的对应任务' }
          }
          default:
            throw new Error(`未知 action：${input.action}`)
        }
      },
    }),
  )

  return () => {
    for (const dispose of disposers) {
      try {
        dispose()
      } catch {
        /* 已卸载 */
      }
    }
  }
}
