/**
 * 期号 / 休市 / 奖级 的离线判据（纯函数，不碰宿主、不发请求）。
 * 用法：node scripts/check-issue-calendar.mjs
 *
 * 为什么单独一份：期号算错是这套业务里唯一「静默且不可逆」的错误
 * （2026-10-07 事故：漏扣休市日 → 期号领先 → 未开奖先结算）。
 * 跨年重置也是同一类：2027-01-05 若算成 2026 的延续，录入与开奖同步会全线对不上。
 */
import '../shared/core.js'

const C = globalThis.GL_CORE
let pass = 0
let fail = 0
const ok = (label, cond, detail = '') => {
  if (cond) pass++
  else fail++
  console.log(`${cond ? 'PASS' : 'FAIL'}  ${label}${detail ? '  — ' + detail : ''}`)
}

/* ── 1. 官方锚点自检：年内序数必须复现官方期号 ───────────────────────── */
for (const type of ['ssq', 'dlt']) {
  const s = C.issueAnchorStatus(type)
  ok(`锚点自检 ${type} ${s.date} → ${s.expected}`, s.ok, `实际 ${s.actual}`)
}

/* ── 2. 年内序数口径 ─────────────────────────────────────────────────── */
ok('双色球 2026 首期 = 2026001', C.issueOfDate('ssq', '2026-01-01') === '2026001', C.issueOfDate('ssq', '2026-01-01'))
ok('大乐透 2026 首期落在 01-03（周六）= 2026001', C.issueOfDate('dlt', '2026-01-03') === '2026001', C.issueOfDate('dlt', '2026-01-03'))
ok('2026-12-03（周四，双色球）= 2026139', C.issueOfDate('ssq', '2026-12-03') === '2026139', C.issueOfDate('ssq', '2026-12-03'))

/* ── 3. 跨年必须重置（本次修复的核心） ───────────────────────────────── */
ok('2027-01-05（周二，双色球）= 2027002', C.issueOfDate('ssq', '2027-01-05') === '2027002', C.issueOfDate('ssq', '2027-01-05'))
ok('2027-01-03（周日，双色球）= 2027001', C.issueOfDate('ssq', '2027-01-03') === '2027001', C.issueOfDate('ssq', '2027-01-03'))
ok('2027-01-04（周一，大乐透）= 2027002', C.issueOfDate('dlt', '2027-01-04') === '2027002', C.issueOfDate('dlt', '2027-01-04'))
ok('2027 年期号前缀是 2027 而不是 2026', String(C.issueOfDate('ssq', '2027-01-05')).startsWith('2027'))
ok('跨年不连续：2026 末期与 2027 首期序号都从 1 重来',
  Number(C.issueOfDate('ssq', '2026-12-31').slice(4)) > 100 && Number(C.issueOfDate('ssq', '2027-01-03').slice(4)) === 1,
  `${C.issueOfDate('ssq', '2026-12-31')} → ${C.issueOfDate('ssq', '2027-01-03')}`)

/* ── 4. 非开奖日一律 null ────────────────────────────────────────────── */
ok('周五两彩种都不开奖', C.issueOfDate('ssq', '2026-12-04') === null && C.issueOfDate('dlt', '2026-12-04') === null)
ok('双色球不在一/三/六开奖', C.issueOfDate('ssq', '2026-12-05') === null, C.issueOfDate('ssq', '2026-12-05'))
ok('大乐透不在二/四/日开奖', C.issueOfDate('dlt', '2026-12-03') === null, C.issueOfDate('dlt', '2026-12-03'))

/* ── 5. 休市日不算开奖日（漏扣 = 期号领先） ─────────────────────────── */
ok('2026 春节休市 02-14~02-23 期间不开奖',
  C.issueOfDate('ssq', '2026-02-17') === null && C.issueOfDate('dlt', '2026-02-16') === null)
ok('2026 国庆休市 10-01~10-04 期间不开奖',
  C.issueOfDate('ssq', '2026-10-01') === null && C.issueOfDate('dlt', '2026-10-03') === null)
ok('休市结束后期号接着数（不跳号）',
  Number(C.issueOfDate('ssq', '2026-02-24').slice(2)) === Number(C.issueOfDate('ssq', '2026-02-12').slice(2)) + 1,
  `02-12=${C.issueOfDate('ssq', '2026-02-12')} 02-24=${C.issueOfDate('ssq', '2026-02-24')}`)

