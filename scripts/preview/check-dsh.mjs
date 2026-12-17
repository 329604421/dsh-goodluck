/* ==========================================================================
 * check-dsh.mjs —— 真实浏览器（headless Edge + CDP）里的交互/主题断言
 *
 * 判据设计沿用原型那套铁律：**几何测量查不出「焦点 / 遮挡 / 事件劫持 / 样式没渲染」**，
 * 所以这里一律读 computed style、真实派发事件、必要时量文字本身。
 *
 * 跑之前先起预览服务：node scripts/preview/serve.mjs
 * 用法：node scripts/preview/check-dsh.mjs
 * ========================================================================== */
import { spawn } from 'node:child_process'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const EDGE = process.env.EDGE_PATH || 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'
const PORT = 9395
const BASE = 'http://127.0.0.1:8931/index.html'

const proc = spawn(EDGE, [
  '--headless=new', '--disable-gpu', '--no-first-run', '--no-default-browser-check',
  '--force-device-scale-factor=1',
  `--remote-debugging-port=${PORT}`,
  `--user-data-dir=${join(tmpdir(), 'gl-cdp-chk-' + Date.now())}`,
  '--window-size=2160,3450',
  'about:blank',
], { stdio: 'ignore' })

const sleep = (ms) => new Promise(r => setTimeout(r, ms))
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
  const i = ++id; pending.set(i, res); ws.send(JSON.stringify({ id: i, method, params }))
})
const evalJS = async (expr) => {
  const r = await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true })
  if (r.result?.exceptionDetails) throw new Error(r.result.exceptionDetails.exception?.description || r.result.exceptionDetails.text)
  return r.result?.result?.value
}

await send('Page.enable')
await send('Runtime.enable')
await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 1200, deviceScaleFactor: 1, mobile: false })

const results = []
const ok = (name, cond, detail = '') => {
  results.push({ name, pass: !!cond, detail })
  console.log(`${cond ? 'PASS' : 'FAIL'}  ${name}${detail ? '  — ' + detail : ''}`)
}
/* 演示数据里可能没有这条路径的入口：跳过而不是算失败，但要在输出里看得见 */
const skip = (name, why) => {
  results.push({ name, pass: true, detail: 'SKIP ' + why, skip: true })
  console.log(`SKIP  ${name}  — ${why}`)
}

const load = async (query = '') => {
  await send('Page.navigate', { url: BASE + query })
  await sleep(1800)
  await evalJS(`(() => { try { localStorage.removeItem('gl-theme-pref'); localStorage.removeItem('gl-theme'); } catch (e) {} })()`)
}

/* ───────────────────────── 1. 概览只回答四个问题 ───────────────────────── */
await load('?host=light')
const ov = await evalJS(`(() => {
  const v = document.querySelector('#view-overview');
  const inView = (s) => !!v.querySelector(s);
  return {
    nextGrid: inView('#nextGrid'),
    hero: inView('#heroSlot'),
    recent: inView('#recentCard'),
    totals: inView('#totalsCard'),
    sync: inView('#syncCard'),
    hasHeat: inView('#heatCard') || inView('#heatScroll'),
    hasLedgerTable: inView('#ledgerTable'),
    visibleViews: [...document.querySelectorAll('.view')].filter(x => getComputedStyle(x).display !== 'none').map(x => x.id),
  };
})()`)
ok('概览·四个问题区块齐全（本期/中奖/累计/同步）', ov.nextGrid && ov.hero && ov.recent && ov.totals && ov.sync)
ok('概览·不含日历与明细表', !ov.hasHeat && !ov.hasLedgerTable, JSON.stringify({ heat: ov.hasHeat, table: ov.hasLedgerTable }))
ok('默认只显示概览视图', ov.visibleViews.length === 1 && ov.visibleViews[0] === 'view-overview', ov.visibleViews.join(','))

/* ───────────────────────── 2. 日历与明细都在台账页 ───────────────────────── */
const led = await evalJS(`(() => {
  window.GL_APP.setView('ledger');
  const v = document.querySelector('#view-ledger');
  const heat = v.querySelector('#heatScroll');
  const cells = v.querySelectorAll('#heatGrid .heat__cell');
  return {
    hasHeat: !!heat,
    hasTable: !!v.querySelector('#ledgerTable'),
    cells: cells.length,
    visibleWeeks: window.GL_APP.S.visibleWeeks,
    scrollable: heat ? heat.scrollWidth > heat.clientWidth : false,
  };
})()`)
ok('台账·日历与明细表都在这一页', led.hasHeat && led.hasTable)
ok('台账·日历渲染出格子（搬页后重跑过 renderHeat）', led.cells > 100, `cells=${led.cells} visibleWeeks=${led.visibleWeeks}`)
ok('台账·日历可横向滚动', led.scrollable)

