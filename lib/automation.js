/**
 * 每日自动更新 —— 把「09:30 更新开奖」这张任务单交给宿主 Schedule。
 *
 * 为什么是 09:30：桌面用户晚上常关机，21:15 / 21:25 开奖后当天抓取必然大量错过；
 * 次日上午官方公告已固化，抓取成功率更高。DSH 没开机时任务不执行，
 * 但下次启动会补发「最近一次错过的执行」（宿主的既有语义），所以不会整天丢掉。
 *
 * ★ 2026-12-16 对齐真实 DSH Schedule（@deepseek-ai/dsh-schedule）契约 —— 之前有三处形状不对，
 *   真机上建任务会直接抛 invalid_rule，所以「自动化任务」永远建不出来：
 *   ① timing 必须是恰好两项 `{ kind: 'daily', daily: { time, time_zone } }`，time 不能摊在顶层；
 *   ② daily.time 必须是 `HH:mm:ss`（带秒），传 "09:30" 会被拒收；
 *   ③ view() 查到返回 {...record, status, target}（scheduledAt 在顶层），
 *      查不到返回 `{ id, code: 'schedule_not_found' }` —— 不能把这种结果当成功。
 */
const TITLE = '好运夹 · 每日开奖更新'

export const DELIVERY_PROMPT = [
  '使用 skill 工具加载 lottery-draw-sync，然后更新最近一期开奖并结算待开奖彩票：',
  '1) 先调 lottery_stats（action=overview）看有没有已过开奖日但未同步的期；',
  '2) 按技能正文的规则查官方公告，≥2 个来源一致才写入；',
  '3) 调 lottery_draw（action=upsert）写入，工具会返回结算摘要；',
  '4) 若今天不是开奖日或处于休市期，直接结束，不要发多余搜索。',
].join('\n')

/** 'HH:mm' → 'HH:mm:ss'（Schedule 的 daily.time 硬性要求带秒）。 */
function withSeconds(time) {
  const s = String(time || '09:30').trim()
  return /^\d{2}:\d{2}$/.test(s) ? `${s}:00` : s
}

export class Automation {
  constructor(ctx, timeZone = 'Asia/Shanghai') {
    this.ctx = ctx
    this.timeZone = timeZone
  }

  get available() {
    return typeof this.ctx.schedule?.create === 'function'
  }

  /** 建（或重建）每日任务，返回 scheduleId。 */
  async ensure(time, title = TITLE) {
    if (!this.available) throw new Error('当前 DSH 组合没有 schedule 服务，无法创建自动任务')
    const created = await this.ctx.schedule.create({
      title,
      prompt: DELIVERY_PROMPT,
      timing: { kind: 'daily', daily: { time: withSeconds(time), time_zone: this.timeZone } },
      target: { kind: 'new_once', create: {} },
    })
    return created?.id ?? created?.task?.id ?? null
  }

  /** 删除任务（幂等：id 不存在时吞掉）。 */
  async remove(id) {
    if (!this.available || !id) return
    try {
      await this.ctx.schedule.edit({ id, action: 'delete' })
    } catch {
      /* 已被用户删掉或已过期：不影响关闭开关 */
    }
  }

  /**
   * 列出宿主自动化任务清单（DSH `schedule.list` 返回 `{ items, total, ... }`）。
   * 用途：确认每日更新任务是否还真的在 DSH 自动化列表里 —— 用户可能在那边删了/暂停，
   * 或任务不是本插件建的那条 id。服务不可用 / 调用失败返回 null（调用方退回 view）。
   */
  async list() {
    if (typeof this.ctx.schedule?.list !== 'function') return null
    try {
      const all = []
      let offset = 0
      for (let page = 0; page < 10; page++) {
        const res = await this.ctx.schedule.list({ limit: 100, offset })
        const items = Array.isArray(res?.items) ? res.items : Array.isArray(res) ? res : []
        all.push(...items)
        const total = typeof res?.total === 'number' ? res.total : all.length
        if (!items.length || all.length >= total) break
        offset += items.length
      }
      return all
    } catch {
      return null
    }
  }

  /** 读任务（给设置页显示下次执行时间；已被删返回 null）。 */
  async view(id) {
    if (!this.available || !id) return null
    try {
      const res = await this.ctx.schedule.view({ id })
      /* 真实 Schedule 查不到返回 { id, code:'schedule_not_found' }（truthy），
         若直接返回它，automationStatus 会把「被用户删掉」显示成一切正常。 */
      if (!res || res.code === 'schedule_not_found') return null
      return res
    } catch {
      return null
    }
  }
}
