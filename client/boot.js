/* ==========================================================================
 * boot.js —— 把独立原型装进 DSH 的 Slot 里
 *
 * 原型是一个整页应用（自己拥有 body / 路由 / 弹层）。装进 DSH 后它必须：
 *   ① 只活在自己的根节点 `#glApp` 里（`window.__GL_ROOT__`）；
 *   ② 数据不再来自 data.js，而来自 Host 的 `/goodluck/api/snapshot`；
 *   ③ 所有写操作走 `window.__GL_BRIDGE__`（Host 唯一操作层），写完拉回快照重绘。
 *
 * 生命周期：应用只在首次挂载时初始化一次。DSH 切走再切回只是把同一个根节点
 * 从旧容器搬到新容器 —— 不重复 boot、不重复绑定 document 监听。
 * ========================================================================== */

let __GL_INSTANCE__ = null;   // { app, booted }
let __GL_BRIDGE_IMPL__ = null;

/** 把 App 根节点接到当前容器上（没有就创建并 boot 一次）。 */
function __GL_attach__(host, bridge) {
  if (__GL_INSTANCE__) {
    host.appendChild(__GL_INSTANCE__.app);
    try { window.GL_APP && window.GL_APP.refresh && window.GL_APP.refresh(); } catch (e) {}
    return Promise.resolve();
  }

  const app = document.createElement('div');
  app.className = 'gl-app';
  app.id = 'glApp';
  host.appendChild(app);

  window.__GL_ROOT__ = app;
  window.__GL_BRIDGE__ = bridge;

  return bridge.snapshot().then((snap) => {
    window.GL_DATA = snap;
    app.innerHTML = __GL_HTML__;
    /* 样式跟着根节点走：卸载时一起被摘掉，不会在宿主里留下孤儿 <style> */
    const style = document.createElement('style');
    style.setAttribute('data-goodluck', '');
    style.textContent = __GL_CSS__;
    app.appendChild(style);
    __GL_APP__();                       // 原型主程序（IIFE）在这里跑起来
    __GL_INSTANCE__ = { app, booted: true };
    try { window.__GL_beacon__ && window.__GL_beacon__('page-ready'); } catch (e) {}
  });
}

/** 只摘下来，不销毁：保留 DOM 与状态，下次挂回同一份实例。 */
function __GL_detach__(app) {
  if (app && app.parentNode) app.parentNode.removeChild(app);
}

/** 脱离 DSH 单独渲染时的入口（本地预览 / 截图验收用；宿主里不会用到）。 */
window.__GL_DEBUG__ = { attach: __GL_attach__, makeBridge: __GL_makeBridge__ };

/* ------------------------------------------------------------------ bridge */
function __GL_makeBridge__(ctx) {
  /* 宿主主题变化事件。
     ★ 只盯 DOM 属性不够稳：DSH 切主题时未必会改 body[data-ds-dark-theme]，
       主题服务（ctx.theme）才是权威来源。这里订阅它，再转成插件自己的事件，
       app.js 里只认这个事件 + DOM/系统配色兜底。幂等：bridge 只接一次。 */
  try {
    if (ctx && typeof ctx.on === 'function' && !window.__GL_THEME_WIRED__) {
      window.__GL_THEME_WIRED__ = true;
      ctx.on('theme/change', () => {
        try { window.dispatchEvent(new CustomEvent('gl-host-theme')); } catch (e) {}
      });
    }
  } catch (e) { /* 老版本宿主没有主题事件：靠 app.js 的 DOM / 系统配色兜底 */ }

  const api = async (path, init) => {
    const res = await fetch(`/goodluck/api${path}`, {
      credentials: 'same-origin',
      headers: init && init.body ? { 'content-type': 'application/json' } : undefined,
      ...init,
    });
    let body = null;
    try { body = await res.json(); } catch (e) { /* 非 JSON */ }
    if (!res.ok || !body || body.ok === false) {
      const err = new Error((body && body.message) || `请求失败（HTTP ${res.status}）`);
      err.code = body && body.code;
      throw err;
    }
    return body.data;
  };
  const post = (path, payload) => api(path, { method: 'POST', body: JSON.stringify(payload || {}) });

  return {
    snapshot: () => api('/snapshot'),
    /* ★ 只回标量修订号：/version 的响应 data 是 `{ rev }`，早先原样返回对象，
       页面拿对象做 `===` 比较永远不等 ⇒ 每 5s 整页重绘一次。 */
    version: () => api('/version').then((r) => (r && typeof r === 'object' ? r.rev : r)),
    saveTicket: (payload) => post('/ticket', payload),
    confirmDraft: (draftId, patch) => post('/ticket/confirm', { draftId, patch }),
    discardDraft: (id) => post('/draft/discard', { id }),
    deleteTicket: (id) => post('/ticket/delete', { id }),
    redeem: (id) => post('/ticket/redeem', { id }),
    saveProfile: (patch) => post('/profile', patch),
    setAutomation: (enabled, time) => post('/automation', { enabled, time }),
    automationStatus: () => api('/automation'),
    importBundle: (bundle, mode) => post('/import', { bundle, mode }),
    clearAll: () => post('/clear', {}),
    exportFile: async () => {
      const res = await fetch('/goodluck/api/export', { credentials: 'same-origin' });
      if (!res.ok) throw new Error(`导出失败（HTTP ${res.status}）`);
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `goodluck-export-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 4000);
    },
    /** 新建会话 + 把引导语预填进输入框（不自动发送）。 */
    handoff: async (text) => {
      const ws = ctx && ctx.uiWorkspace;
      if (!ws || typeof ws.startSession !== 'function') {
        throw new Error('当前 DSH 版本没有 uiWorkspace.startSession，无法新建会话');
      }
      ws.startSession(undefined, { prompt: text, whenDraftExists: 'append' });
    },
    hostTheme: () => {
      try {
        const snap = ctx && ctx.theme && ctx.theme.getTheme && ctx.theme.getTheme();
        const scheme = snap && snap.active && snap.active.colorScheme;
        return scheme === 'dark' ? 'dark' : 'light';
      } catch (e) {
        return null;
      }
    },
  };
}

/* ------------------------------------------------------- 侧栏图标（g+ 描边） */

function __GL_Icon__(props) {
  if (!__GL_Icon__.logged) {
    __GL_Icon__.logged = true;
    try { window.__GL_beacon__ && window.__GL_beacon__('icon-render'); } catch (e) {}
  }
  const size = (props && props.size) || 18;
  const h = __GL_REACT_H__;
  return h('svg', {
    viewBox: '0 0 24 24', width: size, height: size, 'aria-hidden': true,
    style: { display: 'block' },
  },
    h('g', {
      fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round',
    },
      h('circle', { cx: 9.2, cy: 9.8, r: 4.6 }),
      h('path', { d: 'M13.8 5.4v8.4c0 2.6-1.7 4.4-4.2 4.4' }),
    ),
    h('g', { fill: 'currentColor' },
      h('rect', { x: 17.1, y: 9.1, width: 5.2, height: 2.4, rx: 1.2 }),
      h('rect', { x: 18.5, y: 7.7, width: 2.4, height: 5.2, rx: 1.2 }),
    ),
  );
}