/* ───────────────────────── 3. 录入页：照片识别优先 ───────────────────────── */
const intake = await evalJS(`(() => {
  window.GL_APP.setView('intake');
  const photo = document.querySelector('#photoCard');
  const manual = document.querySelector('#manualWrap');
  const pr = photo.getBoundingClientRect();
  const mr = manual.getBoundingClientRect();
  const btn = photo.querySelector('[data-handoff="intake"]');
  const cs = getComputedStyle(photo);
  return {
    photoTop: Math.round(pr.top), manualTop: Math.round(mr.top),
    photoAbove: pr.top < mr.top && pr.bottom <= mr.top + 1,
    cta: !!btn, ctaText: btn ? btn.textContent.trim() : '',
    ctaIsPrimary: btn ? btn.classList.contains('btn--handoff') : false,
    photoBg: cs.backgroundColor,
    draftSlotInPhoto: !!photo.querySelector('#draftBanner'),
    manualToggle: !!document.querySelector('#manualToggle'),
  };
})()`)
ok('录入·照片识别模块整块置顶（手工录入在其下方）', intake.photoAbove, `photo=${intake.photoTop} manual=${intake.manualTop}`)
ok('录入·照片模块有主按钮「拍照识别」', intake.cta && intake.ctaText.includes('拍照识别') && intake.ctaIsPrimary, intake.ctaText)
ok('录入·识别结果区在照片模块内', intake.draftSlotInPhoto)
ok('录入·手工录入可折叠', intake.manualToggle)

/* 草稿逐条列出 */
const drafts = await evalJS(`(() => {
  const items = [...document.querySelectorAll('#draftBanner .draftitem')];
  return {
    count: items.length,
    dbCount: window.GL_DATA.drafts.length,
    adoptBtns: document.querySelectorAll('#draftBanner [data-adopt]').length,
    discardBtns: document.querySelectorAll('#draftBanner [data-discard]').length,
    more: document.querySelectorAll('#draftBanner .draftitem__more').length,
  };
})()`)
ok('录入·草稿逐条列出（不是只画第一条）', drafts.count === drafts.dbCount && drafts.count >= 2, `dom=${drafts.count} db=${drafts.dbCount}`)
ok('录入·每条草稿都有「采用并核对 / 丢弃」', drafts.adoptBtns === drafts.count && drafts.discardBtns === drafts.count,
  `adopt=${drafts.adoptBtns} discard=${drafts.discardBtns}`)

/* 手工录入默认折叠（照片优先），真实点击能展开 / 再收起 */
const fold = await evalJS(`(() => {
  const b = document.querySelector('#manualToggle');
  const body = document.querySelector('#manualBody');
  const initialHidden = getComputedStyle(body).display === 'none';
  const initialLabel = b.textContent.trim();
  const initialExpanded = b.getAttribute('aria-expanded');
  const headVisible = getComputedStyle(document.querySelector('#manualWrap .manual__head') || b).display !== 'none';
  b.click();
  const shown = getComputedStyle(body).display !== 'none';
  const label2 = b.textContent.trim();
  b.click();
  const hidden = getComputedStyle(body).display === 'none';
  return { initialHidden, initialLabel, initialExpanded, headVisible, shown, hidden, label2 };
})()`)
ok('录入·手工录入默认折叠（照片识别优先），入口行仍可见',
  fold.initialHidden && fold.initialLabel === '展开' && fold.initialExpanded === 'false' && fold.headVisible,
  `初始文案=${fold.initialLabel} aria-expanded=${fold.initialExpanded}`)
ok('录入·点「展开」后手工区显示，再点「收起」隐藏', fold.shown && fold.hidden, `展开后文案=${fold.label2}`)

/* 丢弃草稿：真实点击 → 列表少一条，且另一条原样还在（不整块清空） */
const discard = await evalJS(`(async () => {
  const ids = () => [...document.querySelectorAll('#draftBanner .draftitem')]
    .map(el => el.querySelector('[data-adopt], [data-discard]')?.dataset.adopt
      || el.querySelector('[data-discard]')?.dataset.discard || el.textContent.trim().slice(0, 12));
  const before = ids();
  const b = document.querySelector('#draftBanner [data-discard]');
  if (!b) return { err: 'no discard button', before: before.length };
  const droppedId = b.dataset.discard;
  b.click();
  await new Promise(r => setTimeout(r, 900));
  const after = ids();
  return {
    before: before.length, after: after.length,
    droppedId, droppedGone: !after.includes(droppedId),
    stillHasOther: after.length === before.length - 1,
    headText: document.querySelector('#draftBanner .photo__drafts-sub')?.textContent.trim() || '',
    toast: document.querySelector('.toast')?.textContent.trim() || '',
  };
})()`)
ok('录入·丢弃草稿后列表少一条', discard.after === discard.before - 1, `${discard.before} → ${discard.after}`)
ok('录入·丢弃的是点的那一条，另一条仍在（不整块清空）', discard.droppedGone && discard.stillHasOther, `dropped=${discard.droppedId}`)

