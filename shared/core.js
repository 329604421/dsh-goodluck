/* ==========================================================================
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
