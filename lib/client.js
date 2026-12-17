/* 自动生成，不要手改：npm run build（源在 client/ 与 shared/） */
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
      const __GL_CSS__ = `.gl-app{
  
  --bg-page: #F6F3EC;            
  --surface-card: #FFFFFF;
  --surface-raised: #FFFFFF;
  --surface-sunken: #F1EDE4;     
  --surface-pressed: #E8E3D7;
  --line-subtle: rgba(36, 35, 32, 0.07);
  --line-strong: rgba(36, 35, 32, 0.13);
  --border-control: #8A8377;     

  
  --text-primary: #23211D;
  --text-secondary: #5F5A50;
  --text-muted: #6F695D;         
  --text-placeholder: #8A8377;
  --text-disabled: #B3AC9F;

  
  --action-bg: #242320;          
  --action-text: #FAF7F0;        
  --action-text-sub: #D8D2C6;
  --action-bg-pressed: #3B3833;
  --action-bg-disabled: #E8E3D7;
  --action-text-disabled: #9A9386;

  --selection-bg: #242320;       
  --selection-text: #FAF7F0;

  
  --accent: #E0844B;
  --accent-text: #A4501D;
  --accent-soft-bg: #FCF0E5;     
  --accent-soft-border: #F3D2B8;
  --accent-on: #FFFFFF;

  --brand-orange: #ED945F;       

  
  --handoff-bg: #ED945F;
  --handoff-bg-hover: #E4813F;
  --handoff-bg-pressed: #D3722F;
  --handoff-bg-disabled: #F6DDCE;
  --handoff-text: #242320;       
  --handoff-text-disabled: #A98B79;

  
  --attention-bg: #FAF0DC;
  --attention-text: #7A5211;
  --attention-badge-bg: #E9A23B;
  --attention-badge-text: #241B0A;
  --reward-text: #955A07;        
  --success-bg: #E3F2E6;
  --success-text: #1D6A3B;
  --danger-bg: #FBE6E1;
  --danger-text: #A62B21;
  --neutral-badge-bg: #F1EDE4;
  --neutral-badge-text: #5F5A50;
  --strong-badge-bg: #242320;
  --strong-badge-text: #FAF7F0;

  --overlay: rgba(24, 22, 18, 0.46);

  
  --focus-ring: #C25F28;

  
  --ball-red-fill: #D6352D;      
  --ball-blue-fill: #2F5BD8;     
  --ball-on-fill: #FFFFFF;
  --ball-muted-fill: #ECE8DE;
  --ball-muted-text: #5F5A50;
  --ball-red-text: #B3261E;
  --ball-blue-text: #1D4ED8;
  --type-red-bg: #FBE9E6;
  --type-blue-bg: #E6ECFB;

  
  --heat-0: #EDE9E0;
  --heat-1: #D6E9D3;
  --heat-2: #A8D7AE;
  --heat-3: #3B9160;            
  --heat-4: #1C7A45;            
  --heat-ring: #23211D;
  --heat-on-hi: #FFFFFF;         

  
  --elev-1: 0 0 0 1px rgba(36, 35, 32, 0.055), 0 1px 2px rgba(36, 35, 32, 0.04);
  --elev-2: 0 0 0 1px rgba(36, 35, 32, 0.08), 0 8px 24px rgba(36, 35, 32, 0.09);
  --elev-3: 0 0 0 1px rgba(36, 35, 32, 0.10), 0 16px 48px rgba(36, 35, 32, 0.18);

  
  --cell: 44px;                  
  --cell-gap: 6px;
  --cell-pitch: 50px;
  --radius-cell: 8px;
  --radius-card: 16px;
  --radius-ctl: 8px;
  --radius-pill: 999px;

  
  --font-body: var(--dsw-alias-font-body, -apple-system, BlinkMacSystemFont, "Segoe UI",
    "PingFang SC", "HarmonyOS Sans SC", "Hiragino Sans GB", "Microsoft YaHei UI", "Microsoft YaHei",
    system-ui, sans-serif);
  --font-brand: "Outfit", "Poppins", "Century Gothic", "Avenir Next", "Segoe UI", system-ui, sans-serif;
  --font-mono: "SF Mono", "Cascadia Mono", "JetBrains Mono", Consolas, monospace;

  
  --fs-title: 20px;
  --fs-section: 15px;
  --fs-btn: 14px;
  --fs-body: 14px;
  --fs-sub: 13px;
  --fs-2: 12px;
  --fs-micro: 11px;

  --content-max: 1180px;
}
.gl-app[data-theme="dark"]{
  color-scheme: dark;

  
  --bg-page: #141311;
  --surface-card: #1E1C19;
  --surface-raised: #282521;
  --surface-sunken: #191715;
  --surface-pressed: #322E29;
  --line-subtle: rgba(250, 247, 240, 0.07);
  --line-strong: rgba(250, 247, 240, 0.13);
  --border-control: #8C8578;

  
  --text-primary: #F4F0E7;
  --text-secondary: #CFC8BA;
  --text-muted: #A79F91;
  --text-placeholder: #8C8578;
  --text-disabled: #615C52;

  
  --action-bg: #F4F0E7;
  --action-text: #1A1816;
  --action-text-sub: #4A463F;
  --action-bg-pressed: #E2DCD0;
  --action-bg-disabled: #322E29;
  --action-text-disabled: #8C8578;

  --selection-bg: #F4F0E7;
  --selection-text: #1A1816;

  --accent: #F0A272;
  --accent-text: #F3AE80;
  --accent-soft-bg: #2A211B;
  --accent-soft-border: #45352A;
  --accent-on: #1A1816;

  --brand-orange: #ED945F;

  
  --handoff-bg: #ED945F;
  --handoff-bg-hover: #F3A470;
  --handoff-bg-pressed: #E0874C;
  --handoff-bg-disabled: #4A3A2F;
  --handoff-text: #242320;
  --handoff-text-disabled: #8C7565;

  
  --attention-bg: #2B2418;
  --attention-text: #F1B85C;
  --attention-badge-bg: #E9A23B;
  --attention-badge-text: #241B0A;
  --reward-text: #F1B85C;
  --success-bg: #1B2F23;
  --success-text: #84DBA2;
  --danger-bg: #361D1A;
  --danger-text: #F49C90;
  --neutral-badge-bg: #322E29;
  --neutral-badge-text: #CFC8BA;
  --strong-badge-bg: #35312C;
  --strong-badge-text: #F4F0E7;

  --overlay: rgba(0, 0, 0, 0.62);

  --focus-ring: #F0A272;

  
  --ball-red-fill: #D93A32;      
  --ball-blue-fill: #446CE0;     
  --ball-on-fill: #FFFFFF;
  --ball-muted-fill: #322E29;
  --ball-muted-text: #CFC8BA;
  --ball-red-text: #F59E95;
  --ball-blue-text: #9DB8FF;
  --type-red-bg: #3A201D;
  --type-blue-bg: #1D2740;

  
  --heat-0: #262320;
  --heat-1: #1C3326;
  --heat-2: #215038;
  --heat-3: #2C7A4C;
  --heat-4: #46C17A;
  --heat-ring: #F4F0E7;
  --heat-on-hi: #101010;

  
  --elev-1: 0 0 0 1px rgba(250, 247, 240, 0.06);
  --elev-2: 0 0 0 1px rgba(250, 247, 240, 0.10);
  --elev-3: 0 0 0 1px rgba(250, 247, 240, 0.14), 0 16px 48px rgba(0, 0, 0, 0.5);
}
:where(.gl-app) *, :where(.gl-app) *::before, :where(.gl-app) *::after{ box-sizing: border-box; }
:where(.gl-app) [hidden]{ display: none !important; }
.gl-app, .gl-app{ height: 100%; }
.gl-app{
  margin: 0;
  background: var(--bg-page);
  color: var(--text-primary);
  font: 400 var(--fs-body) / 1.55 var(--font-body);
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;
}
:where(.gl-app) h1, :where(.gl-app) h2, :where(.gl-app) h3, :where(.gl-app) p{ margin: 0; }
:where(.gl-app) button{ font: inherit; color: inherit; }
:where(.gl-app) :where(a, button, input, select, textarea, [tabindex], [role="button"], [role="switch"]):focus-visible{
  outline: 2px solid var(--focus-ring);
  outline-offset: 2px;
}
:where(.gl-app) .tbl tbody tr.is-clickable:focus-visible{ outline: 2px solid var(--focus-ring); outline-offset: -2px; }
:where(.gl-app) .num, :where(.gl-app) .money{ font-variant-numeric: tabular-nums; }
:where(.gl-app) .money{ text-align: right; }
:where(.gl-app) .ico{
  width: 18px; height: 18px; flex: 0 0 18px;
  fill: none; stroke: currentColor; stroke-width: 1.7;
  stroke-linecap: round; stroke-linejoin: round;
}
:where(.gl-app) .ico--sm{ width: 14px; height: 14px; flex-basis: 14px; stroke-width: 1.9; }
:where(.gl-app) .ico--btn{ width: 16px; height: 16px; flex-basis: 16px; stroke-width: 1.8; }
:where(.gl-app) .btn--sm .ico--btn{ width: 14px; height: 14px; flex-basis: 14px; stroke-width: 1.9; }
:where(.gl-app) .btn--xs .ico--btn{ width: 13px; height: 13px; flex-basis: 13px; stroke-width: 2; }
:where(.gl-app) .btn--lg .ico--btn{ width: 18px; height: 18px; flex-basis: 18px; stroke-width: 1.7; }
:where(.gl-app) .topbar{
  position: sticky; top: 0; z-index: 40;
  height: 56px; padding: 0 24px;
  display: flex; align-items: center; gap: 20px;
  background: var(--bg-page);
  border-bottom: 1px solid var(--line-subtle);
}
:where(.gl-app) .topbar__brand{ display: flex; align-items: center; gap: 9px; flex: 0 0 auto; }
:where(.gl-app) .wordmark{
  font: 700 20px/1 var(--font-brand);
  letter-spacing: -0.02em;
  color: var(--text-primary);
  display: inline-flex; align-items: center;
}
:where(.gl-app) .wordmark__plus{
  position: relative; display: inline-block;
  width: 0.62em; height: 0.62em; margin-left: 0.1em;
}
:where(.gl-app) .wordmark__plus::before, :where(.gl-app) .wordmark__plus::after{
  content: ""; position: absolute; left: 50%; top: 50%;
  background: var(--brand-orange); border-radius: 999px;
  transform: translate(-50%, -50%);
}
:where(.gl-app) .wordmark__plus::before{ width: 100%; height: 0.24em; }
:where(.gl-app) .wordmark__plus::after{ width: 0.24em; height: 100%; }
:where(.gl-app) .topbar__cn{
  font-size: var(--fs-2); color: var(--text-muted);
  letter-spacing: 0.08em;
}
:where(.gl-app) .topbar__tools{ margin-left: auto; display: flex; align-items: center; gap: 8px; }
:where(.gl-app) .localchip{
  display: inline-flex; align-items: center; gap: 6px;
  height: 28px; padding: 0 10px;
  border: 0; border-radius: var(--radius-pill);
  background: var(--surface-sunken);
  color: var(--text-secondary);
  font-size: var(--fs-2); white-space: nowrap;
  cursor: pointer; transition: background .12s, color .12s;
}
:where(.gl-app) .localchip:hover{ background: var(--surface-pressed); color: var(--text-primary); }
:where(.gl-app) .localchip__dot{
  width: 6px; height: 6px; border-radius: 50%;
  background: var(--success-text);
}
:where(.gl-app) .iconbtn{
  width: 36px; height: 36px; padding: 0;
  display: inline-flex; align-items: center; justify-content: center;
  border: 0; border-radius: var(--radius-ctl);
  background: transparent; color: var(--text-secondary);
  cursor: pointer; transition: background .12s;
}
:where(.gl-app) .iconbtn:hover{ background: var(--surface-sunken); color: var(--text-primary); }
:where(.gl-app) .iconbtn.is-on{ background: var(--selection-bg); color: var(--selection-text); }
:where(.gl-app) .iconbtn__sun, :where(.gl-app) .iconbtn__moon{ display: none; }
.gl-app[data-theme="light"] .iconbtn__sun{ display: block; }
.gl-app[data-theme="dark"] .iconbtn__moon{ display: block; }
:where(.gl-app) .seg{
  display: inline-flex; align-items: center; gap: 2px; padding: 3px;
  border-radius: 10px;
  background: var(--surface-sunken);
  box-shadow: inset 0 0 0 1px var(--line-subtle);
}
:where(.gl-app) .seg__item{
  height: 30px; padding: 0 16px;
  border: 0; border-radius: 7px; background: transparent;
  color: var(--text-secondary);
  font-size: var(--fs-body); font-weight: 500;
  cursor: pointer; white-space: nowrap;
  transition: background .12s, color .12s;
}
:where(.gl-app) .seg__item:hover{ color: var(--text-primary); }
:where(.gl-app) .seg__item.is-on{
  background: var(--selection-bg); color: var(--selection-text);
}
:where(.gl-app) .seg--sm .seg__item{ height: 28px; padding: 0 12px; font-size: var(--fs-sub); }
:where(.gl-app) .page{ max-width: var(--content-max); margin: 0 auto; padding: 20px 24px 72px; }
:where(.gl-app) .view{ display: none; }
:where(.gl-app) .view.is-on{ display: block; }
:where(.gl-app) .stack{ display: flex; flex-direction: column; gap: 16px; min-width: 0; }
:where(.gl-app) .card{
  background: var(--surface-card);
  border-radius: var(--radius-card);
  box-shadow: var(--elev-1);
  padding: 18px 20px;
  min-width: 0;
}
:where(.gl-app) .card__head{ display: flex; align-items: center; gap: 10px; margin-bottom: 14px; }
:where(.gl-app) .card__head-flex{ flex: 1; min-width: 0; }
:where(.gl-app) .card__head-sub{ font-size: var(--fs-2); color: var(--text-muted); }
:where(.gl-app) .sec-title{ font-size: var(--fs-section); font-weight: 600; letter-spacing: .01em; }
:where(.gl-app) .sec-sub{ font-size: var(--fs-sub); font-weight: 600; color: var(--text-secondary); }
:where(.gl-app) .btn{
  display: inline-flex; align-items: center; justify-content: center; gap: 6px;
  height: 36px; padding: 0 15px;
  border: 0; border-radius: 9px;
  font-size: var(--fs-btn); font-weight: 600; letter-spacing: .01em;
  cursor: pointer; white-space: nowrap;
  transition: background .12s, color .12s, box-shadow .12s, opacity .12s;
}
:where(.gl-app) .btn:disabled{ cursor: not-allowed; }
:where(.gl-app) .btn > .ico{ flex: 0 0 auto; }
:where(.gl-app) .btn--primary{ background: var(--action-bg); color: var(--action-text); }
:where(.gl-app) .btn--primary:hover:not(:disabled){ background: var(--action-bg-pressed); }
:where(.gl-app) .btn--primary:disabled{ background: var(--action-bg-disabled); color: var(--action-text-disabled); }
:where(.gl-app) .btn--ghost{
  background: var(--surface-card); color: var(--text-primary);
  font-weight: 500;
  box-shadow: inset 0 0 0 1px var(--line-strong);
}
:where(.gl-app) .btn--ghost:hover:not(:disabled){ background: var(--surface-sunken); }
:where(.gl-app) .btn--ghost:active:not(:disabled){ background: var(--surface-pressed); }
:where(.gl-app) .btn--ghost:disabled{ color: var(--text-disabled); box-shadow: inset 0 0 0 1px var(--line-subtle); }
:where(.gl-app) .btn--danger{ background: var(--danger-bg); color: var(--danger-text); font-weight: 600; }
:where(.gl-app) .btn--danger:hover:not(:disabled){ opacity: .86; }
:where(.gl-app) .btn--handoff{ background: var(--handoff-bg); color: var(--handoff-text); }
:where(.gl-app) .btn--handoff:hover:not(:disabled){ background: var(--handoff-bg-hover); }
:where(.gl-app) .btn--handoff:active:not(:disabled){ background: var(--handoff-bg-pressed); }
:where(.gl-app) .btn--handoff:disabled{ background: var(--handoff-bg-disabled); color: var(--handoff-text-disabled); }
:where(.gl-app) .btn--sm{ height: 30px; padding: 0 12px; font-size: var(--fs-sub); border-radius: 8px; gap: 5px; }
:where(.gl-app) .btn--lg{ height: 42px; padding: 0 20px; font-size: 15px; border-radius: 11px; gap: 8px; }
:where(.gl-app) .btn--xs{ height: 28px; padding: 0 10px; font-size: var(--fs-2); border-radius: 8px; font-weight: 500; gap: 4px; }
:where(.gl-app) .badge{
  display: inline-flex; align-items: center; gap: 4px;
  height: 20px; padding: 0 8px; border-radius: var(--radius-pill);
  font-size: var(--fs-micro); font-weight: 600; white-space: nowrap;
}
:where(.gl-app) .badge--strong{ background: var(--strong-badge-bg); color: var(--strong-badge-text); }
:where(.gl-app) .badge--neutral{ background: var(--neutral-badge-bg); color: var(--neutral-badge-text); }
:where(.gl-app) .badge--attention{ background: var(--attention-badge-bg); color: var(--attention-badge-text); }
:where(.gl-app) .badge--success{ background: var(--success-bg); color: var(--success-text); }
:where(.gl-app) .badge--danger{ background: var(--danger-bg); color: var(--danger-text); }
:where(.gl-app) .badge--red{ background: var(--type-red-bg); color: var(--ball-red-text); }
:where(.gl-app) .badge--blue{ background: var(--type-blue-bg); color: var(--ball-blue-text); }
:where(.gl-app) .badge--accent{
  background: var(--surface-card); color: var(--accent-text);
  box-shadow: inset 0 0 0 1px var(--accent-soft-border);
}
:where(.gl-app) .ball{
  width: 26px; height: 26px; flex: 0 0 26px;
  display: inline-flex; align-items: center; justify-content: center;
  border-radius: 50%;
  font-size: var(--fs-2); font-weight: 600;
  font-variant-numeric: tabular-nums;
  background: var(--ball-muted-fill); color: var(--ball-muted-text);
}
:where(.gl-app) .ball--red{ background: var(--ball-red-fill); color: var(--ball-on-fill); }
:where(.gl-app) .ball--blue{ background: var(--ball-blue-fill); color: var(--ball-on-fill); }
:where(.gl-app) .ball--sm{ width: 22px; height: 22px; flex-basis: 22px; font-size: var(--fs-micro); }
:where(.gl-app) .ball--lg{ width: 30px; height: 30px; flex-basis: 30px; font-size: var(--fs-sub); }
:where(.gl-app) .balls{ display: inline-flex; align-items: center; gap: 4px; flex-wrap: wrap; }
:where(.gl-app) .balls__dash{ color: var(--text-muted); margin: 0 2px; font-size: var(--fs-2); }
:where(.gl-app) .nextgrid{ display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
:where(.gl-app) .statusbar__sep{ color: var(--text-disabled); }
:where(.gl-app) .statusbar__cd{
  font-weight: 600; color: var(--text-primary);
  font-variant-numeric: tabular-nums;
}
:where(.gl-app) .nextcard{ display: flex; flex-direction: column; gap: 10px; padding: 16px 20px; }
:where(.gl-app) .nextcard__head{ display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
:where(.gl-app) .nextcard__period{
  font-size: var(--fs-title); font-weight: 700; letter-spacing: -.01em;
  font-variant-numeric: tabular-nums;
}
:where(.gl-app) .nextcard__flex{ flex: 1; min-width: 0; }
:where(.gl-app) .nextcard__meta{
  display: flex; align-items: center; gap: 8px; flex-wrap: wrap;
  font-size: var(--fs-sub); color: var(--text-secondary);
}
:where(.gl-app) .nextcard__foot{
  display: flex; align-items: center; gap: 8px; flex-wrap: wrap;
  padding-top: 10px; border-top: 1px solid var(--line-subtle);
}
:where(.gl-app) .nextcard__pool{ font-size: var(--fs-sub); color: var(--text-muted); }
:where(.gl-app) .nextcard__mine{ font-size: var(--fs-sub); font-weight: 600; color: var(--text-primary); }
:where(.gl-app) .recent{ display: flex; flex-direction: column; }
:where(.gl-app) .recent__row{
  display: flex; align-items: center; gap: 10px; flex-wrap: wrap;
  padding: 10px 0;
  border-top: 1px solid var(--line-subtle);
}
:where(.gl-app) .recent__row:first-child{ border-top: 0; padding-top: 2px; }
:where(.gl-app) .recent__date{
  font-size: var(--fs-body); font-weight: 600; white-space: nowrap;
  font-variant-numeric: tabular-nums;
  display: inline-flex; align-items: baseline; gap: 6px;
  flex: 0 0 92px;
}
:where(.gl-app) .recent__wk{ font-size: var(--fs-2); font-weight: 400; color: var(--text-muted); }
:where(.gl-app) .recent__period{ font-size: var(--fs-2); color: var(--text-muted); flex: 0 0 auto; }
:where(.gl-app) .recent__balls{ display: inline-flex; align-items: center; gap: 3px; flex-wrap: wrap; }
:where(.gl-app) .recent__balls .balls__dash{ margin: 0 1px; }
:where(.gl-app) .recent__flex{ flex: 1; min-width: 8px; }
:where(.gl-app) .recent__v{ font-size: var(--fs-sub); font-weight: 600; white-space: nowrap; font-variant-numeric: tabular-nums; }
:where(.gl-app) .recent__v--none{ color: var(--text-muted); font-weight: 400; }
:where(.gl-app) .recent__v--win{ color: var(--reward-text); }
:where(.gl-app) .totals__note{
  display: flex; align-items: center; gap: 6px;
  margin-top: 12px; padding: 8px 12px;
  border-radius: var(--radius-ctl);
  background: var(--danger-bg); color: var(--danger-text);
  font-size: var(--fs-2); line-height: 1.5;
}
:where(.gl-app) .totals__note .ico{ flex: 0 0 auto; }
:where(.gl-app) .syncwarn{
  display: flex; align-items: flex-start; gap: 12px;
  padding: 14px 16px; margin-bottom: 12px;
  border-radius: var(--radius-ctl);
  background: var(--attention-bg);
}
:where(.gl-app) .syncwarn__ico{
  width: 28px; height: 28px; flex: 0 0 28px; border-radius: 50%;
  background: var(--attention-badge-bg); color: var(--attention-badge-text);
  display: inline-flex; align-items: center; justify-content: center;
}
:where(.gl-app) .syncwarn__body{ flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 4px; }
:where(.gl-app) .syncwarn__title{ font-size: var(--fs-body); font-weight: 600; color: var(--attention-text); }
:where(.gl-app) .syncwarn__desc{ font-size: var(--fs-2); color: var(--attention-text); opacity: .86; line-height: 1.5; }
:where(.gl-app) .syncwarn__list{ display: flex; flex-direction: column; gap: 6px; margin-top: 8px; }
:where(.gl-app) .syncwarn__item{
  display: flex; align-items: center; gap: 8px; flex-wrap: wrap;
  font-size: var(--fs-sub); color: var(--attention-text);
}
:where(.gl-app) .syncwarn__period{ color: var(--attention-text); opacity: .86; }
:where(.gl-app) .syncok{
  display: flex; align-items: center; gap: 10px;
  padding: 12px 16px; margin-bottom: 12px;
  border-radius: var(--radius-ctl);
  background: var(--success-bg);
}
:where(.gl-app) .syncok__ico{
  width: 24px; height: 24px; flex: 0 0 24px; border-radius: 50%;
  background: var(--success-text); color: var(--success-bg);
  display: inline-flex; align-items: center; justify-content: center;
}
:where(.gl-app) .syncok__text{ font-size: var(--fs-sub); color: var(--success-text); }
:where(.gl-app) .syncmeta{
  display: flex; align-items: center; gap: 8px; flex-wrap: wrap;
  font-size: var(--fs-2); color: var(--text-secondary);
  padding-bottom: 10px; margin-bottom: 4px;
  border-bottom: 1px solid var(--line-subtle);
}
:where(.gl-app) .syncmeta__bad{ color: var(--danger-text); font-weight: 600; }
:where(.gl-app) .hero{
  background: var(--attention-bg);
  border-radius: var(--radius-card);
  padding: 16px 20px;
  display: flex; align-items: center; gap: 18px;
}
:where(.gl-app) .hero__left{ flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 4px; }
:where(.gl-app) .hero__top{ display: flex; align-items: center; gap: 8px; }
:where(.gl-app) .hero__amount{
  font-size: 26px; font-weight: 700; line-height: 1.2;
  color: var(--attention-text);
  font-variant-numeric: tabular-nums;
}
:where(.gl-app) .hero__meta{ font-size: var(--fs-sub); color: var(--attention-text); opacity: .86; }
:where(.gl-app) .hero__actions{ display: flex; gap: 8px; flex: 0 0 auto; }
:where(.gl-app) .hero--clear{
  background: var(--surface-card);
  box-shadow: var(--elev-1);
  padding: 14px 20px;
}
:where(.gl-app) .hero--clear .hero__meta{ color: var(--text-secondary); opacity: 1; }
:where(.gl-app) .hero--clear .hero__title{ font-size: var(--fs-section); font-weight: 600; color: var(--text-primary); }
:where(.gl-app) .hero--clear .hero__ok{
  width: 28px; height: 28px; flex: 0 0 28px; border-radius: 50%;
  background: var(--success-bg); color: var(--success-text);
  display: inline-flex; align-items: center; justify-content: center;
}
:where(.gl-app) .stats__row{
  display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px;
}
:where(.gl-app) .stat{
  background: var(--surface-sunken);
  border-radius: var(--radius-ctl);
  padding: 12px 14px;
  display: flex; flex-direction: column; gap: 4px;
  min-width: 0;
}
:where(.gl-app) .stat__lab{ font-size: var(--fs-2); color: var(--text-muted); }
:where(.gl-app) .stat__val{
  font-size: 20px; font-weight: 700; line-height: 1.25;
  font-variant-numeric: tabular-nums; letter-spacing: -.01em;
}
:where(.gl-app) .stat__val--reward{ color: var(--reward-text); }
:where(.gl-app) .stat__sub{ font-size: var(--fs-micro); color: var(--text-muted); }
:where(.gl-app) .heat{ display: flex; flex-direction: column; gap: 14px; }
:where(.gl-app) .heat__head{ display: flex; align-items: center; gap: 12px; }
:where(.gl-app) .heat__head-left{ display: flex; align-items: baseline; gap: 10px; min-width: 0; }
:where(.gl-app) .heat__sub{ font-size: var(--fs-2); color: var(--text-muted); }
:where(.gl-app) .heat__head-right{ margin-left: auto; display: flex; align-items: center; gap: 8px; }
:where(.gl-app) .heat__nav{ display: inline-flex; align-items: center; gap: 2px; }
:where(.gl-app) .heat__nav-b{
  width: 30px; height: 30px; padding: 0; border: 0; border-radius: 7px;
  background: transparent; color: var(--text-secondary);
  display: inline-flex; align-items: center; justify-content: center; cursor: pointer;
  transition: background .12s, color .12s;
}
:where(.gl-app) .heat__nav-b:hover:not(:disabled){ background: var(--surface-sunken); color: var(--text-primary); }
:where(.gl-app) .heat__nav-b:disabled{ color: var(--text-disabled); cursor: not-allowed; }
:where(.gl-app) .heat__body{ display: flex; gap: 8px; }
:where(.gl-app) .heat__axis{
  flex: 0 0 46px; width: 46px;
  display: flex; flex-direction: column; gap: var(--cell-gap);
  margin-top: 20px;   
}
:where(.gl-app) .heat__axis-cell{
  height: var(--cell);
  display: flex; align-items: center; gap: 4px;
}
:where(.gl-app) .heat__axis-t{ font-size: var(--fs-micro); color: var(--text-muted); }
:where(.gl-app) .heat__axis-type{
  font-size: 10px; font-weight: 600; line-height: 1;
  width: 16px; height: 16px; border-radius: 4px;
  display: inline-flex; align-items: center; justify-content: center;
}
:where(.gl-app) .heat__axis-type--ssq{ background: var(--type-red-bg); color: var(--ball-red-text); }
:where(.gl-app) .heat__axis-type--dlt{ background: var(--type-blue-bg); color: var(--ball-blue-text); }
:where(.gl-app) .heat__right{ flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 4px; }
:where(.gl-app) .heat__scroll{
  width: 100%; overflow-x: auto; overflow-y: hidden;
  outline: none;
  cursor: grab;                        
  
  
  padding-bottom: 2px;
}
:where(.gl-app) .heat__scroll:focus-visible{ outline: 2px solid var(--focus-ring); outline-offset: 4px; border-radius: 10px; }
:where(.gl-app) .heat__scroll.is-dragging{ cursor: grabbing; user-select: none; }
:where(.gl-app) .heat__scroll.is-dragging .heat__cell{ pointer-events: none; }
:where(.gl-app) .heat__scroll::-webkit-scrollbar{ width: 10px; height: 10px; display: block; }
:where(.gl-app) .heat__scroll::-webkit-scrollbar-track{
  background: var(--surface-sunken);
  border-radius: 999px;
}
:where(.gl-app) .heat__scroll::-webkit-scrollbar-thumb{
  
  background: var(--text-disabled);
  border: 2px solid var(--surface-sunken);
  border-radius: 999px;
  background-clip: padding-box;
}
:where(.gl-app) .heat__scroll::-webkit-scrollbar-thumb:hover{ background: var(--text-muted); background-clip: padding-box; }
:where(.gl-app) .heat__scroll::-webkit-scrollbar-thumb:active{ background: var(--text-secondary); background-clip: padding-box; }
:where(.gl-app) .heat__scroll::-webkit-scrollbar-corner{ background: transparent; }
:where(.gl-app) .heat__inner{ width: max-content; padding-bottom: 6px; }
:where(.gl-app) .heat__ruler{ height: 16px; display: flex; gap: var(--cell-gap); margin-bottom: 4px; }
:where(.gl-app) .heat__ruler-cell{
  width: var(--cell); flex: 0 0 var(--cell);
  display: flex; align-items: center;
}
:where(.gl-app) .heat__ruler-t{
  font-size: var(--fs-micro); color: var(--text-muted); white-space: nowrap;
}
:where(.gl-app) .heat__grid{ display: flex; gap: var(--cell-gap); }
:where(.gl-app) .heat__col{
  width: var(--cell); flex: 0 0 var(--cell);
  display: flex; flex-direction: column; gap: var(--cell-gap);
}
:where(.gl-app) .heat__cell{
  position: relative;
  width: var(--cell); height: var(--cell);
  padding: 0; border: 0; border-radius: var(--radius-cell);
  background: var(--heat-0);
  cursor: pointer;
  transition: opacity .12s, transform .12s;
}
:where(.gl-app) .heat__cell:hover{ opacity: .84; }
:where(.gl-app) .heat__cell:focus-visible{ outline: 2px solid var(--heat-ring); outline-offset: 2px; }
:where(.gl-app) .heat__cell--l1{ background: var(--heat-1); }
:where(.gl-app) .heat__cell--l2{ background: var(--heat-2); }
:where(.gl-app) .heat__cell--l3{ background: var(--heat-3); }
:where(.gl-app) .heat__cell--l4{ background: var(--heat-4); }
:where(.gl-app) .heat__cell-date{
  position: absolute; inset: 0;
  display: flex; align-items: center; justify-content: center;
  font-size: calc(var(--cell) * 0.36); line-height: 1; font-weight: 700;
  letter-spacing: -.02em;
  color: var(--text-primary); opacity: .26;
  font-variant-numeric: tabular-nums;
  pointer-events: none;
}
:where(.gl-app) .heat__cell--l3 .heat__cell-date, :where(.gl-app) .heat__cell--l4 .heat__cell-date{ color: var(--heat-on-hi); opacity: .34; }
:where(.gl-app) .heat__cell-win{
  position: absolute; right: 5px; top: 5px;
  width: 6px; height: 6px; border-radius: 50%;
  background: var(--brand-orange);
  box-shadow: 0 0 0 1.5px var(--surface-card);
  pointer-events: none;
}
:where(.gl-app) .heat__cell--unsynced{
  box-shadow: inset 0 0 0 1.5px var(--border-control);
  border-radius: var(--radius-cell);
}
:where(.gl-app) .heat__cell--unsynced::after{
  content: ""; position: absolute; inset: 0; border-radius: inherit;
  border: 1.5px dashed var(--border-control);
  pointer-events: none;
}
:where(.gl-app) .heat__cell--today{ box-shadow: inset 0 0 0 1px var(--heat-ring); }
:where(.gl-app) .heat__cell--closed{
  background: repeating-linear-gradient(
    -45deg,
    var(--surface-sunken) 0 4px,
    var(--line-subtle) 4px 8px
  );
  cursor: default;
}
:where(.gl-app) .heat__cell--closed .heat__cell-date{ opacity: .14; }
:where(.gl-app) .heat__cell--future{ background: transparent; cursor: default; }
:where(.gl-app) .heat__cell--future .heat__cell-date{ opacity: .12; }
:where(.gl-app) .heat__cell--future:hover{ opacity: 1; }
:where(.gl-app) .heat__mark{ position: absolute; inset: 0; pointer-events: none; }
:where(.gl-app) .heat__mark::before, :where(.gl-app) .heat__mark::after, :where(.gl-app) .heat__mark i{
  content: ""; position: absolute; width: 7px; height: 7px;
}
:where(.gl-app) .heat__mark::before{ left: 4px; top: 4px; border-top: 2px solid var(--heat-ring); border-left: 2px solid var(--heat-ring); }
:where(.gl-app) .heat__mark::after{ right: 4px; bottom: 4px; border-bottom: 2px solid var(--heat-ring); border-right: 2px solid var(--heat-ring); }
:where(.gl-app) .heat__mark i.tr{ right: 4px; top: 4px; border-top: 2px solid var(--heat-ring); border-right: 2px solid var(--heat-ring); }
:where(.gl-app) .heat__mark i.bl{ left: 4px; bottom: 4px; border-bottom: 2px solid var(--heat-ring); border-left: 2px solid var(--heat-ring); }
:where(.gl-app) .heat__cell--l3 .heat__mark::before, :where(.gl-app) .heat__cell--l3 .heat__mark::after, :where(.gl-app) .heat__cell--l3 .heat__mark i, :where(.gl-app) .heat__cell--l4 .heat__mark::before, :where(.gl-app) .heat__cell--l4 .heat__mark::after, :where(.gl-app) .heat__cell--l4 .heat__mark i{ border-color: var(--heat-on-hi); }
:where(.gl-app) .heat__legend{ display: flex; align-items: center; gap: 8px; min-height: 24px; flex-wrap: wrap; }
:where(.gl-app) .legend__lab{ font-size: var(--fs-2); color: var(--text-muted); flex: 0 0 auto; }
:where(.gl-app) .legend__scale{ display: inline-flex; gap: 4px; flex: 0 0 auto; }
:where(.gl-app) .legend__scale i{ width: 18px; height: 18px; border-radius: 4px; display: block; }
:where(.gl-app) .legend__flex{ flex: 1; min-width: 0; }
:where(.gl-app) .legend__note{ font-size: var(--fs-2); color: var(--text-muted); white-space: nowrap; }
:where(.gl-app) .heat__detail{
  min-height: 52px; border-radius: var(--radius-ctl);
  background: var(--surface-sunken);
  padding: 10px 14px;
  display: flex; align-items: center; gap: 10px; flex-wrap: wrap;
}
:where(.gl-app) .hd__strong{ font-size: var(--fs-body); font-weight: 600; white-space: nowrap; font-variant-numeric: tabular-nums; }
:where(.gl-app) .hd__sep{ color: var(--text-disabled); flex: 0 0 auto; }
:where(.gl-app) .hd__meta{ font-size: var(--fs-sub); color: var(--text-secondary); white-space: nowrap; font-variant-numeric: tabular-nums; }
:where(.gl-app) .hd__win{ font-size: var(--fs-sub); font-weight: 600; color: var(--reward-text); white-space: nowrap; }
:where(.gl-app) .hd__flex{ flex: 1; min-width: 8px; }
:where(.gl-app) .hd__actions{ display: flex; gap: 6px; flex: 0 0 auto; }
:where(.gl-app) .hd__empty{ font-size: var(--fs-sub); color: var(--text-muted); }
:where(.gl-app) .synclog__list{ display: flex; flex-direction: column; }
:where(.gl-app) .synclog__item{
  display: flex; align-items: baseline; gap: 10px;
  padding: 9px 0;
  border-top: 1px solid var(--line-subtle);
  font-size: var(--fs-sub);
}
:where(.gl-app) .synclog__item:first-child{ border-top: 0; padding-top: 0; }
:where(.gl-app) .synclog__time{ flex: 0 0 auto; color: var(--text-muted); font-variant-numeric: tabular-nums; font-size: var(--fs-2); }
:where(.gl-app) .synclog__dot{ flex: 0 0 auto; width: 6px; height: 6px; border-radius: 50%; background: var(--success-text); align-self: center; }
:where(.gl-app) .synclog__dot--warn{ background: var(--attention-badge-bg); }
:where(.gl-app) .synclog__text{ flex: 1; min-width: 0; color: var(--text-secondary); }
:where(.gl-app) .tbl{ width: 100%; border-collapse: collapse; font-size: var(--fs-sub); }
:where(.gl-app) .tbl th{
  text-align: left; font-weight: 500; font-size: var(--fs-2);
  color: var(--text-muted); padding: 0 10px 8px; white-space: nowrap;
}
:where(.gl-app) .tbl th.is-r, :where(.gl-app) .tbl td.is-r{ text-align: right; }
:where(.gl-app) .tbl td{ padding: 10px; border-top: 1px solid var(--line-subtle); vertical-align: middle; }
:where(.gl-app) .tbl tbody tr{ transition: background .1s; }
:where(.gl-app) .tbl tbody tr.is-clickable{ cursor: pointer; }
:where(.gl-app) .tbl tbody tr.is-clickable:hover{ background: var(--surface-sunken); }
:where(.gl-app) .tbl tbody tr.is-open{ background: var(--surface-sunken); }
:where(.gl-app) .tbl tbody tr.is-new{ animation: rowflash 1.6s ease-out; }
:where(.gl-app) .tbl__more{
  display: flex; align-items: center; justify-content: center; gap: 10px;
  padding: 14px 0 4px;
}
:where(.gl-app) .checkline{
  display: flex; align-items: flex-start; gap: 8px;
  font-size: var(--fs-sub); color: var(--text-secondary); line-height: 1.5;
  cursor: pointer;
}
:where(.gl-app) .checkline input{ margin-top: 2px; flex: 0 0 auto; accent-color: var(--accent); }
@keyframes rowflash{
  0%   { background: var(--attention-bg); }
  100% { background: transparent; }
}
:where(.gl-app) .tbl__date{ font-variant-numeric: tabular-nums; white-space: nowrap; }
:where(.gl-app) .tbl__period{ font-variant-numeric: tabular-nums; font-weight: 600; }
:where(.gl-app) .tbl__ops{ display: flex; justify-content: flex-end; gap: 6px; }
:where(.gl-app) .tbl__expand{ background: var(--surface-sunken); }
:where(.gl-app) .tbl__expand td{ padding: 14px 16px 16px; border-top: 0; }
:where(.gl-app) .expand{ display: flex; flex-direction: column; gap: 14px; }
:where(.gl-app) .expand__sec{ display: flex; flex-direction: column; gap: 8px; }
:where(.gl-app) .expand__sec-head{ display: flex; align-items: baseline; gap: 8px; }
:where(.gl-app) .expand__sec-title{ font-size: var(--fs-2); font-weight: 600; color: var(--text-secondary); }
:where(.gl-app) .expand__sec-sub{ font-size: var(--fs-micro); color: var(--text-muted); }
:where(.gl-app) .expand__bet{ display: flex; align-items: center; gap: 10px; }
:where(.gl-app) .expand__bet-no{ font-size: var(--fs-micro); color: var(--text-muted); width: 28px; flex: 0 0 28px; }
:where(.gl-app) .expand__bet-mult{ font-size: var(--fs-2); color: var(--text-muted); font-variant-numeric: tabular-nums; }
:where(.gl-app) .expand__bet-prize{ font-size: var(--fs-2); font-weight: 600; color: var(--reward-text); }
:where(.gl-app) .expand__bet .ball.is-miss{ background: var(--ball-muted-fill); color: var(--ball-muted-text); }
:where(.gl-app) .expand__bet .ball.is-hit{ box-shadow: 0 0 0 2px var(--surface-card), 0 0 0 3.5px var(--heat-ring); }
:where(.gl-app) .expand__foot{ display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
:where(.gl-app) .expand__foot-note{ font-size: var(--fs-2); color: var(--text-muted); flex: 1; min-width: 0; }
:where(.gl-app) .chips{ display: flex; align-items: center; gap: 6px; flex-wrap: wrap; margin-bottom: 14px; }
:where(.gl-app) .chip{
  height: 28px; padding: 0 12px; border: 0; border-radius: var(--radius-pill);
  background: var(--surface-card); color: var(--text-secondary);
  box-shadow: inset 0 0 0 1px var(--line-strong);
  font-size: var(--fs-2); cursor: pointer; white-space: nowrap;
  display: inline-flex; align-items: center; gap: 5px;
  transition: background .12s, color .12s, box-shadow .12s;
}
:where(.gl-app) .chip:hover{ background: var(--surface-sunken); color: var(--text-primary); }
:where(.gl-app) .chip.is-on{ background: var(--selection-bg); color: var(--selection-text); font-weight: 600; box-shadow: none; }
:where(.gl-app) .chip__n{ font-variant-numeric: tabular-nums; opacity: .72; }
:where(.gl-app) .blank{
  padding: 28px 16px; text-align: center;
  display: flex; flex-direction: column; align-items: center; gap: 8px;
}
:where(.gl-app) .blank__title{ font-size: var(--fs-body); font-weight: 600; }
:where(.gl-app) .blank__desc{ font-size: var(--fs-sub); color: var(--text-muted); max-width: 420px; }
:where(.gl-app) .photo{
  padding: 20px 22px;
  background: var(--accent-soft-bg);
  
  box-shadow: inset 0 0 0 1px var(--accent-soft-border);
}
:where(.gl-app) .photo__main{ display: flex; align-items: flex-start; gap: 16px; }
:where(.gl-app) .photo__ico{
  width: 44px; height: 44px; flex: 0 0 44px; border-radius: 12px;
  background: var(--surface-card); color: var(--accent-text);
  box-shadow: inset 0 0 0 1px var(--accent-soft-border);
  display: inline-flex; align-items: center; justify-content: center;
}
:where(.gl-app) .photo__ico .ico{ width: 22px; height: 22px; flex-basis: 22px; }
:where(.gl-app) .photo__text{ flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 6px; }
:where(.gl-app) .photo__title-row{ display: flex; align-items: center; gap: 8px; }
:where(.gl-app) .photo__desc{
  font-size: var(--fs-sub); color: var(--text-secondary); line-height: 1.65;
  max-width: 62ch;
}
:where(.gl-app) .photo__steps{
  display: flex; flex-wrap: wrap; gap: 6px 14px;
  margin: 4px 0 0; padding: 0; list-style: none;
}
:where(.gl-app) .photo__steps li{
  display: inline-flex; align-items: center; gap: 6px;
  font-size: var(--fs-2); color: var(--text-secondary);
}
:where(.gl-app) .photo__step-n{
  width: 16px; height: 16px; flex: 0 0 16px; border-radius: 50%;
  background: var(--surface-card); color: var(--accent-text);
  box-shadow: inset 0 0 0 1px var(--accent-soft-border);
  font-size: 10px; font-weight: 700; line-height: 1;
  display: inline-flex; align-items: center; justify-content: center;
}
:where(.gl-app) .photo__cta{ flex: 0 0 auto; display: flex; flex-direction: column; align-items: flex-end; gap: 6px; }
:where(.gl-app) .photo__hint{ font-size: var(--fs-micro); color: var(--text-muted); text-align: right; }
:where(.gl-app) .photo__hint code{ font-family: var(--font-mono); color: var(--accent-text); }
:where(.gl-app) .photo__drafts{ margin-top: 16px; }
:where(.gl-app) .photo__drafts-head{ display: flex; align-items: center; gap: 8px; margin-bottom: 8px; flex-wrap: wrap; }
:where(.gl-app) .photo__drafts-title{ font-size: var(--fs-sub); font-weight: 600; }
:where(.gl-app) .photo__drafts-sub{ font-size: var(--fs-2); color: var(--text-muted); }
:where(.gl-app) .draftlist{ display: flex; flex-direction: column; gap: 8px; }
:where(.gl-app) .draftitem{
  display: flex; align-items: center; gap: 12px; flex-wrap: wrap;
  padding: 12px 14px; border-radius: var(--radius-ctl);
  background: var(--surface-card);
  box-shadow: inset 0 0 0 1px var(--line-subtle);
}
:where(.gl-app) .draftitem.is-adopted{ box-shadow: inset 0 0 0 1.5px var(--accent); }
:where(.gl-app) .draftitem__main{ flex: 1; min-width: 220px; display: flex; flex-direction: column; gap: 5px; }
:where(.gl-app) .draftitem__title{ display: flex; align-items: center; gap: 8px; flex-wrap: wrap; font-size: var(--fs-sub); font-weight: 600; }
:where(.gl-app) .draftitem__meta{ font-size: var(--fs-2); color: var(--text-muted); font-variant-numeric: tabular-nums; }
:where(.gl-app) .draftitem__balls{ display: flex; align-items: center; gap: 4px; flex-wrap: wrap; }
:where(.gl-app) .draftitem__more{ margin-left: 6px; font-size: var(--fs-2); color: var(--text-muted); }
:where(.gl-app) .draftitem__note{ font-size: var(--fs-2); color: var(--attention-text); line-height: 1.55; }
:where(.gl-app) .draftitem__actions{ display: flex; gap: 8px; flex: 0 0 auto; }
:where(.gl-app) .draftempty{
  display: flex; align-items: center; gap: 8px;
  padding: 12px 14px; border-radius: var(--radius-ctl);
  background: var(--surface-card);
  box-shadow: inset 0 0 0 1px var(--line-subtle);
  font-size: var(--fs-sub); color: var(--text-muted);
}
:where(.gl-app) .draftempty .ico{ flex: 0 0 auto; color: var(--text-disabled); }
:where(.gl-app) .manual{ display: flex; flex-direction: column; gap: 12px; min-width: 0; }
:where(.gl-app) .manual__head{ display: flex; align-items: center; gap: 10px; padding: 0 2px; }
:where(.gl-app) .manual__sub{ font-size: var(--fs-2); color: var(--text-muted); }
:where(.gl-app) .manual.is-collapsed #manualBody{ display: none; }
:where(.gl-app) .intake{ display: grid; grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr); gap: 16px; align-items: start; }
:where(.gl-app) .slotsbox{
  border-radius: 12px;
  background: var(--surface-sunken);
  box-shadow: inset 0 0 0 1px var(--line-subtle);
  padding: 10px 12px 12px; margin-bottom: 16px;
}
:where(.gl-app) .slotsbox__top{ display: flex; align-items: center; justify-content: flex-end; gap: 8px; margin-bottom: 10px; min-height: 30px; }
:where(.gl-app) .pick__state{
  margin-right: auto; min-width: 0; overflow: hidden;
  display: inline-flex; align-items: center; gap: 6px;
  height: 26px; padding: 0 10px; border-radius: var(--radius-pill);
  background: var(--action-bg); color: var(--action-text);
  font-size: var(--fs-2); font-weight: 600; white-space: nowrap;
}
:where(.gl-app) .pick__state b{ font-variant-numeric: tabular-nums; }
:where(.gl-app) .pick__state.is-empty{
  padding: 0 2px; background: transparent; color: var(--text-muted);
  font-weight: 400;
}
:where(.gl-app) .slots{
  min-height: 32px;
  display: flex; align-items: center; gap: 10px 22px; flex-wrap: wrap;
}
:where(.gl-app) .slots__group{ display: flex; align-items: center; gap: 9px; }
:where(.gl-app) .slots__lab{ font-size: var(--fs-2); color: var(--text-muted); white-space: nowrap; }
:where(.gl-app) .slots__lab b{ color: var(--text-secondary); font-weight: 600; font-variant-numeric: tabular-nums; }
:where(.gl-app) .slots__lab.is-ok b{ color: var(--success-text); }
:where(.gl-app) .slots__row{ display: inline-flex; align-items: center; gap: 6px; }
:where(.gl-app) .slot-fill{
  width: 30px; height: 30px; padding: 0; border: 0; border-radius: 50%;
  display: inline-flex; align-items: center; justify-content: center;
  font-size: var(--fs-sub); font-weight: 700; font-variant-numeric: tabular-nums;
  font-family: inherit; cursor: pointer;
  transition: transform .1s, opacity .12s;
}
:where(.gl-app) .slot-fill.slot--red{ background: var(--ball-red-fill); color: var(--ball-on-fill); }
:where(.gl-app) .slot-fill.slot--blue{ background: var(--ball-blue-fill); color: var(--ball-on-fill); }
:where(.gl-app) .slot-fill:hover{ transform: scale(1.08); }
:where(.gl-app) .slot-empty{
  width: 30px; height: 30px; border-radius: 50%;
  border: 1.5px dashed var(--border-control);
  background: var(--surface-card); opacity: .55;
}
:where(.gl-app) .pick__group{ margin-bottom: 14px; }
:where(.gl-app) .pick__group-head{ display: flex; align-items: center; gap: 8px; margin-bottom: 9px; }
:where(.gl-app) .pick__label{ font-size: var(--fs-sub); font-weight: 600; }
:where(.gl-app) .pick__count{ font-size: var(--fs-2); color: var(--text-muted); font-variant-numeric: tabular-nums; }
:where(.gl-app) .pick__count.is-ok{ color: var(--success-text); font-weight: 600; }
:where(.gl-app) .pick__count.is-over{ color: var(--danger-text); }
:where(.gl-app) .pick__range{ font-size: var(--fs-micro); color: var(--text-muted); font-variant-numeric: tabular-nums; }
:where(.gl-app) .pick__flex{ flex: 1; min-width: 0; }
:where(.gl-app) .ballgrid{ display: grid; grid-template-columns: repeat(11, minmax(0, 1fr)); gap: 6px; }
:where(.gl-app) .ballgrid--blue{ grid-template-columns: repeat(11, minmax(0, 1fr)); }
:where(.gl-app) .pickball{
  aspect-ratio: 1; min-height: 36px;
  border: 0; border-radius: 50%; padding: 0;
  background: var(--surface-sunken); color: var(--text-primary);
  box-shadow: inset 0 0 0 1px var(--line-subtle);
  font-size: var(--fs-sub); font-weight: 600;
  font-variant-numeric: tabular-nums;
  cursor: pointer;
  transition: background .12s, color .12s, transform .08s, box-shadow .12s;
}
:where(.gl-app) .pickball:hover:not(:disabled):not(.is-on){ background: var(--surface-pressed); }
:where(.gl-app) .pickball:active:not(:disabled){ transform: scale(.93); }
:where(.gl-app) .pickball--red.is-on{ background: var(--ball-red-fill); color: var(--ball-on-fill); box-shadow: none; }
:where(.gl-app) .pickball--blue.is-on{ background: var(--ball-blue-fill); color: var(--ball-on-fill); box-shadow: none; }
:where(.gl-app) .pickball:disabled{ opacity: .34; cursor: not-allowed; }
:where(.gl-app) .field-row{ display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 16px; }
:where(.gl-app) .field{ display: flex; flex-direction: column; gap: 5px; min-width: 0; }
:where(.gl-app) .field__lab{ font-size: var(--fs-2); color: var(--text-muted); }
:where(.gl-app) .input{
  height: 36px; padding: 0 11px;
  border: 1px solid var(--border-control);   
  border-radius: var(--radius-ctl);
  background: var(--surface-card);
  color: var(--text-primary);
  font: inherit; font-size: var(--fs-body);
  font-variant-numeric: tabular-nums;
  outline: none; min-width: 0;
  transition: border-color .12s, box-shadow .12s;
}
:where(.gl-app) .input:focus{ border-color: var(--focus-ring); box-shadow: 0 0 0 3px var(--accent-soft-bg); }
:where(.gl-app) .input::placeholder{ color: var(--text-placeholder); }
:where(.gl-app) .field__hint{ font-size: var(--fs-micro); color: var(--text-muted); min-height: 15px; }
:where(.gl-app) .field__hint.is-warn{ color: var(--attention-text); }
:where(.gl-app) .field__hint.is-err{ color: var(--danger-text); }
:where(.gl-app) .src-tag{
  font-size: var(--fs-micro); font-weight: 600;
  padding: 3px 8px; border-radius: var(--radius-pill);
  background: var(--neutral-badge-bg); color: var(--neutral-badge-text);
}
:where(.gl-app) .src-tag--ai{ background: var(--attention-bg); color: var(--attention-text); }
:where(.gl-app) .betlist__head{ display: flex; align-items: baseline; gap: 8px; margin-bottom: 8px; }
:where(.gl-app) .betlist__count{ font-size: var(--fs-2); color: var(--text-muted); font-variant-numeric: tabular-nums; }
:where(.gl-app) .betlist{ display: flex; flex-direction: column; gap: 6px; margin-bottom: 14px; }
:where(.gl-app) .betrow{
  display: flex; align-items: center; gap: 8px;
  padding: 8px 10px; border-radius: 10px;
  background: var(--surface-sunken);
  cursor: pointer;
  border: 1.5px solid transparent;
  transition: border-color .12s, background .12s, box-shadow .12s;
}
:where(.gl-app) .betrow:hover{ background: var(--surface-pressed); }
:where(.gl-app) .betrow.is-editing{
  border-color: var(--action-bg); background: var(--surface-card);
  box-shadow: var(--elev-1);
}
:where(.gl-app) .betrow.is-editing:hover{ background: var(--surface-card); }
:where(.gl-app) .betrow__no{ font-size: var(--fs-2); font-weight: 600; color: var(--text-secondary); width: 34px; flex: 0 0 34px; font-variant-numeric: tabular-nums; }
:where(.gl-app) .betrow.is-editing .betrow__no{ color: var(--text-primary); }
:where(.gl-app) .betrow__balls{ flex: 1; min-width: 0; display: flex; align-items: center; gap: 4px; flex-wrap: wrap; }
:where(.gl-app) .betrow__empty{ font-size: var(--fs-2); color: var(--text-muted); }
:where(.gl-app) .betrow__err{ font-size: var(--fs-micro); color: var(--danger-text); }
:where(.gl-app) .betrow__need{ flex: 1 0 100%; font-size: var(--fs-micro); color: var(--text-muted); padding-left: 2px; }
:where(.gl-app) .betrow.is-editing .betrow__need{ color: var(--attention-text); }
:where(.gl-app) .betrow--add{
  width: 100%; height: 42px; padding: 0 12px;
  display: flex; align-items: center; justify-content: center; gap: 6px;
  border: 1.5px dashed var(--line-strong); border-radius: 10px;
  background: transparent; color: var(--text-secondary);
  font: inherit; font-size: var(--fs-sub); font-weight: 500;
  cursor: pointer; transition: border-color .12s, color .12s, background .12s;
}
:where(.gl-app) .betrow--add:hover{ border-color: var(--border-control); color: var(--text-primary); background: var(--surface-sunken); }
:where(.gl-app) .stepper{ display: inline-flex; align-items: center; gap: 2px; flex: 0 0 auto; }
:where(.gl-app) .stepper__b{
  width: 28px; height: 28px; padding: 0; border: 0; border-radius: 8px;
  background: var(--surface-card); color: var(--text-primary);
  box-shadow: inset 0 0 0 1px var(--line-strong);
  font-size: var(--fs-sub); font-weight: 600; cursor: pointer;
  display: inline-flex; align-items: center; justify-content: center;
}
:where(.gl-app) .stepper__b:hover:not(:disabled){ background: var(--surface-pressed); }
:where(.gl-app) .stepper__b:disabled{ color: var(--text-disabled); cursor: not-allowed; box-shadow: inset 0 0 0 1px var(--line-subtle); }
:where(.gl-app) .stepper__v{
  min-width: 34px; text-align: center;
  font-size: var(--fs-2); font-weight: 600; font-variant-numeric: tabular-nums;
}
:where(.gl-app) .betrow__del{
  width: 28px; height: 28px; padding: 0; border: 0; border-radius: 8px;
  background: transparent; color: var(--text-muted); cursor: pointer;
  display: inline-flex; align-items: center; justify-content: center; flex: 0 0 28px;
}
:where(.gl-app) .betrow__del:hover{ background: var(--danger-bg); color: var(--danger-text); }
:where(.gl-app) .ticket__sum{
  display: flex; align-items: baseline; gap: 8px;
  padding: 12px 14px; border-radius: 10px;
  background: var(--surface-sunken);
  box-shadow: inset 0 0 0 1px var(--line-subtle);
  margin-bottom: 14px;
}
:where(.gl-app) .ticket__sum-lab{ font-size: var(--fs-sub); color: var(--text-secondary); flex: 1; }
:where(.gl-app) .ticket__sum-val{ font-size: 20px; font-weight: 700; font-variant-numeric: tabular-nums; }
:where(.gl-app) .ticket__actions{ display: flex; justify-content: flex-end; gap: 8px; }
:where(.gl-app) .rec-head{ display: flex; align-items: center; gap: 14px; flex-wrap: wrap; }
:where(.gl-app) .rec-head__text{ flex: 1; min-width: 220px; display: flex; flex-direction: column; gap: 3px; }
:where(.gl-app) .rec-head__title{ font-size: var(--fs-section); font-weight: 600; }
:where(.gl-app) .rec-head__sub{ font-size: var(--fs-sub); color: var(--text-secondary); }
:where(.gl-app) .rec-head__meta{ display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
:where(.gl-app) .rec-grid{ display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
:where(.gl-app) .empty{
  grid-column: 1 / -1;
  display: flex; flex-direction: column; align-items: center; gap: 10px;
  padding: 34px 24px; text-align: center;
}
:where(.gl-app) .empty__ico{ color: var(--text-muted); opacity: .75; }
:where(.gl-app) .empty__title{ font-size: var(--fs-sub); font-weight: 600; margin: 0; }
:where(.gl-app) .empty__desc{ font-size: var(--fs-2); color: var(--text-muted); max-width: 46em; line-height: 1.7; margin: 0; }
:where(.gl-app) .empty__desc code{
  font-family: var(--font-mono); font-size: .95em;
  padding: 1px 5px; border-radius: 5px; background: var(--surface-sunken);
}
:where(.gl-app) .rec-stale{
  grid-column: 1 / -1; margin: 0 0 -4px;
  font-size: var(--fs-micro); color: var(--attention-text);
}
:where(.gl-app) .ico--lg{ width: 30px; height: 30px; }
:where(.gl-app) .reccard{ display: flex; flex-direction: column; gap: 12px; }
:where(.gl-app) .reccard__head{ display: flex; align-items: center; gap: 8px; }
:where(.gl-app) .reccard__sys{ font-size: var(--fs-sub); font-weight: 600; }
:where(.gl-app) .reccard__date{ margin-left: auto; font-size: var(--fs-2); color: var(--text-muted); font-variant-numeric: tabular-nums; }
:where(.gl-app) .reccard__balls{ display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
:where(.gl-app) .reccard__balls .ball{ width: 30px; height: 30px; flex-basis: 30px; font-size: var(--fs-sub); }
:where(.gl-app) .reccard__summary{
  font-size: var(--fs-sub); color: var(--text-primary); line-height: 1.65; font-weight: 500;
}
:where(.gl-app) .reccard__detail{
  display: flex; flex-direction: column; gap: 8px;
  padding-top: 12px; border-top: 1px solid var(--line-subtle);
  font-size: var(--fs-2); color: var(--text-secondary); line-height: 1.75;
}
:where(.gl-app) .reccard__detail p{ margin: 0; }
:where(.gl-app) .reccard__foot{ display: flex; align-items: center; gap: 8px; margin-top: auto; }
:where(.gl-app) .reccard__foot-note{ font-size: var(--fs-micro); color: var(--text-muted); flex: 1; min-width: 0; }
:where(.gl-app) .disclaimer{
  font-size: var(--fs-2); color: var(--text-muted); line-height: 1.7;
  padding: 0 4px;
}
:where(.gl-app) .set{ display: flex; flex-direction: column; gap: 14px; }
:where(.gl-app) .set__group{ display: flex; flex-direction: column; }
:where(.gl-app) .set__row{
  display: flex; align-items: center; gap: 14px;
  padding: 12px 0; border-top: 1px solid var(--line-subtle);
}
:where(.gl-app) .set__row:first-child{ border-top: 0; padding-top: 0; }
:where(.gl-app) .set__row:last-child{ padding-bottom: 0; }
:where(.gl-app) .set__lab{ flex: 0 0 132px; font-size: var(--fs-sub); color: var(--text-secondary); }
:where(.gl-app) .set__val{ flex: 1; min-width: 0; display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
:where(.gl-app) .set__val .input{ max-width: 220px; }
:where(.gl-app) .set__note{ font-size: var(--fs-micro); color: var(--text-muted); line-height: 1.65; }
:where(.gl-app) .set__note.is-warn{ color: var(--attention-text); }
:where(.gl-app) .set__note-list{ margin: 4px 0 0; padding-left: 16px; }
:where(.gl-app) .set__note-list li{ margin: 2px 0; }
:where(.gl-app) .input--time{ width: 132px; flex: 0 0 auto; }
:where(.gl-app) .set__saved{
  display: inline-flex; align-items: center; gap: 4px;
  height: 20px; padding: 0 8px; border-radius: var(--radius-pill);
  background: var(--success-bg); color: var(--success-text);
  font-size: var(--fs-micro); font-weight: 600; white-space: nowrap;
  opacity: 0; transition: opacity .16s;
}
:where(.gl-app) .set__saved.is-on{ opacity: 1; }
:where(.gl-app) .set__saved::before{ content: "✓"; font-weight: 700; }
:where(.gl-app) .switch{
  position: relative; width: 46px; height: 26px; flex: 0 0 46px;
  border: 0; border-radius: 999px; padding: 0;
  background: var(--line-strong); cursor: pointer;
  transition: background .16s;
}
:where(.gl-app) .switch::after{
  content: ""; position: absolute; left: 3px; top: 3px;
  width: 20px; height: 20px; border-radius: 50%;
  background: var(--surface-raised);
  transition: transform .16s;
}
:where(.gl-app) .switch.is-on{ background: var(--action-bg); }
:where(.gl-app) .switch.is-on::after{ transform: translateX(20px); }
:where(.gl-app) .kv{ display: flex; align-items: baseline; gap: 8px; font-size: var(--fs-sub); }
:where(.gl-app) .kv__k{ color: var(--text-muted); }
:where(.gl-app) .kv__v{ font-variant-numeric: tabular-nums; }
:where(.gl-app) .report{ display: flex; flex-direction: column; gap: 10px; }
:where(.gl-app) .report__grid{ display: grid; grid-template-columns: repeat(auto-fit, minmax(118px, 1fr)); gap: 8px; }
:where(.gl-app) .report__cell{
  background: var(--surface-sunken); border-radius: var(--radius-ctl);
  padding: 10px 12px; display: flex; flex-direction: column; gap: 2px;
}
:where(.gl-app) .report__cell-lab{ font-size: var(--fs-micro); color: var(--text-muted); }
:where(.gl-app) .report__cell-val{ font-size: 17px; font-weight: 700; font-variant-numeric: tabular-nums; }
:where(.gl-app) .report__rejects{ display: flex; flex-direction: column; gap: 4px; }
:where(.gl-app) .report__reject{
  font-size: var(--fs-2); color: var(--danger-text);
  background: var(--danger-bg); border-radius: 8px; padding: 7px 10px;
}
:where(.gl-app) .mask{
  position: fixed; inset: 0; z-index: 80;
  background: var(--overlay);
  animation: fade .16s ease-out;
}
@keyframes fade{ from { opacity: 0; } to { opacity: 1; } }
:where(.gl-app) .drawer{
  position: fixed; right: 0; top: 0; bottom: 0; z-index: 90;
  width: min(520px, 92vw);
  background: var(--surface-raised);
  box-shadow: var(--elev-3);
  display: flex; flex-direction: column;
  animation: slidein .2s cubic-bezier(.2, .8, .2, 1);
}
@keyframes slidein{ from { transform: translateX(24px); opacity: .4; } to { transform: none; opacity: 1; } }
:where(.gl-app) .drawer__head{ padding: 18px 20px 14px; display: flex; flex-direction: column; gap: 4px; }
:where(.gl-app) .drawer__title-row{ display: flex; align-items: center; gap: 8px; }
:where(.gl-app) .drawer__title{ font-size: 17px; font-weight: 600; font-variant-numeric: tabular-nums; }
:where(.gl-app) .drawer__meta{ font-size: var(--fs-2); color: var(--text-muted); }
:where(.gl-app) .drawer__desc{ font-size: var(--fs-sub); color: var(--text-secondary); }
:where(.gl-app) .drawer__body{ flex: 1; height: 0; overflow-y: auto; padding: 0 20px 16px; }
:where(.gl-app) .drawer__foot{
  flex-shrink: 0; padding: 12px 20px 16px;
  border-top: 1px solid var(--line-subtle);
  display: flex; justify-content: flex-end; gap: 8px;
}
:where(.gl-app) .panel{ padding: 14px 0; border-top: 1px solid var(--line-subtle); }
:where(.gl-app) .panel:first-child{ border-top: 0; padding-top: 0; }
:where(.gl-app) .panel__head{ display: flex; align-items: baseline; gap: 8px; margin-bottom: 10px; }
:where(.gl-app) .panel__title{ font-size: var(--fs-sub); font-weight: 600; }
:where(.gl-app) .panel__sub{ font-size: var(--fs-micro); color: var(--text-muted); }
:where(.gl-app) .panel__empty{ font-size: var(--fs-sub); color: var(--text-muted); }
:where(.gl-app) .panel__row{ display: flex; align-items: baseline; gap: 10px; padding: 6px 0; font-size: var(--fs-sub); }
:where(.gl-app) .panel__row-lab{ flex: 0 0 92px; color: var(--text-muted); }
:where(.gl-app) .panel__row-val{ flex: 1; min-width: 0; font-variant-numeric: tabular-nums; }
:where(.gl-app) .panel__row-val--hl{ font-weight: 600; color: var(--reward-text); }
:where(.gl-app) .modal{
  position: fixed; left: 50%; top: 50%; z-index: 95;
  transform: translate(-50%, -50%);
  width: min(560px, 92vw); max-height: 86vh;
  background: var(--surface-raised);
  border-radius: 16px; box-shadow: var(--elev-3);
  display: flex; flex-direction: column;
  animation: pop .18s cubic-bezier(.2, .8, .2, 1);
}
@keyframes pop{ from { transform: translate(-50%, -46%) scale(.97); opacity: 0; } to { transform: translate(-50%, -50%); opacity: 1; } }
:where(.gl-app) .modal__head{ padding: 18px 20px 12px; }
:where(.gl-app) .modal__title{ font-size: 17px; font-weight: 600; }
:where(.gl-app) .modal__body{ flex: 1; min-height: 0; overflow-y: auto; padding: 0 20px 4px; font-size: var(--fs-sub); color: var(--text-secondary); line-height: 1.7; }
:where(.gl-app) .modal__foot{ padding: 14px 20px 18px; display: flex; justify-content: flex-end; gap: 8px; }
:where(.gl-app) .handoff{ display: flex; flex-direction: column; gap: 10px; }
:where(.gl-app) .handoff__steps{ display: flex; align-items: center; gap: 6px; flex-wrap: wrap; font-size: var(--fs-2); color: var(--text-muted); }
:where(.gl-app) .handoff__step{ display: inline-flex; align-items: center; gap: 5px; }
:where(.gl-app) .handoff__step-n{
  width: 16px; height: 16px; border-radius: 50%;
  background: var(--surface-sunken); color: var(--text-secondary);
  font-size: 10px; font-weight: 700;
  display: inline-flex; align-items: center; justify-content: center;
}
:where(.gl-app) .handoff__prompt{
  background: var(--surface-sunken); border-radius: var(--radius-ctl);
  padding: 12px 14px; font: 400 var(--fs-sub)/1.7 var(--font-mono);
  color: var(--text-primary); white-space: pre-wrap; word-break: break-word;
  max-height: 240px; overflow-y: auto;
}
:where(.gl-app) .handoff__prompt .slash{ color: var(--accent-text); font-weight: 600; }
:where(.gl-app) .handoff__note{
  font-size: var(--fs-2); color: var(--text-muted);
  display: flex; align-items: flex-start; gap: 6px;
}
:where(.gl-app) .handoff__note .ico{ margin-top: 2px; }
:where(.gl-app) .toast{
  position: fixed; left: 50%; bottom: 28px; z-index: 100;
  transform: translateX(-50%);
  padding: 10px 16px; border-radius: var(--radius-ctl);
  background: var(--action-bg); color: var(--action-text);
  font-size: var(--fs-sub); font-weight: 500;
  box-shadow: var(--elev-2);
  animation: toastin .2s ease-out;
  max-width: 80vw;
}
@keyframes toastin{ from { transform: translate(-50%, 12px); opacity: 0; } to { transform: translateX(-50%); opacity: 1; } }
:where(.gl-app) .skel{ border-radius: 8px; background: var(--surface-sunken); animation: pulse 1.4s ease-in-out infinite; }
@keyframes pulse{ 0%, 100% { opacity: 1; } 50% { opacity: .55; } }
@media (max-width: 1080px){
:where(.gl-app) .intake{ grid-template-columns: minmax(0, 1fr); }
:where(.gl-app) .report__grid{ grid-template-columns: repeat(3, minmax(0, 1fr)); }
:where(.gl-app) .photo__main{ flex-wrap: wrap; }
:where(.gl-app) .photo__cta{ width: 100%; flex-direction: row; align-items: center; justify-content: space-between; }
:where(.gl-app) .photo__hint{ text-align: left; }


}
@media (max-width: 900px){
:where(.gl-app) .stats__row{ grid-template-columns: repeat(2, minmax(0, 1fr)); }
:where(.gl-app) .rec-grid{ grid-template-columns: minmax(0, 1fr); }
:where(.gl-app) .statusbar{ flex-wrap: wrap; }
:where(.gl-app) .statusbar__actions{ width: 100%; justify-content: flex-end; }
:where(.gl-app) .ballgrid{ grid-template-columns: repeat(9, minmax(0, 1fr)); }


}
@media (max-width: 768px){
:where(.gl-app) .topbar{ padding: 0 14px; gap: 12px; }
:where(.gl-app) .topbar__cn{ display: none; }
:where(.gl-app) .localchip{ display: none; }
:where(.gl-app) .page{ padding: 16px 14px 64px; }
:where(.gl-app) .card{ padding: 14px 16px; }
:where(.gl-app) .photo{ padding: 16px; }
:where(.gl-app) .photo__cta{ flex-direction: column; align-items: stretch; }
:where(.gl-app) .photo__cta .btn{ width: 100%; }
:where(.gl-app) .seg__item{ padding: 0 11px; }
:where(.gl-app) .field-row{ grid-template-columns: 1fr; }
:where(.gl-app) .set__row{ flex-direction: column; align-items: flex-start; gap: 6px; }
:where(.gl-app) .set__lab{ flex: 0 0 auto; }
:where(.gl-app) .report__grid{ grid-template-columns: repeat(2, minmax(0, 1fr)); }
:where(.gl-app) .ballgrid{ grid-template-columns: repeat(7, minmax(0, 1fr)); }
:where(.gl-app) .tbl th.is-hide-sm, :where(.gl-app) .tbl td.is-hide-sm{ display: none; }


}
@media (prefers-reduced-motion: reduce){
:where(.gl-app) *, :where(.gl-app) *::before, :where(.gl-app) *::after{ animation-duration: .01ms !important; transition-duration: .01ms !important; }


}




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
      const __GL_HTML__ = `<!-- ===================== 顶部：字标 + 四分段 + 右侧工具 ===================== -->