/* 采用草稿：真实点击 → 填入表单 + 强制展开手工区 */
const adopt = await evalJS(`(() => {
  const b = document.querySelector('#draftBanner [data-adopt]');
  if (!b) return { err: 'no adopt button' };
  const id = b.dataset.adopt;
  b.click();
  const A = window.GL_APP;
  const item = document.querySelector('#draftBanner .draftitem.is-adopted');
  return {
    draftId: A.S.intake.draftId,
    clickedId: id,
    bets: A.S.intake.bets.length,
    source: A.S.intake.source,
    period: document.querySelector('#fPeriod').value,
    manualOpen: getComputedStyle(document.querySelector('#manualBody')).display !== 'none',
    srcTag: document.querySelector('#srcTag').textContent.trim(),
    adoptedMark: !!item,
    adoptedStillHasBtns: item ? !!item.querySelector('[data-adopt],[data-discard]') : null,
    adoptedBadge: item ? (item.querySelector('.badge--accent')?.textContent.trim() || '') : '',
  };
})()`)
ok('录入·采用草稿后写进表单并标记为已采用', adopt.draftId && adopt.draftId === adopt.clickedId && adopt.bets > 0 && adopt.adoptedMark,
  `draftId=${adopt.draftId} bets=${adopt.bets} period=${adopt.period}`)
ok('录入·采用后手工区强制展开（要能立刻核对）', adopt.manualOpen)
ok('录入·采用后票面来源标记为 AI 识别', /AI/.test(adopt.srcTag || ''), adopt.srcTag)
/* ★ 这条是刚才判据翻车暴露出来的设计：采用后该条不再显示「采用/丢弃」，
   避免用户在核对中途又把同一条草稿采用一次或丢掉。断言它确实是这个行为。 */
ok('录入·已采用的草稿不再显示「采用 / 丢弃」', adopt.adoptedStillHasBtns === false && /已采用/.test(adopt.adoptedBadge),
  `badge=${adopt.adoptedBadge}`)

/* ───────────────────────── 4. 主题：跟随宿主 ───────────────────────── */
await load('?host=dark')
const t1 = await evalJS(`(() => {
  const A = window.GL_APP;
  A.setThemePref('auto');
  const root = window.__GL_ROOT__;
  return {
    theme: A.S.theme, pref: A.S.themePref,
    attr: root.getAttribute('data-theme'),
    host: window.__GL_HOST_THEME__,
    htmlAttr: document.documentElement.getAttribute('data-theme'),
    pageBg: getComputedStyle(root).backgroundColor,
  };
})()`)
ok('主题·宿主深色 + 跟随 ⇒ 插件深色', t1.theme === 'dark' && t1.attr === 'dark', `bg=${t1.pageBg}`)
ok('主题·只写插件自己的根节点，不碰宿主 <html>', t1.htmlAttr === null, `html[data-theme]=${t1.htmlAttr}`)

/* 运行时宿主切主题 → 插件跟着切（MutationObserver 链路） */
const t2 = await evalJS(`(async () => {
  const A = window.GL_APP;
  A.setThemePref('auto');
  window.__setHostTheme__('light');
  await new Promise(r => setTimeout(r, 400));
  const afterLight = A.S.theme;
  window.__setHostTheme__('dark');
  await new Promise(r => setTimeout(r, 400));
  return { afterLight, afterDark: A.S.theme, attr: window.__GL_ROOT__.getAttribute('data-theme') };
})()`)
ok('主题·运行时宿主切浅/深，插件实时跟随', t2.afterLight === 'light' && t2.afterDark === 'dark',
  `light→${t2.afterLight} dark→${t2.afterDark}`)

/* 事件通道：宿主主题服务变了但**没碰 DOM 属性** → 仍然跟上。
   只靠 MutationObserver 的实现在这里会漏（DSH 切主题未必改 body 属性）。 */
const t2b = await evalJS(`(() => {
  const A = window.GL_APP;
  A.setThemePref('auto');
  const root = window.__GL_ROOT__;
  const before = root.getAttribute('data-theme');
  const bodyAttrBefore = document.body.hasAttribute('data-ds-dark-theme');
  const host = window.__emitHostThemeOnly__(before === 'dark' ? 'light' : 'dark');
  return {
    before, after: root.getAttribute('data-theme'), host,
    bodyAttrUnchanged: document.body.hasAttribute('data-ds-dark-theme') === bodyAttrBefore,
    theme: A.S.theme,
  };
})()`)
ok('主题·宿主主题服务事件（不改 DOM 属性）也能实时跟随',
  t2b.after !== t2b.before && t2b.after === t2b.host && t2b.bodyAttrUnchanged && t2b.theme === t2b.host,
  `${t2b.before}→${t2b.after}（body 属性未变=${t2b.bodyAttrUnchanged}）`)

