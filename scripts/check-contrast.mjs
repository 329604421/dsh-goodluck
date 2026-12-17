/* 令牌对比度自检：node scripts/check-contrast.mjs
 * 逐对检查 tokens.css 浅/深两套里「前景 vs 它真实承载面」的对比度。
 * 阈值：正文/小字 ≥4.5；非文字（描边、大字）≥3。
 */
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const src = readFileSync(join(ROOT, 'client/tokens.css'), 'utf8')

const cut = src.indexOf('\n:root[data-theme="dark"]')
const blocks = { LIGHT: src.slice(0, cut), DARK: src.slice(cut) }

function parse(css) {
  const out = {}
  for (const m of css.matchAll(/(--[a-z0-9-]+)\s*:\s*([^;]+);/g)) {
    const v = m[2].trim()
    if (v.startsWith('#') || v.startsWith('rgb')) out[m[1]] = v
  }
  return out
}
function rgb(v) {
  const s = v.trim()
  if (s[0] === '#') {
    let h = s.slice(1)
    if (h.length === 3) h = [...h].map(c => c + c).join('')
    return [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16))
  }
  const m = /rgba?\(([^)]+)\)/.exec(s)
  return m[1].split(',').slice(0, 3).map(x => Math.round(parseFloat(x)))
}
function lum([r, g, b]) {
  const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4 }
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b)
}
function ratio(a, b) {
  const la = lum(rgb(a)), lb = lum(rgb(b))
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05)
}

/* [前景, 承载面, 最低要求] */
const PAIRS = [
  ['--text-primary', '--surface-card', 4.5],
  ['--text-primary', '--bg-page', 4.5],
  ['--text-secondary', '--surface-card', 4.5],
  ['--text-secondary', '--surface-sunken', 4.5],
  ['--text-muted', '--surface-card', 4.5],
  ['--text-muted', '--surface-sunken', 4.5],
  ['--text-placeholder', '--surface-card', 3],
  ['--action-text', '--action-bg', 4.5],
  ['--selection-text', '--selection-bg', 4.5],
  ['--accent-text', '--surface-card', 4.5],
  ['--accent-text', '--accent-soft-bg', 4.5],
  ['--attention-text', '--attention-bg', 4.5],
  ['--attention-badge-text', '--attention-badge-bg', 4.5],
  ['--reward-text', '--surface-card', 4.5],
  ['--reward-text', '--surface-sunken', 4.5],
  ['--success-text', '--success-bg', 4.5],
  ['--danger-text', '--danger-bg', 4.5],
  ['--neutral-badge-text', '--neutral-badge-bg', 4.5],
  ['--strong-badge-text', '--strong-badge-bg', 4.5],
  ['--ball-on-fill', '--ball-red-fill', 4.5],
  ['--ball-on-fill', '--ball-blue-fill', 4.5],
  ['--ball-muted-text', '--ball-muted-fill', 4.5],
  ['--ball-red-text', '--type-red-bg', 4.5],
  ['--ball-blue-text', '--type-blue-bg', 4.5],
  ['--heat-on-hi', '--heat-3', 3],
  ['--heat-on-hi', '--heat-4', 3],
  ['--border-control', '--surface-card', 3],
  ['--border-control', '--surface-sunken', 3],
  ['--focus-ring', '--surface-card', 3],
  ['--focus-ring', '--bg-page', 3],
]

let fail = 0
for (const [name, css] of Object.entries(blocks)) {
  const T = parse(css)
  console.log(`===== ${name} (${Object.keys(T).length} tokens)`)
  for (const [fg, bg, min] of PAIRS) {
    if (!T[fg] || !T[bg]) { console.log(`  MISSING ${fg} / ${bg}`); fail++; continue }
    const v = ratio(T[fg], T[bg])
    const ok = v >= min
    if (!ok) fail++
    console.log(`  ${ok ? 'PASS' : 'FAIL'}  ${v.toFixed(2).padStart(5)} (需 ${min})  ${fg} on ${bg}`)
  }
}
console.log(fail ? `\nFAIL: ${fail}` : '\nALL PASS')
process.exit(fail ? 1 : 0)