<header class="topbar">
  <div class="topbar__brand">
    <!-- 横版字标：全小写单行 + 独立绘制的圆角加号（goodluck-logo-design.md）。
         这里只放字标，不再放杏橙方图标 —— 图标已经在左侧主导航里了。 -->
    <span class="wordmark" aria-label="goodluck+">
      <span class="wordmark__t">goodluck</span><span class="wordmark__plus" aria-hidden="true"></span>
    </span>
    <span class="topbar__cn">好运夹</span>
  </div>

  <nav class="seg" id="viewTabs" role="tablist" aria-label="视图切换">
    <button class="seg__item is-on" id="tab-overview" role="tab" aria-selected="true" aria-controls="view-overview" tabindex="0" data-view="overview">概览</button>
    <button class="seg__item" id="tab-intake" role="tab" aria-selected="false" aria-controls="view-intake" tabindex="-1" data-view="intake">录入</button>
    <button class="seg__item" id="tab-ledger" role="tab" aria-selected="false" aria-controls="view-ledger" tabindex="-1" data-view="ledger">台账</button>
    <button class="seg__item" id="tab-recommend" role="tab" aria-selected="false" aria-controls="view-recommend" tabindex="-1" data-view="recommend">推荐</button>
  </nav>

  <div class="topbar__tools">
    <button class="localchip" id="localChip" title="数据全部保存在本机，不联网、不上传">
      <i class="localchip__dot"></i>本地数据
    </button>
    <button class="iconbtn" id="themeBtn" title="切换深浅色" aria-label="切换深浅色" aria-pressed="false">
      <!-- 浅色显示太阳、深色显示月亮（由 tokens/app.css 按 data-theme 切换） -->
      <svg viewBox="0 0 24 24" class="ico iconbtn__sun" aria-hidden="true"><path d="M12 3v2m0 14v2M3 12h2m14 0h2M5.6 5.6l1.4 1.4m10 10 1.4 1.4M5.6 18.4 7 17m10-10 1.4-1.4"/><circle cx="12" cy="12" r="4"/></svg>
      <svg viewBox="0 0 24 24" class="ico iconbtn__moon" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z"/></svg>
    </button>
    <button class="iconbtn" id="settingsBtn" title="设置" aria-label="设置">
      <svg viewBox="0 0 24 24" class="ico"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.08a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51h.08a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.08a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
    </button>
  </div>
