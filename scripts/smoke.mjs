/**
 * 离线冒烟：不装进 DSH 也能验证「校验 → 落库 → 派生态」这条链路。
 * 用法：node scripts/smoke.mjs
 */
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { Store } from '../lib/store.js'
import { GoodluckService } from '../lib/service.js'

const dir = mkdtempSync(join(tmpdir(), 'goodluck-smoke-'))
const store = new Store(dir)
const service = new GoodluckService(store)
const C = globalThis.GL_CORE

const ok = (label, cond) => {
  console.log(`${cond ? 'PASS' : 'FAIL'}  ${label}`)
  if (!cond) process.exitCode = 1
}

try {
  // 1. 空库
  const fresh = service.snapshot()
  ok('空库 snapshot', fresh.tickets.length === 0 && fresh.draws && fresh.status.ssq.period)

  // 2. 期号推算：2026-12-03（周四）落在双色球开奖日，期号由锚点 + 开奖日增量算出
  const period = C.issueOfDate('ssq', '2026-12-03')
  ok(`期号推算 2026-12-03 → ${period}`, /^2026\d{3}$/.test(period))

  // 3. 手工录票（5 位写法，应归一化为 7 位）
  const shortPeriod = period.slice(2)
  const ticket = service.saveTicket({
    lotteryType: 'ssq',
    period: shortPeriod,
    drawDate: '2026-12-03',
    bets: [{ red: ['02', '09', '14', '21', '27', '31'], blue: ['09'], mult: 1 }],
    source: 'manual',
  })
  ok(`5 位期号 ${shortPeriod} 归一化 → ${ticket.period}`, ticket.period === period)
  ok('金额 = 200 分', ticket.totalAmountCent === 200)
  ok('票已入库', service.snapshot().tickets.length === 1)

  // 4. 期号与开奖日不符 → 拒收
  try {
    service.saveTicket({ lotteryType: 'ssq', period: '2026113', drawDate: '2026-12-03', bets: [{ red: ['01','02','03','04','05','06'], blue: ['01'] }] })
    ok('期号/开奖日不一致应被拒收', false)
  } catch (err) {
    ok(`期号/开奖日不一致被拒收：${err.message}`, true)
  }

  // 5. 号码不合法 → 拒收
  try {
    service.saveTicket({ lotteryType: 'ssq', period, drawDate: '2026-12-03', bets: [{ red: ['01','02','03','04','05'], blue: ['01'] }] })
    ok('红球不足应被拒收', false)
  } catch (err) {
    ok(`红球不足被拒收：${err.message}`, true)
  }

  // 6. 写开奖 → 自动结算（1 红 1 蓝 = 六等奖 ¥5）
  const { settled } = service.upsertDraw({
    lotteryType: 'ssq',
    period,
    drawDate: '2026-12-03',
    redBalls: ['05', '08', '12', '19', '27', '31'],
    blueBalls: ['09'],
    prizePoolCent: 1280000000,
    confidence: 'multi',
  })
  ok(`结算 1 张票：${settled[0]?.status} ${settled[0]?.prizeLevel} ¥${(settled[0]?.winAmountCent || 0) / 100}`,
    settled.length === 1 && settled[0].status === 'won' && settled[0].winAmountCent === 500)

  // 7. 派生视图
  const view = service.ticketViews()[0]
  ok(`ticketViews 状态=${view.status} 中奖=${view.winAmountCent} 截止=${view.deadlineDate}`,
    view.status === 'won' && view.winAmountCent === 500 && view.deadlineDate === '2027-02-01')

  // 8. 兑奖幂等
  service.markRedeemed(ticket.id)
  service.markRedeemed(ticket.id)
  ok('兑奖后状态 = redeemed', service.ticketViews()[0].status === 'redeemed')

  // 9. 草稿 → 确认
  const dltPeriod = C.issueOfDate('dlt', '2026-12-05')
  const draft = service.stageDraft({
    lotteryType: 'dlt', period: dltPeriod, drawDate: '2026-12-05',
    bets: [{ red: ['05', '12', '19', '26', '33'], blue: ['04', '09'], mult: 2 }],
    batchId: 'smoke-1',
  })
  ok(`草稿金额 = 400 分（2 倍）`, draft.payload.totalAmountCent === 400)
  const confirmed = service.confirmDraft(draft.id)
  ok('确认草稿后入库且草稿清空', service.snapshot().tickets.length === 2 && service.snapshot().drafts.length === 0)

  // 10. 统计与概览
  const stats = service.monthStats('2026-12')
  ok(`12 月统计：${stats.purchasedPeriods} 期 / ¥${stats.totalSpent / 100} / 中奖 ${stats.winCount} 次`,
    stats.purchasedPeriods === 2 && stats.totalSpent === 600 && stats.winCount === 1)
  const overview = service.overview()
  ok(`overview：票 ${overview.tickets} / 待兑 ${overview.pendingRedeem}`, overview.tickets === 2)

  // 11. 导入幂等
  const bundle = { tickets: [{ externalId: 'c-1', lotteryType: 'ssq', period, drawDate: '2026-12-03', bets: [{ red: ['01','02','03','04','05','06'], blue: ['01'], mult: 1 }] }] }
  const r1 = service.importBundle(bundle, 'merge')
  const r2 = service.importBundle(bundle, 'merge')
  ok(`导入：首次 ${r1.tickets} 张，重复 ${r2.skipped} 张跳过`, r1.tickets === 1 && r2.skipped === 1)

  // 12. 导出
  const exported = service.exportBundle()
  ok(`导出 ${exported.tickets.length} 张票 / ${exported.draws.length} 期开奖`, exported.tickets.length === 3 && exported.draws.length === 1)

  // 13. 重启后读回
  const store2 = new Store(dir)
  const service2 = new GoodluckService(store2)
  ok('重启后数据仍在', service2.snapshot().tickets.length === 3)
} finally {
  rmSync(dir, { recursive: true, force: true })
}