/* 事件通道在「手动覆盖」下必须失效 */
const t2c = await evalJS(`(() => {
  const A = window.GL_APP;
  A.setThemePref('light');
  const host = window.__emitHostThemeOnly__('dark');
  return { theme: A.S.theme, host, pref: A.S.themePref };
})()`)
ok('主题·手动覆盖时宿主主题事件不生效', t2c.theme === 'light' && t2c.host === 'dark', `plugin=${t2c.theme} host=${t2c.host}`)

/* 手动覆盖后宿主再切，插件不动 */
const t3 = await evalJS(`(async () => {
  const A = window.GL_APP;
  A.setThemePref('light');
  window.__setHostTheme__('dark');
  await new Promise(r => setTimeout(r, 400));
  const manual = A.S.theme;
  const stored = localStorage.getItem('gl-theme-pref');
  return { manual, pref: A.S.themePref, stored };
})()`)
ok('主题·手动选浅色后宿主切深色，插件保持浅色', t3.manual === 'light' && t3.pref === 'light', `stored=${t3.stored}`)

/* 顶栏按钮 = 手动覆盖 */
const t4 = await evalJS(`(() => {
  const A = window.GL_APP;
  A.setThemePref('auto');
  const before = A.S.theme;
  document.querySelector('#themeBtn').click();
  const after = A.S.theme;
  const pref = A.S.themePref;
  const pressed = document.querySelector('#themeBtn').getAttribute('aria-pressed');
  return { before, after, pref, pressed };
})()`)
ok('主题·顶栏按钮点一下变成手动覆盖', t4.before === 'dark' && t4.after === 'light' && t4.pref === 'light',
  `${t4.before}→${t4.after} pref=${t4.pref} aria-pressed=${t4.pressed}`)

/* 设置页恢复跟随 */
const t5 = await evalJS(`(async () => {
  const A = window.GL_APP;
  A.setView('settings');
  const btn = document.querySelector('#sTheme [data-p="auto"]');
  if (!btn) return { err: '设置页没有「跟随 DSH」选项' };
  btn.click();
  await new Promise(r => setTimeout(r, 300));
  const stored = localStorage.getItem('gl-theme-pref');
  const on = document.querySelector('#sTheme [data-p="auto"]').classList.contains('is-on');
  return { pref: A.S.themePref, theme: A.S.theme, stored, on };
})()`)
ok('主题·设置页可恢复「跟随 DSH」', t5.pref === 'auto' && t5.stored === null && t5.on,
  `pref=${t5.pref} theme=${t5.theme} stored=${t5.stored}`)

/* 概览「去录入」：点它的人多半手头没照片，手工区应直接展开（从顶栏「录入」进来才默认折叠）。
   演示数据里本期两彩种都已购买、没有这个入口时，注入一个同属性按钮走同一条事件委托链路 ——
   这条路径是新加的代码，不该因为数据凑巧就放着不验。 */
const gotoIntake = await evalJS(`(async () => {
  const A = window.GL_APP;
  A.setView('overview');
  await new Promise(r => setTimeout(r, 350));
  let b = document.querySelector('#view-overview [data-goto="intake"]');
  let injected = false;
  if (!b) {
    injected = true;
    b = document.createElement('button');
    b.setAttribute('data-goto', 'intake');
    b.textContent = '去录入';
    document.querySelector('#view-overview').appendChild(b);
  }
  const before = getComputedStyle(document.querySelector('#manualBody')).display;
  b.click();
  await new Promise(r => setTimeout(r, 350));
  if (injected) b.remove();
  return {
    injected,
    beforeHidden: before === 'none',
    view: A.S.view,
    open: getComputedStyle(document.querySelector('#manualBody')).display !== 'none',
    label: document.querySelector('#manualToggle').textContent.trim(),
  };
})()`)
ok('概览「去录入」直接展开手工区',
  gotoIntake.beforeHidden && gotoIntake.view === 'intake' && gotoIntake.open && gotoIntake.label === '收起',
  `view=${gotoIntake.view} label=${gotoIntake.label}${gotoIntake.injected ? '（入口为注入按钮，走同一条事件委托）' : ''}`)

/* ───────────────────────── 5. 深浅两套令牌真的都落地 ───────────────────────── */
const tk = await evalJS(`(async () => {
  const A = window.GL_APP;
  const root = window.__GL_ROOT__;
  const probe = () => {
    const cs = getComputedStyle(root);
    const card = document.querySelector('#view-overview .card') || root;
    return {
      bg: cs.getPropertyValue('--bg-page').trim(),
      card: cs.getPropertyValue('--surface-card').trim(),
      text: cs.getPropertyValue('--text-primary').trim(),
      accent: cs.getPropertyValue('--accent').trim(),
      cardBg: getComputedStyle(card).backgroundColor,
    };
  };
  A.setThemePref('light'); await new Promise(r => setTimeout(r, 250));
  const L = probe();
  A.setThemePref('dark'); await new Promise(r => setTimeout(r, 250));
  const D = probe();
  A.setThemePref('auto');
  return { L, D };
})()`)
ok('令牌·深浅两套取值不同且都真实生效',
  tk.L.bg !== tk.D.bg && tk.L.text !== tk.D.text && tk.L.cardBg !== tk.D.cardBg,
  `light bg=${tk.L.bg} card=${tk.L.cardBg} | dark bg=${tk.D.bg} card=${tk.D.cardBg}`)

