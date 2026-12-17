/**
 * 预览服务：把「真正会装进 DSH 的那份资产」摆到浏览器里，用 headless Edge 截图核对。
 *
 * 关键点（踩过的坑）：
 *   · CSS **必须**走 build-client.mjs 的 buildAssets()（同一套作用域收窄），
 *     否则截图核对的是「整页应用的 CSS」，而不是装进 `.gl-app` 之后的那份；
 *   · 页面要摆一个**宿主外框**（侧栏 + 顶栏 + 宿主色背景），否则看不出插件配色
 *     和 DSH 放在一起是否协调 —— 这正是本次要解决的问题；
 *   · 脚本顺序有讲究：core → demo-data（要用 core）→ mock-bridge（要用 data）
 *     → 灌 HTML/样式 → 最后才执行 app.js（它 boot 时要能查到 DOM）。
 *
 * 用法：node scripts/preview/serve.mjs [port]
 */
import { createServer } from 'node:http'
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { buildAssets } from '../build-client.mjs'

const HERE = dirname(fileURLToPath(import.meta.url))
const ROOT = join(HERE, '..', '..')
const PORT = Number(process.argv[2] || 8931)

const readHere = (p) => readFileSync(join(HERE, p), 'utf8')
const guard = (s) => s.replace(/<\/script>/gi, '<\\/script>')

/* 宿主外框：取值抄自 DSH 应用包（app.asar）里的 body{--dsw-alias-*}（浅/深两套），
   只用来给插件一个「邻居」，不改插件自己的任何令牌。 */
const HOST_CSS = `
:root {
  --dsw-alias-bg-base: #FFFFFF;
  --dsw-alias-bg-layer-1: #FFFFFF;
  --dsw-alias-bg-module-platform: #F9FAFB;
  --dsw-alias-border-l1: rgba(15,17,21,.06);
  --dsw-alias-label-primary: #0F1115;
  --dsw-alias-label-secondary: #61666B;
  --dsw-alias-label-tertiary: #81858C;
  --dsw-alias-font-body: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei UI", system-ui, sans-serif;
}
body[data-ds-dark-theme] {
  --dsw-alias-bg-base: #151517;
  --dsw-alias-bg-layer-1: #232324;
  --dsw-alias-bg-module-platform: #151517;
  --dsw-alias-border-l1: rgba(255,255,255,.08);
  --dsw-alias-label-primary: #F2F3F5;
  --dsw-alias-label-secondary: #A9AEB5;
  --dsw-alias-label-tertiary: #7C828A;
}
html, body { height: 100%; margin: 0; }
body {
  font: 400 14px/1.55 var(--dsw-alias-font-body);
  background: var(--dsw-alias-bg-base);
  color: var(--dsw-alias-label-primary);
  -webkit-font-smoothing: antialiased;
}
/* 模拟 DSH 窗口：左侧会话栏 + 顶栏 + 主区（插件就挂在主区里） */
.host { display: grid; grid-template-columns: 220px minmax(0, 1fr); height: 100%; }
.host__side {
  border-right: 1px solid var(--dsw-alias-border-l1);
  background: var(--dsw-alias-bg-layer-1);
  padding: 14px 12px; display: flex; flex-direction: column; gap: 6px;
}
.host__logo { font-weight: 700; font-size: 15px; padding: 4px 8px 12px; }
.host__item {
  height: 32px; padding: 0 10px; border-radius: 8px;
  display: flex; align-items: center; gap: 8px;
  font-size: 13px; color: var(--dsw-alias-label-secondary);
}
.host__item.is-on { background: var(--dsw-alias-bg-module-platform); color: var(--dsw-alias-label-primary); font-weight: 600; }
.host__dot { width: 16px; height: 16px; border-radius: 5px; background: currentColor; opacity: .35; flex: 0 0 16px; }
.host__main { display: flex; flex-direction: column; min-width: 0; min-height: 0; }
.host__top {
  height: 44px; flex: 0 0 44px; padding: 0 16px;
  display: flex; align-items: center; gap: 10px;
  border-bottom: 1px solid var(--dsw-alias-border-l1);
  font-size: 13px; color: var(--dsw-alias-label-secondary);
}
.host__pill {
  margin-left: auto; height: 26px; padding: 0 10px; border-radius: 999px;
  border: 1px solid var(--dsw-alias-border-l1);
  display: inline-flex; align-items: center; font-size: 12px;
}
.host__slot { flex: 1; min-height: 0; min-width: 0; }
.host__slot > .gl-app-host { height: 100%; }
/* ?frame=0：去掉宿主外框，只看插件本身（配色核对时两个都要看） */
body.no-frame .host { display: block; height: auto; }
body.no-frame .host__side, body.no-frame .host__top { display: none; }
body.no-frame .host__slot, body.no-frame .gl-app-host { height: auto; }
body.no-frame .gl-app { height: auto; overflow: visible; }
`

const HOST_HTML = `
<div class="host">
  <nav class="host__side" aria-label="DSH 侧栏（模拟）">
    <div class="host__logo">DeepSeek Harness</div>
    <div class="host__item"><i class="host__dot"></i>新对话</div>
    <div class="host__item"><i class="host__dot"></i>彩票小助手 · 需求</div>
    <div class="host__item is-on"><i class="host__dot"></i>好运夹</div>
    <div class="host__item"><i class="host__dot"></i>agent-todo</div>
  </nav>
  <div class="host__main">
    <div class="host__top">
      <span>好运夹</span>
      <span class="host__pill">DSH 宿主外框（仅预览用）</span>
    </div>
    <div class="host__slot"><div class="gl-app-host"><div id="glApp" class="gl-app"></div></div></div>
  </div>
</div>
`

function page() {
  const a = buildAssets(ROOT)
  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>好运夹 · DSH 宿主内预览</title>
<style>${HOST_CSS}</style>
</head>
<body>
${HOST_HTML}
<script>
if (new URLSearchParams(location.search).get('frame') === '0') document.body.classList.add('no-frame');
window.__GL_ROOT__ = document.getElementById('glApp');
window.__GL_HTML__ = ${JSON.stringify(a.html)};
</script>
<script>${guard(a.core)}</script>
<script>${guard(readHere('demo-data.js'))}</script>
<script>${guard(readHere('mock-bridge.js'))}</script>
<script>
/* 灌 HTML + 样式（复刻 boot.js 的 __GL_attach__） */
(function () {
  var root = window.__GL_ROOT__;
  root.innerHTML = window.__GL_HTML__;
  var style = document.createElement('style');
  style.setAttribute('data-goodluck', '');
  style.textContent = ${JSON.stringify(a.css)};
  root.appendChild(style);
})();
</script>
<script>${guard(a.app)}</script>
</body>
</html>`
}

const server = createServer((req, res) => {
  const url = new URL(req.url, `http://127.0.0.1:${PORT}`)
  if (url.pathname === '/' || url.pathname === '/index.html') {
    res.writeHead(200, { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' })
    res.end(page())
    return
  }
  res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' })
  res.end('not found')
})

server.listen(PORT, '127.0.0.1', () => {
  console.log(`preview: http://127.0.0.1:${PORT}/index.html`)
})
