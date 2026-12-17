/**
 * 构建 Client 半边：把独立原型（index.html + tokens.css + app.css + app.js）
 * 与规则内核（shared/core.js）、桥接层（client/boot.js）打成一个 DSH 客户端模块。
 *
 * 为什么需要构建：
 *   ① DSH 的 Client 插件是「一个模块 + 一个 lazy factory」，浏览器里没有 <link>；
 *   ② 原型 CSS 是整页应用的写法（:root / body / html），直接注入会污染宿主，
 *      必须把选择器收窄到 `.gl-app` 之下；
 *   ③ 原型 app.js 里 `document.querySelector` 会跨出插件边界，收紧由 boot.js 的
 *      `window.__GL_ROOT__` 负责（app.js 已改为 root-scoped）。
 *
 * 产物：lib/client.js —— 纯 classic script，调用 window.__ModuleLoader__.load()。
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')

/* ------------------------------------------------------------ HTML 抽取 */

function extractBody(html) {
  const body = /<body[^>]*>([\s\S]*)<\/body>/i.exec(html)
  if (!body) throw new Error('index.html 里找不到 <body>')
  return body[1]
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .trim()
}

/* ------------------------------------------------------------- CSS 作用域 */

/** 只在括号/方括号之外切逗号，避免拆坏 :where(a, b) 这种选择器。 */
function splitSelectors(prelude) {
  const out = []
  let buf = ''
  let depth = 0
  for (const ch of prelude) {
    if (ch === '(' || ch === '[') depth++
    else if (ch === ')' || ch === ']') depth--
    if (ch === ',' && depth === 0) {
      out.push(buf)
      buf = ''
      continue
    }
    buf += ch
  }
  if (buf.trim()) out.push(buf)
  return out
}