/* ───────────────────────── 6. 宿主外框不串味 ───────────────────────── */
const host = await evalJS(`(() => {
  const side = document.querySelector('.host__side');
  const root = window.__GL_ROOT__;
  return {
    hostBg: getComputedStyle(side).backgroundColor,
    appBg: getComputedStyle(root).backgroundColor,
    styleInRoot: !!root.querySelector('style[data-goodluck]'),
    styleLeak: document.head.querySelectorAll('style[data-goodluck]').length,
  };
})()`)
ok('宿主·插件样式挂在自己的根节点里，没漏到 document.head', host.styleInRoot && host.styleLeak === 0)

/* ───────────────────────── 7. 台账首屏行数（方案 §8.4） ───────────────────────── */
const ledger = await evalJS(`(async () => {
  const app = window.__GL_ROOT__;
  app.querySelector('[data-view="ledger"]').click();
  await new Promise(r => setTimeout(r, 200));
  const rows = () => app.querySelectorAll('#ledgerTable tbody tr:not(.tbl__expand)').length;
  const more = () => app.querySelector('#ledgerMore');
  const first = rows();
  const hasMore = !!more();
  const hint = app.querySelector('#ledgerHint').textContent;
  if (more()) { more().click(); await new Promise(r => setTimeout(r, 200)); }
  const after = rows();
  const stillMore = !!more();
  const less = !!app.querySelector('#ledgerLess');
  if (app.querySelector('#ledgerLess')) { app.querySelector('#ledgerLess').click(); await new Promise(r => setTimeout(r, 150)); }
  const collapsed = rows();
  return { first, hasMore, after, stillMore, less, collapsed, hint };
})()`)
ok('台账·首屏只渲染 8 行（不是一次性全渲染）', ledger.first === 8, `first=${ledger.first} hint=${ledger.hint}`)
ok('台账·「查看全部」能展开到全部行并出现「收起」',
  ledger.hasMore && ledger.after > ledger.first && !ledger.stillMore && ledger.less,
  `after=${ledger.after} stillMore=${ledger.stillMore} less=${ledger.less}`)
ok('台账·「收起」回到 8 行', ledger.collapsed === 8, `collapsed=${ledger.collapsed}`)

/* ───────────────────────── 8. 弹层：真的盖住视口吗 ─────────────────────────
 * 方案 §8.5 明确要求「弹层 portal 到 document.body，避免 containing block 陷阱」。
 * 这条最容易假绿：弹层能打开、样式也好看，但 `position:fixed` 被某个祖先的
 * transform/filter/contain 劫持成「相对该祖先定位」，于是遮罩只盖住半个页面、
 * 弹窗跑到左上角 —— 几何测量必须拿**视口**比，不能只看元素自己有没有宽高。 */
const modal = await evalJS(`(async () => {
  const app = window.__GL_ROOT__;
  const mask = app.querySelector('#mask');
  const m = app.querySelector('#modal');
  /* 用页面自己的入口打开一个弹层（交接弹层，纯前端，不写库） */
  const trigger = app.querySelector('[data-handoff="recommend"]');
  if (!trigger) return { err: 'no-trigger' };
  trigger.click();
  await new Promise(r => setTimeout(r, 260));

  const br = mask.getBoundingClientRect();
  const mr = m.getBoundingClientRect();
  const cbProps = ['transform', 'filter', 'perspective', 'contain', 'willChange', 'backdropFilter'];
  const offenders = [];
  for (let el = mask.parentElement; el && el !== document.documentElement; el = el.parentElement) {
    const cs = getComputedStyle(el);
    for (const p of cbProps) {
      const v = cs[p];
      if (!v || v === 'none' || v === 'auto' || v === 'normal') continue;
      /* transform:none 与 contain:none 已排除；layout/paint 都会建 containing block */
      offenders.push(el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') + ' ' + p + '=' + v);
    }
  }
  return {
    vw: window.innerWidth, vh: window.innerHeight,
    mask: { x: Math.round(br.x), y: Math.round(br.y), w: Math.round(br.width), h: Math.round(br.height) },
    modalVisible: !m.hidden && mr.width > 100 && mr.height > 40,
    modalInView: mr.top >= -2 && mr.left >= -2 && mr.bottom <= window.innerHeight + 2,
    parent: mask.parentElement ? mask.parentElement.tagName.toLowerCase() + (mask.parentElement.id ? '#' + mask.parentElement.id : '') : null,
    inBody: mask.parentElement === document.body,
    offenders,
  };
})()`)
ok('弹层·遮罩盖满视口（fixed 没被祖先劫持）',
  !modal.err && modal.mask.x === 0 && modal.mask.y === 0
  && modal.mask.w === modal.vw && modal.mask.h === modal.vh,
  modal.err ? modal.err : `mask=${JSON.stringify(modal.mask)} viewport=${modal.vw}x${modal.vh} parent=${modal.parent}`)