/* ── 6. 日历可覆盖（2027 春节要能改，不改就必然过期） ───────────────── */
const before = C.getCalendar()
ok('默认日历来自内置表', before.isDefault === true)
const bad = C.setCalendar({ marketClosed: [{ from: '2027-02-01', to: '2027-01-01' }] })
ok('休市区间起止颠倒被拒收', bad.ok === false && /晚于/.test(bad.errs.join('')), (bad.errs || []).join(';'))
const badDate = C.setCalendar({ marketClosed: [{ from: '2027/02/01', to: '2027-02-06' }] })
ok('休市日期格式不对被拒收', badDate.ok === false)
const applied = C.setCalendar({ marketClosed: [{ from: '2027-02-05', to: '2027-02-11', label: '2027 春节休市' }] })
ok('合法覆盖被接受', applied.ok === true && C.getCalendar().isDefault === false)
ok('覆盖后休市日不再算开奖日', C.issueOfDate('ssq', '2027-02-07') === null, C.issueOfDate('ssq', '2027-02-07'))
ok('覆盖后 2027 期号按新年内序数重算', /^2027\d{3}$/.test(C.issueOfDate('ssq', '2027-02-14') || ''), C.issueOfDate('ssq', '2027-02-14'))
C.setCalendar({ marketClosed: before.marketClosed, anchors: before.anchors })
ok('恢复默认日历', C.getCalendar().isDefault === true)

/* ── 7. 期号归一化（OCR 截断/官方 5 位写法） ─────────────────────────── */
ok('5 位 26139 → 2026139', C.normalizeIssue('26139', 'dlt') === '2026139', C.normalizeIssue('26139', 'dlt'))
ok('7 位原样', C.normalizeIssue('2026139', 'ssq') === '2026139')
ok('带杂字符也能归一化', C.normalizeIssue('第2026139期', 'ssq') === '2026139', C.normalizeIssue('第2026139期', 'ssq'))

/* ── 8. 奖级：双色球固定奖 ───────────────────────────────────────────── */
const j = (type, r, b, tier) => C.judgePrize(type, r, b, tier)
ok('双色球 6+1 一等奖（浮动）', j('ssq', 6, 1).level === '一等奖' && j('ssq', 6, 1).amountCent === 0)
ok('双色球 5+1 三等奖 ¥3000', j('ssq', 5, 1).amountCent === 300000)
ok('双色球 4+1 四等奖 ¥200', j('ssq', 4, 1).amountCent === 20000)
ok('双色球 3+1 五等奖 ¥10', j('ssq', 3, 1).amountCent === 1000)
ok('双色球 0+1 六等奖 ¥5', j('ssq', 0, 1).amountCent === 500)
ok('双色球 2+0 不中奖', j('ssq', 2, 0).level === null)

/* ── 9. 奖级：大乐透 7 档 × 奖池两档 ────────────────────────────────── */
ok('大乐透 5+2 一等奖（浮动）', j('dlt', 5, 2).level === '一等奖' && j('dlt', 5, 2).amountCent === 0)
ok('大乐透 4+2 三等奖 base ¥5000 / high ¥6666',
  j('dlt', 4, 2, 'base').amountCent === 500000 && j('dlt', 4, 2, 'high').amountCent === 666600)
ok('大乐透 2+2 六等奖 base ¥15 / high ¥18',
  j('dlt', 2, 2, 'base').amountCent === 1500 && j('dlt', 2, 2, 'high').amountCent === 1800)
ok('大乐透 0+2 七等奖 base ¥5 / high ¥7',
  j('dlt', 0, 2, 'base').amountCent === 500 && j('dlt', 0, 2, 'high').amountCent === 700)
ok('大乐透 2+0 不中奖', j('dlt', 2, 0).level === null)
ok('奖池阈值 8 亿（分）', C.POOL_HIGH_THRESHOLD_CENT === 80000000000)

/* ── 10. 兑奖：60 天 + ¥1 万渠道线 ──────────────────────────────────── */
const r1 = C.redeemInfo('2026-12-03', 500)
ok('兑奖截止 = 开奖日 + 60 天', r1.deadlineDate === '2027-02-01', r1.deadlineDate)
ok('¥5 走彩票店', r1.channel === 'shop')
ok('¥1 万走彩票中心', C.redeemInfo('2026-12-03', 1000000).channel === 'center')
ok('¥9999.99 仍走彩票店', C.redeemInfo('2026-12-03', 999999).channel === 'shop')

/* ── 11. 热力等级 ───────────────────────────────────────────────────── */
ok('热力 L1 ≤¥4', C.heatLevel(400) === 1 && C.heatLevel(200) === 1)
ok('热力 L2 ≤¥10', C.heatLevel(1000) === 2)
ok('热力 L3 ≤¥30', C.heatLevel(3000) === 3)
ok('热力 L4 >¥30', C.heatLevel(3001) === 4)
ok('未购彩 = 0', C.heatLevel(0) === 0)

console.log('')
console.log(`断言 ${pass}/${pass + fail} 通过`)
process.exit(fail ? 1 : 0)