/** `:root` / `html` / `body` / `[data-theme=…]` → `.gl-app`；其余选择器前缀 `:where(.gl-app)`（零特异性）。 */
function scopeSelector(selector) {
  const s = selector.trim()
  if (!s) return s
  if (/^(:root|html|body)(?![\w-])/.test(s)) return s.replace(/^(:root|html|body)/, '.gl-app')
  // 主题属性挂在我们自己的根节点上，不是后代
  if (/^\[data-theme/.test(s)) return `.gl-app${s}`
  if (s.startsWith('.gl-app')) return s
  return `:where(.gl-app) ${s}`
}

function scopePrelude(prelude) {
  return splitSelectors(prelude).map(scopeSelector).filter(Boolean).join(', ')
}

/**
 * 递归给 CSS 加作用域。
 * @at-rule 里的 @media / @supports / @container 要进内容；@keyframes / @font-face 原样保留。
 */
function scopeCss(css) {
  let i = 0
  const out = []

  const readBlock = () => {
    let depth = 1
    let start = i
    while (i < css.length) {
      const ch = css[i]
      if (ch === '{') depth++
      else if (ch === '}') {
        depth--
        if (depth === 0) {
          const inner = css.slice(start, i)
          i++
          return inner
        }
      } else if (ch === '"' || ch === "'") {
        const quote = ch
        i++
        while (i < css.length && css[i] !== quote) {
          if (css[i] === '\\') i++
          i++
        }
      }
      i++
    }
    return css.slice(start)
  }

  while (i < css.length) {
    // 跳过注释（保留）
    if (css.startsWith('/*', i)) {
      const end = css.indexOf('*/', i + 2)
      const stop = end < 0 ? css.length : end + 2
      out.push(css.slice(i, stop))
      i = stop
      continue
    }
    const braceAt = css.indexOf('{', i)
    if (braceAt < 0) {
      out.push(css.slice(i))
      break
    }
    const prelude = css.slice(i, braceAt).trim()
    i = braceAt + 1
    const inner = readBlock()

    if (/^@(media|supports|container)\b/i.test(prelude)) {
      out.push(`${prelude}{\n${scopeCss(inner)}\n}`)
    } else if (/^@/i.test(prelude)) {
      out.push(`${prelude}{${inner}}`)
    } else {
      out.push(`${scopePrelude(prelude)}{${inner}}`)
    }
  }
  return out.join('\n')
}

/* ---------------------------------------------------------------- 组装 */

/**
 * 读源文件并产出 { css, html, core, app, boot }。
 * css 已经过作用域收窄（`:root`/`body` → `.gl-app`，其余 `:where(.gl-app) …`）。
 * 导出成函数是为了让 scripts/preview/serve.mjs 复用**同一套**收窄逻辑 ——
 * 预览若自己再实现一遍，截图核对的就不是真正装进 DSH 的那份 CSS 了。
 */
export function buildAssets(root = ROOT) {
  const readAt = (p) => readFileSync(join(root, p), 'utf8')
  const tokens = readAt('client/tokens.css')
  const appCss = readAt('client/app.css')
  /* 注释先剥掉：注释混进选择器会让 `:root[data-theme]` 变成永远不匹配的后代选择器 */
  const stripComments = (s) => s.replace(/\/\*[\s\S]*?\*\//g, '')
  const scoped = scopeCss(`${stripComments(tokens)}\n\n${stripComments(appCss)}`)

  /** 宿主里的布局接管：根节点自己滚，顶栏 sticky 才有意义。 */
  const layoutCss = `
/* ---------- DSH 宿主适配（构建期追加，不要写进 app.css） ---------- */
.gl-app {
  width: 100%;
  height: 100%;
  overflow: auto;
  overscroll-behavior: contain;
  position: relative;
  background: var(--bg-page);
  color: var(--text-primary);
}
/* 宽屏用满可用宽度：原型原本按 1180 居中，在 1440+ 的 DSH 窗口里右侧会空一大块。
   完全交给窗口决定，只保留 .page 自己的左右内边距。 */
.gl-app .page { max-width: none; }
.gl-app-host { height: 100%; width: 100%; min-height: 0; }
`

  return {
    css: `${scoped}\n${layoutCss}`,
    html: extractBody(readAt('client/index.html')),
    core: readAt('shared/core.js'),
    app: readAt('client/app.js'),
    boot: readAt('client/boot.js'),
  }
}

const { css, html, core, app, boot } = buildAssets()

/* 只有直接跑（npm run build）才落盘；被 serve.mjs import 时只取 buildAssets，
   否则每截一次图都会顺手重写 lib/client.js。 */
const IS_MAIN = process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]

const guard = (s) => s.replace(/<\/script>/gi, '<\\/script>')
const literal = (s) => '`' + guard(s).replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${') + '`'

const module = `/* 自动生成，不要手改：npm run build（源在 client/ 与 shared/） */
(function () {
  /* 启动自检：浏览器控制台我们看不到，所以把关键阶段回报给 Host，落在
     $DSH_HOME/storages/goodluck/_diag-client-runtime.json。日志本身永不抛错。 */
  function __GL_beacon__(stage, detail) {
    try {
      fetch('/goodluck/api/client-log', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ stage: String(stage), detail: detail === undefined ? null : String(detail) }),
      }).catch(function () {});
    } catch (e) {}
  }
  window.__GL_beacon__ = __GL_beacon__;
  try {
    window.addEventListener('error', function (ev) {
      __GL_beacon__('window-error', (ev && (ev.message || ev.error)) || 'unknown');
    });
  } catch (e) {}
  __GL_beacon__('script-start');
  window.__ModuleLoader__.load({
    id: 'dsh-goodluck',
    factory(require) {
     try {
      __GL_beacon__('factory-start');
      const React = require('react')
      const h = React.createElement
      const NS = 'goodluck'
      const __GL_REACT_H__ = h
      const __GL_CSS__ = ${literal(css)}
      const __GL_HTML__ = ${literal(html)}

      let __GL_CTX__ = null
      let __GL_LABEL__ = '\u597d\u8fd0\u5939'

/* ---------------------------------------------------------------- 规则内核 */
${core}

/* ---------------------------------------------------------------- 原型程序 */
function __GL_APP__() {
${app}
}

/* ---------------------------------------------------------------- 桥接层 */
${boot}

      /** 页面本体：DSH 的 main 槽里挂一个撑满高度的容器，原型自己滚。 */
      function GoodluckPage() {
        const ref = React.useRef(null)
        React.useEffect(() => {
          const host = ref.current
          if (!host) return undefined
          let alive = true
          const bridge = __GL_BRIDGE_IMPL__ || (__GL_BRIDGE_IMPL__ = __GL_makeBridge__(__GL_CTX__))
          __GL_attach__(host, bridge).catch((err) => {
            if (!alive) return
            host.textContent = '\u597d\u8fd0\u5939\u52a0\u8f7d\u5931\u8d25\uff1a' + (err && err.message ? err.message : err)
          })
          return () => { alive = false; __GL_detach__(__GL_INSTANCE__ && __GL_INSTANCE__.app) }
        }, [])
        return h('div', { className: 'gl-app-host', style: { height: '100%', width: '100%', minHeight: 0, display: 'block' } },
          h('div', { ref, style: { height: '100%', width: '100%', minWidth: 0, minHeight: 0, display: 'block' } }))
      }

      __GL_beacon__('factory-built');
      /* ★ inject 必须写全：cordis 的上下文代理对「未声明 inject 的服务」直接抛
         cannot get property ... without inject，不是返回 undefined。
         这套清单与已验证可用的 dsh-tiny-aquarium 对齐（它注 7 个，我们只用 4 个）。 */
      return {
        inject: ['slots', 'theme', 'locale', 'uiWorkspace'],
        apply(ctx) {
          __GL_beacon__('apply-start');
          try {
            __GL_CTX__ = ctx
            if (!ctx || !ctx.slots || typeof ctx.slots.register !== 'function') {
              __GL_beacon__('no-slots-service');
              return;
            }
            if (ctx.locale && typeof ctx.locale.register === 'function') {
              ctx.effect(() => ctx.locale.register(NS, {
                zh: { title: '\u597d\u8fd0\u5939' },
                en: { title: 'goodluck+' },
              }))
            }
            ctx.effect(() => ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({
              name: 'sidebar.panellist', id: NS, order: 5, locale: NS, label: () => __GL_LABEL__,
            }, __GL_Icon__)))
            ctx.effect(() => ctx.slots.inject('main', () => ctx.slots.register({
              name: 'main', key: NS, locale: NS,
            }, GoodluckPage)))
            __GL_beacon__('apply-done');
          } catch (err) {
            __GL_beacon__('apply-throw', (err && (err.stack || err.message)) || String(err));
            throw err;
          }
        },
      }
     } catch (err) {
      __GL_beacon__('factory-throw', (err && (err.stack || err.message)) || String(err));
      throw err;
     }
    },
  })
})()
`

if (IS_MAIN) {
  mkdirSync(join(ROOT, 'lib'), { recursive: true })
  writeFileSync(join(ROOT, 'lib/client.js'), module, 'utf8')
  console.log(`lib/client.js written (${(module.length / 1024).toFixed(1)} KiB)`)
}
