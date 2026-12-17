/* ==========================================================================
 * shot.mjs —— headless Edge + CDP 截图（预览服务已在 8931 端口跑着）
 *
 * 用法：node scripts/preview/shot.mjs '<jobs JSON>'
 *   job = [name, { view, host, pref, w, frame, pre }]
 *     view  概览/录入/台账/推荐/设置 对应的 view id（overview|intake|ledger|recommend|settings）
 *     host  'light' | 'dark'  —— 模拟 DSH 宿主的主题（验证「跟随宿主」）
 *     pref  'auto' | 'light' | 'dark' —— 插件自己的偏好（auto = 跟随）
 *     w     视口宽
 *     frame 是否带宿主外框（默认 true）
 *     pre   摆状态用的 JS（在设好视图之后执行）
 *
 * ★ 沿用原型那套踩过的坑：captureBeyondViewport + clip{scale:1}，
 *   否则默认按窗口合成表面出图，会窄于布局视口。
 * ========================================================================== */
import { spawn } from 'node:child_process'
import { mkdirSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const EDGE = process.env.EDGE_PATH || 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'
const PORT = 9394
const BASE = 'http://127.0.0.1:8931/index.html'
const OUT = process.env.GL_SHOT_OUT || join(tmpdir(), 'gl-dsh-shots')
const H = 2300
const DPI = 1.5

mkdirSync(OUT, { recursive: true })

const jobs = JSON.parse(process.argv[2] || 'null') || [
  ['dsh-overview-light', { view: 'overview', host: 'light', pref: 'auto', w: 1440 }],
  ['dsh-overview-dark', { view: 'overview', host: 'dark', pref: 'auto', w: 1440 }],
  ['dsh-intake-light', { view: 'intake', host: 'light', pref: 'auto', w: 1440 }],
  ['dsh-intake-dark', { view: 'intake', host: 'dark', pref: 'auto', w: 1440 }],
]

const proc = spawn(EDGE, [
  '--headless=new', '--disable-gpu', '--no-first-run', '--no-default-browser-check',
  '--force-device-scale-factor=1',
  `--remote-debugging-port=${PORT}`,
  `--user-data-dir=${join(tmpdir(), 'gl-cdp-dsh-' + Date.now())}`,
  `--window-size=${Math.round(1440 * DPI)},${Math.round(H * DPI)}`,
  'about:blank',
], { stdio: 'ignore' })

const sleep = (ms) => new Promise(r => setTimeout(r, ms))

const pngInfo = (buf) => ({ w: buf.readUInt32BE(16), h: buf.readUInt32BE(20) })

let target = null
for (let i = 0; i < 40; i++) {
  await sleep(250)
  try {
    const list = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json()
    target = list.find(t => t.type === 'page')
    if (target) break
  } catch (e) { /* 还没起来 */ }
}
if (!target) { console.log('NO_TARGET'); proc.kill(); process.exit(1) }

const ws = new WebSocket(target.webSocketDebuggerUrl)
await new Promise(r => ws.addEventListener('open', r))
let id = 0
const pending = new Map()
const errors = []
ws.addEventListener('message', (ev) => {
  const m = JSON.parse(ev.data)
  if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id) }
  if (m.method === 'Runtime.exceptionThrown') {
    const d = m.params.exceptionDetails
    errors.push('EXC: ' + (d.exception?.description || d.text))
  }
  if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') {
    errors.push('CONSOLE: ' + m.params.args.map(a => a.value || a.description).join(' '))
  }
})
const send = (method, params = {}) => new Promise((res) => {
  const i = ++id
  pending.set(i, res)
  ws.send(JSON.stringify({ id: i, method, params }))
})
const evalJS = async (expr) => {
  const r = await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true })
  if (r.result?.exceptionDetails) return 'ERR ' + (r.result.exceptionDetails.exception?.description || r.result.exceptionDetails.text)
  return r.result?.result?.value
}

await send('Page.enable')
await send('Runtime.enable')

let bad = 0
for (const [name, job] of jobs) {
  const w = job.w || 1440
  const frame = job.frame === false ? '0' : '1'
  await send('Emulation.setDeviceMetricsOverride', { width: w, height: H, deviceScaleFactor: 1, mobile: false })
  await send('Page.navigate', { url: `${BASE}?host=${job.host || 'light'}&frame=${frame}` })
  await sleep(2000)

  const setup = await evalJS(`(async () => {
    const A = window.GL_APP;
    if (!A) return 'NO_APP';
    try { localStorage.removeItem('gl-theme-pref'); localStorage.removeItem('gl-theme'); } catch (e) {}
    A.setThemePref(${JSON.stringify(job.pref || 'auto')});
    A.setView(${JSON.stringify(job.view || 'overview')});
    const sc = document.querySelector('#heatScroll');
    if (sc) sc.scrollLeft = sc.scrollWidth - sc.clientWidth;
    return 'theme=' + A.S.theme + ' pref=' + A.S.themePref + ' host=' + window.__GL_HOST_THEME__;
  })()`)
  await sleep(500)
  if (job.pre) {
    const r = await evalJS(job.pre)
    if (typeof r === 'string' && r.startsWith('ERR')) console.log(`  pre(${name}): ${r}`)
    await sleep(600)
  }

  const crop = job.crop;
  const shot = await send('Page.captureScreenshot', {
    format: 'png',
    captureBeyondViewport: true,
    clip: crop ? { x: crop.x, y: crop.y, width: crop.w, height: crop.h, scale: crop.scale || 1 } : { x: 0, y: 0, width: w, height: H, scale: 1 },
  })
  const buf = Buffer.from(shot.result.data, 'base64')
  writeFileSync(`${OUT}/${name}.png`, buf)
  const pi = pngInfo(buf)
  const ok = pi.w === w
  if (!ok) bad++
  console.log(`${name}: pngW=${pi.w}/${w} ${ok ? 'OK' : 'BAD'} | ${setup}`)
}

console.log('ERRORS:', errors.length ? [...new Set(errors)].join('\n') : 'none')
console.log('BAD_SHOTS:', bad)
console.log('OUT:', OUT)
ws.close(); proc.kill(); process.exit(0)
