/* ==========================================================================
 * mock-bridge.js —— 预览用的假宿主桥（**不参与构建**，只给 scripts/preview/serve.mjs 用）
 *
 * 目的：让 client/app.js 在脱离 DSH 的普通浏览器里也能完整跑起来，
 *       从而用 headless Edge 截图核对配色 / 布局 / 交互。
 *
 * 与真桥（client/boot.js 的 __GL_makeBridge__）的差别只有两处：
 *   · 数据来自 demo-data.js 的内存对象，而不是 `/goodluck/api/snapshot`；
 *   · hostTheme() 读 `window.__GL_HOST_THEME__`（可用 ?host=dark|light 或
 *     window.__setHostTheme() 切换），用来验证「跟随宿主」这条链路。
 * 其余方法名与语义必须与真桥保持一致 —— app.js 只认这一份契约。
 * ========================================================================== */
(function () {
  'use strict';

  const C = window.GL_CORE;
  const DB = window.GL_DATA;
  let rev = 1;

  /* 预览专用：演示数据只带 1 张草稿，验证不了「AI 一次识别多张票」这条路径
     （逐条列出 / 逐条丢弃 / 丢一条另一条还在）。这里补第 2 张，日期与期号都按
     同一套确定性规则推算，不引入随机。 */
  if (DB.drafts.length < 2) {
    const first = DB.drafts[0];
    const drawDate = C.nextDrawDate('dlt', DB.TODAY);
    const bets = [
      { index: 1, red: ['03', '12', '21', '27', '33'], blue: ['02', '09'], mult: 1 },
      { index: 2, red: ['05', '14', '22', '28', '35'], blue: ['04', '11'], mult: 1 }
    ];
    DB.drafts.push({
      id: 'D-20261204-2232',
      source: 'photo',
      batchId: first ? first.batchId : '20261204-2231-intake',
      createdAt: first ? first.createdAt : `${DB.TODAY}T14:31:00.000Z`,
      expiresAt: first ? first.expiresAt : '2026-12-05T14:31:00.000Z',
      payload: {
        lotteryType: 'dlt',
        period: C.issueOfDate('dlt', drawDate),
        drawDate,
        multiplier: 1,
        bets,
        totalAmountCent: C.ticketAmountCent(bets.map(b => ({ ...b, lotteryType: 'dlt' })))
      },
      confidenceNote: '票面清晰，期号与号码均已识别。'
    });
  }

  const q = new URLSearchParams(location.search);
  window.__GL_HOST_THEME__ = q.get('host') === 'dark' ? 'dark' : 'light';

  /** 模拟宿主切主题：既改桥返回值，也改 body 属性（app.js 两条链路都监听）。 */
  window.__setHostTheme__ = function (t) {
    window.__GL_HOST_THEME__ = t === 'dark' ? 'dark' : 'light';
    if (window.__GL_HOST_THEME__ === 'dark') document.body.setAttribute('data-ds-dark-theme', '');
    else document.body.removeAttribute('data-ds-dark-theme');
    return window.__GL_HOST_THEME__;
  };
  if (window.__GL_HOST_THEME__ === 'dark') document.body.setAttribute('data-ds-dark-theme', '');

  /** 模拟宿主**主题服务**变化但完全不碰 DOM 属性（DSH 切主题未必改 body 属性）。
      boot.js 会把 ctx.theme 的 `theme/change` 转成这个事件 —— 只靠 MutationObserver
      的实现会在这里漏掉，所以预览必须能单独喂这条通道。 */
  window.__emitHostThemeOnly__ = function (t) {
    window.__GL_HOST_THEME__ = t === 'dark' ? 'dark' : 'light';
    window.dispatchEvent(new CustomEvent('gl-host-theme'));
    return window.__GL_HOST_THEME__;
  };

  const clone = (o) => JSON.parse(JSON.stringify(o));
  const nextId = (p) => `${p}-${Date.now().toString(36)}-${Math.floor(Math.random() * 1e4)}`;

  function findTicket(id) { return DB.tickets.find(t => t.id === id); }

  function makeTicket(payload, source) {
    const rule = C.RULES[payload.lotteryType];
    const bets = payload.bets.map((b, i) => ({
      index: i + 1,
      red: C.sortBalls(b.red),
      blue: C.sortBalls(b.blue),
      mult: b.mult
    }));
    return {
      id: nextId('T'),
      lotteryType: payload.lotteryType,
      period: payload.period,
      drawDate: payload.drawDate,
      bets,
      betCount: bets.length,
      multiplier: payload.multiplier || 1,
      totalAmountCent: payload.totalAmountCent != null
        ? payload.totalAmountCent
        : C.ticketAmountCent(bets.map(b => ({ ...b, lotteryType: payload.lotteryType }))),
      source: source || 'manual',
      createdAt: new Date().toISOString(),
      redeemedAt: null
    };
  }

  function logSync(kind, ok, detail) {
    DB.syncLog.unshift({ id: nextId('S'), at: new Date().toISOString(), kind, ok, detail });
    if (DB.syncLog.length > 200) DB.syncLog.length = 200;
  }

  const tick = () => { rev++; };

  window.__GL_BRIDGE__ = {
    snapshot: async () => { tick(); return clone(DB); },
    version: async () => String(rev),

    saveTicket: async (payload) => {
      const ticket = makeTicket(payload, payload.source || 'manual');
      DB.tickets.unshift(ticket);
      logSync('intake', true, `手动录入 1 张票（${ticket.period} 期）`);
      tick();
      return { ticket };
    },

    confirmDraft: async (draftId, patch) => {
      const i = DB.drafts.findIndex(d => d.id === draftId);
      const ticket = makeTicket(patch, 'photo');
      DB.tickets.unshift(ticket);
      if (i >= 0) DB.drafts.splice(i, 1);
      logSync('intake', true, `AI 草稿 ${draftId} 已确认存档（${ticket.period} 期）`);
      tick();
      return { ticket };
    },

    discardDraft: async (id) => {
      const i = DB.drafts.findIndex(d => d.id === id);
      if (i >= 0) DB.drafts.splice(i, 1);
      tick();
      return { ok: true };
    },

    deleteTicket: async (id) => {
      const i = DB.tickets.findIndex(t => t.id === id);
      if (i >= 0) DB.tickets.splice(i, 1);
      tick();
      return { ok: true };
    },

    redeem: async (id) => {
      const t = findTicket(id);
      if (t && !t.redeemedAt) t.redeemedAt = new Date().toISOString();
      tick();
      return { ticket: t };
    },

    saveProfile: async (patch) => { Object.assign(DB.profile, patch); tick(); return DB.profile; },

    automationStatus: async () => {
      const a = DB.automation;
      const exists = a.hostTaskExists !== false && !!a.enabled;
      return {
        ...a,
        hostTaskExists: exists,
        hostTaskId: exists ? 'preview-task-1' : null,
        hostStatus: exists ? 'active' : null,
        scheduleMissing: !!a.enabled && !exists,
        hostNextRunAt: exists ? (a.nextRunAt || null) : null,
      };
    },

    setAutomation: async (enabled, time) => {
      DB.automation.enabled = !!enabled;
      DB.automation.hostTaskExists = !!enabled;
      if (time) DB.automation.time = time;
      tick();
      return DB.automation;
    },

    importBundle: async (bundle) => {
      const tickets = (bundle && bundle.tickets) || [];
      const draws = (bundle && bundle.draws) || {};
      let imported = 0, skipped = 0;
      tickets.forEach((t) => {
        if (DB.tickets.some(x => x.id === t.id)) { skipped++; return; }
        DB.tickets.push(t); imported++;
      });
      Object.assign(DB.draws, draws);
      tick();
      return { imported, skipped, rejected: 0, draws: Object.keys(draws).length };
    },

    clearAll: async () => {
      DB.tickets.length = 0;
      DB.drafts.length = 0;
      DB.draws = {};
      tick();
      return { ok: true };
    },

    exportFile: async () => {
      const blob = new Blob([JSON.stringify(DB, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `goodluck-export-preview.json`;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 2000);
      return { ok: true };
    },

    /** 预览里没有 uiWorkspace：只把引导语打到控制台，行为与真桥的「不自动发送」一致。 */
    handoff: async (text) => {
      window.__LAST_HANDOFF__ = text;
      console.info('[handoff 预览]', text);
      return { ok: true };
    },

    hostTheme: () => window.__GL_HOST_THEME__,
  };
})();