</header>

<!-- ===================== 主体 ===================== -->
<main class="page" id="page">

  <!-- ───────────── 概览 ───────────── -->
  <!-- 概览只回答四个问题，不放日历与明细（那两样在「台账」页集中呈现）：
       ① 最近的这一期有没有买到？ ② 最近有没有中奖？
       ③ 累计中奖 / 花费多少？   ④ 信息同步情况如何（没拿到要能手动触发） -->
  <section class="view is-on" id="view-overview" role="tabpanel" aria-labelledby="tab-overview" tabindex="-1">
    <div class="stack">

      <!-- ① 本期：两个彩种并排，各自回答"这一期我买了吗" -->
      <div class="nextgrid" id="nextGrid"></div>

      <!-- ② 最近中奖：待兑奖 hero（要动手的）+ 最近几期开奖结果（只是知情） -->
      <div id="heroSlot"></div>
      <div class="card" id="recentCard"></div>

      <!-- ③ 累计：花了多少 / 中了多少 / 净收益 -->
      <div class="card" id="totalsCard"></div>

      <!-- ④ 同步：没拿到开奖结果的期要能一眼看见并手动触发 -->
      <div class="card" id="syncCard"></div>
    </div>
  </section>

  <!-- ───────────── 录入 ───────────── -->
  <!-- 录入页的主路径是「拍照识别」：整块照片模块置顶（含识别结果草稿区），
       手工选号降为下面的次要区块（可折叠）。AI 只生成草稿，不直接写台账。 -->
  <section class="view" id="view-intake" role="tabpanel" aria-labelledby="tab-intake" tabindex="-1">
    <div class="stack">

      <!-- ① 拍照识别（主路径） -->
      <div class="card photo" id="photoCard">
        <div class="photo__main">
          <span class="photo__ico" aria-hidden="true">
            <svg viewBox="0 0 24 24" class="ico"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.4"/></svg>
          </span>
          <div class="photo__text">
            <div class="photo__title-row">
              <h2 class="sec-title">拍照识别录入</h2>
              <span class="badge badge--accent">推荐</span>
            </div>
            <p class="photo__desc">把彩票照片交给 AI 识别，识别结果会变成草稿回到这一页，核对无误再存档。AI 不会直接写台账，也不会自动发送任何内容。</p>
            <ol class="photo__steps">
              <li><span class="photo__step-n">1</span>点右侧按钮</li>
              <li><span class="photo__step-n">2</span>把照片拖进新会话</li>
              <li><span class="photo__step-n">3</span>回车发送</li>
              <li><span class="photo__step-n">4</span>回到这里核对</li>
            </ol>
          </div>
          <div class="photo__cta">
            <button class="btn btn--handoff btn--lg" data-handoff="intake" title="新建 DSH 会话并预填 /lottery-intake（不自动发送）">
              <svg viewBox="0 0 24 24" class="ico ico--btn" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.4"/></svg>
              拍照识别
            </button>
            <span class="photo__hint">新会话 · 预填 <code>/lottery-intake</code> · 不自动发送</span>
          </div>
        </div>

        <!-- 识别结果（AI 草稿）：有草稿时逐条列出，可采用核对 / 丢弃；没有时说明下一步 -->
        <div class="photo__drafts" id="draftBanner"></div>
      </div>

      <!-- ② 手工录入（次要，可折叠） -->
      <div class="manual" id="manualWrap">
        <div class="manual__head">
          <h2 class="sec-title">手工录入</h2>
          <span class="manual__sub">没有照片时用：填票面 → 右侧选号 → 保存</span>
          <span class="card__head-flex"></span>
          <button class="btn btn--ghost btn--sm" id="manualToggle" aria-expanded="false" aria-controls="manualBody">
            <svg viewBox="0 0 24 24" class="ico ico--btn" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>展开
          </button>
        </div>

        <div class="intake" id="manualBody">
        <!-- 左：票面信息（主信息：期号/开奖日 + 注列表 + 合计 + 保存） -->
        <div class="card intake__ticket">
          <div class="card__head">
            <h2 class="sec-title">票面信息</h2>
            <span class="card__head-flex"></span>
            <span class="src-tag" id="srcTag">手工录入</span>
          </div>

          <div class="field-row">
            <label class="field">
              <span class="field__lab">期号</span>
              <input class="input" id="fPeriod" inputmode="numeric" maxlength="7" placeholder="7 位数字，失焦自动补齐">
              <span class="field__hint" id="periodHint"></span>
            </label>
            <label class="field">
              <span class="field__lab">开奖日</span>
              <input class="input" id="fDrawDate" type="date">
              <span class="field__hint" id="drawDateHint"></span>
            </label>
          </div>

          <div class="betlist__head">
            <span class="sec-sub">注列表</span>
            <span class="betlist__count" id="betCount"></span>
          </div>
          <div class="betlist" id="betList"></div>

          <div class="ticket__sum" id="ticketSum"></div>

          <div class="ticket__actions">
            <button class="btn btn--ghost" id="intakeClear">
              <svg viewBox="0 0 24 24" class="ico ico--btn" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M9 9l6 6m0-6l-6 6"/></svg>
              清空
            </button>
            <button class="btn btn--primary" id="intakeSave">
              <svg viewBox="0 0 24 24" class="ico ico--btn" aria-hidden="true"><path d="M5 4h11l3 3v13H5z"/><path d="M8 4v5h7V4M8 15h8"/></svg>
              保存
            </button>
          </div>
        </div>
        <!-- 右：选号（软键盘：点球即写入左侧激活注；号码槽显示当前注选了什么） -->
        <div class="card intake__pick">
          <div class="card__head">
            <h2 class="sec-title">选号</h2>
            <span class="card__head-flex"></span>
            <div class="seg seg--sm" id="intakeType" role="group" aria-label="彩种">
              <button class="seg__item is-on" data-type="ssq">双色球</button>
              <button class="seg__item" data-type="dlt">大乐透</button>
            </div>
          </div>

          <!-- 号码显示区：当前注状态 + 整注操作（机选 / 清空） + 号码槽，同在一个浅底框里 -->
          <div class="slotsbox">
            <div class="slotsbox__top">
              <span class="pick__state" id="pickCtx" hidden></span>
              <button type="button" class="btn btn--ghost btn--sm" id="quickRandom" title="按当前彩种规则随机机选一整注（覆盖当前选号盘；还没有注时会自动新建一注）"><svg viewBox="0 0 24 24" class="ico ico--btn" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="4"/><circle cx="9" cy="9" r="1.1" fill="currentColor" stroke="none"/><circle cx="15" cy="15" r="1.1" fill="currentColor" stroke="none"/><circle cx="15" cy="9" r="1.1" fill="currentColor" stroke="none"/><circle cx="9" cy="15" r="1.1" fill="currentColor" stroke="none"/></svg>机选一注</button>
              <button type="button" class="btn btn--ghost btn--sm" id="quickClearPick" title="清空当前选号盘的号码（不会删掉这一注）"><svg viewBox="0 0 24 24" class="ico ico--btn" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M9 9l6 6m0-6l-6 6"/></svg>清空选号</button>
            </div>
            <div class="slots" id="pickPreview" aria-live="polite"></div>
          </div>

          <div class="pick__group">
            <div class="pick__group-head">
              <span class="pick__label" id="redLabel">红球</span>
              <span class="pick__count" id="redCount">0 / 6</span>
              <span class="pick__flex"></span>
              <span class="pick__range" id="redRange">01–33</span>
            </div>
            <div class="ballgrid" id="redGrid"></div>
          </div>

          <div class="pick__group">
            <div class="pick__group-head">
              <span class="pick__label" id="blueLabel">蓝球</span>
              <span class="pick__count" id="blueCount">0 / 1</span>
              <span class="pick__flex"></span>
              <span class="pick__range" id="blueRange">01–16</span>
            </div>
            <div class="ballgrid ballgrid--blue" id="blueGrid"></div>
          </div>

        </div>

        </div><!-- /.intake -->
      </div><!-- /.manual -->
    </div>
  </section>

  <!-- ───────────── 台账 ───────────── -->
  <!-- 日历 + 明细都集中在这里：概览只回答"有没有 / 多少"，要看细节来这一页 -->
  <section class="view" id="view-ledger" role="tabpanel" aria-labelledby="tab-ledger" tabindex="-1">
    <div class="stack">

      <!-- 热点日历：54 周 × 6 行横滚（方案 §8.2） -->
      <div class="card heat" id="heatCard">
        <div class="heat__head">
          <div class="heat__head-left">
            <h2 class="sec-title">购彩日历</h2>
            <span class="heat__sub" id="heatSub">54 周 · 6 行 · 周五不开奖</span>
          </div>
          <div class="heat__head-right">
            <!-- 左右翻页：滚轮不再劫持页面纵向滚动，鼠标用户靠这三个入口横向移动 -->
            <div class="heat__nav" role="group" aria-label="日历翻页">
              <button class="heat__nav-b" id="heatPrev" aria-label="向前翻一周">
                <svg viewBox="0 0 24 24" class="ico ico--sm"><path d="M15 6l-6 6 6 6"/></svg>
              </button>
              <button class="heat__nav-b" id="heatNext" aria-label="向后翻一周">
                <svg viewBox="0 0 24 24" class="ico ico--sm"><path d="M9 6l6 6-6 6"/></svg>
              </button>
            </div>
          </div>
        </div>

        <div class="heat__body">
          <div class="heat__axis" id="heatAxis"></div>
          <div class="heat__right">
            <div class="heat__scroll" id="heatScroll" tabindex="0" role="group" aria-label="购彩日历，可横向滚动，方向键移动选中格，Enter 打开票据，Esc 清除选中">
              <div class="heat__inner">
                <div class="heat__ruler" id="heatRuler" aria-hidden="true"></div>
                <div class="heat__grid" id="heatGrid" role="grid" aria-label="购彩日历"></div>
              </div>
            </div>
          </div>
        </div>

        <div class="heat__legend">
          <span class="legend__lab">少</span>
          <span class="legend__scale" id="legendScale"></span>
          <span class="legend__lab">多</span>
          <span class="legend__flex"></span>
          <span class="legend__note" id="legendNote"></span>
          <button class="btn btn--ghost btn--sm" id="backToday">
            <svg viewBox="0 0 24 24" class="ico ico--btn" aria-hidden="true"><rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M8 3v4m8-4v4M12 12.5v3m0 0a1.5 1.5 0 1 1-1.5 1.5"/></svg>
            回到今天
          </button>
        </div>

        <!-- 选中明细条（不弹窗：桌面用"选中条"比弹层更轻） -->
        <div class="heat__detail" id="heatDetail"></div>
      </div>

      <!-- 明细表 -->
      <div class="card">
        <div class="card__head">
          <h2 class="sec-title">购彩明细</h2>
          <span class="card__head-sub" id="ledgerHint"></span>
          <span class="card__head-flex"></span>
          <div class="seg seg--sm" id="ledgerType" role="group" aria-label="彩种筛选">
            <button class="seg__item is-on" data-type="">全部</button>
            <button class="seg__item" data-type="ssq">双色球</button>
            <button class="seg__item" data-type="dlt">大乐透</button>
          </div>
        </div>
        <div class="chips" id="ledgerStatus" role="group" aria-label="状态筛选"></div>
        <div id="ledgerTable"></div>
      </div>
    </div>
  </section>

  <!-- ───────────── 推荐 ───────────── -->
  <section class="view" id="view-recommend" role="tabpanel" aria-labelledby="tab-recommend" tabindex="-1">
    <div class="stack">
      <div class="card rec-head" id="recHead"></div>
      <div class="rec-grid" id="recGrid"></div>
      <p class="disclaimer" id="recDisclaimer"></p>
    </div>
  </section>

  <!-- ───────────── 设置 ───────────── -->
  <!-- 设置不是 tab（由顶栏齿轮进入），所以不挂 role=tabpanel -->
  <section class="view" id="view-settings" aria-label="设置" tabindex="-1">
    <div class="stack" id="settingsBody"></div>
  </section>

</main>