ok('弹层·没有被 transform/filter/contain 的祖先（containing block）',
  !modal.err && modal.offenders.length === 0,
  (modal.offenders || []).join(' | '))
ok('弹层·弹窗可见且在视口内',
  !modal.err && modal.modalVisible && modal.modalInView,
  modal.err ? modal.err : `visible=${modal.modalVisible} inView=${modal.modalInView}`)

/* ───────────────────────── 倒计时 & 日历尺寸开关 ───────────────────────── */
const cdProbe = await evalJS(`(async () => {
  const read = () => [...document.querySelectorAll('[data-cd]')].map(e => {
    const [h, m, s] = e.textContent.split(':').map(Number)
    return { type: e.dataset.cd, sec: h * 3600 + m * 60 + s }
  })
  const a = read()
  await new Promise(r => setTimeout(r, 1600))
  const b = read()
  return {
    a, b,
    sizeGone: !document.querySelector('.cellsize') && !document.querySelector('#cellSize'),
    rootCell: document.documentElement.style.getPropertyValue('--cell'),
  }
})()`)
const cdDelta = (cdProbe.a || []).map((x, i) => (cdProbe.b && cdProbe.b[i] ? x.sec - cdProbe.b[i].sec : NaN))
ok('概览·两个距停售倒计时同步每秒递减（不来回切换）',
  (cdProbe.a || []).length === 2
  && (cdProbe.b || []).length === 2
  && cdDelta.every(d => d >= 1 && d <= 2)
  && cdProbe.a.every((x, i) => x.type === cdProbe.b[i].type),
  JSON.stringify({ before: cdProbe.a, after: cdProbe.b, delta: cdDelta }))
ok('日历·「紧凑/标准/大」尺寸切换已移除，且没改宿主 --cell',
  cdProbe.sizeGone && !cdProbe.rootCell,
  JSON.stringify({ sizeGone: cdProbe.sizeGone, rootCell: cdProbe.rootCell }))

/* ───────────────── 三处「新建会话」预填文案（口径 / DSH 图片附件方式） ───────────────── */
const prefill = await evalJS(`(async () => {
  const app = window.__GL_ROOT__;
  const wait = (ms) => new Promise(r => setTimeout(r, ms));
  const close = async () => {
    if (!app.querySelector('#modal').hidden) await wait(30);
    if (!app.querySelector('#modal').hidden) {
      const b = app.querySelector('#modal [data-close]');
      if (b) b.click();
      await wait(50);
    }
  };
  const open = async (sel) => {
    await close();
    const el = app.querySelector(sel);
    if (!el) return { missing: true };
    el.click();
    await wait(120);
    const box = app.querySelector('.handoff__prompt');
    const note = app.querySelector('.handoff__note');
    const prompt = box ? box.innerText.replace(/\\s+/g, ' ').trim() : '';
    const noteText = note ? note.innerText.replace(/\\s+/g, ' ').trim() : '';
    window.__LAST_HANDOFF__ = null;
    const btn = app.querySelector('#doHandoff');
    if (btn) btn.click();
    await wait(160);
    return { prompt, note: noteText, sent: window.__LAST_HANDOFF__ || '' };
  };
  const out = {};
  window.GL_APP.setView('overview');
  out.drawAny = await open('#view-overview .syncmeta [data-handoff="draw"]');
  window.GL_APP.setView('recommend');
  out.recommend = await open('#view-recommend [data-handoff="recommend"], [data-handoff="recommend"]');
  window.GL_APP.setView('intake');
  out.intake = await open('#photoCard [data-handoff="intake"]');
  window.GL_APP.setView('ledger');
  const per = app.querySelector('[data-handoff="draw"][data-period]');
  out.drawPeriod = per ? await open('[data-handoff="draw"][data-period]') : { missing: true };
  await close();
  return out;
})()`)
const pick = (x) => x && !x.missing ? x : { prompt: '', note: '', sent: '' }
const fIntake = pick(prefill.intake)
const fDrawAny = pick(prefill.drawAny)
const fDrawPer = prefill.drawPeriod && !prefill.drawPeriod.missing ? prefill.drawPeriod : null
const fRec = pick(prefill.recommend)

ok('预填·录入：照片写成「本条消息的图片附件」并带兜底「没看到先问」，不再是「拖进本会话 1~3 张都行」',
  !!prefill.intake && !prefill.intake.missing
  && fIntake.prompt.includes('图片附件') && fIntake.prompt.includes('没看到图片')
  && !fIntake.prompt.includes('拖进本会话') && !fIntake.prompt.includes('1~3 张都行'),
  fIntake.prompt.slice(0, 90))
