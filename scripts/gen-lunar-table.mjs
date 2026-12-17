/**
 * 生成农历数据表（1900–2100）—— **只在需要重建表时跑，产物已内联进 shared/core.js**。
 *
 * 为什么不直接依赖 lunar-javascript：
 *   · 插件必须「零依赖、纯本地」（方案 P1），不能带 node_modules；
 *   · 它整包 436KB，而这里只需要「农历月日 + 日干支」这一件事。
 * 所以用它生成一张 200 行的紧凑表（每年 3 个数），再在 core.js 里写 60 行换算。
 *
 * 用法（默认从 backend/node_modules 解析 lunar-javascript）：
 *   node scripts/gen-lunar-table.mjs
 *   LUNAR_PKG=/path/to/lunar-javascript node scripts/gen-lunar-table.mjs
 *
 * 输出：可直接粘进 core.js 的 LUNAR_TABLE，以及日干支偏移量（LUNAR_DAY_OFFSET）。
 */
import { createRequire } from 'node:module'
import { existsSync } from 'node:fs'
import { join } from 'node:path'

const require = createRequire(import.meta.url)
const candidates = [
  process.env.LUNAR_PKG,
  join(process.cwd(), 'node_modules', 'lunar-javascript'),
  join(process.cwd(), '..', 'backend', 'node_modules', 'lunar-javascript'),
].filter(Boolean)

const pkgDir = candidates.find((p) => existsSync(p))
if (!pkgDir) {
  console.error('找不到 lunar-javascript：设置 LUNAR_PKG 指向包目录')
  process.exit(1)
}
const { Lunar } = require(pkgDir)

const FROM = 1900
const TO = 2100
const DAY = 86400000
const pad2 = (n) => String(n).padStart(2, '0')
const at = (y, m, d) => new Date(y, m - 1, d)

/** 某公历年里正月初一的日期 */
function newYearDate(year) {
  for (let m = 1; m <= 3; m++) {
    for (let d = 1; d <= 31; d++) {
      const lunar = Lunar.fromDate(at(year, m, d))
      if (lunar.getMonth() === 1 && lunar.getDay() === 1) return at(year, m, d)
    }
  }
  throw new Error(`${year} 找不到正月初一`)
}

const rows = []
for (let y = FROM; y <= TO; y++) {
  const ny = newYearDate(y)
  const nextNy = newYearDate(y + 1)
  const nyOffset = Math.round((ny - at(y, 1, 1)) / DAY)

  /* 逐日走完整个农历年，按「农历月」分组，组内天数就是月长。
     ★ 必须按日历日推进（setDate），不能 `t += 86400000`：
       中国 1940 年代实行过夏令时，按毫秒加一天会跨过时区跳变而多算/少算一天。 */
  const order = []
  const lens = new Map()
  for (let cur = new Date(ny.getTime()); cur < nextNy; cur.setDate(cur.getDate() + 1)) {
    const lunar = Lunar.fromDate(cur)
    const key = lunar.getMonth() // 闰月为负数
    if (!lens.has(key)) {
      lens.set(key, 0)
      order.push(key)
    }
    lens.set(key, lens.get(key) + 1)
  }

  const leapKey = order.find((k) => k < 0)
  const leap = leapKey ? Math.abs(leapKey) : 0
  let bits = 0
  order.forEach((k, i) => {
    if (lens.get(k) === 30) bits |= 1 << i
  })
  rows.push({ year: y, ny: nyOffset, leap, bits, count: order.length })
}

/* 日干支偏移：JDN + offset ≡ 干支序号（甲子 = 0） */
function jdn(y, m, d) {
  const a = Math.floor((14 - m) / 12)
  const yy = y + 4800 - a
  const mm = m + 12 * a - 3
  return d + Math.floor((153 * mm + 2) / 5) + 365 * yy + Math.floor(yy / 4) - Math.floor(yy / 100) + Math.floor(yy / 400) - 32045
}
const GAN = '甲乙丙丁戊己庚辛壬癸'
const ZHI = '子丑寅卯辰巳午未申酉戌亥'
function ganzhiIndex(name) {
  const g = GAN.indexOf(name[0])
  const z = ZHI.indexOf(name[1])
  for (let i = 0; i < 60; i++) if (i % 10 === g && i % 12 === z) return i
  return -1
}
const probe = at(2026, 12, 11)
const libIdx = ganzhiIndex(Lunar.fromDate(probe).getDayInGanZhi())
const offset = ((libIdx - jdn(2026, 12, 11)) % 60 + 60) % 60

console.log(`/* 抽样自检：${rows.map((r) => `${r.year}(ny=${r.ny},leap=${r.leap},n=${r.count})`).filter((_, i) => [0, 49, 100, 126, 127, 200].includes(i)).join(' ')} */`)
console.log(`const LUNAR_DAY_OFFSET = ${offset}   // JDN + offset ≡ 干支序号（甲子=0）；2026-12-11 = ${Lunar.fromDate(probe).getDayInGanZhi()}`)
console.log('/* [正月初一距当年 1/1 的天数, 闰月(0=无), 月长位图(bit i = 第 i 个农历月为 30 天)] */')
console.log('const LUNAR_TABLE = [')
for (let i = 0; i < rows.length; i += 6) {
  console.log('  ' + rows.slice(i, i + 6).map((r) => `[${r.ny},${r.leap},${r.bits}]`).join(', ') + ',')
}
console.log(']')