<!-- ===================== 抽屉 / 弹层（portal 到 body） ===================== -->
<div class="mask" id="mask" hidden></div>
<aside class="drawer" id="drawer" hidden role="dialog" aria-modal="true" aria-labelledby="drawerTitle"></aside>
<div class="modal" id="modal" hidden role="dialog" aria-modal="true" aria-labelledby="modalTitle"></div>
<div class="toast" id="toast" hidden role="status" aria-live="polite"></div>`

      let __GL_CTX__ = null
      let __GL_LABEL__ = '好运夹'

/* ---------------------------------------------------------------- 规则内核 */
﻿/* ==========================================================================
 * core.js —— 规则内核（纯函数，无 DOM / 无网络）
 *
 * 方案 §1.3「必须 1:1 继承的业务资产」在这里落成可单测的纯函数：
 *   ① 彩种规则   ② 开奖日历   ③ 休市日历   ④ 期号锚点推算   ⑤ 期号归一化
 *   ⑥ 奖级表     ⑦ 兑奖截止/渠道   ⑧ 防期号错位   ⑩ 统计口径   ⑪ 热力等级
 * 原则 P4：确定性归代码，判断题归模型 —— 这一层永远不交给 AI。
 * ========================================================================== */

/* ---------- ① 彩种规则 ---------- */
const RULES = {
  ssq: {
    key: 'ssq', name: '双色球',
    redMax: 33, redCount: 6, blueMax: 16, blueCount: 1,
    unitCent: 200,
    saleEndTime: '20:00', drawTime: '21:15',
    drawDays: [2, 4, 0]            // 周二 / 周四 / 周日
  },
  dlt: {
    key: 'dlt', name: '大乐透',
    redMax: 35, redCount: 5, blueMax: 12, blueCount: 2,
    unitCent: 200,
    saleEndTime: '21:00', drawTime: '21:25',
    drawDays: [1, 3, 6]            // 周一 / 周三 / 周六
  }
};

/* ---------- ② 开奖日历：行 = 开奖日，6 行，周五整行不渲染 ---------- */
const DRAW_DAYS = [1, 2, 3, 4, 6, 0];      // getDay() 值，周五(5) 不出现
const ROW_LABELS = [
  { day: '周一', short: '一', type: 'dlt' },
  { day: '周二', short: '二', type: 'ssq' },
  { day: '周三', short: '三', type: 'dlt' },
  { day: '周四', short: '四', type: 'ssq' },
  { day: '周六', short: '六', type: 'dlt' },
  { day: '周日', short: '日', type: 'ssq' }
];

/* ---------- ③ 休市日历（财政部公告；更新后必须跑 check-issue-calendar） ----------
   ★ 这份默认值只覆盖 2026 年。休市日期每年由财政部公告，写死在代码里必然过期，
     过期一次就是「多算一个开奖日 → 之后期号整体 +1 → 未开奖先结算」。
     所以真正生效的是 CALENDAR（可被 db.json 的 calendar 覆盖），默认值只是兜底。 */
const MARKET_CLOSED_RANGES = [
  { from: '2026-02-14', to: '2026-02-23', label: '春节休市' },
  { from: '2026-10-01', to: '2026-10-04', label: '国庆休市' }
];

/* ---------- ④ 期号锚点（只做自检用，不参与推算） ----------
   官方口径：期号 = 年份 + 当年第 N 个开奖日的序数，跨年重置为 001。
   下面两个锚点是 2026 年的官方值，用来验证「年内序数」算法没跑偏
   （实测 2026-08-18 → 第 95 个开奖日 = 2026095，与官方公告一致）。 */
const ISSUE_ANCHORS = {
  ssq: { date: '2026-08-18', issue: '2026095' },
  dlt: { date: '2026-08-17', issue: '2026093' }
};

/* ---------- 生效中的日历（可被 db.json 覆盖；Host 与 Client 必须同源） ---------- */
function cloneCalendar(src) {
  return {
    marketClosed: (src.marketClosed || []).map(r => ({ from: r.from, to: r.to, label: r.label || '休市' })),
    anchors: {
      ssq: { ...(src.anchors && src.anchors.ssq || ISSUE_ANCHORS.ssq) },
      dlt: { ...(src.anchors && src.anchors.dlt || ISSUE_ANCHORS.dlt) }
    }
  };
}
const DEFAULT_CALENDAR = cloneCalendar({ marketClosed: MARKET_CLOSED_RANGES, anchors: ISSUE_ANCHORS });
let CALENDAR = cloneCalendar(DEFAULT_CALENDAR);

/**
 * 覆盖休市日历 / 期号锚点。校验不过就整份拒绝（不静默改一半）。
 * @returns {{ok:boolean, calendar?:object, errs?:string[]}}
 */
function setCalendar(patch) {
  const errs = [];
  const next = cloneCalendar(CALENDAR);
  if (patch && patch.marketClosed !== undefined) {
    if (!Array.isArray(patch.marketClosed)) errs.push('marketClosed 必须是数组');
    else {
      next.marketClosed = [];
      for (const r of patch.marketClosed) {
        const from = String(r && r.from || '').trim();
        const to = String(r && r.to || '').trim();
        if (!/^\d{4}-\d{2}-\d{2}$/.test(from) || !/^\d{4}-\d{2}-\d{2}$/.test(to)) {
          errs.push(`休市区间日期需为 YYYY-MM-DD：${from} ~ ${to}`);
          continue;
        }
        if (from > to) errs.push(`休市区间起点晚于终点：${from} ~ ${to}`);
        next.marketClosed.push({ from, to, label: String(r && r.label || '休市') });
      }
      next.marketClosed.sort((a, b) => (a.from < b.from ? -1 : 1));
    }
  }
  if (patch && patch.anchors) {
    for (const type of ['ssq', 'dlt']) {
      const a = patch.anchors[type];
      if (!a) continue;
      const date = String(a.date || '').trim();
      const issue = String(a.issue || '').trim();
      if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) errs.push(`${type} 锚点日期需为 YYYY-MM-DD`);
      if (!/^\d{7}$/.test(issue)) errs.push(`${type} 锚点期号需为 7 位数字`);
      next.anchors[type] = { date, issue };
    }
  }
  if (errs.length) return { ok: false, errs };
  CALENDAR = next;
  return { ok: true, calendar: getCalendar() };
}

function getCalendar() {
  const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  return {
    ...cloneCalendar(CALENDAR),
    isDefault: same(CALENDAR.marketClosed, DEFAULT_CALENDAR.marketClosed) && same(CALENDAR.anchors, DEFAULT_CALENDAR.anchors),
    years: [...new Set(CALENDAR.marketClosed.flatMap(r => [r.from.slice(0, 4), r.to.slice(0, 4)]))].sort()
  };
}

/** 锚点自检：年内序数算出来的期号与官方锚点是否一致（不一致说明休市表过期了）。 */
function issueAnchorStatus(type) {
  const anchor = CALENDAR.anchors[type];
  if (!anchor) return null;
  const actual = issueOfDate(type, anchor.date);
  return { type, date: anchor.date, expected: anchor.issue, actual, ok: actual === anchor.issue };
}

/* ---------- ⑬ 农历（1900–2100） ----------
   表由 scripts/gen-lunar-table.mjs 从 lunar-javascript 生成（同一份库后端一直在用），
   只取「正月初一偏移 + 闰月 + 月长位图」三个数，200 年 ≈ 2.8KB，不必带 436KB 的依赖。
   用途：推荐页展示农历月日、五行推命取「日干支」——年干支一年才变一次，粒度太粗。 */
const LUNAR_TABLE_FROM = 1900
/* JDN + LUNAR_DAY_OFFSET ≡ 干支序号（甲子 = 0）。校验点：2026-12-11 = 己未日。 */
const LUNAR_DAY_OFFSET = 49
const GAN = '甲乙丙丁戊己庚辛壬癸'
const ZHI = '子丑寅卯辰巳午未申酉戌亥'
const ZODIAC = '鼠牛虎兔龙蛇马羊猴鸡狗猪'
const LUNAR_MONTH_CN = ['正', '二', '三', '四', '五', '六', '七', '八', '九', '十', '冬', '腊']
const LUNAR_DAY_CN = [
  '初一', '初二', '初三', '初四', '初五', '初六', '初七', '初八', '初九', '初十',
  '十一', '十二', '十三', '十四', '十五', '十六', '十七', '十八', '十九', '二十',
  '廿一', '廿二', '廿三', '廿四', '廿五', '廿六', '廿七', '廿八', '廿九', '三十'
]

/* 儒略日（公历 → JDN），只用来算日干支，与时区无关 */
function julianDay(dateStr) {
  const d = parseDate(dateStr)
  const y = d.getFullYear()
  const m = d.getMonth() + 1
  const day = d.getDate()
  const a = Math.floor((14 - m) / 12)
  const yy = y + 4800 - a
  const mm = m + 12 * a - 3
  return day + Math.floor((153 * mm + 2) / 5) + 365 * yy
    + Math.floor(yy / 4) - Math.floor(yy / 100) + Math.floor(yy / 400) - 32045
}

function ganzhiOf(index) {
  const i = ((index % 60) + 60) % 60
  return GAN[i % 10] + ZHI[i % 12]
}

/** 日干支（60 天一轮，纯算术，永远准） */
function dayGanZhi(dateStr) {
  return ganzhiOf(julianDay(dateStr) + LUNAR_DAY_OFFSET)
}

/** 年干支：以农历年为准（春节换年，不是元旦） */
function yearGanZhi(lunarYear) {
  return ganzhiOf(lunarYear - 4)
}

/**
 * 公历 → 农历。超出 1900–2100 返回 null（宁可不显示，也不要算错）。
 * @returns {{lunarYear, month, day, isLeap, monthName, dayName, text, dayGanZhi, yearGanZhi, zodiac}}
 */
function solarToLunar(dateStr) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(dateStr))) return null
  const d = parseDate(dateStr)
  let ly = d.getFullYear()
  const rowOf = (yy) => LUNAR_TABLE[yy - LUNAR_TABLE_FROM]
  if (ly < LUNAR_TABLE_FROM || ly > 2100) return null

  let row = rowOf(ly)
  let newYear = addDays(new Date(ly, 0, 1), row[0])
  if (d < newYear) {                      // 还没到正月初一 ⇒ 仍属上一个农历年
    ly -= 1
    if (ly < LUNAR_TABLE_FROM) return null
    row = rowOf(ly)
    newYear = addDays(new Date(ly, 0, 1), row[0])
  }

  /* ★ 用儒略日做整数天数差，不能用 (d - newYear)/86400000：
     中国 1940 年代有夏令时，按毫秒算会偏一天（1945 年就会算错）。 */
  let rest = julianDay(dateStr) - julianDay(fmtDate(newYear))   // 距正月初一的天数（0 起）
  const leap = row[1]
  const bits = row[2]
  const count = leap ? 13 : 12
  for (let i = 0; i < count; i++) {
    const len = (bits >> i) & 1 ? 30 : 29
    if (rest < len) {
      const isLeap = leap > 0 && i === leap
      const month = leap > 0 ? (i <= leap ? i + 1 - (isLeap ? 1 : 0) : i) : i + 1
      const day = rest + 1
      const monthName = `${isLeap ? '闰' : ''}${LUNAR_MONTH_CN[month - 1]}月`
      const dayName = LUNAR_DAY_CN[day - 1]
      return {
        lunarYear: ly,
        month,
        day,
        isLeap,
        monthName,
        dayName,
        text: `${monthName}${dayName}`,
        dayGanZhi: dayGanZhi(dateStr),
        yearGanZhi: yearGanZhi(ly),
        zodiac: ZODIAC[((ly - 4) % 12 + 12) % 12]
      }
    }
    rest -= len
  }
  return null
}

/* [正月初一距当年 1/1 的天数, 闰月(0=无), 月长位图(bit i = 第 i 个农历月为 30 天)] */
const LUNAR_TABLE = [
  [30,8,5842], [49,0,1874], [38,0,3749], [28,5,5706], [46,0,1611], [34,0,2715],
  [24,4,5462], [43,0,1386], [32,0,2905], [21,2,5970], [40,0,1874], [29,6,6949],
  [48,0,2853], [36,0,2635], [25,5,5291], [44,0,685], [33,0,1387], [22,2,2921],
  [41,0,3497], [31,7,7570], [50,0,3730], [38,0,3365], [27,5,6733], [46,0,2646],
  [35,0,694], [23,4,5557], [43,0,1748], [32,0,3753], [22,2,7826], [40,0,3730],
  [29,6,3366], [47,0,1323], [36,0,2647], [25,5,4790], [44,0,2906], [34,0,1748],
  [23,3,3785], [41,0,1865], [30,7,5779], [49,0,2707], [38,0,1323], [26,6,2651],
  [45,0,2733], [35,0,1386], [24,4,6997], [43,0,2980], [32,0,2889], [21,2,6803],
  [40,0,2709], [28,7,5421], [47,0,1334], [36,0,2733], [26,5,5546], [44,0,1458],
  [33,0,3493], [23,3,7498], [42,0,3402], [30,8,2709], [48,0,2711], [38,0,1366],
  [27,6,2741], [45,0,2773], [35,0,1746], [24,4,3749], [43,0,3749], [32,0,1610],
  [20,3,3223], [39,0,2715], [29,7,5466], [47,0,1386], [36,0,2921], [26,5,5970],
  [45,0,2898], [33,0,2853], [22,4,5707], [41,0,2635], [30,8,5291], [48,0,685],
  [37,0,1389], [27,6,2921], [46,0,3497], [35,0,3474], [24,4,7461], [43,0,3365],
  [32,10,6733], [50,0,2646], [39,0,694], [28,6,1461], [47,0,1749], [36,0,3753],
  [26,5,7826], [45,0,3730], [34,0,3366], [22,3,2646], [40,0,2647], [30,8,5334],
  [49,0,858], [37,0,1749], [27,5,5833], [46,0,1865], [35,0,1683], [23,4,5419],
  [42,0,1323], [31,0,2651], [21,2,5466], [39,0,1386], [28,7,6997], [48,0,2980],
  [37,0,2889], [25,5,6803], [44,0,2709], [33,0,1325], [22,4,2733], [40,0,2741],
  [30,9,5546], [49,0,1490], [38,0,3493], [27,6,7498], [46,0,3402], [35,0,3221],
  [24,4,5422], [42,0,1366], [31,0,2741], [21,2,5554], [40,0,1746], [28,6,3749],
  [47,0,1829], [36,0,1611], [25,5,3223], [43,0,3243], [33,0,1370], [22,3,2774],
  [41,0,2921], [30,11,5970], [49,0,2898], [38,0,2853], [27,6,6731], [45,0,2635],
  [34,0,1195], [23,5,1371], [42,0,1453], [31,0,2922], [21,2,6994], [40,0,3474],
  [29,7,7461], [47,0,3365], [36,0,2645], [25,5,5293], [44,0,1206], [32,0,1461],
  [22,3,3498], [41,0,3785], [31,8,7826], [49,0,3730], [38,0,3366], [27,6,2646],
  [45,0,2647], [34,0,1238], [23,4,1749], [42,0,1877], [32,0,1865], [20,3,3731],
  [39,0,1683], [28,7,5419], [47,0,1323], [35,0,2651], [25,5,5466], [44,0,1386],
  [33,0,2917], [22,4,5962], [41,0,2890], [30,8,6805], [49,0,2709], [37,0,1325],
  [26,6,2733], [45,0,2741], [35,0,1450], [23,4,2981], [42,0,3493], [32,0,3402],
  [21,3,7317], [39,0,3222], [28,7,6478], [47,0,1366], [36,0,2741], [25,5,5554],
  [44,0,1746], [33,0,3749], [23,4,3658], [40,0,1675], [29,8,3223], [48,0,1195],
  [37,0,1371], [26,6,2774], [45,0,2922], [35,0,1874], [24,4,5925], [42,0,2885],
  [31,0,2699], [20,2,5275], [39,0,1195],
]

/* ---------- 日期工具（全部走本地日历，不碰 UTC，避免跨时区偏一天） ---------- */
function parseDate(s) {
  const [y, m, d] = s.split('-').map(Number);
  return new Date(y, m - 1, d);
}
function fmtDate(d) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
function addDays(d, n) {
  const x = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  x.setDate(x.getDate() + n);
  return x;
}
function mondayOf(d) {
  const x = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const day = x.getDay();
  x.setDate(x.getDate() + (day === 0 ? -6 : 1 - day));   // 周一为一周起点
  return x;
}
function isClosed(dateStr) {
  return CALENDAR.marketClosed.find(r => dateStr >= r.from && dateStr <= r.to) || null;
}
function isDrawDay(type, d) {
  return RULES[type].drawDays.includes(d.getDay()) && !isClosed(fmtDate(d));
}
function diffDays(a, b) {
  return Math.round((parseDate(b) - parseDate(a)) / 86400000);
}

/* ---------- ⑤ 期号归一化：5 位 26096 ↔ 7 位 2026096 ---------- */
function normalizeIssue(raw, type) {
  let s = String(raw || '').replace(/\D/g, '');
  if (!s) return '';
  if (s.length === 5) return '20' + s;             // 大乐透官方 5 位写法
  if (s.length === 6) return '20' + s.slice(0);    // 容错：OCR 截断
  return s.slice(0, 7);
}

/* ---------- ④ 期号推算：年份 + 当年第 N 个开奖日的序数（跨年重置为 001） ----------
   ★ 绝不能用「锚点 + 累计增量」：那样跨年后期号会继续往上加（2027-01-05 会算成
     2026153），票面期号与官方对不上 ⇒ 录入被拒、开奖写不进、结算错期。
   ★ 也不能从元旦「按自然日」累加：休市日不算开奖日，多算一个就会让之后整体 +1。 */
function ordinalOfYear(type, dateStr) {
  const year = Number(String(dateStr).slice(0, 4));
  let n = 0;
  for (let d = new Date(year, 0, 1); fmtDate(d) <= dateStr; d = addDays(d, 1)) {
    if (isDrawDay(type, d)) n++;
  }
  return n;
}

function issueOfDate(type, dateStr) {
  if (!RULES[type] || !/^\d{4}-\d{2}-\d{2}$/.test(String(dateStr))) return null;
  const target = parseDate(dateStr);
  if (!isDrawDay(type, target)) return null;
  const n = ordinalOfYear(type, dateStr);
  if (!n) return null;
  return `${target.getFullYear()}${String(n).padStart(3, '0')}`;
}

/* 某彩种在 [from, to] 内的全部开奖日 */
function drawDatesBetween(type, from, to) {
  const out = [];
  for (let d = parseDate(from); fmtDate(d) <= to; d = addDays(d, 1)) {
    if (isDrawDay(type, d)) out.push(fmtDate(d));
  }
  return out;
}

/* 下一个开奖日（含今天），用于「本期」 */
function nextDrawDate(type, fromStr) {
  for (let d = parseDate(fromStr); ; d = addDays(d, 1)) {
    if (isDrawDay(type, d)) return fmtDate(d);
  }
}

/* ---------- ⑥ 奖级表（附录 B） ---------- */
const SSQ_PRIZES = [
  { level: '一等奖', hit: [6, 1], amount: null, floating: true },
  { level: '二等奖', hit: [6, 0], amount: null, floating: true },
  { level: '三等奖', hit: [5, 1], amount: 300000 },
  { level: '四等奖', hit: [[5, 0], [4, 1]], amount: 20000 },
  { level: '五等奖', hit: [[4, 0], [3, 1]], amount: 1000 },
  { level: '六等奖', hit: [[2, 1], [1, 1], [0, 1]], amount: 500 }
];
/* 大乐透 2026-02-02 起 7 档；固定奖按摇奖前奖池分档，阈值 8 亿 */
const DLT_PRIZES = [
  { level: '一等奖', hit: [5, 2], base: null, high: null, floating: true },
  { level: '二等奖', hit: [5, 1], base: null, high: null, floating: true },
  { level: '三等奖', hit: [[5, 0], [4, 2]], base: 500000, high: 666600 },
  { level: '四等奖', hit: [4, 1], base: 30000, high: 38000 },
  { level: '五等奖', hit: [[4, 0], [3, 2]], base: 15000, high: 20000 },
  { level: '六等奖', hit: [[3, 1], [2, 2]], base: 1500, high: 1800 },
  { level: '七等奖', hit: [[3, 0], [2, 1], [1, 2], [0, 2]], base: 500, high: 700 }
];
const POOL_HIGH_THRESHOLD_CENT = 80000000000;   // 8 亿元 = 80_000_000_000 分（与后端 DLT_POOL_THRESHOLD_CENT 对齐）

function matchHit(hit, r, b) {
  const list = Array.isArray(hit[0]) ? hit : [hit];
  return list.some(h => h[0] === r && h[1] === b);
}

/**
 * 判定一注的奖级与金额
 * @param type 'ssq'|'dlt'
 * @param matchedRed / matchedBlue 命中个数
 * @param poolTier 'base'|'high' —— 大乐透固定奖分档（摇奖前奖池 ≥8 亿 → high）
 * @returns { level, amountCent, floating }
 */
function judgePrize(type, matchedRed, matchedBlue, poolTier) {
  const table = type === 'ssq' ? SSQ_PRIZES : DLT_PRIZES;
  for (let i = 0; i < table.length; i++) {
    const row = table[i];
    if (!matchHit(row.hit, matchedRed, matchedBlue)) continue;
    /* ★ rank = 奖级表下标（0 = 一等奖）。取「一张票的最高奖级」必须比 rank，
       不能比金额（一/二等奖是浮动奖 amountCent=0），也不能比中文字符串（「三」<「二」）。 */
    if (row.floating) return { level: row.level, amountCent: 0, floating: true, rank: i };
    const amountCent = type === 'ssq' ? row.amount : (poolTier === 'high' ? row.high : row.base);
    return { level: row.level, amountCent, floating: false, rank: i };
  }
  return { level: null, amountCent: 0, floating: false, rank: -1 };
}

/* ---------- ⑫ 奖池档位：摇奖前奖池 ≥8 亿 → high（大乐透固定奖分档） ----------
   ★ 档位只认「摇奖前奖池」。公告里的「下期奖池」是下一期的摇奖前值，
     所以本期缺 poolBeforeCent 时应当去取上一期公告的 prizePoolCent，
     而不是直接按 base 算（否则高奖池期的固定奖会少算）。 */
function poolTierOf(draw) {
  const cent = draw && draw.poolBeforeCent;
  return Number.isFinite(Number(cent)) && cent !== null && Number(cent) >= POOL_HIGH_THRESHOLD_CENT ? 'high' : 'base';
}

/* ---------- ⑦ 兑奖：截止 = 开奖日 + 60 天；≥¥1 万走彩票中心 ---------- */
const REDEEM_RULE = { deadlineDays: 60, centerThresholdCent: 1000000 };

function redeemInfo(drawDate, winAmountCent) {
  const deadline = fmtDate(addDays(parseDate(drawDate), REDEEM_RULE.deadlineDays));
  const channel = winAmountCent >= REDEEM_RULE.centerThresholdCent ? 'center' : 'shop';
  return {
    deadlineDate: deadline,
    channel,
    channelText: channel === 'center' ? '彩票中心' : '彩票店',
    channelHint: channel === 'center'
      ? '单票 ≥ ¥1 万，须本人持有效身份证件到指定彩票中心兑付。'
      : '单票 < ¥1 万，可直接在彩票店兑付。'
  };
}

/* ---------- ⑪ 热力等级：L1 ≤¥4 / L2 ≤¥10 / L3 ≤¥30 / L4 >¥30 ---------- */
function heatLevel(amountCent) {
  if (!amountCent || amountCent <= 0) return 0;
  const yuan = amountCent / 100;
  if (yuan <= 4) return 1;
  if (yuan <= 10) return 2;
  if (yuan <= 30) return 3;
  return 4;
}
const HEAT_LEGEND_TEXT = ['未购彩', '≤ ¥4', '≤ ¥10', '≤ ¥30', '¥50+'];

/* ---------- 金额 ---------- */
function yuan(cent, withSymbol = true) {
  const v = (cent || 0) / 100;
  const s = Number.isInteger(v) ? String(v) : v.toFixed(2).replace(/\.?0+$/, '');
  return (withSymbol ? '¥' : '') + s;
}
function yuanGrouped(cent) {
  const v = (cent || 0) / 100;
  return '¥' + v.toLocaleString('zh-CN', { maximumFractionDigits: 2 });
}

/* ---------- ② 日历构建：54 周 × 6 行（方案 §8.2） ---------- */
/**
 * @param opts.weeks     列数，默认 54
 * @param opts.today     今天（YYYY-MM-DD）
 * @param opts.getCell   (dateStr) => { level, amountCent, tickets, draw, pending }
 * @returns { columns, rowLabels, today, todayCellId }
 */
function buildCalendar({ weeks = 54, today, getCell }) {
  const todayD = parseDate(today);
  const lastMonday = mondayOf(todayD);
  const firstMonday = addDays(lastMonday, -(weeks - 1) * 7);

  const columns = [];
  for (let c = 0; c < weeks; c++) {
    const monday = addDays(firstMonday, c * 7);
    const cells = ROW_LABELS.map((label, r) => {
      const offset = DRAW_DAYS[r] === 0 ? 6 : DRAW_DAYS[r] - 1;
      const d = addDays(monday, offset);
      const dateStr = fmtDate(d);
      const info = getCell ? getCell(dateStr, label.type) : {};
      const closed = isClosed(dateStr);
      return {
        id: `c${c}r${r}`,
        date: dateStr,
        col: c,
        row: r,
        type: label.type,
        dayNum: d.getDate(),
        month: d.getMonth() + 1,
        year: d.getFullYear(),
        isFuture: d > todayD,
        isToday: dateStr === today,
        closed,
        level: info.level || 0,
        amountCent: info.amountCent || 0,
        ticketCount: info.ticketCount || 0,
        draw: info.draw || null,
        period: info.period || null,
        needsSync: !!info.needsSync,
        hasWin: !!info.hasWin
      };
    });

    // 月份尺：本列 7 天里含「1 号」就把标签打在列首（每月恰好一次，不会叠两个）
    let monthLabel = '';
    for (let i = 0; i < 7; i++) {
      const d = addDays(monday, i);
      if (d.getDate() === 1) {
        monthLabel = d.getMonth() === 0 ? `${String(d.getFullYear()).slice(2)}年1月` : `${d.getMonth() + 1}月`;
        break;
      }
    }
    // 首列若不含 1 号，也要给个标签，否则左端一上来是空的
    if (c === 0 && !monthLabel) monthLabel = `${monday.getMonth() + 1}月`;

    // ISO 周序号（明细条「第 N 周」用）
    const weekNo = isoWeekNo(monday);
    columns.push({ key: fmtDate(monday), startDate: fmtDate(monday), monthLabel, weekNo, cells });
  }

  let todayCellId = null;
  for (const col of columns) for (const cell of col.cells) if (cell.isToday) todayCellId = cell.id;

  return { columns, rowLabels: ROW_LABELS, today, todayCellId, weeks };
}

function isoWeekNo(d) {
  const x = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  const dayNum = x.getUTCDay() || 7;
  x.setUTCDate(x.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(x.getUTCFullYear(), 0, 1));
  return Math.ceil((((x - yearStart) / 86400000) + 1) / 7);
}

/* ---------- 号码工具 ---------- */
function pad2(n) { return String(n).padStart(2, '0'); }
function rangeBall(max) {
  return Array.from({ length: max }, (_, i) => pad2(i + 1));
}
function sortBalls(arr) { return [...arr].sort(); }

/* 校验一注（录入页与 AI 草稿共用同一份规则 —— 方案 §8.3） */
function validateBet(type, red, blue) {
  const rule = RULES[type];
  const errs = [];
  const r = sortBalls(red.map(pad2));
  const b = sortBalls(blue.map(pad2));
  if (r.length !== rule.redCount) errs.push(`红球需 ${rule.redCount} 个，当前 ${r.length} 个`);
  if (b.length !== rule.blueCount) errs.push(`蓝球需 ${rule.blueCount} 个，当前 ${b.length} 个`);
  if (r.some(v => +v < 1 || +v > rule.redMax)) errs.push(`红球范围 01–${pad2(rule.redMax)}`);
  if (b.some(v => +v < 1 || +v > rule.blueMax)) errs.push(`蓝球范围 01–${pad2(rule.blueMax)}`);
  if (new Set(r).size !== r.length) errs.push('红球有重复');
  if (new Set(b).size !== b.length) errs.push('蓝球有重复');
  return { ok: errs.length === 0, errs, red: r, blue: b };
}

function ticketAmountCent(bets) {
  return bets.reduce((s, bet) => s + RULES[bet.lotteryType || 'ssq'].unitCent * (bet.mult || 1), 0);
}

/* 命中统计 */
function matchBalls(bet, draw) {
  if (!draw) return { matchedRed: 0, matchedBlue: 0 };
  return {
    matchedRed: bet.red.filter(v => draw.redBalls.includes(v)).length,
    matchedBlue: bet.blue.filter(v => draw.blueBalls.includes(v)).length
  };
}

globalThis.GL_CORE = {
  RULES, DRAW_DAYS, ROW_LABELS, MARKET_CLOSED_RANGES, ISSUE_ANCHORS, DEFAULT_CALENDAR,
  POOL_HIGH_THRESHOLD_CENT, REDEEM_RULE, HEAT_LEGEND_TEXT,
  parseDate, fmtDate, addDays, mondayOf, isClosed, isDrawDay, diffDays,
  setCalendar, getCalendar, issueAnchorStatus,
  normalizeIssue, issueOfDate, ordinalOfYear, drawDatesBetween, nextDrawDate,
  judgePrize, redeemInfo, heatLevel, yuan, yuanGrouped, poolTierOf,
  julianDay, dayGanZhi, yearGanZhi, solarToLunar, LUNAR_TABLE_FROM,
  buildCalendar, isoWeekNo, pad2, rangeBall, sortBalls, validateBet,
  ticketAmountCent, matchBalls
};


/* ---------------------------------------------------------------- 原型程序 */
function __GL_APP__() {
/* ==========================================================================
 * app.js —— 好运夹 goodluck+ · DSH 插件版 前端原型（交互与渲染）
 *
 * 本次范围（用户要求）：**只做前端交互与样式**，不求功能完整性。
 *   · 全部数据来自 data.js 的确定性快照，不发任何网络请求；
 *   · 「保存 / 删除 / 兑奖 / 同步 / 生成」等写操作只改内存态并给回执，
 *     不落盘、不调后端 —— 真实插件里这些走 Host 的 service.js。
 *   · AI 三流程（拍照录入 / 更新开奖 / 号码推荐）按方案 §5 做成
 *     「新建会话 + 预填 /skill + 引导语（不自动发送）」的交接预览，
 *     真实环境里这一段是 ctx.uiWorkspace.startSession(...)。
 *
 * 派生原则：票的 status / 中奖金额 / 命中数 **一律现算**（core.judgePrize），
 *           不读任何"存进去的状态字段" —— 与方案 §5.5「不信云端状态字段」一致。
 * ========================================================================== */
(function () {
  'use strict';

  const C = window.GL_CORE;
  const DB = window.GL_DATA;
  const TODAY = DB.TODAY;

  /* ======================================================================
   * 0. 小工具
   * ==================================================================== */
  /* ★ DSH 接入：所有查询都在插件根节点内，绝不碰宿主 DOM。
     原型是独立页面，`document` 就是它自己；装进 DSH 后必须收窄到 `#glApp`，
     否则 `#mask` / `#modal` 这类通用 id 会和宿主撞车。 */
  const ROOT = () => window.__GL_ROOT__ || document;
  const $ = (s, r = ROOT()) => r.querySelector(s);
  const $$ = (s, r = ROOT()) => Array.from(r.querySelectorAll(s));

  /* ★ 与 Host 的唯一通道。原型里写操作只改内存，装进 DSH 后一律走这里：
     调 Host → 拉回新快照 → 就地覆盖 DB（同一对象引用）→ 重算并重绘。 */
  const BR = () => window.__GL_BRIDGE__;
  let __rev = null;
  /* 修订号统一转成字符串再比较。
     ★ 真桥的 `/version` 走 api() 返回的是 `{ rev }` 对象：桥若把对象原样透传，每次轮询
       都是新对象，`rev === __rev` 永远不成立 ⇒ 每 5s 无脑拉整份快照重绘（概览数字闪、
       日历被重建后跳回最新位置）。这里标量和 `{ rev }` 两种形态都接。 */
  function revKey(v) {
    const raw = v && typeof v === 'object' ? v.rev : v;
    return raw === undefined || raw === null ? '' : String(raw);
  }
  /* 宿主/后端时间一律是 UTC ISO（toISOString）；界面统一按北京时间（UTC+8）显示。
     ★ 不能直接 slice：09:03 的同步记录会显示成 01:03（UTC），看起来比北京时间早 8 小时。 */
  const CN_OFFSET_MS = 8 * 3600 * 1000;
  function cnDate(iso) {
    if (!iso) return null;
    const d = new Date(iso);
    return isNaN(d.getTime()) ? null : new Date(d.getTime() + CN_OFFSET_MS);
  }
  function fmtCN(iso) {
    const t = cnDate(iso);
    if (!t) return iso ? String(iso) : '—';
    const p = (n) => String(n).padStart(2, '0');
    return `${t.getUTCFullYear()}-${p(t.getUTCMonth() + 1)}-${p(t.getUTCDate())} ${p(t.getUTCHours())}:${p(t.getUTCMinutes())}`;
  }
  function fmtCNShort(iso) {
    const t = cnDate(iso);
    if (!t) return iso ? String(iso) : '—';
    const p = (n) => String(n).padStart(2, '0');
    return `${p(t.getUTCMonth() + 1)}-${p(t.getUTCDate())} ${p(t.getUTCHours())}:${p(t.getUTCMinutes())}`;
  }
  async function refreshAutomationLive() {
    try {
      const b = BR();
      if (!b || typeof b.automationStatus !== 'function') { DB.automationLive = null; }
      else {
        const live = await b.automationStatus();
        DB.automationLive = live || null;
      }
    } catch (e) { DB.automationLive = null; }
    S.automationOn = !!(DB.automationLive || DB.automation).enabled;
  }
  function automationMeta() {
    return Object.assign({}, DB.automation, DB.automationLive || {});
  }
  function automationTaskExists(meta = automationMeta()) {
    if (meta.hostTaskExists === true) return true;
    /* 还没拿到宿主清单时（首屏 / 老版本），按本地记录兜底判断，避免先闪一下按钮 */
    if (meta.hostTaskExists === undefined || meta.hostTaskExists === null) return !!meta.enabled && !meta.scheduleMissing;
    return false;
  }
  async function refreshFromHost() {
    const snap = await BR().snapshot();
    Object.assign(DB, snap);
    /* 休市日历/期号锚点由 Host 决定（可被 db.json 覆盖）。客户端必须用同一份，
       否则同一天在页面里算出的期号和 Host 校验用的期号会不一样。 */
    if (snap.calendar) { try { C.setCalendar(snap.calendar); } catch (e) {} }
    /* 记下用户当前选中的日期与日历滚动位置：数据刷新后要还原，不能把人拽回今天 */
    const keepSel = S.selCellId;
    const heatScroll = $('#heatScroll');
    const keepLeft = heatScroll ? heatScroll.scrollLeft : null;
    /* 自动化的真实状态要问宿主 Schedule（任务可能被用户在 DSH 自动化页删掉/暂停），
       拿不到就退回快照里的本地估算值 —— 不能因为这一个字段失败就整页不刷新。 */
    await refreshAutomationLive();
    recompute();
    buildCal();
    if (keepSel && !findCell(keepSel)) {
      S.selCellId = CAL.todayCellId || null;
    }
    renderAll();
    if (heatScroll && keepLeft !== null) heatScroll.scrollLeft = keepLeft;
    try { __rev = revKey(await BR().version()); } catch (e) { __rev = null; }
    return snap;
  }

  /* 模型在会话里写库后，页面不能等用户手动刷新：每 5s 问一次「修订号」，
     变了才拉整份快照重绘（直接 5s 重绘日历会让滚动位置乱跳）。 */
  let __polling = false;
  function autoKey(x) {
    if (!x) return '';
    return [x.enabled, x.time, x.title, x.scheduleId, x.hostTaskExists, x.hostStatus, x.scheduleMissing, x.hostNextRunAt, x.lastDeliveryAt].join('|');
  }
  async function pollAutomation() {
    const prev = DB.automationLive || null;
    await refreshAutomationLive();
    const now = DB.automationLive || null;
    if (autoKey(prev) === autoKey(now)) return;
    renderSyncCard();
    renderSettings();
  }
  async function pollRevision() {
    if (__polling) return;
    __polling = true;
    try {
      const rev = revKey(await BR().version());
      if (__rev === null) { __rev = rev; return; }
      if (rev !== __rev) { await refreshFromHost(); return; }
      /* 数据修订号没变，但用户可能在 DSH 自动化页删/改了任务 —— 单独轮询任务清单 */
      await pollAutomation();
    } catch (e) { /* 宿主短暂不可用：下一轮再试 */ } finally { __polling = false; }
  }
  function startAutoRefresh() {
    if (window.__GL_REV_TIMER__) clearInterval(window.__GL_REV_TIMER__);
    window.__GL_REV_TIMER__ = setInterval(() => {
      if (document.visibilityState !== 'visible') return;
      if (!ROOT() || ROOT().isConnected === false) return;
      if (typeof topLayer === 'function' && topLayer()) return;   // 弹层打开时不打断
      pollRevision();
    }, 5000);
  }
  const esc = (s) => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const h = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
  /* 只在内容真的变了时才写 innerHTML：快照刷新重绘同一份数据时，整块替换会让卡片闪一下、
     日历被重建（选中态 / 焦点 / 滚动位置跟着跳）。缓存串用属性存，避免 innerHTML
     序列化格式（引号、属性顺序）和模板串不一致导致永远判成"变了"。 */
  function paint(el, html) {
    if (!el) return false;
    if (el.__glHtml === html) return false;
    el.__glHtml = html;
    el.innerHTML = html;
    return true;
  }

  const TYPE_NAME = { ssq: '双色球', dlt: '大乐透' };
  const TYPE_SHORT = { ssq: '双', dlt: '大' };
  /* 台账首屏行数（方案 §8.4「默认 8 行 + 查看全部」） */
  const LEDGER_PAGE = 8;
  /* 日历格边长固定 44px + 间距 6px（与 tokens.css --cell/--cell-gap 一致）。
     原来右上角的「紧凑/标准/大」切换已去掉，不再允许改格子尺寸。 */
  const CELL_PITCH = 50;
  const WEEKDAY_CN = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];

  /* ======================================================================
   * 0.2 图标集（全站唯一一套线性图标：24 栅格 / 1.7 描边 / 圆头圆角）
   *   · 带文案的按钮一律 icon('name') + 文案（.ico--btn，16px）；
   *   · 纯图标控件必须带 title + aria-label（.iconbtn / .stepper__b / .betrow__del 等）。
   * ==================================================================== */
  const ICO = {
    camera: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.4"/>',
    refresh: '<path d="M20 12a8 8 0 1 1-2.6-5.9"/><path d="M20 4v5h-5"/>',
    sparkles: '<path d="M11 3.5l1.9 4.8 4.8 1.9-4.8 1.9L11 17l-1.9-4.9L4.3 10.2l4.8-1.9z"/><path d="M18.5 15.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    checkCircle: '<circle cx="12" cy="12" r="9"/><path d="M8 12.4l2.8 2.8L16 9.6"/>',
    trash: '<path d="M5 7h14M9 7V5h6v2M7 7l1 12h8l1-12M10 11v5m4-5v5"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>',
    xCircle: '<circle cx="12" cy="12" r="9"/><path d="M9 9l6 6m0-6l-6 6"/>',
    chevronDown: '<path d="M6 9l6 6 6-6"/>',
    chevronUp: '<path d="M6 15l6-6 6 6"/>',
    arrowRight: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    arrowUpRight: '<path d="M7 17L17 7M9 7h8v8"/>',
    eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/>',
    ticket: '<path d="M4 7h16v3.2a2 2 0 0 0 0 3.6V17H4v-3.2a2 2 0 0 0 0-3.6z"/><path d="M14 7v10" stroke-dasharray="2 2.4"/>',
    edit: '<path d="M4 20l4.5-1L19 8.5 15.5 5 5 15.5z"/><path d="M13.5 7l3.5 3.5"/>',
    dice: '<rect x="4" y="4" width="16" height="16" rx="4"/><circle cx="9" cy="9" r="1.1" fill="currentColor" stroke="none"/><circle cx="15" cy="15" r="1.1" fill="currentColor" stroke="none"/><circle cx="15" cy="9" r="1.1" fill="currentColor" stroke="none"/><circle cx="9" cy="15" r="1.1" fill="currentColor" stroke="none"/>',
    apply: '<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>',
    save: '<path d="M5 4h11l3 3v13H5z"/><path d="M8 4v5h7V4M8 15h8"/>',
    calendar: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M8 3v4m8-4v4"/>',
    calendarPlus: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M8 3v4m8-4v4M12 13v4m-2-2h4"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8v.5"/>',
    upload: '<path d="M12 16V5M7 9l5-5 5 5M5 20h14"/>',
    download: '<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>',
    folder: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/>'
  };
  /** 按钮内图标（默认 .ico--btn）；需要别的尺寸传 'sm' / 'lg'。 */
  function icon(name, cls = 'btn') {
    return `<svg viewBox="0 0 24 24" class="ico ico--${cls}" aria-hidden="true">${ICO[name] || ''}</svg>`;
  }

  /* ======================================================================
   * 0.1 「现在」时钟
   *   快照的 TODAY 是快照生成当天（演示数据固定为 2026-12-04）。
   *   ⇒ 把真实墙钟平移到「TODAY 这一天」，保留真实时分秒：
   *      - 真机（TODAY = 今天）：偏移 0，就是真实时间；
   *      - 演示数据（TODAY ≠ 今天）：日期用 TODAY、时刻用真实时刻，倒计时自洽。
   *   ★ 早先写成「TODAY 00:00 + 页面启动后的流逝毫秒」：页面 15:34 打开时
   *     时钟从 00:00 起算，距停售被算成 19h/44h（差了打开时刻的偏移）；
   *     且每重新加载一次脚本就多一个偏移不同的定时器互相覆盖 ⇒ 数字每秒横跳。
   * ==================================================================== */
  const BOOT_REAL = new Date();
  const DAY_SHIFT_MS = C.parseDate(TODAY).getTime()
    - new Date(BOOT_REAL.getFullYear(), BOOT_REAL.getMonth(), BOOT_REAL.getDate()).getTime();
  function nowClock() { return new Date(Date.now() + DAY_SHIFT_MS); }
  function nowISO() { return nowClock().toISOString(); }

  function weekdayOf(dateStr) { return WEEKDAY_CN[C.parseDate(dateStr).getDay()]; }
  function shortDate(dateStr) { const d = C.parseDate(dateStr); return `${d.getMonth() + 1}月${d.getDate()}日`; }
  function pad2(n) { return C.pad2(n); }

  /* 球号渲染：红蓝用 - 分隔（小程序同款） */
  function ballsHTML(red, blue, cls = '') {
    const r = red.map(v => `<span class="ball ball--red ${cls}">${v}</span>`).join('');
    const b = blue.map(v => `<span class="ball ball--blue ${cls}">${v}</span>`).join('');
    return `<span class="balls">${r}<span class="balls__dash">-</span>${b}</span>`;
  }

  /* ======================================================================
   * 1. 派生计算（不落库 —— 方案 §4.3）
   * ==================================================================== */
  function drawOf(type, period) { return DB.draws[`${type}:${period}`] || null; }

  /** 给一张票算全套派生：命中、奖级、金额、状态、兑奖信息 */
  function deriveTicket(t) {
    const draw = drawOf(t.lotteryType, t.period);
    const poolTier = C.poolTierOf(draw);
    let winAmountCent = 0;
    let bestLevel = null;
    let bestRank = Infinity;
    const bets = t.bets.map(bet => {
      const m = C.matchBalls(bet, draw);
      const prize = draw ? C.judgePrize(t.lotteryType, m.matchedRed, m.matchedBlue, poolTier) : { level: null, amountCent: 0, floating: false, rank: -1 };
      const amountCent = prize.amountCent * (bet.mult || 1);
      winAmountCent += amountCent;
      /* ★ 取「最高奖级」而不是「第一注命中的奖级」：早先这里写 `!bestLevel`，
         导致 4红0蓝(五等奖) 排在 0红1蓝(六等奖) 后面时，票头显示成六等奖。 */
      if (prize.level && prize.rank < bestRank) { bestRank = prize.rank; bestLevel = prize.level; }
      return { ...bet, ...m, prize, amountCent, draw };
    });
    /* 注数含倍数：1 组号码 × N 倍 = N 注，金额 = 注数 × 单注价，两者必须自洽 */
    const totalUnits = bets.reduce((s, b) => s + (b.mult || 1), 0);
    let status;
    if (!draw) status = 'pending';
    else if (!winAmountCent && !bestLevel) status = 'not_win';
    else if (t.redeemedAt) status = 'redeemed';
    else status = 'won';

    const redeem = draw && (winAmountCent || bestLevel)
      ? C.redeemInfo(t.drawDate, winAmountCent)
      : null;
    const daysLeft = redeem ? C.diffDays(TODAY, redeem.deadlineDate) : null;

    /* 60 天兑奖期已过、但没有「已兑奖」标记的中奖票，统一按「已兑奖」归并：
       原先是单独的「已弃奖」状态（列表显示已弃奖、详情却显示已兑奖，口径不一致），
       用户确认这个状态没有用处，已去掉。待兑奖只保留仍在兑奖期内的票。 */
    if (status === 'won' && daysLeft !== null && daysLeft < 0) status = 'redeemed';

    return {
      ...t, bets, draw, status, winAmountCent, prizeLevel: bestLevel,
      prizeRank: bestRank === Infinity ? null : bestRank,
      redeem, daysLeft, totalUnits
    };
  }

  let TICKETS = [];
  function recompute() {
    TICKETS = DB.tickets.map(deriveTicket).sort((a, b) => (a.drawDate < b.drawDate ? 1 : a.drawDate > b.drawDate ? -1 : 0));
  }

  const STATUS_TEXT = { pending: '待开奖', not_win: '未中奖', won: '待兑奖', redeemed: '已兑奖' };
  const STATUS_BADGE = { pending: 'badge--strong', not_win: 'badge--neutral', won: 'badge--attention', redeemed: 'badge--success' };

  /** 按日期聚合：热力等级 + 票 + 该期开奖（方案 §6.1 getCalendar） */
  function cellInfo(dateStr, type) {
    const period = C.issueOfDate(type, dateStr);
    const draw = period ? drawOf(type, period) : null;
    const mine = TICKETS.filter(t => t.drawDate === dateStr && t.lotteryType === type);
    const amountCent = mine.reduce((s, t) => s + t.totalAmountCent, 0);
    return {
      period,
      draw,
      level: C.heatLevel(amountCent),
      amountCent,
      ticketCount: mine.length,
      /* 已过开奖日但没有开奖记录 → 待同步。
         ★ 必须是严格早于今天（dateStr < TODAY）：开奖当天白天还没摇奖，
           今晚才开奖的期（如 12-15 双色球）不能算「没拿到公告」，否则
           ① 日历格被标成待同步（虚线透明盖掉热力色）② 概览报「1 期没拿到」。
           与 Host 侧 service.pendingPeriods() 的 `drawDate < today` 同口径。 */
      hasWin: mine.some(t => t.status === 'won' || t.status === 'redeemed'),
      needsSync: !!period && !draw && dateStr < TODAY
    };
  }

  /* ======================================================================
   * 2. 全局状态
   * ==================================================================== */
  const S = {
    view: 'overview',
    theme: 'light',
    themePref: 'auto',        /* 'auto' 跟随 DSH 宿主 | 'light' | 'dark' 手动覆盖 */
    selCellId: null,
    visibleWeeks: 0,
    ledgerType: '',
    ledgerStatus: 'all',
    ledgerShow: 8,            /* 台账首屏行数（方案 §8.4）；点「查看全部」后变成长度 */
    openTicketId: null,
    flashTicketId: null,
    /* 录入页 */
    intake: {
      type: 'ssq',
      period: '',
      drawDate: '',
      source: 'manual',
      draftId: null,
      activeIndex: -1,        /* 当前激活注（选号盘在编辑的那一注）；-1 = 还没有注 */
      pickRed: [],
      pickBlue: [],
      bets: []
    },
    automationOn: DB.automation.enabled
  };

  /* ======================================================================
   * 3. 主题
   *   默认「跟随 DSH 宿主」：宿主切深浅色，插件跟着切，用户什么都不用点。
   *   顶栏按钮 = 手动覆盖（记进 localStorage）；设置页可以随时恢复跟随。
   * ==================================================================== */
  const THEME_KEY = 'gl-theme-pref';
  /* 主题属性挂在插件自己的根节点上（独立预览时挂在 <html> 上）。
     ★ 不能写 document：document 没有 setAttribute；更不能写宿主的 <html>，那是 DSH 的地盘。 */
  const THEME_ROOT = () => window.__GL_ROOT__ || document.documentElement;

  /** 宿主当前是深还是浅（只读宿主，绝不改它）。 */
  function hostScheme() {
    /* ① DSH 注入的主题服务（ctx.theme） */
    try {
      const b = window.__GL_BRIDGE__;
      if (b && typeof b.hostTheme === 'function') {
        const t = b.hostTheme();
        if (t === 'dark' || t === 'light') return t;
      }
    } catch (e) { /* 宿主没给主题服务：往下走 */ }
    /* ② 宿主 DOM：DSH 把深色挂在 body[data-ds-dark-theme] 上 */
    try {
      const el = document.body;
      if (el && el.hasAttribute && el.hasAttribute('data-ds-dark-theme')) return 'dark';
      const cls = String((el && el.className) || '');
      if (/(^|\s)(dark|theme-dark|is-dark)(\s|$)/.test(cls)) return 'dark';
      if (/(^|\s)(light|theme-light|is-light)(\s|$)/.test(cls)) return 'light';
    } catch (e) { /* 没有 body：往下走 */ }
    /* ③ 系统配色 */
    try { return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'; } catch (e) {}
    return 'light';
  }

  function readThemePref() {
    try {
      const v = localStorage.getItem(THEME_KEY) || localStorage.getItem('gl-theme');
      return (v === 'light' || v === 'dark') ? v : 'auto';
    } catch (e) { return 'auto'; }
  }

  function applyTheme(t, pref) {
    if (pref) S.themePref = pref;
    S.theme = t === 'dark' ? 'dark' : 'light';
    const root = THEME_ROOT();
    /* ★ 值没变就不写属性：独立预览时根节点就是 <html>，而我们又用 MutationObserver
       监听 <html> 的属性 —— 每次都写会自己触发自己，陷入死循环。 */
    if (root && root.getAttribute('data-theme') !== S.theme) root.setAttribute('data-theme', S.theme);
    const btn = $('#themeBtn');
    if (!btn) return;
    btn.classList.toggle('is-on', S.theme === 'dark');
    btn.setAttribute('aria-pressed', S.theme === 'dark' ? 'true' : 'false');
    const follow = S.themePref === 'auto';
    btn.title = follow
      ? `跟随 DSH（当前${S.theme === 'dark' ? '深色' : '浅色'}）· 点一下改成手动`
      : (S.theme === 'dark' ? '切到浅色' : '切到深色');
    btn.setAttribute('aria-label', btn.title);
    /* ★ 热力色阶必须随主题现取：这里不缓存任何颜色，CSS 变量自己跟着走 */
  }

  /** 手动选 / 恢复跟随。pref: 'auto' | 'light' | 'dark' */
  function setThemePref(pref) {
    S.themePref = (pref === 'light' || pref === 'dark') ? pref : 'auto';
    try {
      if (S.themePref === 'auto') { localStorage.removeItem(THEME_KEY); localStorage.removeItem('gl-theme'); }
      else localStorage.setItem(THEME_KEY, S.themePref);
    } catch (e) {}
    applyTheme(S.themePref === 'auto' ? hostScheme() : S.themePref);
  }

  function initTheme() {
    S.themePref = readThemePref();
    applyTheme(S.themePref === 'auto' ? hostScheme() : S.themePref);
    /* 宿主运行时切主题：属性变化 + 系统配色两路都监听（只在「跟随」时生效）。 */
    const refresh = () => { if (S.themePref === 'auto') applyTheme(hostScheme()); };
    /* ① 宿主主题服务事件（boot.js 把 ctx.theme 的 theme/change 转成这个事件）。
       这是权威通道 —— 宿主切主题时不一定改 body 属性，只靠 DOM 观察会漏。 */
    try { window.addEventListener('gl-host-theme', refresh); } catch (e) {}
    try {
      const mq = window.matchMedia('(prefers-color-scheme: dark)');
      if (mq.addEventListener) mq.addEventListener('change', refresh);
      else if (mq.addListener) mq.addListener(refresh);
    } catch (e) {}
    try {
      const mo = new MutationObserver(refresh);
      mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class', 'data-theme', 'data-ds-dark-theme'] });
      if (document.body) mo.observe(document.body, { attributes: true, attributeFilter: ['class', 'data-theme', 'data-ds-dark-theme'] });
    } catch (e) {}
  }

  /* ======================================================================
   * 4. 视图切换
   * ==================================================================== */
  /* ★ 不用原生 confirm()：Electron / DSH 宿主默认不实现 window.confirm（静默返回 falsy），
     一旦移植，用户会**永远无法**切换彩种、离开有改动的录入页、清空。改用本项目的弹层。 */
  function askConfirm({ title, body, okText = '确定', danger = false }) {
    return new Promise(resolve => {
      openModal({
        title, body,
        foot: `<button class="btn btn--ghost" data-close>${icon('x')}取消</button>
               <button class="btn ${danger ? 'btn--danger' : 'btn--primary'}" id="confirmOk">${danger ? icon('trash') : icon('check')}${esc(okText)}</button>`
      });
      modalDismiss = () => resolve(false);           /* 取消 / Esc / 点遮罩 */
      $('#confirmOk').onclick = () => { modalDismiss = null; closeModal(); resolve(true); };
    });
  }

  function setView(v) {
    if (S.view === 'intake' && v !== 'intake' && intakeDirty()) {
      askConfirm({
        title: '离开录入页？',
        body: '<p>录入页还有未保存的改动（已选的号码 / 注列表 / 期号）。离开后这些改动会丢失。</p>',
        okText: '放弃改动并离开', danger: true
      }).then(ok => { if (ok) applyView(v); });
      return;
    }
    applyView(v);
  }

  function applyView(v) {
    S.view = v;
    $$('#viewTabs .seg__item').forEach(b => {
      const on = b.dataset.view === v;
      b.classList.toggle('is-on', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
      /* roving tabindex：整组只占一个 Tab 停靠点，组内用方向键走（早先 4 个都要按 Tab） */
      b.setAttribute('tabindex', on ? '0' : '-1');
    });
    $$('.view').forEach(s => s.classList.toggle('is-on', s.id === `view-${v}`));
    $('#settingsBtn').classList.toggle('is-on', v === 'settings');
    $('#settingsBtn').setAttribute('aria-expanded', v === 'settings' ? 'true' : 'false');
    /* 滚动容器是插件根节点（.gl-app），不是 window —— 宿主页面不能被我们滚动 */
    try { ROOT().scrollTo({ top: 0, behavior: 'instant' }); } catch (e) {}
    /* ★ 日历现在住在「台账」页：隐藏视图的 clientWidth = 0，
       进页面时算出的「可见周数」是 0、也滚不到最右。必须在视图显示之后重算。 */
    if (v === 'ledger') { renderHeat(); requestAnimationFrame(() => syncVisibleWeeks(true)); }
  }

  /* ======================================================================
   * 5. 概览 ① · 本期（两个彩种并排，各自回答"这一期我买了吗"）
   * ==================================================================== */
  function countdownText(type) {
    const st = DB.status[type];
    const rule = C.RULES[type];
    const [hh, mm] = rule.saleEndTime.split(':').map(Number);
    const d = C.parseDate(st.drawDate);
    d.setHours(hh, mm, 0, 0);
    const diff = d - nowClock();
    if (diff <= 0) return '已停售';
    const s = Math.floor(diff / 1000);
    return `${pad2(Math.floor(s / 3600))}:${pad2(Math.floor(s % 3600 / 60))}:${pad2(s % 60)}`;
  }

  function renderNextGrid() {
    paint($('#nextGrid'), ['ssq', 'dlt'].map(type => {
      const st = DB.status[type];
      const rule = C.RULES[type];
      const mine = TICKETS.filter(t => t.lotteryType === type && t.period === st.period);
      const spent = mine.reduce((s, t) => s + t.totalAmountCent, 0);
      const units = mine.reduce((s, t) => s + t.totalUnits, 0);
      return `
        <div class="card nextcard">
          <div class="nextcard__head">
            <span class="badge badge--${type === 'ssq' ? 'red' : 'blue'}">${TYPE_NAME[type]}</span>
            <span class="nextcard__period num">第 ${st.period} 期</span>
            <span class="nextcard__flex"></span>
            ${mine.length
              ? `<span class="badge badge--success">已购 ${mine.length} 张</span>`
              : `<span class="badge badge--neutral">本期未购</span>`}
          </div>
          <div class="nextcard__meta">
            <span>开奖 ${st.drawDate}（${weekdayOf(st.drawDate)}）${rule.drawTime}</span>
            <span class="statusbar__sep">·</span>
            <span>距停售 <span class="statusbar__cd" data-cd="${type}">${countdownText(type)}</span></span>
          </div>
          <div class="nextcard__foot">
            <span class="nextcard__pool">奖池 <span class="num">${C.yuanGrouped(st.poolAmountCent)}</span></span>
            <span class="nextcard__flex"></span>
            ${mine.length
              ? `<span class="nextcard__mine num">${units} 注 · ${C.yuan(spent)}</span>
                 <button class="btn btn--ghost btn--sm" data-open-ticket="${mine[0].id}">${icon('eye')}查看</button>`
              : `<button class="btn btn--primary btn--sm" data-goto="intake">${icon('edit')}去录入</button>`}
          </div>
        </div>`;
    }).join(''));
  }

  /* ======================================================================
   * 6. 概览 ② · 最近中奖（hero = 要动手的；最近开奖 = 只是知情）
   * ==================================================================== */
  function renderHero() {
    const won = TICKETS.filter(t => t.status === 'won');
    const slot = $('#heroSlot');
    if (!won.length) {
      /* ★ 早先直接 innerHTML='' 让整块消失 ⇒ 概览突然少一块、页面还会跳动。
         改成「全部兑完」的正向空态：保留位置与节奏，并告诉用户下一步会发生什么。 */
      const redeemed = TICKETS.filter(t => t.status === 'redeemed').length;
      paint(slot, redeemed ? `
        <div class="hero hero--clear">
          <span class="hero__ok" aria-hidden="true">
            <svg viewBox="0 0 24 24" class="ico ico--sm"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>
          </span>
          <div class="hero__left">
            <span class="hero__title">没有待兑奖的票</span>
            <span class="hero__meta">已兑奖 ${redeemed} 张 · 新一期开奖结算后，中奖的票会自动出现在这里</span>
          </div>
        </div>` : '');
      return;
    }
    const total = won.reduce((s, t) => s + t.winAmountCent, 0);
    /* ★ 截止日与剩余天数必须来自同一张票 —— 早先各取各的，出现过「2027-01-30（剩 -294 天）」 */
    const soonest = won.reduce((a, b) => (a.daysLeft <= b.daysLeft ? a : b));
    /* 奖级按「高 → 低」排（rank 小 = 奖级高），不要按票的日期顺序 */
    const levels = [...new Map(won.filter(t => t.prizeLevel).map(t => [t.prizeLevel, t.prizeRank])).entries()]
      .sort((a, b) => a[1] - b[1]).map(e => e[0]);
    paint(slot, `
      <div class="hero">
        <div class="hero__left">
          <div class="hero__top">
            <span class="badge badge--attention">待兑奖 ${won.length} 张</span>
            <span class="hero__meta">${esc(levels.join(' / '))}</span>
          </div>
          <div class="hero__amount">${C.yuanGrouped(total)}</div>
          <div class="hero__meta">
            最早截止 ${soonest.redeem.deadlineDate}（剩 ${soonest.daysLeft} 天）· ${esc(soonest.redeem.channelText)}兑付
          </div>
        </div>
        <div class="hero__actions">
          <button class="btn btn--ghost" data-open-ticket="${soonest.id}">${icon('info')}查看指引</button>
          <button class="btn btn--primary" data-redeem="${soonest.id}">${icon('checkCircle')}标记已兑奖</button>
        </div>
      </div>`);
  }

  /* 最近几期已开奖的结果：回答"最近有没有中奖"，不要求用户去翻台账 */
  function renderRecent() {
    const rows = [];
    for (const type of ['ssq', 'dlt']) {
      for (const date of C.drawDatesBetween(type, DB.WINDOW_FROM, TODAY).slice(-4).reverse()) {
        const period = C.issueOfDate(type, date);
        if (!period) continue;
        const draw = drawOf(type, period);
        if (!draw) continue;
        const mine = TICKETS.filter(t => t.drawDate === date && t.lotteryType === type);
        rows.push({ type, date, period, draw, mine, sortKey: date + (type === 'ssq' ? '0' : '1') });
      }
    }
    rows.sort((a, b) => (a.sortKey < b.sortKey ? 1 : -1));
    const top = rows.slice(0, 5);

    paint($('#recentCard'), `
      <div class="card__head">
        <h2 class="sec-title">最近开奖</h2>
        <span class="card__head-sub">${top.length ? `最近 ${top.length} 期 · 已开奖` : '还没有开奖记录'}</span>
        <span class="card__head-flex"></span>
        <button class="btn btn--ghost btn--sm" data-goto="ledger">${icon('arrowRight')}全部明细</button>
      </div>
      ${top.length ? '' : `
        <div class="syncok">
          <span class="syncok__ico" aria-hidden="true">
            <svg viewBox="0 0 24 24" class="ico ico--sm"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>
          </span>
          <span class="syncok__text">本地还没有开奖数据。录入彩票后，开启「每日自动更新」或对缺开奖记录的期点「手动同步」。</span>
        </div>`}
      <div class="recent">
        ${top.map(r => {
          const win = r.mine.reduce((s, t) => s + t.winAmountCent, 0);
          const best = r.mine.filter(t => t.prizeLevel).sort((a, b) => a.prizeRank - b.prizeRank)[0];
          let verdict;
          if (!r.mine.length) verdict = `<span class="recent__v recent__v--none">未购</span>`;
          else if (!win && !best) verdict = `<span class="recent__v recent__v--none">未中奖</span>`;
          else verdict = `<span class="recent__v recent__v--win">${best ? esc(best.prizeLevel) + ' · ' : ''}${win ? C.yuan(win) : '浮动奖'}</span>`;
          return `
            <div class="recent__row">
              <span class="recent__date num">${shortDate(r.date)}<span class="recent__wk">${weekdayOf(r.date)}</span></span>
              <span class="badge badge--${r.type === 'ssq' ? 'red' : 'blue'}">${TYPE_NAME[r.type]}</span>
              <span class="recent__period num">${r.period}</span>
              <span class="recent__balls">${ballsHTML(r.draw.redBalls, r.draw.blueBalls, 'ball--sm')}</span>
              <span class="recent__flex"></span>
              ${verdict}
              ${r.mine.length ? `<button class="btn btn--ghost btn--xs" data-open-ticket="${r.mine[0].id}">${icon('eye')}查看</button>` : ''}
            </div>`;
        }).join('')}
      </div>`);
  }

  /* ======================================================================
   * 7. 概览 ③ · 累计（花了多少 / 中了多少 / 净收益）
   * ==================================================================== */
  function totalsStats() {
    const spentCent = TICKETS.reduce((s, t) => s + t.totalAmountCent, 0);
    const wonCent = TICKETS.reduce((s, t) => s + t.winAmountCent, 0);
    const periods = new Set(TICKETS.map(t => `${t.lotteryType}:${t.period}`));
    const winTickets = TICKETS.filter(t => ['won', 'redeemed'].includes(t.status));
    return {
      spentCent,
      wonCent,
      netCent: wonCent - spentCent,
      ticketCount: TICKETS.length,
      periodCount: periods.size,
      winCount: winTickets.length,
      pendingCount: TICKETS.filter(t => t.status === 'pending').length,
      toRedeemCount: TICKETS.filter(t => t.status === 'won').length
    };
  }

  function renderTotals() {
    const st = totalsStats();
    const netPositive = st.netCent >= 0;
    paint($('#totalsCard'), `
      <div class="card__head">
        <h2 class="sec-title">累计</h2>
        <span class="card__head-sub">全部 ${st.ticketCount} 张票 · ${st.periodCount} 期</span>
        <span class="card__head-flex"></span>
        <button class="btn btn--ghost btn--sm" data-goto="ledger">${icon('arrowRight')}看明细</button>
      </div>
      <div class="stats__row">
        <div class="stat">
          <span class="stat__lab">累计花费</span>
          <span class="stat__val">${C.yuanGrouped(st.spentCent)}</span>
          <span class="stat__sub">${st.ticketCount} 张票 · ${st.periodCount} 期</span>
        </div>
        <div class="stat">
          <span class="stat__lab">累计中奖</span>
          <span class="stat__val stat__val--reward">${C.yuanGrouped(st.wonCent)}</span>
          <span class="stat__sub">${st.winCount} 张中奖${st.toRedeemCount ? ` · ${st.toRedeemCount} 张待兑` : ''}</span>
        </div>
        <div class="stat">
          <span class="stat__lab">净${netPositive ? '收益' : '支出'}</span>
          <span class="stat__val ${netPositive ? 'stat__val--reward' : ''}">${netPositive ? '+' : '−'}${C.yuanGrouped(Math.abs(st.netCent))}</span>
          <span class="stat__sub">中奖 − 花费</span>
        </div>
        <div class="stat">
          <span class="stat__lab">待开奖</span>
          <span class="stat__val">${st.pendingCount}</span>
          <span class="stat__sub">${st.pendingCount ? '开奖后自动结算' : '没有挂起的票'}</span>
        </div>
      </div>`);
  }

  /* ======================================================================
   * 8. 概览 ④ · 同步（没拿到开奖结果的期必须一眼看见，并给手动触发入口）
   * ==================================================================== */
  function unsyncedPeriods() {
    const out = [];
    /* 只算「已过开奖日」的期：今天开奖的期今晚才摇号，明天再判缺公告
       （与 Host 侧 pendingPeriods() 的 drawDate < today 同口径）。 */
    const yesterday = C.fmtDate(C.addDays(C.parseDate(TODAY), -1));
    for (const type of ['ssq', 'dlt']) {
      for (const date of C.drawDatesBetween(type, DB.WINDOW_FROM, yesterday)) {
        /* ★ 只有「我买过这期」才需要开奖结果。
           原型早期把窗口内所有开奖日都算成"待同步"，空账本一打开就报 300+ 期缺失。 */
        const mine = TICKETS.filter(t => t.drawDate === date && t.lotteryType === type);
        if (!mine.length) continue;
        const period = C.issueOfDate(type, date);
        if (!period || drawOf(type, period)) continue;
        out.push({ type, date, period, mine, pending: mine.filter(t => t.status === 'pending').length });
      }
    }
    return out.sort((a, b) => (a.date < b.date ? 1 : -1));
  }

  async function createAutomationFromSync(btn) {
    const time = automationMeta().time || '09:30';
    if (btn) btn.disabled = true;
    try {
      await BR().setAutomation(true, time);
      await refreshFromHost();
      toast(`已创建每日 ${time} 自动更新任务`);
    } catch (err) {
      if (btn) btn.disabled = false;
      toast(err && err.message ? err.message : '创建自动更新任务失败');
    }
  }

  function renderSyncCard() {
    const miss = unsyncedPeriods();
    const recent = DB.syncLog.slice(0, 4);
    const failed = DB.syncLog.filter(it => !it.ok).length;
    const last = DB.syncLog[0];
    const meta = automationMeta();
    const hasAutoTask = automationTaskExists(meta);
    const nextAt = hasAutoTask ? (meta.hostNextRunAt || meta.nextRunAt || null) : null;
    const autoSub = hasAutoTask
      ? `每日 ${meta.time || '09:30'} 自动更新`
      : (meta.enabled ? '自动更新任务待创建' : '自动更新已关闭');

    let alert = '';
    if (miss.length) {
      const blocks = miss.reduce((s, m) => s + m.pending, 0);
      alert = `
        <div class="syncwarn">
          <span class="syncwarn__ico" aria-hidden="true">
            <svg viewBox="0 0 24 24" class="ico"><path d="M12 3.5 22 20H2z"/><path d="M12 10v4.5m0 2.5v.5"/></svg>
          </span>
          <div class="syncwarn__body">
            <span class="syncwarn__title">${miss.length} 期开奖结果没拿到${blocks ? `，${blocks} 张票无法结算` : ''}</span>
            <span class="syncwarn__desc">自动更新没取到这些期的开奖公告。手动触发一次 AI 会话即可补齐。</span>
            <div class="syncwarn__list">
              ${miss.slice(0, 4).map(m => `
                <span class="syncwarn__item">
                  <span class="badge badge--${m.type === 'ssq' ? 'red' : 'blue'}">${TYPE_NAME[m.type]}</span>
                  <span class="num">${m.date}</span>
                  <span class="syncwarn__period num">第 ${m.period} 期</span>
                  <button class="btn btn--handoff btn--xs" data-handoff="draw" data-period="${m.period}" data-type="${m.type}" data-date="${m.date}" title="新建 DSH 会话并预填 /lottery-draw-sync（不自动发送）">${icon('refresh')}手动同步</button>
                </span>`).join('')}
            </div>
          </div>
        </div>`;
    } else {
      alert = `
        <div class="syncok">
          <span class="syncok__ico" aria-hidden="true">
            <svg viewBox="0 0 24 24" class="ico ico--sm"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>
          </span>
          <span class="syncok__text">所有已过开奖日的期都已入库，没有待同步的记录。今天开奖的期明天再同步。</span>
        </div>`;
    }

    paint($('#syncCard'), `
      <div class="card__head">
        <h2 class="sec-title">信息同步</h2>
        <span class="badge ${miss.length ? 'badge--attention' : 'badge--success'}">${miss.length ? `${miss.length} 期待同步` : '已同步'}</span>
        <span class="card__head-flex"></span>
        <span class="card__head-sub">${autoSub}</span>
      </div>
      ${alert}
      <div class="syncmeta">
        <span>上次同步 <span class="num">${last ? fmtCN(last.at) : '—'}</span></span>
        <span class="statusbar__sep">·</span>
        <span>下次 <span class="num">${nextAt ? fmtCN(nextAt) : '—'}</span></span>
        ${failed ? `<span class="statusbar__sep">·</span><span class="syncmeta__bad">最近有 ${failed} 次失败</span>` : ''}
        <span class="nextcard__flex"></span>
        ${hasAutoTask ? '' : `<button class="btn btn--handoff btn--sm" id="syncAutoBtn" title="在 DSH 创建每日 ${esc(meta.time || '09:30')} 自动更新任务">${icon('calendarPlus')}每日自动更新</button>`}
      </div>
      <div class="synclog__list">
        ${recent.map(it => `
          <div class="synclog__item">
            <span class="synclog__time">${fmtCNShort(it.at)}</span>
            <span class="synclog__dot ${it.ok ? '' : 'synclog__dot--warn'}"></span>
            <span class="synclog__text">${it.lotteryType ? `${TYPE_NAME[it.lotteryType]} ${it.period} · ` : ''}${esc(it.detail)}</span>
          </div>`).join('')}
      </div>`);
    const autoBtn = $('#syncAutoBtn');
    if (autoBtn) autoBtn.onclick = () => createAutomationFromSync(autoBtn);
  }

  /* ======================================================================
   * 8. 概览 · 热点日历（54 周 × 6 行横滚）
   * ==================================================================== */
  let CAL = null;

  function buildCal() {
    CAL = C.buildCalendar({ weeks: DB.WEEKS, today: TODAY, getCell: cellInfo });
  }

  function renderHeatAxis() {
    $('#heatAxis').innerHTML = CAL.rowLabels.map(r => `
      <div class="heat__axis-cell">
        <span class="heat__axis-t">${r.day}</span>
        <span class="heat__axis-type heat__axis-type--${r.type}" title="${r.day} · ${TYPE_NAME[r.type]}">${TYPE_SHORT[r.type]}</span>
      </div>`).join('');
  }

  function renderHeatRuler() {
    $('#heatRuler').innerHTML = CAL.columns.map(c =>
      `<div class="heat__ruler-cell">${c.monthLabel ? `<span class="heat__ruler-t">${c.monthLabel}</span>` : ''}</div>`
    ).join('');
  }

  function cellTitle(cell) {
    const parts = [cell.date, weekdayOf(cell.date)];
    if (cell.closed) { parts.push(cell.closed.label); return parts.join(' · '); }
    parts.push(`${TYPE_NAME[cell.type]} 第 ${cell.period} 期`);
    if (cell.draw) {
      parts.push(`红 ${cell.draw.redBalls.join(' ')} 蓝 ${cell.draw.blueBalls.join(' ')}`);
    } else if (cell.needsSync) {
      parts.push('开奖号码待同步');
    } else if (cell.isFuture) {
      parts.push('未开奖');
    } else if (cell.isToday) {
      parts.push('今晚开奖');
    }
    if (cell.amountCent) parts.push(`我买 ${C.yuan(cell.amountCent)}`);
    if (cell.draw && cell.ticketCount) {
      const mine = TICKETS.filter(t => t.drawDate === cell.date && t.lotteryType === cell.type);
      const hit = mine.reduce((s, t) => s + t.bets.reduce((a, b) => a + b.matchedRed + b.matchedBlue, 0), 0);
      if (hit) parts.push(`命中 ${hit} 球`);
    }
    return parts.join(' · ');
  }

  function renderHeatGrid() {
    const html = CAL.columns.map(col => `
      <div class="heat__col" role="row">
        ${col.cells.map(cell => {
          const cls = ['heat__cell'];
          if (cell.closed) cls.push('heat__cell--closed');
          else if (cell.isFuture && !cell.ticketCount) cls.push('heat__cell--future');
          else cls.push(`heat__cell--l${cell.level}`);
          if (cell.needsSync && !cell.closed) cls.push('heat__cell--unsynced');
          if (cell.isToday) cls.push('heat__cell--today');
          const on = S.selCellId === cell.id;
          if (on) cls.push('is-sel');
          const disabled = cell.closed || (cell.isFuture && !cell.ticketCount);
          return `
            <button type="button" class="${cls.join(' ')}" role="gridcell"
              data-cell="${cell.id}" data-col="${cell.col}" data-row="${cell.row}"
              title="${esc(cellTitle(cell))}"
              aria-label="${esc(cellTitle(cell))}"
              aria-selected="${on ? 'true' : 'false'}"
              ${disabled ? 'disabled' : ''}>
              <span class="heat__cell-date">${cell.dayNum}</span>
              ${cell.hasWin ? '<span class="heat__cell-win"></span>' : ''}
              ${on ? '<span class="heat__mark"><i class="tr"></i><i class="bl"></i></span>' : ''}
            </button>`;
        }).join('')}
      </div>`).join('');
    paint($('#heatGrid'), html);
  }

  /* ★ 选中态只做增量更新，绝不重建 DOM。
     早先每次选中都 `renderHeatGrid()` 全量重建 324 个 button ⇒ 被点的那个节点被销毁，
     焦点掉到 <body>，方向键从此失效（实测：点格子后 activeElement=BODY，按方向键选中格不动）。
     现在只切 class / aria-selected，焦点自然留在原按钮上。 */
  function applySelection() {
    $$('#heatGrid .heat__cell').forEach(b => {
      const on = b.dataset.cell === S.selCellId;
      b.classList.toggle('is-sel', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
      const mark = b.querySelector('.heat__mark');
      if (on && !mark) {
        b.insertAdjacentHTML('beforeend', '<span class="heat__mark"><i class="tr"></i><i class="bl"></i></span>');
      } else if (!on && mark) {
        mark.remove();
      }
    });
  }

  function renderLegend() {
    $('#legendScale').innerHTML = [0, 1, 2, 3, 4].map(i =>
      `<i style="background: var(--heat-${i})" title="${C.HEAT_LEGEND_TEXT[i]}"></i>`
    ).join('');
    const note = `共 ${CAL.weeks} 周` + (S.visibleWeeks ? ` · 当前显示最近 ${S.visibleWeeks} 周` : '') + ' · 按住拖拽 / Shift+滚轮 / ‹› 看更早';
    $('#legendNote').textContent = note;
    $('#heatSub').textContent = `${CAL.weeks} 周 × 6 行 · 周五不开奖 · 右上角橙点 = 中奖`;
  }

  /* 选中明细条（不弹窗） */
  function renderHeatDetail() {
    const el = $('#heatDetail');
    const cell = findCell(S.selCellId);
    if (!cell) {
      el.innerHTML = `<span class="hd__empty">点任意一格查看当期开奖与我的投注；方向键可移动，Esc 清除选中。</span>`;
      return;
    }
    const col = CAL.columns[cell.col];
    const head = `<span class="hd__strong">${cell.date} · ${weekdayOf(cell.date)} · 第 ${col.weekNo} 周</span>`;

    if (cell.closed) {
      el.innerHTML = `${head}<span class="hd__sep">·</span>
        <span class="hd__meta">${esc(cell.closed.label)}（${cell.closed.from} ~ ${cell.closed.to}），不计开奖日</span>`;
      return;
    }
    if (cell.isFuture && !cell.ticketCount) {
      el.innerHTML = `${head}<span class="hd__sep">·</span>
        <span class="hd__meta">${TYPE_NAME[cell.type]} 第 ${cell.period} 期 · 尚未开奖</span>`;
      return;
    }

    const mine = TICKETS.filter(t => t.drawDate === cell.date && t.lotteryType === cell.type);
    const draw = cell.draw;
    const parts = [head, `<span class="hd__sep">·</span>`,
      `<span class="hd__meta">${TYPE_NAME[cell.type]} 第 ${cell.period} 期</span>`];

    if (draw) {
      parts.push(`<span class="hd__sep">·</span>${ballsHTML(draw.redBalls, draw.blueBalls, 'ball--sm')}`);
      parts.push(`<span class="hd__meta">${draw.confidence === 'multi' ? '2 源一致' : '单一来源'}</span>`);
    } else {
      parts.push(`<span class="hd__sep">·</span><span class="hd__meta">${cell.isToday ? '今晚开奖，明天同步结果' : '开奖号码待同步'}</span>`);
    }

    if (mine.length) {
      const amt = mine.reduce((s, t) => s + t.totalAmountCent, 0);
      const hitR = mine.reduce((s, t) => s + t.bets.reduce((a, b) => a + b.matchedRed, 0), 0);
      const hitB = mine.reduce((s, t) => s + t.bets.reduce((a, b) => a + b.matchedBlue, 0), 0);
      parts.push(`<span class="hd__sep">·</span><span class="hd__meta">我的 ${mine.reduce((s, t) => s + t.totalUnits, 0)} 注 ${C.yuan(amt)}</span>`);
      if (draw) {
        parts.push(`<span class="hd__meta">命中 ${hitR}+${hitB}</span>`);
        const win = mine.reduce((s, t) => s + t.winAmountCent, 0);
        if (win) parts.push(`<span class="hd__win">中奖 ${C.yuan(win)}</span>`);
      }
    } else {
      parts.push(`<span class="hd__sep">·</span><span class="hd__meta">本期未购</span>`);
    }

    parts.push('<span class="hd__flex"></span><span class="hd__actions">');
    if (cell.needsSync) parts.push(`<button class="btn btn--handoff btn--sm" data-handoff="draw" data-period="${cell.period}" data-type="${cell.type}" data-date="${cell.date}" title="新建 DSH 会话并预填 /lottery-draw-sync（不自动发送）">${icon('refresh')}AI 同步本期</button>`);
    if (mine.length) parts.push(`<button class="btn btn--ghost btn--sm" data-open-ticket="${mine[0].id}">${icon('ticket')}查看票据</button>`);
    parts.push('</span>');
    el.innerHTML = parts.join('');
  }

  function findCell(id) {
    if (!id || !CAL) return null;
    const m = /^c(\d+)r(\d+)$/.exec(id);
    if (!m) return null;
    const col = CAL.columns[+m[1]];
    return col ? col.cells[+m[2]] : null;
  }

  function renderHeat() {
    if (!CAL) buildCal();
    renderHeatAxis();
    renderHeatRuler();
    renderHeatGrid();
    renderLegend();
    renderHeatDetail();
    syncVisibleWeeks();
  }

  /* 初始停在最右端（最新一周）；之后窗口变化只重算"当前显示 N 周"，不把用户拽回最新端 */
  let heatInited = false;
  function syncVisibleWeeks(forceRight) {
    const el = $('#heatScroll');
    if (!el) return;
    const n = Math.max(0, Math.floor((el.clientWidth + 6) / CELL_PITCH));
    S.visibleWeeks = n;
    if (!heatInited || forceRight) {
      el.scrollLeft = el.scrollWidth - el.clientWidth;
      heatInited = true;
    }
    renderLegend();
  }

  function selectCell(id, focusEl) {
    S.selCellId = id;
    applySelection();          /* ★ 增量：不重建 DOM，鼠标点完焦点仍在格子上 */
    renderHeatDetail();
    if (focusEl) {
      const b = $(`[data-cell="${id}"]`);
      if (b) b.focus({ preventScroll: false });
    }
  }

  /* 方向键在格子间移动（左右跨周、上下跨行），Enter 打开票据，Esc 清除选中 */
  function onHeatKey(e) {
    const cell = findCell(S.selCellId);
    if (e.key === 'Escape') { S.selCellId = null; applySelection(); renderHeatDetail(); e.stopPropagation(); return; }
    if (!cell) return;
    let { col, row } = cell;
    if (e.key === 'ArrowLeft') col = Math.max(0, col - 1);
    else if (e.key === 'ArrowRight') col = Math.min(CAL.columns.length - 1, col + 1);
    else if (e.key === 'ArrowUp') row = Math.max(0, row - 1);
    else if (e.key === 'ArrowDown') row = Math.min(5, row + 1);
    else if (e.key === 'Enter') {
      const mine = TICKETS.filter(t => t.drawDate === cell.date && t.lotteryType === cell.type);
      if (mine.length) openTicketDrawer(mine[0].id);
      e.preventDefault();
      return;
    } else return;
    e.preventDefault();
    const next = CAL.columns[col].cells[row];
    if (next.closed || (next.isFuture && !next.ticketCount)) return;
    selectCell(next.id, true);
  }

  function bindHeat() {
    const scroll = $('#heatScroll');
    let drag = null, swallowClick = false;

    $('#heatGrid').addEventListener('click', (e) => {
      if (swallowClick) { swallowClick = false; return; }   /* 刚拖拽完，这一下不算点选 */
      const b = e.target.closest('[data-cell]');
      if (!b || b.disabled) return;
      selectCell(b.dataset.cell, false);
    });
    scroll.addEventListener('keydown', onHeatKey);

    /* ★ 滚轮：只在「明确的横向意图」时接管。
       早先无条件把 deltaY 当横向滚并 preventDefault ⇒ 鼠标停在日历上时页面**完全滚不动**
       （实测 pageY 0→0、日历横向滚了 400px；同一滚轮在日历外页面正常滚 400px）。
       日历占首屏大半，这等于给页面装了个刹车片。
       现在：deltaX 主导 / 按住 Shift 才横向滚；纵向滚轮一律交还给页面。 */
    scroll.addEventListener('wheel', (e) => {
      const horiz = Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.shiftKey;
      if (!horiz) return;
      scroll.scrollLeft += (e.shiftKey && !e.deltaX ? e.deltaY : e.deltaX);
      e.preventDefault();
    }, { passive: false });

    /* 按住拖拽横向移动（鼠标滚轮用户的主要横向入口） */
    scroll.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      drag = { x: e.clientX, left: scroll.scrollLeft, moved: false };
    });
    scroll.addEventListener('pointermove', (e) => {
      if (!drag) return;
      const dx = e.clientX - drag.x;
      if (!drag.moved) {
        if (Math.abs(dx) < 5) return;                 /* 5px 内算点击，不算拖拽 */
        drag.moved = true;
        scroll.classList.add('is-dragging');
      }
      scroll.scrollLeft = drag.left - dx;
    });
    const endDrag = () => {
      if (!drag) return;
      swallowClick = drag.moved;
      drag = null;
      scroll.classList.remove('is-dragging');
      if (swallowClick) setTimeout(() => { swallowClick = false; }, 320);
    };
    scroll.addEventListener('pointerup', endDrag);
    scroll.addEventListener('pointercancel', endDrag);

    /* 左右翻页按钮 + 边界禁用 */
    const syncNav = () => {
      const max = scroll.scrollWidth - scroll.clientWidth;
      $('#heatPrev').disabled = scroll.scrollLeft <= 1;
      $('#heatNext').disabled = scroll.scrollLeft >= max - 1;
    };
    const pageBy = (dir) => scroll.scrollBy({ left: dir * (CELL_PITCH) * 4, behavior: 'smooth' });
    $('#heatPrev').onclick = () => pageBy(-1);
    $('#heatNext').onclick = () => pageBy(1);
    scroll.addEventListener('scroll', syncNav);
    syncNav();

    $('#backToday').onclick = () => {
      if (!CAL.todayCellId) { toast('今天（' + TODAY + '）不是开奖日，日历上没有对应格子'); return; }
      selectCell(CAL.todayCellId, false);
      syncVisibleWeeks(true);
    };

    if (window.ResizeObserver) {
      const ro = new ResizeObserver(() => syncVisibleWeeks(false));
      ro.observe(scroll);
    }
  }

  /* ======================================================================
   * 10. 台账表格（明细页）
   * ==================================================================== */
  function ticketRows(list, { expandable = true, limit = 0 } = {}) {
    if (!list.length) {
      return `<div class="blank">
        <span class="blank__title">还没有符合条件的记录</span>
        <span class="blank__desc">换个筛选条件，或去「录入」页手工录一张票 / 让 AI 识别一张照片。</span>
      </div>`;
    }
    const rows = (limit ? list.slice(0, limit) : list).map(t => {
      const open = S.openTicketId === t.id;
      const flash = S.flashTicketId === t.id;
      let html = `
        <tr class="${expandable ? 'is-clickable' : ''} ${open ? 'is-open' : ''} ${flash ? 'is-new' : ''}"
            data-row-ticket="${t.id}"
            ${expandable ? `tabindex="0" role="button" aria-expanded="${open ? 'true' : 'false'}"` : ''}>
          <td class="tbl__date">${t.drawDate}<br><span class="card__head-sub">${weekdayOf(t.drawDate)}</span></td>
          <td><span class="badge badge--${t.lotteryType === 'ssq' ? 'red' : 'blue'}">${TYPE_NAME[t.lotteryType]}</span></td>
          <td class="tbl__period">${t.period}</td>
          <td class="num">${t.totalUnits} 注${t.totalUnits !== t.bets.length ? `<span class="card__head-sub"> · ${t.bets.length} 组</span>` : ''}</td>
          <td class="num is-r money">${C.yuan(t.totalAmountCent)}</td>
          <td><span class="badge ${STATUS_BADGE[t.status]}">${STATUS_TEXT[t.status]}</span></td>
          <td class="is-r money">${t.winAmountCent ? `<span class="stat__val--reward" style="font-weight:700">${C.yuan(t.winAmountCent)}</span>` : (t.prizeLevel && t.status !== 'not_win' ? '<span class="card__head-sub">浮动奖</span>' : '—')}</td>
          <td class="is-r"><div class="tbl__ops">
            ${t.status === 'won' ? `<button class="btn btn--ghost btn--xs" data-redeem="${t.id}">${icon('checkCircle')}标记已兑奖</button>` : ''}
            <button class="btn btn--ghost btn--xs" data-del-ticket="${t.id}">${icon('trash')}删除</button>
          </div></td>
        </tr>`;
      if (open) html += expandRow(t);
      return html;
    }).join('');

    return `
      <table class="tbl">
        <thead><tr>
          <th>开奖日</th><th>彩种</th><th>期号</th><th>注数</th>
          <th class="is-r">投注金额</th><th>状态</th><th class="is-r">中奖</th><th class="is-r">操作</th>
        </tr></thead>
        <tbody>${rows}</tbody>
      </table>`;
  }

  function expandRow(t) {
    const draw = t.draw;
    const drawBlock = draw
      ? `<div class="expand__sec">
          <div class="expand__sec-head">
            <span class="expand__sec-title">开奖号码</span>
            <span class="expand__sec-sub">${draw.drawDate} · ${draw.confidence === 'multi' ? '2 源一致' : '单一来源'} · 奖池 ${C.yuanGrouped(draw.prizePoolCent)}</span>
          </div>
          <div>${ballsHTML(draw.redBalls, draw.blueBalls)}</div>
        </div>`
      : `<div class="expand__sec">
          <div class="expand__sec-head"><span class="expand__sec-title">开奖号码</span></div>
          <span class="panel__empty">${t.status === 'pending' ? '本期尚未开奖，开奖后这里会展示中奖号码。' : '开奖号码待同步。'}</span>
        </div>`;

    const betsBlock = `
      <div class="expand__sec">
        <div class="expand__sec-head">
          <span class="expand__sec-title">我的号码</span>
          <span class="expand__sec-sub">${draw ? '命中球已加粗描边' : '共 ' + t.totalUnits + ' 注'}</span>
        </div>
        ${t.bets.map(b => {
          const reds = b.red.map(v => {
            const hit = draw && draw.redBalls.includes(v);
            return `<span class="ball ${hit ? 'ball--red is-hit' : 'is-miss'}">${v}</span>`;
          }).join('');
          const blues = b.blue.map(v => {
            const hit = draw && draw.blueBalls.includes(v);
            return `<span class="ball ${hit ? 'ball--blue is-hit' : 'is-miss'}">${v}</span>`;
          }).join('');
          return `
            <div class="expand__bet">
              <span class="expand__bet-no">注 ${b.index}</span>
              <span class="balls">${reds}<span class="balls__dash">-</span>${blues}</span>
              <span class="expand__bet-mult">×${b.mult}</span>
              ${b.prize.level ? `<span class="expand__bet-prize">${b.prize.level}${b.prize.floating ? '（浮动）' : ' ' + C.yuan(b.amountCent)}</span>` : ''}
            </div>`;
        }).join('')}
      </div>`;

    const foot = t.redeem
      ? `<div class="expand__foot">
          <span class="expand__foot-note">
            兑奖截止 ${t.redeem.deadlineDate}（${t.daysLeft < 0 ? '已过兑奖期' : `剩 ${t.daysLeft} 天`}）· ${esc(t.redeem.channelText)}兑付 —— ${esc(t.redeem.channelHint)}
          </span>
          ${t.status === 'won' ? `<button class="btn btn--primary btn--sm" data-redeem="${t.id}">${icon('checkCircle')}标记已兑奖</button>` : `<span class="badge badge--success">已兑奖</span>`}
        </div>`
      : `<div class="expand__foot"><span class="expand__foot-note">来源：${t.source === 'photo' ? '拍照识别' : t.source === 'import' ? '云端迁移' : '手工录入'} · 录入于 ${fmtCN(t.createdAt)}</span></div>`;

    return `<tr class="tbl__expand"><td colspan="8"><div class="expand">${drawBlock}${betsBlock}${foot}</div></td></tr>`;
  }

  function renderLedger() {
    const counts = { all: TICKETS.length, pending: 0, not_win: 0, won: 0, redeemed: 0 };
    TICKETS.forEach(t => { counts[t.status]++; });
    const chips = [
      ['all', '全部'], ['pending', '待开奖'], ['won', '待兑奖'], ['redeemed', '已兑奖'], ['not_win', '未中奖']
    ];
    paint($('#ledgerStatus'), chips.map(([k, label]) =>
      `<button class="chip ${S.ledgerStatus === k ? 'is-on' : ''}" data-status="${k}">${label}<span class="chip__n">${counts[k]}</span></button>`
    ).join(''));

    let list = TICKETS;
    if (S.ledgerType) list = list.filter(t => t.lotteryType === S.ledgerType);
    if (S.ledgerStatus !== 'all') list = list.filter(t => t.status === S.ledgerStatus);
    /* 方案 §8.4「默认 8 行 + 查看全部」：票会随年数线性增长，
       一次性渲染全部会让台账页越用越慢（每行还带展开区）。
       这里只做「展开更多」，不做真分页 —— 台账的用法是"翻到最近"，不是"跳到第 N 页"。 */
    const shown = Math.min(list.length, S.ledgerShow);
    $('#ledgerHint').textContent = list.length
      ? `共 ${list.length} 张${shown < list.length ? ` · 显示最近 ${shown} 张` : ''}`
      : '共 0 张';
    /* ★ 两个按钮必须分开判：早先把「收起」也写在 `list.length > shown` 分支里，
       展开后该条件不成立 ⇒ 收起按钮永远不出现，用户被锁在全量列表里（判据当场抓到）。 */
    const moreHtml = list.length > shown
      ? `<button class="btn btn--ghost btn--sm" id="ledgerMore">${icon('chevronDown')}查看全部（还有 ${list.length - shown} 张）</button>`
      : '';
    const lessHtml = shown > LEDGER_PAGE
      ? `<button class="btn btn--ghost btn--sm" id="ledgerLess">${icon('chevronUp')}收起</button>`
      : '';
    paint($('#ledgerTable'), ticketRows(list.slice(0, shown))
      + (moreHtml || lessHtml ? `<div class="tbl__more">${moreHtml}${lessHtml}</div>` : ''));
    const more = $('#ledgerMore');
    if (more) more.onclick = () => { S.ledgerShow = list.length; renderLedger(); };
    const less = $('#ledgerLess');
    if (less) less.onclick = () => { S.ledgerShow = LEDGER_PAGE; renderLedger(); };
  }

  /* ======================================================================
   * 11. 录入页
   * ==================================================================== */
  /* ★ 脏检查要含期号 / 开奖日：早先只看法则里的号码与注列表，
     用户改了期号后切走不会有任何提示，回来发现期号没了。 */
  let intakeBaseline = '';
  function intakeDirty() {
    const i = S.intake;
    return i.bets.length > 0 || i.pickRed.length > 0 || i.pickBlue.length > 0
      || (i.period || '') !== intakeBaseline;
  }
  function snapshotBaseline() {
    intakeBaseline = (S.intake.period || '');
  }

  /* ----------------------------------------------------------------------
   * 手工选号（2026-12-16 交互重做）——「票面即当前注」
   *
   * 心智只有一个：**选号盘永远在编辑「当前激活的那一注」**。
   *   · activeIndex = -1：还没有注（或刚采用完 AI 草稿）。此时点下第一个号码球会自动建「注 1」；
   *   · 点注列表里的任意一行 → 它成为激活注，选号盘立刻载入它的号码，之后每次点球都实时写回；
   *   · 注列表末尾的虚线「再录一注」→ 新建空注并激活（原来的「加入注列表」+「新增空白注」已合并掉）；
   *   · 激活注选满后不会自动跳走 —— 想再录一注就点虚线行，不想录就直接「保存」。
   * pickRed / pickBlue 始终是激活注（或待新建注）的镜像。
   * -------------------------------------------------------------------- */

  /** 当前激活注的下标（-1 = 还没有注）。 */
  function activeBetIndex() {
    const i = S.intake;
    return (i.activeIndex >= 0 && i.bets[i.activeIndex]) ? i.activeIndex : -1;
  }

  /** 往选号盘写入号码之前调用：还没有激活注就先建一注并激活。 */
  function ensureActiveBet() {
    const i = S.intake;
    const idx = activeBetIndex();
    if (idx >= 0) return i.bets[idx];
    i.bets.push({ red: [], blue: [], mult: 1 });
    i.activeIndex = i.bets.length - 1;
    return i.bets[i.activeIndex];
  }

  /** 选号盘有改动 → 写回激活注（没有激活注时自动新建）。 */
  function commitPick() {
    const i = S.intake;
    if (activeBetIndex() < 0 && !i.pickRed.length && !i.pickBlue.length) return;
    const bet = ensureActiveBet();
    bet.red = [...i.pickRed];
    bet.blue = [...i.pickBlue];
  }

  /** 把激活注的号码装回选号盘（激活注切换之后调用）。 */
  function loadActiveBet() {
    const i = S.intake;
    const idx = activeBetIndex();
    const bet = idx >= 0 ? i.bets[idx] : null;
    i.pickRed = bet ? [...bet.red] : [];
    i.pickBlue = bet ? [...bet.blue] : [];
  }

  function resetIntake() {
    const type = S.intake.type;
    S.intake = {
      type,
      period: '',
      drawDate: C.nextDrawDate(type, TODAY),
      source: 'manual',
      draftId: null,
      activeIndex: -1,
      pickRed: [],
      pickBlue: [],
      bets: []
    };
    $('#fPeriod').value = '';
    $('#fDrawDate').value = S.intake.drawDate;
    $('#srcTag').textContent = '手工录入';
    $('#srcTag').classList.remove('src-tag--ai');
    snapshotBaseline();
    renderIntakeAll();
  }

  /* 识别结果（AI 草稿）：拍照识别模块的下半部分。
     ★ 早先只画 drafts[0] 一条横幅，而且「已采用 / 已丢弃」时整块清空 ——
     AI 一次识别多张票时第二张就看不见了。现在逐条列出，逐条采用 / 丢弃。 */
  function draftItemHTML(d) {
    const p = d.payload;
    const adopted = S.intake.draftId === d.id;
    const units = p.bets.reduce((s, b) => s + (b.mult || 1), 0);
    const first = p.bets[0];
    return `
      <div class="draftitem ${adopted ? 'is-adopted' : ''}">
        <div class="draftitem__main">
          <div class="draftitem__title">
            <span class="badge badge--${p.lotteryType === 'ssq' ? 'red' : 'blue'}">${TYPE_NAME[p.lotteryType]}</span>
            <span class="num">第 ${p.period} 期</span>
            <span class="draftitem__meta">${p.drawDate} · ${p.bets.length} 组 / ${units} 注 · ${C.yuan(p.totalAmountCent)}</span>
            ${adopted ? '<span class="badge badge--accent">已采用 · 请在下方核对</span>' : ''}
          </div>
          <div class="draftitem__balls">
            ${first ? ballsHTML(first.red, first.blue, 'ball--sm') : ''}
            ${p.bets.length > 1 ? `<span class="draftitem__more">等 ${p.bets.length} 组号码</span>` : ''}
          </div>
          ${d.confidenceNote ? `<span class="draftitem__note">${esc(d.confidenceNote)}</span>` : ''}
        </div>
        <div class="draftitem__actions">
          ${adopted ? '' : `
            <button class="btn btn--ghost btn--sm" data-discard="${esc(d.id)}">${icon('trash')}丢弃</button>
            <button class="btn btn--primary btn--sm" data-adopt="${esc(d.id)}">${icon('check')}采用并核对</button>`}
        </div>
      </div>`;
  }

  function renderDraftBanner() {
    const slot = $('#draftBanner');
    if (!slot) return;
    const list = DB.drafts || [];
    if (!list.length) {
      slot.innerHTML = `
        <div class="photo__drafts-head">
          <span class="photo__drafts-title">识别结果</span>
          <span class="photo__drafts-sub">还没有草稿</span>
        </div>
        <div class="draftempty">
          <svg viewBox="0 0 24 24" class="ico ico--sm" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5m0 3v.5"/></svg>
          <span>识别完成后，草稿会自动出现在这里（页面每 5 秒自动刷新一次）。核对号码无误再点「采用并核对」。</span>
        </div>`;
      return;
    }
    slot.innerHTML = `
      <div class="photo__drafts-head">
        <span class="photo__drafts-title">识别结果</span>
        <span class="badge badge--attention">${list.length} 张待核对</span>
        <span class="photo__drafts-sub">草稿 24 小时后过期 · 核对无误才会写进台账</span>
      </div>
      <div class="draftlist">${list.map(draftItemHTML).join('')}</div>`;
    list.forEach(d => {
      const adopt = $(`[data-adopt="${d.id}"]`);
      if (adopt) adopt.onclick = () => adoptDraft(d.id);
      const drop = $(`[data-discard="${d.id}"]`);
      if (drop) drop.onclick = () => discardDraft(d.id);
    });
  }

  async function discardDraft(id) {
    try { await BR().discardDraft(id); } catch (e) { /* 宿主不可用时照样从界面移除 */ }
    if (S.intake.draftId === id) { S.intake.draftId = null; }
    await refreshFromHost();
    toast('草稿已丢弃，台账无新增');
  }

  /** 手工录入区展开 / 收起（采用草稿后要能立刻核对，所以会强制展开）。 */
  function setManualOpen(open) {
    const wrap = $('#manualWrap');
    if (!wrap) return;
    wrap.classList.toggle('is-collapsed', !open);
    const b = $('#manualToggle');
    if (b) {
      b.innerHTML = icon(open ? 'chevronUp' : 'chevronDown') + (open ? '收起' : '展开');
      b.setAttribute('aria-expanded', open ? 'true' : 'false');
    }
  }

  function adoptDraft(id) {
    const d = (DB.drafts || []).find(x => x.id === id) || (DB.drafts || [])[0];
    if (!d) return;
    const p = d.payload;
    S.intake = {
      type: p.lotteryType,
      period: p.period,
      drawDate: p.drawDate,
      source: 'photo',
      draftId: d.id,
      activeIndex: -1,
      pickRed: [],
      pickBlue: [],
      bets: p.bets.map(b => ({ red: [...b.red], blue: [...b.blue], mult: b.mult }))
    };
    $('#fPeriod').value = p.period;
    $('#fDrawDate').value = p.drawDate;
    $('#srcTag').textContent = 'AI 识别 · 请核对';
    $('#srcTag').classList.add('src-tag--ai');
    snapshotBaseline();
    setManualOpen(true);
    renderDraftBanner();
    renderIntakeAll();
    toast('已采用草稿：在左侧逐注检查，点某一注可在右侧改号，核对完点「保存」');
  }

  /* 号码显示区顶行左侧的「当前对象」：
     · 有激活注 → 「正在选：注 N」黑胶囊；
     · 空态 → 浅色引导「点下方号码球开始选号」（不再用「＋ 新的一注」标签，但也别让左边空着）。
     「机选一注 / 清空选号」两颗按钮是 slotsbox 里的静态 DOM，事件在 bindIntake 里绑一次。 */
  function renderPickCtx() {
    const idx = activeBetIndex();
    const el = $('#pickCtx');
    if (!el) return;
    el.hidden = false;
    if (idx < 0) {
      el.className = 'pick__state is-empty';
      el.innerHTML = `${icon('plus', 'sm')}点下方号码球开始选号`;
      return;
    }
    el.className = 'pick__state';
    el.innerHTML = `${icon('edit', 'sm')}正在选：<b>注 ${idx + 1}</b>`;
  }

  /* 票面号码槽：空位是虚线圆（一眼看出还差几个），已选球可点掉 */
  function renderPickPreview() {
    const i = S.intake;
    const rule = C.RULES[i.type];
    const group = (area) => {
      const picked = area === 'red' ? i.pickRed : i.pickBlue;
      const need = area === 'red' ? rule.redCount : rule.blueCount;
      const cells = [];
      for (let k = 0; k < need; k++) {
        const v = picked[k];
        cells.push(v
          ? `<button type="button" class="slot-fill slot--${area}" data-unpick="${area}:${v}" title="点一下移除 ${v}" aria-label="移除${area === 'red' ? '红' : '蓝'}球 ${v}">${v}</button>`
          : '<span class="slot-empty" aria-hidden="true"></span>');
      }
      return `<div class="slots__group">
        <span class="slots__lab ${picked.length === need ? 'is-ok' : ''}">${area === 'red' ? '红球' : '蓝球'} <b>${picked.length}/${need}</b></span>
        <span class="slots__row">${cells.join('')}</span>
      </div>`;
    };
    const el = $('#pickPreview');
    if (el) el.innerHTML = group('red') + group('blue');
  }

  function renderBallGrid(area) {
    const i = S.intake;
    const rule = C.RULES[i.type];
    const max = area === 'red' ? rule.redMax : rule.blueMax;
    const need = area === 'red' ? rule.redCount : rule.blueCount;
    const picked = area === 'red' ? i.pickRed : i.pickBlue;
    const full = picked.length >= need;
    const el = area === 'red' ? $('#redGrid') : $('#blueGrid');

    el.innerHTML = C.rangeBall(max).map(v => {
      const on = picked.includes(v);
      /* 达上限后未选球禁用并提示（方案 §8.3） */
      const dis = full && !on;
      return `<button type="button" class="pickball pickball--${area} ${on ? 'is-on' : ''}"
        data-area="${area}" data-v="${v}" aria-pressed="${on ? 'true' : 'false'}" ${dis ? 'disabled' : ''}>${v}</button>`;
    }).join('');

    const cnt = area === 'red' ? $('#redCount') : $('#blueCount');
    cnt.textContent = `${picked.length} / ${need}`;
    cnt.classList.toggle('is-ok', picked.length === need);
    cnt.classList.toggle('is-over', picked.length > need);
    const rng = area === 'red' ? $('#redRange') : $('#blueRange');
    if (rng) rng.textContent = `01–${pad2(max)}`;
  }

  /** 选号软键盘在窄屏（≤1080 叠成一列）时位于票面下方：切注后把它带进视口，别让人还要自己找。 */
  function revealPicker() {
    const el = $('.intake__pick');
    if (!el) return;
    const r = el.getBoundingClientRect();
    if (r.top > window.innerHeight - 120 || r.bottom < 80) {
      try { el.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); } catch (e) { el.scrollIntoView(); }
    }
  }

  /** 点注列表某一行 → 它成为激活注，选号盘载入它的号码。点同一行不再取消（避免误触清掉选号盘）。 */
  function selectBet(idx) {
    const i = S.intake;
    if (!i.bets[idx] || i.activeIndex === idx) return;
    i.activeIndex = idx;
    loadActiveBet();
    renderIntakeAll();
    const again = $(`#betList [data-bet="${idx}"]`);
    if (again) try { again.focus({ preventScroll: true }); } catch (e) {}
    revealPicker();
  }

  /** 注列表末尾的虚线行：新建一注空注并激活它。 */
  function addBetRow() {
    const i = S.intake;
    i.bets.push({ red: [], blue: [], mult: 1 });
    i.activeIndex = i.bets.length - 1;
    loadActiveBet();
    renderIntakeAll();
    const row = $(`#betList [data-bet="${i.activeIndex}"]`);
    if (row) try { row.focus({ preventScroll: true }); } catch (e) {}
    revealPicker();
  }

  function renderBetList() {
    const i = S.intake;
    const el = $('#betList');
    const rule = C.RULES[i.type];
    const cnt = $('#betCount');
    if (cnt) cnt.textContent = i.bets.length ? `共 ${i.bets.length} 注 · 点一行可在右侧改号` : '还没有注';
    if (!i.bets.length) {
      el.innerHTML = `<div class="blank" style="padding:16px 8px">
        <span class="blank__desc">在右侧点号码球，选好的号会自动成为「注 1」；也可以点右侧「机选一注」一步生成。</span>
      </div>`;
      return;
    }
    el.innerHTML = i.bets.map((b, idx) => {
      const active = i.activeIndex === idx;
      const empty = !b.red.length && !b.blue.length;
      const missing = [];
      if (b.red.length < rule.redCount) missing.push(`${rule.redCount - b.red.length} 红`);
      if (b.blue.length < rule.blueCount) missing.push(`${rule.blueCount - b.blue.length} 蓝`);
      const balls = empty
        ? `<span class="betrow__empty">${active ? '在右侧点号码球开始选号' : '空注 · 点此继续选号'}</span>`
        : `<span class="balls">${b.red.map(x => `<span class="ball ball--red ball--sm">${x}</span>`).join('')}${b.blue.length || !b.red.length ? '<span class="balls__dash">-</span>' : ''}${b.blue.map(x => `<span class="ball ball--blue ball--sm">${x}</span>`).join('')}</span>`;
      return `
        <div class="betrow ${active ? 'is-editing' : ''}" data-bet="${idx}"
             tabindex="0" role="button" aria-pressed="${active ? 'true' : 'false'}"
             aria-label="注 ${idx + 1}，倍数 ${b.mult}${active ? '，正在选号' : ''}">
          <span class="betrow__no">注 ${idx + 1}</span>
          <div class="betrow__balls">
            ${balls}
            ${missing.length ? `<span class="betrow__need">还差 ${missing.join(' · ')}</span>` : ''}
          </div>
          <div class="stepper">
            <button type="button" class="stepper__b" data-mult="-1" data-bet="${idx}" ${b.mult <= 1 ? 'disabled' : ''} aria-label="减少注 ${idx + 1} 的倍数">−</button>
            <span class="stepper__v">×${b.mult}</span>
            <button type="button" class="stepper__b" data-mult="1" data-bet="${idx}" aria-label="增加注 ${idx + 1} 的倍数">+</button>
          </div>
          <button type="button" class="betrow__del" data-del-bet="${idx}" aria-label="删除注 ${idx + 1}" title="删除注 ${idx + 1}">
            ${icon('trash', 'sm')}
          </button>
        </div>`;
    }).join('') + `<button type="button" class="betrow--add" id="addBetRow">${icon('plus', 'sm')}再录一注</button>`;
  }

  function renderTicketSum() {
    const i = S.intake;
    const n = i.bets.length;
    const valid = i.bets.filter(b => C.validateBet(i.type, b.red, b.blue).ok).length;
    const mult = n ? i.bets.reduce((s, b) => s + b.mult, 0) : 0;
    const total = i.bets.reduce((s, b) => s + C.RULES[i.type].unitCent * b.mult, 0);
    $('#ticketSum').innerHTML = `
      <span class="ticket__sum-lab">合计 ${n} 注${valid < n ? `（${n - valid} 注未选满）` : ''}${n ? ` · 倍数合计 ${mult}` : ''} · 单注 ${C.yuan(C.RULES[i.type].unitCent)}</span>
      <span class="ticket__sum-val">${C.yuan(total)}</span>`;
  }

  function renderFieldHints() {
    const i = S.intake;
    const ph = $('#periodHint');
    const raw = ($('#fPeriod').value || '').replace(/\D/g, '');
    const dd = $('#fDrawDate').value;
    /* ★ 期号 ↔ 开奖日 交叉校验：早先两者各管各的，
       该期还没有开奖记录时 saveIntake 不拦任何组合 ⇒ 能存出「期号 2026138 + 开奖日 2027-03-01」这种票。 */
    const derived = dd && !C.isClosed(dd) ? C.issueOfDate(i.type, dd) : null;
    const norm = raw.length >= 7 ? C.normalizeIssue(raw, i.type) : null;

    if (!raw) {
      ph.textContent = derived ? `留空则按开奖日推算为第 ${derived} 期` : '留空则按开奖日自动推算';
      ph.className = 'field__hint';
    } else if (raw.length < 7) {
      ph.textContent = `已输入 ${raw.length} 位，失焦后自动补成 7 位`;
      ph.className = 'field__hint';
    } else if (derived && derived !== norm) {
      ph.textContent = `与开奖日对不上：${dd} 属于第 ${derived} 期`;
      ph.className = 'field__hint is-warn';
    } else {
      const draw = drawOf(i.type, norm);
      ph.textContent = draw ? `该期已开奖（${draw.drawDate}）` : '该期暂无开奖记录';
      ph.className = 'field__hint';
    }

    const dh = $('#drawDateHint');
    if (!dd) { dh.textContent = ''; return; }
    if (C.isClosed(dd)) { dh.textContent = `${C.isClosed(dd).label}，不是开奖日`; dh.className = 'field__hint is-warn'; return; }
    const d = C.parseDate(dd);
    if (!C.RULES[i.type].drawDays.includes(d.getDay())) {
      dh.textContent = `${weekdayOf(dd)}不是${TYPE_NAME[i.type]}开奖日（历史补录允许保存）`;
      dh.className = 'field__hint is-warn';
      return;
    }
    if (norm && derived && derived !== norm) {
      dh.textContent = `第 ${derived} 期 · 与上面填的 ${norm} 不一致`;
      dh.className = 'field__hint is-warn';
      return;
    }
    dh.textContent = `第 ${derived} 期 · ${weekdayOf(dd)}`;
    dh.className = 'field__hint';
  }

  function renderIntakeAll() {
    const i = S.intake;
    $$('#intakeType .seg__item').forEach(b => b.classList.toggle('is-on', b.dataset.type === i.type));
    renderPickCtx();
    renderPickPreview();
    renderBallGrid('red');
    renderBallGrid('blue');
    renderBetList();
    renderTicketSum();
    renderFieldHints();
  }

  function bindIntake() {
    $$('#intakeType .seg__item').forEach(b => b.onclick = () => {
      const t = b.dataset.type;
      if (t === S.intake.type) return;
      const go = () => {
        S.intake.type = t;
        S.intake.pickRed = []; S.intake.pickBlue = []; S.intake.bets = [];
        S.intake.activeIndex = -1;
        S.intake.drawDate = C.nextDrawDate(t, TODAY);
        $('#fDrawDate').value = S.intake.drawDate;
        snapshotBaseline();
        renderIntakeAll();
      };
      if (!intakeDirty()) { go(); return; }
      askConfirm({
        title: '切换彩种？',
        body: `<p>切到<b>${TYPE_NAME[t]}</b>会清空当前已选的号码与注列表（${S.intake.bets.length} 注）。</p>`,
        okText: '清空并切换', danger: true
      }).then(ok => { if (ok) go(); });
    });

    const onBall = (e) => {
      const b = e.target.closest('.pickball');
      if (!b || b.disabled) return;
      const area = b.dataset.area, v = b.dataset.v;
      const arr = area === 'red' ? S.intake.pickRed : S.intake.pickBlue;
      const need = area === 'red' ? C.RULES[S.intake.type].redCount : C.RULES[S.intake.type].blueCount;
      const at = arr.indexOf(v);
      if (at >= 0) arr.splice(at, 1);
      else {
        if (arr.length >= need) { toast(`${area === 'red' ? '红' : '蓝'}球最多选 ${need} 个`); return; }
        arr.push(v); arr.sort();
      }
      commitPick();          /* 选号盘改动 → 实时写回激活注（没有注就自动建「注 1」） */
      renderIntakeAll();
    };
    $('#redGrid').addEventListener('click', onBall);
    $('#blueGrid').addEventListener('click', onBall);

    /* 号码槽里点已选的球 = 移除它（和点选号盘上同一颗球等价） */
    $('#pickPreview').addEventListener('click', (e) => {
      const s = e.target.closest('[data-unpick]');
      if (!s) return;
      const [area, v] = s.dataset.unpick.split(':');
      const arr = area === 'red' ? S.intake.pickRed : S.intake.pickBlue;
      const at = arr.indexOf(v);
      if (at >= 0) arr.splice(at, 1);
      commitPick();
      renderIntakeAll();
      const again = $(`.pickball[data-area="${area}"][data-v="${v}"]`);
      if (again && !again.disabled) try { again.focus({ preventScroll: true }); } catch (err) {}
    });

    /* 整注操作：两颗按钮在号码显示区顶部（slotsbox），是静态 DOM，这里绑一次就够 */
    $('#quickRandom').onclick = () => {
      const i = S.intake;
      const rule = C.RULES[i.type];
      const draw = (max, n) => {
        const pool = C.rangeBall(max), out = [];
        while (out.length < n) out.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0]);
        return out.sort();
      };
      i.pickRed = draw(rule.redMax, rule.redCount);
      i.pickBlue = draw(rule.blueMax, rule.blueCount);
      commitPick();          /* 还没有注时自动建「注 1」 */
      renderIntakeAll();
    };
    $('#quickClearPick').onclick = () => {
      const i = S.intake;
      i.pickRed = []; i.pickBlue = [];
      const cur = activeBetIndex();
      if (cur >= 0) { i.bets[cur].red = []; i.bets[cur].blue = []; }
      renderIntakeAll();
    };

    $('#betList').addEventListener('click', (e) => {
      const i = S.intake;
      const add = e.target.closest('#addBetRow');
      if (add) { addBetRow(); return; }
      const del = e.target.closest('[data-del-bet]');
      if (del) {
        const idx = +del.dataset.delBet;
        i.bets.splice(idx, 1);
        if (i.activeIndex === idx) {
          /* 删掉激活注：顺延到同位置的下一注；没有下一注就退到上一注；删空了就回到「新的一注」 */
          i.activeIndex = i.bets.length ? Math.min(idx, i.bets.length - 1) : -1;
          loadActiveBet();
        } else if (i.activeIndex > idx) {
          i.activeIndex--;
        }
        renderIntakeAll();
        return;
      }
      const mult = e.target.closest('[data-mult]');
      if (mult) {
        const idx = +mult.dataset.bet;
        const d = +mult.dataset.mult;
        i.bets[idx].mult = Math.max(1, i.bets[idx].mult + d);
        renderIntakeAll();
        return;
      }
      const row = e.target.closest('[data-bet]');
      if (row) selectBet(+row.dataset.bet);
    });

    $('#fPeriod').addEventListener('input', () => {
      S.intake.period = ($('#fPeriod').value || '').replace(/\D/g, '');
      renderFieldHints();
    });
    $('#fPeriod').addEventListener('blur', () => {
      const raw = ($('#fPeriod').value || '').replace(/\D/g, '');
      if (!raw) return;
      const norm = C.normalizeIssue(raw, S.intake.type);
      $('#fPeriod').value = norm;
      S.intake.period = norm;
      renderFieldHints();
    });
    $('#fDrawDate').addEventListener('change', () => {
      S.intake.drawDate = $('#fDrawDate').value;
      renderFieldHints();
    });

    $('#intakeClear').onclick = () => {
      if (!intakeDirty()) { resetIntake(); return; }
      askConfirm({
        title: '清空当前录入？',
        body: `<p>会丢弃已选的号码与 <b>${S.intake.bets.length} 注</b>注列表，期号也会恢复为空。</p>`,
        okText: '清空', danger: true
      }).then(ok => { if (ok) resetIntake(); });
    };

    $('#intakeSave').onclick = saveIntake;

    /* 手工录入区折叠开关（拍照识别是主路径，手工是备选）。
       ★ 默认折叠：照片识别要占住首屏主体，手工只在「没有照片」时才展开。
       头部那一行（标题 + 用途说明 + 展开按钮）始终可见，入口不会丢。 */
    setManualOpen(false);
    $('#manualToggle').onclick = () => {
      const wrap = $('#manualWrap');
      setManualOpen(wrap.classList.contains('is-collapsed'));
    };
  }

  async function saveIntake() {
    const i = S.intake;
    if (!i.bets.length) { toast('至少需要一注'); return; }
    const bad = i.bets.map((b, n) => ({ n: n + 1, v: C.validateBet(i.type, b.red, b.blue) })).filter(x => !x.v.ok);
    if (bad.length) { toast(`注 ${bad[0].n}：${bad[0].v.errs[0]}`); return; }

    let period = ($('#fPeriod').value || '').replace(/\D/g, '');
    const drawDate = $('#fDrawDate').value || i.drawDate;
    if (!period) period = C.issueOfDate(i.type, drawDate) || '';
    if (!period) { toast('无法推算期号，请手动填写'); return; }
    period = C.normalizeIssue(period, i.type);

    /* ★ 期号 ↔ 开奖日 交叉校验（早先只防"晚于开奖记录"，无开奖记录时完全不拦） */
    if (!C.isClosed(drawDate)) {
      const derived = C.issueOfDate(i.type, drawDate);
      if (derived && derived !== period) {
        toast(`期号与开奖日对不上：${drawDate} 属于第 ${derived} 期，你填的是 ${period}`);
        return;
      }
    }

    /* 防期号错位：票面开奖日晚于开奖记录开奖日 → 拒绝结算（方案 §1.3-8） */
    const draw = drawOf(i.type, period);
    if (draw && drawDate > draw.drawDate) {
      toast(`第 ${period} 期开奖日为 ${draw.drawDate}，票面 ${drawDate} 晚于它，无法存档`);
      return;
    }

    const totalUnits = i.bets.reduce((s, b) => s + b.mult, 0);
    const payload = {
      lotteryType: i.type,
      period,
      drawDate,
      bets: i.bets.map(b => ({ red: [...b.red], blue: [...b.blue], mult: b.mult })),
      multiplier: 1,
      totalAmountCent: i.bets.reduce((s, b) => s + C.RULES[i.type].unitCent * b.mult, 0),
    };
    try {
      const res = i.draftId
        ? await BR().confirmDraft(i.draftId, payload)
        : await BR().saveTicket({ ...payload, source: 'manual' });
      const ticket = res && res.ticket;
      if (ticket) { S.flashTicketId = ticket.id; S.openTicketId = ticket.id; }
      S.draftDismissed = true;
      resetIntake();
      await refreshFromHost();
      toast(`已存档：${TYPE_NAME[i.type]} 第 ${period} 期 ${totalUnits} 注 ${C.yuan(payload.totalAmountCent)}`);
      setView('ledger');
      setTimeout(() => { S.flashTicketId = null; }, 1800);
    } catch (err) {
      toast(err && err.message ? err.message : '保存失败，请重试');
    }
  }

  /* ======================================================================
   * 12. 推荐页
   * ==================================================================== */
  function renderRecommend() {
    const p = DB.profile;
    const L = DB.lunar;
    $('#recHead').innerHTML = `
      <div class="rec-head__text">
        <span class="rec-head__title">今日推演号码</span>
        <span class="rec-head__sub">${L.date} · 农历${L.lunar} · ${L.ganZhi} · ${L.dayGanZhi} · 生肖${L.zodiac} · ${L.constellation}</span>
      </div>
      <div class="rec-head__meta">
        <span class="badge badge--neutral">${esc(p.name)}</span>
        <span class="badge badge--neutral">${p.gender === 'male' ? '男' : '女'}</span>
        <span class="badge badge--neutral">${esc(p.birth)}</span>
        <button class="btn btn--handoff btn--sm" data-handoff="recommend" title="新建 DSH 会话并预填 /lottery-recommend（不自动发送）">
          <svg viewBox="0 0 24 24" class="ico ico--sm"><path d="M20 12a8 8 0 1 1-2.6-5.9"/><path d="M20 4v5h-5"/></svg>
          重新生成
        </button>
      </div>`;

    /* 推荐页只回答「今天买什么」：2 体系 × 2 彩种 = 4 张卡。
       历史日期留在库里（可以翻），但不该把 4 张挤成一列 N 张。 */
    const todayRecs = DB.recommendations.filter(r => r.date === L.date);
    const shownRecs = todayRecs.length ? todayRecs : DB.recommendations.slice(0, 4);
    const isHistory = !todayRecs.length && shownRecs.length > 0;

    $('#recGrid').innerHTML = shownRecs.length ? shownRecs.map((r, i) => `
      <div class="card reccard">
        <div class="reccard__head">
          <span class="badge badge--${r.lotteryType === 'ssq' ? 'red' : 'blue'}">${TYPE_NAME[r.lotteryType]}</span>
          <span class="reccard__sys">${esc(r.systemName)}</span>
          <span class="reccard__date">${r.date}</span>
        </div>
        <div class="reccard__balls">${ballsHTML(r.redBalls, r.blueBalls)}</div>
        <p class="reccard__summary">${esc(r.summary)}</p>
        ${r.detail ? `<div class="reccard__detail">${String(r.detail).split(/\n+/).map(p => p.trim()).filter(Boolean).map(p => `<p>${esc(p)}</p>`).join('')}</div>` : ''}
        <div class="reccard__foot">
          <span class="reccard__foot-note">${r.redBalls.length} 红 + ${r.blueBalls.length} 蓝 · 已通过号码合法化校验</span>
        </div>
      </div>`).join('') : `
      <div class="card empty">
        <div class="empty__ico" aria-hidden="true">
          <svg viewBox="0 0 24 24" class="ico ico--lg"><path d="M12 3v3m0 12v3M3 12h3m12 0h3M5.6 5.6l2.1 2.1m8.6 8.6l2.1 2.1m0-12.8l-2.1 2.1m-8.6 8.6l-2.1 2.1"/><circle cx="12" cy="12" r="3.2"/></svg>
        </div>
        <p class="empty__title">今天还没有推演号码</p>
        <p class="empty__desc">点右上角「重新生成」：会新开一个会话，把 <code>/lottery-recommend</code> 和引导语预填进输入框，你回车后模型按星座占星与五行推命各出一组，回来这里就能看到 4 张卡。</p>
        <button class="btn btn--handoff btn--sm" data-handoff="recommend" title="新建 DSH 会话并预填 /lottery-recommend（不自动发送）">${icon('sparkles')}去生成今天的推演</button>
      </div>`;
    if (isHistory) {
      $('#recGrid').insertAdjacentHTML('afterbegin',
        `<p class="rec-stale">下面是 <b>${esc(shownRecs[0].date)}</b> 的推演（不是今天的），今天的还没生成。</p>`);
    }

    $('#recDisclaimer').textContent = '免责声明：以上号码由趣味推演体系（星座占星 / 五行推命）生成，仅供娱乐参考，不构成任何购彩建议，也不代表或暗示提高中奖概率。彩票有风险，购彩须理性，请勿沉迷。';
  }

  /* ======================================================================
   * 13. 设置页
   * ==================================================================== */
  function renderSettings() {
    const p = DB.profile;
    const a = Object.assign({}, DB.automation, DB.automationLive || {});
    const totalWon = TICKETS.reduce((s, t) => s + t.winAmountCent, 0);
    $('#settingsBody').innerHTML = `
      <div class="card set">
        <div class="card__head">
          <h2 class="sec-title">外观</h2>
          <span class="card__head-flex"></span>
          <span class="badge badge--neutral">当前 ${S.theme === 'dark' ? '深色' : '浅色'}</span>
        </div>
        <div class="set__group">
          <div class="set__row">
            <span class="set__lab">深浅色</span>
            <div class="set__val">
              <div class="seg seg--sm" id="sTheme" role="group" aria-label="深浅色">
                <button class="seg__item ${S.themePref === 'auto' ? 'is-on' : ''}" data-p="auto">跟随 DSH</button>
                <button class="seg__item ${S.themePref === 'light' ? 'is-on' : ''}" data-p="light">浅色</button>
                <button class="seg__item ${S.themePref === 'dark' ? 'is-on' : ''}" data-p="dark">深色</button>
              </div>
              <span class="set__note">默认跟随 DSH：宿主切深浅色，插件跟着切。手动选过之后以你的选择为准，随时可以在这里恢复跟随。</span>
            </div>
          </div>
        </div>
      </div>

      <div class="card set">
        <div class="card__head"><h2 class="sec-title">个人信息</h2></div>
        <div class="set__group">
          <div class="set__row">
            <span class="set__lab">姓名</span>
            <div class="set__val">
              <input class="input" id="sName" value="${esc(p.name)}">
              <span class="set__saved" id="sSavedName" role="status">已保存</span>
            </div>
          </div>
          <div class="set__row">
            <span class="set__lab">性别</span>
            <div class="set__val">
              <div class="seg seg--sm" id="sGender">
                <button class="seg__item ${p.gender === 'male' ? 'is-on' : ''}" data-g="male">男</button>
                <button class="seg__item ${p.gender === 'female' ? 'is-on' : ''}" data-g="female">女</button>
              </div>
            </div>
          </div>
          <div class="set__row">
            <span class="set__lab">生日</span>
            <div class="set__val">
              <input class="input" id="sBirth" type="date" value="${p.birth}">
              <span class="set__saved" id="sSavedBirth" role="status">已保存</span>
            </div>
          </div>
          <div class="set__row">
            <span class="set__lab">默认彩票种类</span>
            <div class="set__val">
              <div class="seg seg--sm" id="sType">
                <button class="seg__item ${p.lotteryType === 'ssq' ? 'is-on' : ''}" data-t="ssq">双色球</button>
                <button class="seg__item ${p.lotteryType === 'dlt' ? 'is-on' : ''}" data-t="dlt">大乐透</button>
              </div>
            </div>
          </div>
          <div class="set__row">
            <span class="set__lab">推演体系</span>
            <div class="set__val">
              <div class="seg seg--sm" id="sSys">
                <button class="seg__item ${p.divinationSystem === 'astrology' ? 'is-on' : ''}" data-s="astrology">星座占星</button>
                <button class="seg__item ${p.divinationSystem === 'iching' ? 'is-on' : ''}" data-s="iching">五行推命</button>
              </div>
              <span class="set__note">推荐页会按体系各出一组，两个彩种都生成。</span>
            </div>
          </div>
        </div>
      </div>

      <div class="card set">
        <div class="card__head">
          <h2 class="sec-title">每日自动更新</h2>
          <span class="card__head-flex"></span>
          <span class="badge ${S.automationOn ? (a.scheduleMissing ? 'badge--attention' : 'badge--success') : 'badge--neutral'}">${S.automationOn ? (a.scheduleMissing ? '任务已不在宿主里' : '已开启') : '已关闭'}</span>
        </div>
        <div class="set__group">
          <div class="set__row">
            <span class="set__lab">自动更新开奖</span>
            <div class="set__val">
              <button class="switch ${S.automationOn ? 'is-on' : ''}" id="sAuto" role="switch" aria-checked="${S.automationOn}" aria-label="每日自动更新"></button>
              <span class="set__note">每天 ${a.time} 执行「${esc(a.title)}」，所有每日更新复用同一个会话（不刷屏）。</span>
            </div>
          </div>
          <div class="set__row">
            <span class="set__lab">执行时间</span>
            <div class="set__val">
              <input class="input input--time" id="sAutoTime" type="time" value="${esc(a.time || '09:30')}" ${S.automationOn ? '' : 'disabled'} aria-label="每日执行时间">
              <span class="set__note">默认 09:30。改完会立刻按新时间重建宿主任务（开着的开关不用重新点）。</span>
            </div>
          </div>
          <div class="set__row">
            <span class="set__lab">上次同步 / 下次执行</span>
            <div class="set__val">
              <span class="kv"><span class="kv__k">上次</span><span class="kv__v">${a.lastRunAt ? fmtCN(a.lastRunAt) : '—'}</span></span>
              <span class="kv"><span class="kv__k">下次</span><span class="kv__v">${S.automationOn && a.nextRunAt ? fmtCN(a.nextRunAt) : '—'}</span></span>
              ${S.automationOn && a.hostNextRunAt ? '<span class="kv"><span class="kv__k">来源</span><span class="kv__v">宿主 Schedule 实测</span></span>' : ''}
            </div>
          </div>
          ${S.automationOn && a.scheduleMissing ? `
          <div class="set__row">
            <span class="set__lab">需要修复</span>
            <div class="set__val">
              <span class="set__note is-warn">宿主里找不到这个任务了（可能在「自动化」页面被删掉或暂停）。点一下开关关掉再打开，就会按当前时间重建。</span>
            </div>
          </div>` : ''}
          <div class="set__row">
            <span class="set__lab">两条限制</span>
            <div class="set__val">
              <ul class="set__note set__note-list">
                <li>DSH 未运行时任务不执行；<b>下次启动会补发最近一次错过的执行（只补一次）</b>，所以 ${esc(a.time || '09:30')} 没开机也不会漏掉当天，只是顺延到开机那一刻。</li>
                <li>为什么是上午而不是开奖后：桌面夜间常关机，21:15 / 21:25 之后抓取必然大量错过；次日上午官方公告已固化，抓取成功率更高。</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div class="card set">
        <div class="card__head">
          <h2 class="sec-title">从云端迁移</h2>
          <span class="card__head-flex"></span>
          <span class="badge badge--neutral">可选 · 强烈建议</span>
        </div>
        <div class="set__group">
          <div class="set__row">
            <span class="set__lab">导入导出文件</span>
            <div class="set__val">
              <button class="btn btn--ghost btn--sm" id="sPickFile">${icon('folder')}选择 goodluck-export-*.json</button>
              <span class="set__note" id="sFileName">未选择文件</span>
            </div>
          </div>
          <div class="set__row">
            <span class="set__lab">覆盖模式</span>
            <div class="set__val">
              <label class="checkline">
                <input type="checkbox" id="sReplace">
                <span>清空本地已有票与开奖后再导入（默认合并去重；只在文件已修正、想整份重来时勾）</span>
              </label>
            </div>
          </div>
          <div class="set__row">
            <span class="set__lab">对账报告</span>
            <div class="set__val" style="display:block">
              <div class="report" id="sReport">
                <div class="report__grid">
                  <div class="report__cell"><span class="report__cell-lab">票</span><span class="report__cell-val">${TICKETS.length} 张</span></div>
                  <div class="report__cell"><span class="report__cell-lab">跳过</span><span class="report__cell-val">0 张</span></div>
                  <div class="report__cell"><span class="report__cell-lab">拒收</span><span class="report__cell-val">0 张</span></div>
                  <div class="report__cell"><span class="report__cell-lab">开奖</span><span class="report__cell-val">${Object.keys(DB.draws).length} 期</span></div>
                  <div class="report__cell"><span class="report__cell-lab">推荐</span><span class="report__cell-val">${(DB.recommendations || []).length} 组</span></div>
                  <div class="report__cell"><span class="report__cell-lab">中奖总额</span><span class="report__cell-val">${C.yuanGrouped(totalWon)}</span></div>
                </div>
                <span class="set__note">导入时会逐条复核：期号归一化 7 位、号码按彩种规则复算、金额用「注数 × 200 分 × 倍数」重算，<b>与文件不一致就整张票拒收并列出原因</b>（不静默改钱）；externalId 幂等去重；开奖导入后重跑一遍兑奖计算。</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="card set">
        <div class="card__head"><h2 class="sec-title">数据</h2></div>
        <div class="set__group">
          <div class="set__row">
            <span class="set__lab">存放位置</span>
            <div class="set__val">
              <code class="kv__v" style="font-family:var(--font-mono);font-size:var(--fs-2)">${esc(DB.dataPath || '$DSH_HOME/storages/goodluck/db.json')}</code>
              <button class="btn btn--ghost btn--xs" id="sOpenDir">${icon('copy')}复制路径</button>
              <span class="set__note">插件没有调起系统文件管理器的权限，所以这里只复制路径：粘贴到资源管理器地址栏就能打开。</span>
            </div>
          </div>
          <div class="set__row">
            <span class="set__lab">导出 / 导入</span>
            <div class="set__val">
              <button class="btn btn--ghost btn--sm" id="sExport">${icon('download')}导出 db.json</button>
              <button class="btn btn--ghost btn--sm" id="sImport">${icon('upload')}从文件导入</button>
            </div>
          </div>
          <div class="set__row">
            <span class="set__lab">清空</span>
            <div class="set__val">
              <button class="btn btn--danger btn--sm" id="sClear">${icon('trash')}清空全部数据</button>
              <span class="set__note">需二次确认；建议先导出备份。</span>
            </div>
          </div>
        </div>
      </div>

      <div class="card set">
        <div class="card__head">
          <h2 class="sec-title">开奖日历与休市</h2>
          <span class="card__head-flex"></span>
          <span class="badge ${(DB.calendar && DB.calendar.isDefault) ? 'badge--neutral' : 'badge--attention'}">${(DB.calendar && DB.calendar.isDefault) ? '内置默认值' : '已按公告覆盖'}</span>
        </div>
        <div class="set__group">
          <div class="set__row">
            <span class="set__lab">休市区间</span>
            <div class="set__val">
              <span class="kv__v" style="font-variant-numeric:tabular-nums">${(DB.calendar && DB.calendar.marketClosed || []).map(r => `${r.from} ~ ${r.to}（${esc(r.label)}）`).join('；') || '—'}</span>
              <span class="set__note">休市日不算开奖日。内置表只覆盖 2026 年，<b>春节前一定要按财政部公告更新</b>——少扣一天，之后每期期号都会 +1，会出现「未开奖先结算」。可以让 AI 查公告后调 <code>lottery_draw</code> 的 <code>set_calendar</code> 写入。</span>
            </div>
          </div>
          <div class="set__row">
            <span class="set__lab">期号自检</span>
            <div class="set__val">
              ${(DB.calendar && DB.calendar.anchorsCheck || []).map(a => `
                <span class="kv"><span class="kv__k">${a.type === 'ssq' ? '双色球' : '大乐透'} ${a.date}</span><span class="kv__v">${a.ok ? `第 ${a.actual} 期 ✓` : `应为 ${a.expected}，实算 ${a.actual}`}</span></span>`).join('') || '<span class="set__note">—</span>'}
              <span class="set__note">用官方锚点验证「年份 + 年内第 N 个开奖日」这套算法没跑偏；出现 ✗ 说明休市表与官方公告不一致。</span>
            </div>
          </div>
        </div>
      </div>

      <div class="card set">
        <div class="card__head"><h2 class="sec-title">关于</h2></div>
        <div class="set__group">
          <div class="set__row">
            <span class="set__lab">版本</span>
            <div class="set__val"><span class="kv"><span class="kv__v">好运夹 goodluck+ · DSH 插件版 · 前端原型</span></span></div>
          </div>
          <div class="set__row">
            <span class="set__lab">数据条数</span>
            <div class="set__val">
              <span class="kv"><span class="kv__k">票</span><span class="kv__v">${TICKETS.length}</span></span>
              <span class="kv"><span class="kv__k">开奖</span><span class="kv__v">${Object.keys(DB.draws).length}</span></span>
              <span class="kv"><span class="kv__k">推荐</span><span class="kv__v">${DB.recommendations.length}</span></span>
              <span class="kv"><span class="kv__k">草稿</span><span class="kv__v">${DB.drafts.length}</span></span>
            </div>
          </div>
          <div class="set__row">
            <span class="set__lab">schemaVersion</span>
            <div class="set__val"><span class="kv"><span class="kv__v">${DB.schemaVersion}</span></span></div>
          </div>
          <div class="set__row">
            <span class="set__lab">隐私</span>
            <div class="set__val"><span class="set__note">纯本地运行：无服务器、无账号、无 Key，数据不出本机。AI 能力全部以「新建会话」方式交给你本人确认。</span></div>
          </div>
        </div>
      </div>`;

    /* 绑定 */
    /* ★ 早先只靠 onchange + 一次性 toast（2.6s 就消失）⇒ 用户不确定存没存。
       现在在字段旁给一个持久的「已保存」标记。 */
    const flashSaved = (id) => {
      const el = $(id); if (!el) return;
      el.classList.add('is-on');
      clearTimeout(el.__t);
      el.__t = setTimeout(() => el.classList.remove('is-on'), 4000);
    };
    const saveProfile = async (patch) => {
      Object.assign(p, patch);
      try {
        await BR().saveProfile(patch);
      } catch (err) {
        toast(err && err.message ? err.message : '保存失败，请重试');
      }
    };
    $('#sName').onchange = (e) => { flashSaved('#sSavedName'); saveProfile({ name: e.target.value }); renderRecommend(); };
    $('#sBirth').onchange = (e) => { flashSaved('#sSavedBirth'); saveProfile({ birth: e.target.value }); renderRecommend(); };
    $$('#sGender .seg__item').forEach(b => b.onclick = () => { saveProfile({ gender: b.dataset.g }); renderSettings(); renderRecommend(); });
    $$('#sType .seg__item').forEach(b => b.onclick = () => { saveProfile({ lotteryType: b.dataset.t }); renderSettings(); });
    $$('#sSys .seg__item').forEach(b => b.onclick = () => { saveProfile({ divinationSystem: b.dataset.s }); renderSettings(); });
    $$('#sTheme .seg__item').forEach(b => b.onclick = () => {
      setThemePref(b.dataset.p);
      renderSettings();
      toast(S.themePref === 'auto' ? `已恢复跟随 DSH（当前${S.theme === 'dark' ? '深色' : '浅色'}）` : `已固定为${S.theme === 'dark' ? '深色' : '浅色'}`);
    });
    $('#sAuto').onclick = async () => {
      const next = !S.automationOn;
      /* 开的时候用输入框里的时间（用户可能先改了时间再开），关的时候沿用已存时间 */
      const time = next ? (($('#sAutoTime') && $('#sAutoTime').value) || DB.automation.time || '09:30') : DB.automation.time;
      try {
        await BR().setAutomation(next, time);
        await refreshFromHost();
        toast(next ? `已开启每日 ${time} 自动更新` : '已关闭自动更新（schedule 任务已删除）');
      } catch (err) {
        toast(err && err.message ? err.message : '自动任务设置失败');
      }
      renderSettings(); renderSyncCard();
    };

    /* 改时间：开关开着就按新时间重建任务；关着只记住，下次开启时生效 */
    const timeEl = $('#sAutoTime');
    if (timeEl) {
      timeEl.onchange = async () => {
        const t = String(timeEl.value || '').trim();
        if (!/^\d{2}:\d{2}$/.test(t)) { toast('时间格式应为 HH:MM'); return; }
        try {
          await BR().setAutomation(S.automationOn, t);
          await refreshFromHost();
          toast(S.automationOn ? `已按 ${t} 重建每日任务` : `已记住 ${t}，开启后生效`);
        } catch (err) {
          toast(err && err.message ? err.message : '时间保存失败');
        }
        renderSettings();
      };
    }

    /* 选一个导出 JSON → 交给 Host 逐条校验 */
    const pickJson = () => new Promise((resolve) => {
      const input = document.createElement('input');
      input.type = 'file';
      input.accept = 'application/json,.json';
      input.style.display = 'none';
      ROOT().appendChild(input);
      input.onchange = () => {
        const file = input.files && input.files[0];
        input.remove();
        resolve(file || null);
      };
      input.click();
    });
    const doImport = async () => {
      const file = await pickJson();
      if (!file) return;
      $('#sFileName').textContent = file.name;
      toast('已载入文件，正在逐条校验…');
      try {
        const text = await file.text();
        const bundle = JSON.parse(text);
        /* 覆盖模式要二次确认 —— 它会清空本地已有票与开奖，误点代价太大 */
        const replace = !!$('#sReplace')?.checked;
        if (replace) {
          const okGo = await askConfirm({
            title: '覆盖本地数据？',
            body: '<p>会先<b>清空本机已有的票与开奖记录</b>，再导入这个文件。建议先导出备份。</p>',
            okText: '清空并导入', danger: true,
          });
          if (!okGo) return;
        }
        const report = await BR().importBundle(bundle, replace ? 'replace' : 'merge');
        await refreshFromHost();
        const cell = (lab, val) => `<div class="report__cell"><span class="report__cell-lab">${lab}</span><span class="report__cell-val">${val}</span></div>`;
        const rejected = (report.rejected || []).slice(0, 5);
        $('#sReport').innerHTML = `
          <div class="report__grid">
            ${cell('票', `${report.tickets} 张`)}
            ${cell('跳过', `${report.skipped} 张`)}
            ${cell('拒收', `${report.rejected.length} 张`)}
            ${cell('开奖', `${report.draws} 期`)}
            ${cell('推荐', `${report.recommendations ?? 0} 组`)}
            ${cell('中奖总额', C.yuanGrouped(report.totalWinCent))}
          </div>
          ${rejected.length ? `<ul class="set__note set__note-list">${rejected.map(r => `<li>第 ${esc(String(r.period))} 期：${esc(r.reason)}</li>`).join('')}</ul>` : ''}
          <span class="set__note">导入已完成：金额按「注数 × 200 分 × 倍数」重算，与文件不一致的整张票已拒收。</span>`;
        toast(`导入完成：${report.tickets} 张新增 / ${report.skipped} 张跳过 / ${report.rejected.length} 张拒收`);
      } catch (err) {
        toast(err && err.message ? err.message : '导入失败');
      }
    };
    $('#sPickFile').onclick = doImport;
    $('#sOpenDir').onclick = () => {
      const path = DB.dataPath || '$DSH_HOME/storages/goodluck/db.json';
      navigator.clipboard?.writeText?.(path).then(
        () => toast(`数据路径已复制：${path}`),
        () => toast(path),
      );
    };
    $('#sExport').onclick = async () => {
      try {
        await BR().exportFile();
        toast('已导出 db.json');
      } catch (err) {
        toast(err && err.message ? err.message : '导出失败');
      }
    };
    $('#sImport').onclick = doImport;
    $('#sClear').onclick = () => {
      openModal({
        title: '清空全部数据？',
        body: `<p>这会删除本机 <b>${TICKETS.length} 张票 / ${Object.keys(DB.draws).length} 期开奖 / ${DB.recommendations.length} 组推荐</b>，<b>不可撤销</b>。</p>
               <p>建议先点「导出 db.json」备份。</p>`,
        foot: `<button class="btn btn--ghost" data-close>${icon('x')}取消</button>
               <button class="btn btn--danger" id="confirmClear">${icon('trash')}确认清空</button>`
      });
      $('#confirmClear').onclick = async () => {
        closeModal();
        try {
          await BR().clearAll();
          await refreshFromHost();
          toast('已清空本地数据');
        } catch (err) {
          toast(err && err.message ? err.message : '清空失败');
        }
      };
    };
  }

  /* ======================================================================
   * 14. 票据抽屉
   * ==================================================================== */
  function openTicketDrawer(id) {
    const t = TICKETS.find(x => x.id === id);
    if (!t) return;
    const draw = t.draw;
    const body = `
      <div class="panel">
        <div class="panel__head">
          <span class="panel__title">开奖信息</span>
          <span class="panel__sub">${draw ? draw.drawDate : '尚未开奖'}</span>
        </div>
        ${draw ? `<div style="margin-bottom:10px">${ballsHTML(draw.redBalls, draw.blueBalls)}</div>
          <div class="panel__row"><span class="panel__row-lab">奖池</span><span class="panel__row-val">${C.yuanGrouped(draw.prizePoolCent)}</span></div>
          <div class="panel__row"><span class="panel__row-lab">来源</span><span class="panel__row-val">${esc(draw.sourceTitle)}（${draw.confidence === 'multi' ? '2 源一致' : '单一来源'}）</span></div>`
        : `<span class="panel__empty">${t.status === 'pending' ? '本期尚未开奖，开奖后会在这里展示中奖号码。' : '开奖号码待同步。'}</span>`}
      </div>
      <div class="panel">
        <div class="panel__head">
          <span class="panel__title">我的号码</span>
          <span class="panel__sub">${draw ? '命中球已加粗描边' : '共 ' + t.totalUnits + ' 注'}</span>
        </div>
        ${t.bets.map(b => `
          <div class="expand__bet" style="padding:5px 0">
            <span class="expand__bet-no">注 ${b.index}</span>
            <span class="balls">${b.red.map(v => `<span class="ball ${draw && draw.redBalls.includes(v) ? 'ball--red is-hit' : 'is-miss'}">${v}</span>`).join('')}<span class="balls__dash">-</span>${b.blue.map(v => `<span class="ball ${draw && draw.blueBalls.includes(v) ? 'ball--blue is-hit' : 'is-miss'}">${v}</span>`).join('')}</span>
            <span class="expand__bet-mult">×${b.mult}</span>
          </div>`).join('')}
      </div>
      <div class="panel">
        <div class="panel__head"><span class="panel__title">金额与兑奖</span></div>
        <div class="panel__row"><span class="panel__row-lab">投注金额</span><span class="panel__row-val">${C.yuan(t.totalAmountCent)}（${t.totalUnits} 注${t.totalUnits !== t.bets.length ? ` · ${t.bets.length} 组` : ''}）</span></div>
        <div class="panel__row"><span class="panel__row-lab">中奖金额</span><span class="panel__row-val ${t.winAmountCent ? 'panel__row-val--hl' : ''}">${t.winAmountCent ? C.yuan(t.winAmountCent) : (t.prizeLevel ? t.prizeLevel + '（浮动）' : '—')}</span></div>
        ${t.redeem ? `
          <div class="panel__row"><span class="panel__row-lab">兑奖截止</span><span class="panel__row-val">${t.redeem.deadlineDate}（剩 ${t.daysLeft} 天）</span></div>
          <div class="panel__row"><span class="panel__row-lab">兑付渠道</span><span class="panel__row-val">${esc(t.redeem.channelText)}</span></div>
          <p class="set__note" style="margin-top:6px">${esc(t.redeem.channelHint)}</p>` : ''}
        <div class="panel__row"><span class="panel__row-lab">来源</span><span class="panel__row-val">${t.source === 'photo' ? '拍照识别' : t.source === 'import' ? '云端迁移' : '手工录入'}</span></div>
      </div>`;

    const foot = `
      <button class="btn btn--ghost" data-close>${icon('x')}关闭</button>
      ${t.status === 'won' ? `<button class="btn btn--primary" data-redeem="${t.id}">${icon('checkCircle')}标记已兑奖</button>` : ''}`;

    openDrawer({
      title: `${t.period} · ${TYPE_NAME[t.lotteryType]}`,
      meta: `${t.drawDate} · ${weekdayOf(t.drawDate)} · ${STATUS_TEXT[t.status]}`,
      desc: t.winAmountCent ? `中奖 ${C.yuan(t.winAmountCent)}${t.prizeLevel ? ' · ' + t.prizeLevel : ''}` : (t.status === 'pending' ? '待开奖' : '未中奖'),
      body, foot
    });
  }

  /* ======================================================================
   * 15. 弹层 / 抽屉 / Toast
   * ==================================================================== */
  /* ★ 焦点管理（早先完全缺失）：
     实测 —— 打开弹层后焦点仍在 <body>；连按 6 次 Tab，焦点**全部落在被遮罩盖住的背景**
     （台账的筛选 chip）；Esc 关闭后焦点停在背景元素上，不回触发按钮。
     现在：进入时把焦点移进弹层、Tab 在弹层内循环、背景 inert、关闭时归还焦点。 */
  const FOCUSABLE = 'a[href],button:not(:disabled),input:not(:disabled),select:not(:disabled),textarea:not(:disabled),[tabindex]:not([tabindex="-1"])';
  let lastFocus = null;
  let lastTrigger = null;     /* 最近一次点击的控件 —— 焦点在 body 时用它当归还目标 */
  let modalDismiss = null;      /* askConfirm 用：取消 / Esc / 点遮罩时回调 */

  function topLayer() {
    const m = $('#modal'); if (!m.hidden) return m;
    const d = $('#drawer'); if (!d.hidden) return d;
    return null;
  }
  function setBackgroundInert(on) {
    ['.topbar', '#page'].forEach(sel => {
      const el = $(sel); if (!el) return;
      if (on) { el.setAttribute('inert', ''); el.setAttribute('aria-hidden', 'true'); }
      else { el.removeAttribute('inert'); el.removeAttribute('aria-hidden'); }
    });
  }
  function focusInto(layer) {
    const list = [...layer.querySelectorAll(FOCUSABLE)];
    const target = list.find(el => !el.hasAttribute('data-close')) || list[0] || layer;
    try { target.focus({ preventScroll: true }); } catch (e) {}
  }
  function restoreFocus() {
    /* 依次尝试：打开时记录的焦点 → 最近点击的控件。
       ★ 两者都可能不可见（触发者在另一个视图里 / 所在视图已切走）——对 display:none 的元素
         调 focus() 会静默失败，焦点最终落到 <body>，键盘用户得从头 Tab 一遍。 */
    for (const el of [lastFocus, lastTrigger]) {
      if (!isVisible(el)) continue;
      try { el.focus({ preventScroll: true }); } catch (e) {}
      lastFocus = null;
      return;
    }
    /* 兜底：回到当前视图的主内容区（.view 带 tabindex="-1"），至少不从 body 重新开始 */
    const view = document.querySelector('.view.is-on');
    if (view) try { view.focus({ preventScroll: true }); } catch (e) {}
    lastFocus = null;
  }
  function trapTab(e) {
    const layer = topLayer();
    if (!layer || e.key !== 'Tab') return;
    const list = [...layer.querySelectorAll(FOCUSABLE)].filter(el => el.offsetParent !== null);
    if (!list.length) { e.preventDefault(); return; }
    const first = list[0], last = list[list.length - 1];
    const a = document.activeElement;
    const inside = layer.contains(a);
    if (e.shiftKey) {
      if (!inside || a === first) { e.preventDefault(); last.focus(); }
    } else if (!inside || a === last) { e.preventDefault(); first.focus(); }
  }
  /* Esc / 点遮罩：只关最上面那一层（弹层叠在抽屉上时，先关弹层） */
  function dismissTop() {
    if (!$('#modal').hidden) { closeModal(); return true; }
    if (!$('#drawer').hidden) { closeDrawer(); return true; }
    return false;
  }

  /* 记下"是谁触发的"：脚本调用 .click() 不会移动焦点（activeElement 仍是 body），
     只靠 activeElement 归还焦点会退化成"归还到 body"。
     ★ 另外：焦点可能停在**已经隐藏的视图**里的元素上（切视图不重绘，activeElement 还指着旧节点），
     对 display:none 的元素调 focus() 会静默失败 ⇒ 必须校验可见性。 */
  function isVisible(el) {
    return !!el && document.contains(el) && el.getClientRects().length > 0;
  }
  function captureTrigger() {
    const a = document.activeElement;
    if (isVisible(a) && a !== document.body && a !== document.documentElement) return a;
    return isVisible(lastTrigger) ? lastTrigger : null;
  }

  function openDrawer({ title, meta, desc, body, foot }) {
    const d = $('#drawer');
    if (!topLayer()) lastFocus = captureTrigger();
    d.innerHTML = `
      <div class="drawer__head">
        <div class="drawer__title-row">
          <span class="drawer__title" id="drawerTitle">${esc(title)}</span>
        </div>
        ${meta ? `<span class="drawer__meta">${esc(meta)}</span>` : ''}
        ${desc ? `<span class="drawer__desc">${esc(desc)}</span>` : ''}
      </div>
      <div class="drawer__body">${body}</div>
      <div class="drawer__foot">${foot}</div>`;
    $('#mask').hidden = false;
    d.hidden = false;
    setBackgroundInert(true);
    focusInto(d);
  }
  function closeDrawer() {
    const d = $('#drawer');
    if (d.hidden) return;
    d.hidden = true;
    if ($('#modal').hidden) { $('#mask').hidden = true; setBackgroundInert(false); restoreFocus(); }
  }

  function openModal({ title, body, foot }) {
    const m = $('#modal');
    if (!topLayer()) lastFocus = captureTrigger();
    m.innerHTML = `
      <div class="modal__head"><h3 class="modal__title" id="modalTitle">${esc(title)}</h3></div>
      <div class="modal__body">${body}</div>
      <div class="modal__foot">${foot || `<button class="btn btn--ghost" data-close>${icon('x')}关闭</button>`}</div>`;
    $('#mask').hidden = false;
    m.hidden = false;
    setBackgroundInert(true);
    focusInto(m);
  }
  function closeModal() {
    const m = $('#modal');
    if (m.hidden) return;
    m.hidden = true;
    if ($('#drawer').hidden) { $('#mask').hidden = true; setBackgroundInert(false); restoreFocus(); }
    const fn = modalDismiss; modalDismiss = null;
    if (fn) fn();
  }

  let toastTimer = null;
  function toast(msg) {
    const el = $('#toast');
    el.textContent = msg;
    el.hidden = false;
    el.style.animation = 'none'; void el.offsetWidth; el.style.animation = '';
    clearTimeout(toastTimer);
    /* 文案越长停留越久（早先固定 2600ms，长句读不完） */
    const ms = Math.min(7000, Math.max(2600, 1800 + msg.length * 90));
    toastTimer = setTimeout(() => { el.hidden = true; }, ms);
  }

  /* ======================================================================
   * 16. AI 会话交接预览（方案 §5 + 附录 A）
   * ==================================================================== */
  function batchId(kind) {
    const d = nowClock();
    return `${d.getFullYear()}${pad2(d.getMonth() + 1)}${pad2(d.getDate())}-${pad2(d.getHours())}${pad2(d.getMinutes())}-${kind}`;
  }

  /* ★ 三条引导语（2026-12-15 重写）：
     - DSH 里加图片是「加进输入框的图片附件」：拖入输入框 / 复制后 Ctrl+V / 点输入框「＋」→「文件」，
       并且只有 PNG / JPG / WebP / GIF；未发送的草稿不保存。所以照片引导写在弹层提示与 toast 里，
       提示语正文只留模型要执行的指令（外带一句「没看到图片就先问」兜底）。
     - 批次号（batchId）只有 lottery_record 的 stage 支持（去重靠它）；
       lottery_draw / lottery_profile 的工具入参里没有 batchId，旧版给这两条也塞「批次」行
       会让模型传一个 schema 里不存在的字段（additionalProperties:false），已删。
     - 推荐是 2 体系 × 2 彩种 = 4 组，旧文案写「两套」自相矛盾，已改。 */
  const HANDOFF = {
    intake: (b) => `<span class="slash">/lottery-intake</span> 帮我录入这张彩票。

彩票照片：见本条消息的图片附件（最多 3 张，同一张票的正反面可以一起传；没看到图片就停下来问我，不要猜号）。
票面补充说明：无（有的话直接改在这里）。
批次号：${b}
（stage 时把上面的批次号作为 batchId 传入；同一批次重复提交只保留一条草稿）`,
    draw: (b, period, type, date) => period
      ? `<span class="slash">/lottery-draw-sync</span> 帮我同步${TYPE_NAME[type] || ''}第 ${period} 期的开奖结果${date ? `（开奖日 ${date}）` : ''}，并结算这一期的待开奖彩票。

要更新的期：${TYPE_NAME[type] || ''} 第 ${period} 期${date ? ` · 开奖日 ${date}` : ''}。如果还有其它已过开奖日但库里没有开奖记录的期，也一并补上。

收尾：确保 DSH 的每日 09:30 自动更新任务存在（没有就创建，已有就保留）。`
      : `<span class="slash">/lottery-draw-sync</span> 帮我同步最近已开奖但还没入库的期，并结算我的待开奖彩票。

要更新的期：未指定 —— 先查本地待同步列表（已过开奖日、库里没有开奖记录的期），逐期补齐；没有待同步的期就直接告诉我，不用搜索。

收尾：确保 DSH 的每日 09:30 自动更新任务存在（没有就创建，已有就保留）。`,
    recommend: (b) => `<span class="slash">/lottery-recommend</span> 帮我生成今天的推演号码：星座占星、五行推命两套体系 × 双色球、大乐透两种彩种，各出 1 组，共 4 组。

推演体系：星座占星 + 五行推命（都要）
彩种：双色球 + 大乐透（都要）
我的资料与今日农历、干支、星座：以 lottery_profile 读取的本地配置为准，不要自己另算。
额外想法：无（有的话直接改在这里）。`
  };

  const HANDOFF_TITLE = {
    intake: '拍照识别 → 新会话',
    draw: '更新开奖 → 新会话',
    recommend: '生成推荐 → 新会话'
  };

  /* 弹层里「怎么把图片加进 DSH」的说明（只有录入需要图；其余两路直接回车也行） */
  const HANDOFF_NOTE = {
    intake: `<b>不会自动发送。</b>点「新建会话并预填」后，把彩票照片加进输入框再回车 —— 图片可直接拖进输入框、复制截图后 Ctrl+V 粘贴，或点输入框的「＋」→「文件」；仅支持 PNG / JPG / WebP / GIF（若提示当前模型不支持图片，先切到支持图片的模型）。DSH 未发送的草稿不会保存，回车前别关掉或切走这个新会话。`,
    draw: `<b>不会自动发送。</b>草稿只预填进输入框，直接回车或改完期号再回车 —— AI 不替你做决定。`,
    recommend: `<b>不会自动发送。</b>草稿只预填进输入框，直接回车或补完想法再回车 —— AI 不替你做决定。`
  };

  function openHandoff(kind, period, type, date) {
    const b = batchId(kind);
    const prompt = HANDOFF[kind](b, period, type, date);
    openModal({
      title: HANDOFF_TITLE[kind],
      body: `
        <div class="handoff">
          <div class="handoff__steps">
            <span class="handoff__step"><span class="handoff__step-n">1</span>点按钮</span>
            <span>→</span>
            <span class="handoff__step"><span class="handoff__step-n">2</span>DSH 新建会话并预填草稿</span>
            <span>→</span>
            <span class="handoff__step"><span class="handoff__step-n">3</span>你补图 / 补话后回车</span>
            <span>→</span>
            <span class="handoff__step"><span class="handoff__step-n">4</span>模型调工具写本地库，页面自动刷新</span>
          </div>
          <div class="handoff__prompt">${prompt}</div>
          <div class="handoff__note">
            <svg viewBox="0 0 24 24" class="ico ico--sm"><circle cx="12" cy="12" r="9"/><path d="M12 8v5m0 3v.5"/></svg>
            <span>${HANDOFF_NOTE[kind]}</span>
          </div>
        </div>`,
      foot: `<button class="btn btn--ghost" data-close>${icon('x')}取消</button>
             <button class="btn btn--handoff" id="doHandoff" title="新建 DSH 会话并预填（不自动发送）">${icon('arrowUpRight')}新建会话并预填</button>`
    });
    $('#doHandoff').onclick = async () => {
      /* 弹层里为了排版用了 <span class="slash">，交给会话的必须是纯文本 */
      const text = prompt.replace(/<[^>]+>/g, '');
      try {
        await BR().handoff(text);
        closeModal();
        toast(kind === 'intake'
          ? '已新建会话并预填草稿 —— 把照片加进输入框（拖入 / 粘贴 / 点「＋」选文件）后回车'
          : '已新建会话并预填草稿 —— 确认或补充信息后回车即可');
      } catch (err) {
        closeModal();
        toast(err && err.message ? err.message : '新建会话失败，请重试');
      }
    };
  }

  /* ======================================================================
   * 17. 兑奖 / 删除
   * ==================================================================== */
  async function markRedeemed(id) {
    const raw = DB.tickets.find(t => t.id === id);
    if (!raw) return;
    try {
      await BR().redeem(id);       /* 幂等：重复标记结果一致 */
      await refreshFromHost();
      closeDrawer();
      toast('已标记为已兑奖');
    } catch (err) {
      toast(err && err.message ? err.message : '标记失败，请重试');
    }
  }

  /* 「标记已兑奖」同样不可逆（界面没有撤销入口），所以与删除一样走二次确认，
     并写明彩种 + 期号 + 金额，避免误点后只能改库。 */
  function askRedeem(id) {
    const t = TICKETS.find(x => x.id === id);
    if (!t || t.status !== 'won') return;
    openModal({
      title: '标记为已兑奖？',
      body: `<p>将把 <b>${TYPE_NAME[t.lotteryType]} 第 ${t.period} 期</b>（${t.drawDate} · ${t.totalUnits} 注 · 中奖 ${C.yuan(t.winAmountCent)}）标记为已兑奖。</p>
             <p>兑奖截止 ${t.redeem.deadlineDate}（剩 ${t.daysLeft} 天）· ${esc(t.redeem.channelText)}兑付。标记后不再出现在「待兑奖」里，此操作不可撤销。</p>`,
      foot: `<button class="btn btn--ghost" data-close>${icon('x')}取消</button>
             <button class="btn btn--primary" id="confirmRedeem">${icon('checkCircle')}确认已兑奖</button>`
    });
    $('#confirmRedeem').onclick = () => { closeModal(); markRedeemed(id); };
  }

  function askDelete(id) {
    const t = TICKETS.find(x => x.id === id);
    if (!t) return;
    openModal({
      title: '删除这张票？',
      body: `<p>将删除 <b>${TYPE_NAME[t.lotteryType]} 第 ${t.period} 期</b>（${t.drawDate} · ${t.totalUnits} 注 · ${C.yuan(t.totalAmountCent)}），并级联删除它的兑奖记录。</p>
             <p>删除后统计与热力图会同步变化，此操作不可撤销。</p>`,
      foot: `<button class="btn btn--ghost" data-close>${icon('x')}取消</button>
             <button class="btn btn--danger" id="confirmDel">${icon('trash')}删除</button>`
    });
    $('#confirmDel').onclick = async () => {
      closeModal();
      try {
        await BR().deleteTicket(id);
        if (S.openTicketId === id) S.openTicketId = null;
        closeDrawer();
        await refreshFromHost();
        toast('已删除');
      } catch (err) {
        toast(err && err.message ? err.message : '删除失败，请重试');
      }
    };
  }

  /* ======================================================================
   * 18. 全局事件委托
   * ==================================================================== */
  function bindGlobal() {
    $('#viewTabs').addEventListener('click', (e) => {
      const b = e.target.closest('[data-view]');
      if (b) setView(b.dataset.view);
    });
    /* tablist 内的方向键漫游（配合 roving tabindex） */
    $('#viewTabs').addEventListener('keydown', (e) => {
      const items = $$('#viewTabs .seg__item');
      const i = items.indexOf(document.activeElement);
      if (i < 0) return;
      let n = -1;
      if (e.key === 'ArrowRight') n = (i + 1) % items.length;
      else if (e.key === 'ArrowLeft') n = (i - 1 + items.length) % items.length;
      else if (e.key === 'Home') n = 0;
      else if (e.key === 'End') n = items.length - 1;
      if (n < 0) return;
      e.preventDefault();
      items[n].focus();
      setView(items[n].dataset.view);
    });

    $('#settingsBtn').onclick = () => setView('settings');
    /* 顶栏按钮 = 手动覆盖（记进 localStorage）；「跟随 DSH」在设置页恢复 */
    $('#themeBtn').onclick = () => {
      const next = S.theme === 'dark' ? 'light' : 'dark';
      setThemePref(next);
      toast(S.themePref === 'auto' ? `已恢复跟随 DSH（当前${S.theme === 'dark' ? '深色' : '浅色'}）` : `已固定为${S.theme === 'dark' ? '深色' : '浅色'}，可在设置里恢复跟随`);
    };

    document.addEventListener('click', (e) => {
      /* 记住最近一次点击的控件，供弹层关闭时归还焦点。
         只记插件自己的 —— 宿主界面的按钮不该被我们当作归还目标。 */
      if (ROOT().contains(e.target)) {
        const trig = e.target.closest('button, [role="button"], [tabindex], a[href]');
        if (trig) lastTrigger = trig;
      }

      const handoff = e.target.closest('[data-handoff]');
      if (handoff) { openHandoff(handoff.dataset.handoff, handoff.dataset.period, handoff.dataset.type, handoff.dataset.date); return; }

      const goto = e.target.closest('[data-goto]');
      if (goto) {
        const to = goto.dataset.goto;
        setView(to);
        /* 从概览「去录入」点进来的人，多半手头没有照片：直接把手工区展开，省一次点击。
           （从顶栏「录入」标签进来则保持默认折叠，照片识别优先。） */
        if (to === 'intake') { try { setManualOpen(true); } catch (e) {} }
        return;
      }

      const open = e.target.closest('[data-open-ticket]');
      if (open) { openTicketDrawer(open.dataset.openTicket); return; }

      const redeem = e.target.closest('[data-redeem]');
      if (redeem) { askRedeem(redeem.dataset.redeem); return; }

      const del = e.target.closest('[data-del-ticket]');
      if (del) { askDelete(del.dataset.delTicket); return; }

      const row = e.target.closest('[data-row-ticket]');
      if (row) { toggleRow(row.dataset.rowTicket); return; }

      if (e.target.closest('[data-close]')) { dismissTop(); return; }
    });

    /* ★ 表格行 / 注行 / 日历格的键盘激活：
       早先这些"可点击的整行"只有 click 监听，没有 tabindex 也没有 keydown ⇒ 键盘完全够不到。 */
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      const t = e.target;
      if (t.tagName === 'BUTTON' || t.tagName === 'INPUT') return;   /* 原生已处理 */
      const row = t.closest('[data-row-ticket]');
      if (row) { e.preventDefault(); toggleRow(row.dataset.rowTicket); return; }
      const bet = t.closest('[data-bet]');
      if (bet && !t.closest('button')) { e.preventDefault(); selectBet(+bet.dataset.bet); }
    });

    $('#mask').addEventListener('click', () => { dismissTop(); });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && dismissTop()) { e.preventDefault(); return; }
      trapTab(e);
    });

    $('#ledgerStatus').addEventListener('click', (e) => {
      const b = e.target.closest('[data-status]');
      if (!b) return;
      S.ledgerStatus = b.dataset.status;
      S.openTicketId = null;
      S.ledgerShow = LEDGER_PAGE;      /* 换筛选回到首屏，否则展开状态会跨筛选串味 */
      renderLedger();
    });
    $$('#ledgerType .seg__item').forEach(b => b.onclick = () => {
      S.ledgerType = b.dataset.type;
      $$('#ledgerType .seg__item').forEach(x => x.classList.toggle('is-on', x === b));
      S.openTicketId = null;
      S.ledgerShow = LEDGER_PAGE;
      renderLedger();
    });

    $('#localChip').onclick = () => setView('settings');
  }

  function toggleRow(id) {
    S.openTicketId = S.openTicketId === id ? null : id;
    renderLedger();
    /* ★ 重新渲染后把焦点放回那一行 —— 但概览与台账两张表都有同 id 的行，
       必须先在**当前可见视图**里找，否则会 focus 到 display:none 的那一行（静默失败、焦点掉到 body）。 */
    const active = document.querySelector('.view.is-on');
    const again = (active && active.querySelector(`[data-row-ticket="${id}"]`))
      || $(`[data-row-ticket="${id}"]`);
    if (again) try { again.focus({ preventScroll: true }); } catch (e) {}
  }

  /* ======================================================================
   * 19. 渲染总入口
   * ==================================================================== */
  function renderAll() {
    renderNextGrid();
    renderHero();
    renderRecent();
    renderTotals();
    renderSyncCard();
    renderHeat();
    renderLedger();
    renderRecommend();
    renderSettings();
    renderDraftBanner();
  }

  /* 倒计时每秒刷新（只改那两个文本节点，不整块重绘）。
     ★ 定时器挂 window 单例：客户端脚本被重复求值/重挂时，先清掉上一个定时器。
       早先每个实例各起一个 setInterval 写同一批节点 ⇒ 两个时钟偏移不同时，
       「距停售」每秒在两个数值之间来回跳。 */
  function startCountdown() {
    if (window.__GL_CD_TIMER__) clearInterval(window.__GL_CD_TIMER__);
    window.__GL_CD_TIMER__ = setInterval(() => {
      $$('[data-cd]').forEach(el => { el.textContent = countdownText(el.dataset.cd); });
    }, 1000);
  }

  /* ======================================================================
   * 20. 启动
   * ==================================================================== */
  function boot() {
    initTheme();
    recompute();
    buildCal();
    bindGlobal();
    bindHeat();
    bindIntake();
    resetIntake();
    renderAll();
    $('#settingsBtn').setAttribute('aria-expanded', 'false');
    /* 默认选中今天；今天不是开奖日时退到最近一个已开奖的格子 */
    if (CAL.todayCellId) S.selCellId = CAL.todayCellId;
    else {
      let best = null;
      for (const col of CAL.columns) for (const c of col.cells) {
        if (c.closed || c.isFuture) continue;
        if (!best || c.date > best.date) best = c;
      }
      S.selCellId = best ? best.id : null;
    }
    renderHeat();
    /* ★ 不在这里 syncVisibleWeeks：日历在「台账」页，此刻是隐藏的（clientWidth=0）。
       首次定位改由 applyView('ledger') 负责。 */
    startCountdown();
    startAutoRefresh();
    pollRevision();          /* 先记一次基线修订号，之后变了才刷新（不再每 5s 无脑重绘） */
    /* 首屏先按快照渲染，再向宿主 Schedule 核对任务清单（决定「每日自动更新」按钮显隐） */
    refreshAutomationLive().then(() => { renderSyncCard(); renderSettings(); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();

  /* 暴露给控制台，便于对着设计稿调状态 */
  window.GL_APP = { S, setView, applyTheme, setThemePref, hostScheme, toast, renderAll, recompute, refresh: refreshFromHost, TICKETS: () => TICKETS, CAL: () => CAL };
})();

}

/* ---------------------------------------------------------------- 桥接层 */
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
            host.textContent = '好运夹加载失败：' + (err && err.message ? err.message : err)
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
                zh: { title: '好运夹' },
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
