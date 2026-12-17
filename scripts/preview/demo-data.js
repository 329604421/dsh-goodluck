/* 演示数据：抄自 好运夹DSH插件版-前端原型/data.js（确定性种子，仅供预览/截图核对用，不参与构建） */
/* ==========================================================================
 * data.js —— 本地数据快照（模拟 `$DSH_HOME/storages/goodluck/db.json`）
 *
 * ⚠️ 这是**演示数据**，不是真实账本。生成方式完全确定（固定种子），
 *    每次打开页面都是同一份，方便对着设计稿逐像素核对。
 *    真实插件里这一层由 Host 的 store.js 提供，结构与方案 §4.2 一致。
 *
 * 关键约定（方案 §5.5 / §6.1）：
 *   · 票**不存** status / winAmountCent / matched* —— 这些一律由 core 派生重算，
 *     「不信云端状态字段」，所以导入数据不会带着脏状态进来。
 *   · draws 用 `${type}:${period}` 做键，幂等 upsert。
 * ========================================================================== */
(function () {
  const C = window.GL_CORE;

  /* 今天：默认锁在 2026-12-04（周五 —— 正好是不开奖日），可用 ?today=YYYY-MM-DD 覆盖 */
  const TODAY = new URLSearchParams(location.search).get('today') || '2026-12-04';

  /* ---------- 确定性随机 ---------- */
  function mulberry32(a) {
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  const rnd = mulberry32(20261204);
  const ri = (n) => Math.floor(rnd() * n);

  function pickBalls(max, count) {
    const pool = C.rangeBall(max);
    const out = [];
    while (out.length < count) out.push(pool.splice(ri(pool.length), 1)[0]);
    return out.sort();
  }

  /* ---------- 窗口：54 周，最后一列 = 今天所在自然周 ---------- */
  const WEEKS = 54;
  const lastMonday = C.mondayOf(C.parseDate(TODAY));
  const firstMonday = C.addDays(lastMonday, -(WEEKS - 1) * 7);
  const WINDOW_FROM = C.fmtDate(firstMonday);
  const WINDOW_TO = C.fmtDate(C.addDays(lastMonday, 6));

  /* ---------- 开奖记录 ---------- */
  /* 留一期「待同步」演示虚线格 + 「同步本期」按钮（方案 §8.2 空/异常态） */
  const UNSYNCED = ['ssq:2026-12-03'];

  const draws = {};
  ['ssq', 'dlt'].forEach((type) => {
    const rule = C.RULES[type];
    C.drawDatesBetween(type, WINDOW_FROM, TODAY).forEach((date) => {
      const period = C.issueOfDate(type, date);
      if (!period) return;
      if (UNSYNCED.includes(`${type}:${date}`)) return;   // 故意留空
      const poolCent = (type === 'ssq' ? 11800000000 : 8600000000) + ri(900000000);
      draws[`${type}:${period}`] = {
        lotteryType: type,
        period,
        drawDate: date,
        redBalls: pickBalls(rule.redMax, rule.redCount),
        blueBalls: pickBalls(rule.blueMax, rule.blueCount),
        prizePoolCent: poolCent,
        /* 摇奖前奖池决定大乐透固定奖档位（§附录 B / R7） */
        poolBeforeCent: type === 'dlt' ? (ri(10) < 6 ? 8600000000 : 7200000000) : null,
        sourceTitle: type === 'ssq'
          ? `中国福利彩票双色球第${period}期开奖公告`
          : `超级大乐透第${period.slice(2)}期开奖公告`,
        sourceUrl: type === 'ssq'
          ? 'https://www.cwl.gov.cn/c/2026/…'
          : 'https://www.lottery.gov.cn/…',
        confidence: rnd() < 0.82 ? 'multi' : 'single',
        syncedAt: `${C.addDays(C.parseDate(date), 1).getFullYear()}-${String(C.addDays(C.parseDate(date), 1).getMonth() + 1).padStart(2, '0')}-${String(C.addDays(C.parseDate(date), 1).getDate()).padStart(2, '0')}T09:30:00.000Z`
      };
    });
  });

  /* ---------- 我的票 ---------- */
  const tickets = [];
  let seq = 1;

  function makeTicket(type, date, opts = {}) {
    const rule = C.RULES[type];
    const period = C.issueOfDate(type, date);
    const betCount = opts.betCount || (1 + ri(3));
    const bets = [];
    for (let i = 0; i < betCount; i++) {
      let red, blue;
      if (opts.force && i === 0) {
        // 强制命中：前 hr 个红球 / hb 个蓝球取自开奖号，其余随机补齐
        const d = draws[`${type}:${period}`];
        const hr = opts.force.red, hb = opts.force.blue;
        const restRed = pickBalls(rule.redMax, rule.redCount - hr)
          .filter(v => !d.redBalls.includes(v));
        red = [...d.redBalls.slice(0, hr), ...restRed].slice(0, rule.redCount).sort();
        const restBlue = pickBalls(rule.blueMax, rule.blueCount - hb)
          .filter(v => !d.blueBalls.includes(v));
        blue = [...d.blueBalls.slice(0, hb), ...restBlue].slice(0, rule.blueCount).sort();
      } else {
        red = pickBalls(rule.redMax, rule.redCount);
        blue = pickBalls(rule.blueMax, rule.blueCount);
      }
      bets.push({ index: i + 1, red, blue, mult: opts.mult || (1 + ri(2)) });
    }
    const t = {
      id: `T-1763${String(300000 + seq).slice(1)}-${String(seq).padStart(3, '0')}`,
      lotteryType: type,
      period,
      drawDate: date,
      bets,
      betCount: bets.length,
      multiplier: 1,
      totalAmountCent: C.ticketAmountCent(bets.map(b => ({ ...b, lotteryType: type }))),
      source: opts.source || (rnd() < 0.78 ? 'photo' : 'manual'),
      createdAt: `${date}T10:${String(10 + ri(45)).padStart(2, '0')}:00.000Z`,
      redeemedAt: opts.redeemedAt || null
    };
    seq++;
    tickets.push(t);
    return t;
  }

  /* 指定中奖的票（让「待兑奖 / 已兑奖 / 中奖统计」都有真实内容） */
  const FORCED = [
    { type: 'ssq', date: '2026-11-26', force: { red: 4, blue: 1 }, betCount: 2, source: 'photo' },              // 四等奖 ¥200 · 待兑奖
    { type: 'ssq', date: '2026-12-01', force: { red: 1, blue: 1 }, betCount: 1, source: 'photo' },              // 六等奖 ¥5 · 待兑奖
    { type: 'dlt', date: '2026-11-18', force: { red: 3, blue: 1 }, betCount: 3, source: 'photo' },              // 六等奖 ¥15 · 待兑奖
    { type: 'ssq', date: '2026-10-20', force: { red: 3, blue: 1 }, betCount: 2, redeemedAt: '2026-10-22T11:20:00.000Z' },
    { type: 'ssq', date: '2026-09-15', force: { red: 2, blue: 1 }, betCount: 1, redeemedAt: '2026-09-17T18:05:00.000Z' },
    { type: 'dlt', date: '2026-08-19', force: { red: 2, blue: 2 }, betCount: 1, redeemedAt: '2026-08-21T09:40:00.000Z' }
  ];
  FORCED.forEach(f => makeTicket(f.type, f.date, f));

  /* 其余按概率撒（覆盖整个 54 周窗口，形成热力分布） */
  const forcedKeys = new Set(FORCED.map(f => `${f.type}:${f.date}`));
  ['ssq', 'dlt'].forEach((type) => {
    C.drawDatesBetween(type, WINDOW_FROM, WINDOW_TO).forEach((date) => {
      if (forcedKeys.has(`${type}:${date}`)) return;
      if (C.isClosed(date)) return;
      const isFuture = date > TODAY;
      // 越近的日期买得越勤；未来日期只买本周已开售的
      const p = isFuture ? 0.5 : (date > '2026-09-01' ? 0.62 : 0.38);
      if (rnd() > p) return;
      makeTicket(type, date, { betCount: 1 + ri(4) });
    });
  });

  /* ---------- 本期状态（实时算，方案 §6.1 getStatus） ---------- */
  function buildStatus(type) {
    const rule = C.RULES[type];
    const drawDate = C.nextDrawDate(type, TODAY);
    const period = C.issueOfDate(type, drawDate);
    const purchased = tickets.some(t => t.lotteryType === type && t.period === period);
    return {
      lotteryType: type,
      name: rule.name,
      period,
      drawDate,
      saleEndTime: rule.saleEndTime,
      drawTime: rule.drawTime,
      poolAmountCent: type === 'ssq' ? 12800000000 : 9120000000,
      purchased,
      purchasedCount: tickets.filter(t => t.lotteryType === type && t.period === period).length
    };
  }
  const status = { ssq: buildStatus('ssq'), dlt: buildStatus('dlt') };

  /* ---------- 推荐（2 体系 × 2 彩种 = 4 组，方案 §5.3） ---------- */
  const recommendations = [
    {
      date: TODAY, lotteryType: 'ssq', system: 'astrology', systemName: '星座占星',
      redBalls: ['03', '09', '14', '22', '27', '31'], blueBalls: ['08'],
      summary: '射手座新月过境，木星与金星呈六合，火象能量偏强。取 03·09 两个火数压阵，14 与 22 呼应变动宫，27、31 收尾留白。',
      detail: '今日干支丙子日，火水相激。射手座本月由木星主导，新月落在第 9 宫，主远行与信念。\n\n取数逻辑：03、09 取火象之数，对应射手与白羊的宫位；14 为变动宫回环数，22 为双数叠加，主"重复出现的机会"；27、31 一刚一柔，避免全盘偏阳。\n\n蓝球取 08 —— 八为坤位之数，主承载，与今日的躁动形成对冲。这组号码偏"稳中求变"，适合小注多期。'
    },
    {
      date: TODAY, lotteryType: 'dlt', system: 'astrology', systemName: '星座占星',
      redBalls: ['05', '12', '19', '26', '33'], blueBalls: ['04', '09'],
      summary: '木星入射手后第一个月相周期，前区取 05·12·19 等差推进，后区双蓝取 04·09 构成"四九"组合，主变化与收束。',
      detail: '大乐透前区 35 选 5，比双色球更看"间隔分布"。今日月相由盈转亏，宜取等差数列制造节奏感。\n\n05 → 12 → 19 → 26 构成公差 7 的推进，33 作为跳点打破规律，避免整组过于"整齐"而被机器型号码淹没。\n\n后区 04 与 09：一为始、九为终，跨度 5，主"有始有终"。'
    },
    {
      date: TODAY, lotteryType: 'ssq', system: 'iching', systemName: '五行推命',
      redBalls: ['02', '07', '16', '18', '24', '29'], blueBalls: ['12'],
      summary: '丙子日水旺，火气受制。取 02·07·16·18·24·29 六数，水木相生为主，蓝球 12 归土，以土制水求平衡。',
      detail: '八字日主丙火，生于子月，水旺火弱，喜木火帮扶、忌水过盛。\n\n02、07 为火数（2、7 在河图属火），18 为木数（3、8 木），24 为金（4、9 金）取其"泄火"之意，29 为水（1、6 水）应今日之旺。16 归水但与 02 前后呼应，形成"水火既济"之象。\n\n蓝球取 12 —— 12 归土（5、10 土），土能制水，是这一组的关键平衡点。'
    },
    {
      date: TODAY, lotteryType: 'dlt', system: 'iching', systemName: '五行推命',
      redBalls: ['06', '11', '15', '23', '30'], blueBalls: ['02', '07'],
      summary: '子月水旺，取 06·11·15·23·30，前区水木各半；后区 02·07 双火暖局，整体求"水火相济"。',
      detail: '大乐透前区取 5 数，按五行分配为：水 06、木 15·23、火 11、金 30，五行俱全而不偏。\n\n后区 02 与 07 同属火，双火并见以暖子月之寒。\n\n这组的特点是"五行不缺"，适合作为长期守号的基础组。'
    }
  ];

  /* ---------- AI 草稿（方案 §5.1 staging，24h 过期） ---------- */
  const drafts = [
    {
      id: 'D-20261204-2231',
      source: 'photo',
      batchId: '20261204-2231-intake',
      createdAt: `${TODAY}T14:31:00.000Z`,
      expiresAt: '2026-12-05T14:31:00.000Z',
      payload: {
        lotteryType: 'ssq',
        period: C.issueOfDate('ssq', C.nextDrawDate('ssq', TODAY)),
        drawDate: C.nextDrawDate('ssq', TODAY),
        multiplier: 1,
        bets: [
          { index: 1, red: ['04', '11', '17', '23', '28', '32'], blue: ['06'], mult: 1 },
          { index: 2, red: ['07', '13', '19', '24', '30', '33'], blue: ['11'], mult: 1 },
          { index: 3, red: ['01', '08', '15', '22', '27', '31'], blue: ['14'], mult: 2 }
        ]
      },
      confidenceNote: '票面期号区域略有反光，期号按「下一开奖日」推算，请核对。'
    }
  ];
  drafts[0].payload.totalAmountCent = C.ticketAmountCent(
    drafts[0].payload.bets.map(b => ({ ...b, lotteryType: 'ssq' }))
  );

  /* ---------- 同步日志（最近 200 条） ---------- */
  const syncLog = [
    { id: 'S-1', at: '2026-12-04T01:30:04.000Z', kind: 'draw', lotteryType: 'dlt', period: C.issueOfDate('dlt', '2026-12-02'), ok: true, detail: '2 源一致；结算 2 张票：1 中奖 / 1 未中奖' },
    { id: 'S-2', at: '2026-12-03T01:30:02.000Z', kind: 'draw', lotteryType: 'ssq', period: C.issueOfDate('ssq', '2026-12-01'), ok: true, detail: '2 源一致；结算 1 张票：1 中六等奖 ¥5' },
    { id: 'S-3', at: '2026-12-02T01:30:07.000Z', kind: 'draw', lotteryType: 'dlt', period: C.issueOfDate('dlt', '2026-11-30'), ok: true, detail: '2 源一致；结算 0 张票' },
    { id: 'S-4', at: '2026-12-01T01:30:03.000Z', kind: 'draw', lotteryType: 'ssq', period: C.issueOfDate('ssq', '2026-11-29'), ok: true, detail: '单一来源（仅 1 个站点命中），已按 single 置信度入库' },
    { id: 'S-5', at: '2026-11-30T01:30:05.000Z', kind: 'intake', ok: true, detail: 'AI 识别 1 张票 → 草稿 D-20261130-2015，用户已确认存档' },
    { id: 'S-6', at: '2026-11-27T01:30:01.000Z', kind: 'draw', lotteryType: 'ssq', period: C.issueOfDate('ssq', '2026-11-26'), ok: true, detail: '2 源一致；结算 2 张票：1 中四等奖 ¥200 / 1 未中奖' }
  ];

  /* ---------- 配置 ---------- */
  const profile = {
    name: '演示用户',
    gender: 'male',
    birth: '1990-06-15',
    lotteryType: 'ssq',
    divinationSystem: 'astrology'
  };

  /* ---------- 每日自动化（方案 §5.2，09:30） ---------- */
  const automation = {
    enabled: true,
    time: '09:30',
    rrule: 'FREQ=DAILY;BYHOUR=9;BYMINUTE=30',
    target: 'new_once',
    title: '好运夹 · 每日开奖更新',
    lastRunAt: '2026-12-04T01:30:04.000Z',
    nextRunAt: '2026-12-05T01:30:00.000Z'
  };

  /* ---------- 农历（本地算，方案 §6.1 syncLunar） ---------- */
  const lunar = {
    date: TODAY,
    supported: true,
    lunarYear: 2026,
    lunar: '十月廿六',
    lunarFull: '丙午年十月廿六',
    lunarMonth: 10,
    lunarDay: 26,
    isLeap: false,
    ganZhi: '丙午年',
    dayGanZhi: '庚子日',
    zodiac: '马',
    constellation: '射手座'
  };

  window.GL_DATA = {
    TODAY, WEEKS, WINDOW_FROM, WINDOW_TO,
    schemaVersion: 1,
    installedAt: '2026-12-04T02:10:00.000Z',
    profile, draws, tickets, status,
    recommendations, drafts, syncLog, automation, lunar
  };
})();