ok('预填·录入：弹层教的是 DSH 的加图方式（拖入输入框 / Ctrl+V 粘贴 / ＋→文件；PNG/JPG/WebP/GIF）',
  fIntake.note.includes('拖进输入框') && fIntake.note.includes('Ctrl+V')
  && fIntake.note.includes('＋') && fIntake.note.includes('PNG'),
  fIntake.note.slice(0, 110))
ok('预填·录入：批次号只出现在录入、且标明传给 stage 的 batchId，交出去的是纯文本',
  /批次号：\d{8}-\d{4}-intake/.test(fIntake.prompt) && fIntake.prompt.includes('batchId')
  && fIntake.sent.includes('/lottery-intake') && !fIntake.sent.includes('<span'),
  fIntake.sent.slice(0, 70))

ok('信息同步右下角不再放「更新最近开奖」预填入口（改为按任务清单显隐的「每日自动更新」按钮）',
  !!prefill.drawAny && prefill.drawAny.missing === true)
ok('预填·更新开奖（指定期）：带期号 + 开奖日，且不含 batchId 行',
  fDrawPer === null
  || (!fDrawPer.prompt.includes('批次') && /第 \d+ 期/.test(fDrawPer.prompt)
      && fDrawPer.prompt.includes('开奖日') && fDrawPer.sent.includes('/lottery-draw-sync')),
  fDrawPer ? fDrawPer.prompt.slice(0, 90) : 'SKIP 演示数据无待同步期')
ok('预填·更新开奖：带「确保 DSH 每日 09:30 自动更新任务」收尾（引导创建自动化任务）',
  !!fDrawPer && fDrawPer.prompt.includes('自动更新任务') && fDrawPer.prompt.includes('09:30'),
  fDrawPer ? fDrawPer.prompt.slice(-70) : 'SKIP 演示数据无待同步期')
ok('预填·推荐：写成 4 组（2 体系 × 2 彩种），不再写「两套推演号码」，不含 batchId 行，资料以 lottery_profile 为准',
  !!prefill.recommend && !prefill.recommend.missing
  && fRec.prompt.includes('4 组') && !fRec.prompt.includes('两套推演')
  && !fRec.prompt.includes('批次') && !fRec.sent.includes('批次')
  && fRec.prompt.includes('lottery_profile'),
  fRec.prompt.slice(0, 100))

/* ───────────────────────── 新会话按钮统一样式：品牌杏橙底 + 炭黑字 ───────────────────────── */
const handoffStyle = await evalJS(`(async () => {
  const app = window.__GL_ROOT__;
  const wait = (ms) => new Promise(r => setTimeout(r, ms));
  const html = document.documentElement;
  const oldAttr = html.getAttribute('data-theme');
  const pick = (b) => { const s = getComputedStyle(b); return s.backgroundColor + '|' + s.color; };
  const btns = [...app.querySelectorAll('[data-handoff]')];
  html.setAttribute('data-theme', 'light');
  const light = btns.map(pick);
  html.setAttribute('data-theme', 'dark');
  const dark = btns.map(pick);
  if (oldAttr === null) html.removeAttribute('data-theme'); else html.setAttribute('data-theme', oldAttr);
  window.GL_APP.setView('intake');
  const trigger = app.querySelector('#photoCard [data-handoff="intake"]');
  trigger.click();
  await wait(120);
  const modalBtn = app.querySelector('#doHandoff');
  const modalCls = modalBtn ? modalBtn.className : '';
  const modalPick = modalBtn ? pick(modalBtn) : '';
  const closeBtn = app.querySelector('#modal [data-close]');
  if (closeBtn) closeBtn.click();
  await wait(60);
  return {
    total: btns.length,
    allHandoffClass: btns.length > 0 && btns.every(b => b.classList.contains('btn--handoff')),
    oldClassOnHandoff: btns.filter(b => b.classList.contains('btn--primary') || b.classList.contains('btn--ghost')).length,
    light, dark, modalCls, modalPick,
    titles: btns.filter(b => (b.title || '').includes('新建 DSH 会话')).length,
  };
})()`)
const ORANGE = 'rgb(237, 148, 95)', CHARCOAL = 'rgb(36, 35, 32)'
const allOrange = (arr) => arr.length > 0 && arr.every(x => x === ORANGE + '|' + CHARCOAL)
ok('新会话按钮统一：所有 [data-handoff] 都是 btn--handoff（不再混用 primary / ghost）',
  handoffStyle.allHandoffClass && handoffStyle.oldClassOnHandoff === 0 && handoffStyle.total >= 4,
  `total=${handoffStyle.total} legacy=${handoffStyle.oldClassOnHandoff}`)
ok('新会话按钮配色 = logo 杏橙底 #ED945F + 炭黑字 #242320（浅色）',
  allOrange(handoffStyle.light), handoffStyle.light[0] || '')
ok('新会话按钮配色在深色下保持一致（不换色，仍是杏橙 + 炭黑）',
  allOrange(handoffStyle.dark), handoffStyle.dark[0] || '')
ok('新会话按钮都带「新建 DSH 会话」title 提示', handoffStyle.titles === handoffStyle.total,
  `${handoffStyle.titles}/${handoffStyle.total}`)
ok('预填弹窗的「新建会话并预填」也是同一套 btn--handoff 样式',
  handoffStyle.modalCls.includes('btn--handoff') && handoffStyle.modalPick === ORANGE + '|' + CHARCOAL,
  `${handoffStyle.modalCls} ${handoffStyle.modalPick}`)

/* ───────────────────────── 信息同步：北京时间 + 任务清单决定「每日自动更新」按钮显隐 ───────────────────────── */
await load('?host=light')
const syncView = await evalJS(`(async () => {
  const app = window.__GL_ROOT__;
  const wait = (ms) => new Promise(r => setTimeout(r, ms));
  await wait(160);
  const card = app.querySelector('#syncCard');
  const meta = card.querySelector('.syncmeta');
  const logTime = card.querySelector('.synclog__time');
  return {
    meta: meta ? meta.innerText.replace(/\\s+/g, ' ').trim() : '',
    logTime: logTime ? logTime.innerText.trim() : '',
    hasOldText: app.innerText.includes('更新最近开奖'),
    hasAutoBtn: !!card.querySelector('#syncAutoBtn'),
    sub: (card.querySelector('.card__head-sub') || {}).innerText || '',
  };
})()`)
ok('信息同步时间按北京时间显示（UTC 01:30Z → 09:30，不再显示 UTC 01:30）',
  syncView.meta.includes('2026-12-04 09:30') && syncView.meta.includes('2026-12-05 09:30')
  && !syncView.meta.includes('01:30'),
  syncView.meta)
ok('同步日志时间同样按北京时间显示（12-04 09:30，而不是 01:30）',
  syncView.logTime === '12-04 09:30', syncView.logTime)
ok('「更新最近开奖」改名「每日自动更新」，且宿主任务已存在时不显示按钮',
  !syncView.hasOldText && !syncView.hasAutoBtn && syncView.sub.includes('每日 09:30 自动更新'),
  JSON.stringify({ old: syncView.hasOldText, btn: syncView.hasAutoBtn, sub: syncView.sub }))

const syncMissing = await evalJS(`(async () => {
  const app = window.__GL_ROOT__;
  const wait = (ms) => new Promise(r => setTimeout(r, ms));
  /* 模拟用户在 DSH 自动化任务列表里删掉了「好运夹 · 每日开奖更新」 */
  window.GL_DATA.automation.hostTaskExists = false;
  await window.GL_APP.refresh();
  await wait(80);
  const card = app.querySelector('#syncCard');
  const btn = card.querySelector('#syncAutoBtn');
  return {
    visible: !!btn,
    text: btn ? btn.innerText.trim() : '',
    cls: btn ? btn.className : '',
    title: btn ? btn.title : '',
    meta: card.querySelector('.syncmeta') ? card.querySelector('.syncmeta').innerText.replace(/\\s+/g, ' ').trim() : '',
    sub: (card.querySelector('.card__head-sub') || {}).innerText || '',
  };
})()`)
ok('宿主任务被删/不存在 → 显示「每日自动更新」按钮（杏橙统一样式，无下次执行时间）',
  syncMissing.visible && syncMissing.text === '每日自动更新' && syncMissing.cls.includes('btn--handoff')
  && syncMissing.title.includes('自动更新任务') && syncMissing.meta.includes('下次 —')
  && syncMissing.sub.includes('待创建'),
  JSON.stringify(syncMissing))

const syncCreated = await evalJS(`(async () => {
  const app = window.__GL_ROOT__;
  const wait = (ms) => new Promise(r => setTimeout(r, ms));
  const btn = app.querySelector('#syncAutoBtn');
  if (!btn) return { missing: true };
  btn.click();
  await wait(260);
  const card = app.querySelector('#syncCard');
  return {
    stillBtn: !!card.querySelector('#syncAutoBtn'),
    enabled: !!window.GL_DATA.automation.enabled,
    sub: (card.querySelector('.card__head-sub') || {}).innerText || '',
  };
})()`)
ok('点「每日自动更新」直接创建宿主任务，创建成功后按钮自动隐藏',
  syncCreated.missing !== true && syncCreated.stillBtn === false && syncCreated.enabled === true
  && syncCreated.sub.includes('每日 09:30 自动更新'),
  JSON.stringify(syncCreated))

/* ───────────────────────── 汇总 ───────────────────────── */
const fails = results.filter(r => !r.pass)
const skips = results.filter(r => r.skip).length
console.log('')
console.log(`断言 ${results.length - fails.length - skips}/${results.length - skips} 通过${skips ? `（另跳过 ${skips} 条）` : ''}`)
console.log('JS 报错:', errors.length ? [...new Set(errors)].join('\n') : 'none')
ws.close(); proc.kill()
process.exit(fails.length || errors.length ? 1 : 0)
