# 好运夹 goodluck+（DSH 插件）

DSH 里的纯本地购彩台账：双色球与大乐透的票面记录、开奖同步、累计统计与购彩日历都在一个页面里。拍照识别、开奖更新与号码推荐不在插件里偷偷调模型，而是**新建一个会话并预填对应 skill 与引导语**，由你补图、补话、回车后才执行；数据只存在本机的 `db.json`。

> 插件 id `goodluck`，npm 包 `dsh-goodluck`，仓库 `dsh-goodluck`。界面名「好运夹」，字标 `goodluck+`。

> 本项目授权 [DSH Plugin](https://dsh-plugin.org/) 收录本仓库，并在该站展示插件信息。

## 安装

```bash
# 从 npm 装（推荐）
dsh plugin --profile desktop add dsh-goodluck
```

```bash
# 从源码装（与 npm 版内容一致，需要 Node ≥ 22.19 自己跑一次 build）
git clone https://github.com/329604421/dsh-goodluck.git
cd dsh-goodluck && npm run build
dsh plugin --profile desktop add "$PWD"
```

桌面版也可以在 DSH 里走 **插件 → 添加插件**，选择本地插件目录。装完重启 DSH（`Ctrl+R` 或退出重开）：左侧导航栏多一个「好运夹」入口，打开是整页工作台。

> `--profile` 要填本机真实存在的 profile 名，先看一眼 `ls ~/.dsh/profiles/`：桌面版是 `desktop`，`dsh web` 命令行版是 `web`。填一个不存在的名字不会报错，只会静默建一个空 profile 并装进去，表现是「装上了但界面里什么都没有」。
>
> `--profile` 与 `package.json` 里的 `dsh.client.platform: "web"` 是两回事：前者由你选、指 profile 目录；后者由插件声明、只认 `"web"`（桌面版与 `dsh web` 共用同一套浏览器界面）。

## 长什么样

| 概览：本期状态 / 待兑奖 / 最近开奖 / 累计 | 录入：拍照识别草稿 + 手工票面与选号 |
| --- | --- |
| ![概览](https://raw.githubusercontent.com/329604421/dsh-goodluck/main/docs/screenshots/01-overview.png?v=2) | ![录入](https://raw.githubusercontent.com/329604421/dsh-goodluck/main/docs/screenshots/02-intake.png?v=2) |
| **台账：54 周 × 6 行购彩日历与购彩明细** | **推荐：两套体系 × 两个彩种，共四组** |
| ![台账](https://raw.githubusercontent.com/329604421/dsh-goodluck/main/docs/screenshots/03-ledger.png?v=2) | ![推荐](https://raw.githubusercontent.com/329604421/dsh-goodluck/main/docs/screenshots/04-recommend.png?v=2) |
| **深色主题：跟随 DSH 宿主自动切换** | |
| ![深色台账](https://raw.githubusercontent.com/329604421/dsh-goodluck/main/docs/screenshots/05-ledger-dark.png?v=2) | |

截图用仓库里的演示数据生成，不是真实账本。

## 它做什么

| 页签 | 内容 |
| --- | --- |
| 概览 | 本期双色球 / 大乐透是否已购、待兑奖提醒（含最早截止日）、最近 5 期开奖与中奖标记、累计花费 / 累计中奖 / 净支出、信息同步卡片与「每日自动更新」入口 |
| 录入 | 画面顶部是拍照识别入口：点击后新建会话并预填 `/lottery-intake`，把彩票照片加进输入框发送，模型识别生成草稿（不会直接写账）；回到页面逐条「采用并核对 / 丢弃」，核对期号、号码、金额后再保存。<br>没有照片时用手工录入：左侧票面信息（期号、开奖日、注列表），右侧选号盘（红球 / 蓝球，支持机选一注、清空选号、倍数）；点球即建注，可「再录一注」、切注、删注，保存时按「注数 × 2 元 × 倍数」重算金额 |
| 台账 | 购彩日历 54 周 × 6 行（周五两彩种都不开奖，整行不出现），横向滚动，格子颜色是当天购彩金额的 5 阶热力；下方购彩明细默认显示最近 8 条，可按彩种与状态筛选（待开奖 / 待兑奖 / 已兑奖 / 未中奖），支持标记已兑奖与删除 |
| 推荐 | 按星座占星 / 五行推命两套体系 × 双色球 / 大乐透两个彩种，一次生成四组并存入本地推荐库。仅作娱乐参考 |
| 设置 | 个人资料（称呼、性别、生日、默认彩种、占卜体系）、默认彩种切换、每日自动更新开关与时间、休市日历与期号锚点自检、`db.json` 导出 / 导入 / 清空、从云端导出包迁移 |

### AI 三件事都走「新会话 + 预填」

| 入口 | 预填技能 | 你要做的 |
| --- | --- | --- |
| 拍照识别 | `/lottery-intake` | 把彩票照片拖入 / 粘贴 / 「＋ → 文件」加到输入框，回车发送；识别完回到「录入」页核对草稿 |
| 更新最近开奖（每日自动更新） | `/lottery-draw-sync` | 点击后在新会话里回车发送；模型查官方开奖公告、多源核对、调用工具写入并结算本地待开奖的票 |
| 重新生成推荐 | `/lottery-recommend` | 点击后在新会话里回车发送；模型生成四组号码与推演并写入推荐库 |

- 点击入口只会**新建会话并预填文本**，不会自动发送；未发送的草稿 DSH 不会保存，回车前别关闭新会话。
- 入口按钮是杏橙色的「新会话」样式，悬停有说明；采用草稿、保存票据等写操作仍由页面里的按钮完成。
- 每日自动更新：DSH 自动化任务「好运夹 · 每日开奖更新」，默认每天 09:30（北京时间）跑一次；设置页可开关、改时间，页面会读 DSH 的自动化任务清单确认任务是否真实存在——任务存在时概览卡片不显示创建按钮，被删或暂停才会显示「每日自动更新」重建。桌面夜间关机时任务不执行，下次启动会补发最近一次错过的执行。
- 同步类技能收尾会调用 `lottery_automation` 的 `ensure`，确保每日任务存在（已有且时间一致就保留，缺失 / 暂停 / 改时间才重建）。

### 规则口径

- 只覆盖双色球与大乐透；期号 = 年份 + 当年第 N 个开奖日序数，录入与开奖都要过「期号 ↔ 开奖日」交叉校验。
- 票**不存**派生状态（是否中奖、奖级、金额）：状态、中奖金额、命中数全部由 `shared/core.js` 用开奖记录现算；未开奖为待开奖，开奖后按奖级算中奖金额，60 个自然日内未标记已兑奖仍归入已兑奖口径。
- 大乐透固定奖按摇奖前奖池分档（≥ 8 亿走高奖池档）；奖池数字只能来自开奖公告，拿不到时按基础档计算并在结果里标注 `poolTierNote`，不猜。
- 农历覆盖 1900–2100（含月 / 日 / 闰月、年干支、日干支），日期差用整数儒略日计算，避免夏令时切日误差。
- 休市日历内置默认区间，可在设置页或让 Agent 用 `lottery_draw` 的 `set_calendar` 覆盖。

## 数据与隐私

- 数据文件：`$DSH_HOME/storages/goodluck/db.json`（默认 `~/.dsh/storages/goodluck/db.json`）。写入采用「临时文件 + rename」原子替换并保留一份 `.bak`；主文件损坏时回退 `.bak`。
- **插件自身不发起任何外部网络请求**：不联网、无账号、无 API key、无遥测，也没有第三方运行时依赖。页面读写只走宿主同源路由 `/goodluck/api/*`，每条路由经过宿主 `connection.requestRejection` 的信任校验。
- 页面只在 `#glApp` 根节点内活动，样式收窄到 `:where(.gl-app)`；主题跟随 DSH 宿主（`ctx.theme.getTheme()` + `ctx.on('theme/change')`），也支持在设置页固定浅色 / 深色。
- AI 流程不是插件在后台调模型：点击入口后由 DSH 新建会话，模型按 DSH 的模型配置与工具权限运行，能看到你在该会话里发送的内容（彩票照片等）以及它按技能检索到的公开网页。是否发送、发什么由你在会话里确认。
- **公开开奖结果**：仓库附带 `docs/public-draws.json`，是已同步完成的公开开奖信息（双色球 54 期 + 大乐透 56 期，2026-06-08 → 2026-12-16），**只含彩种 / 期号 / 开奖日 / 中奖号码 / 奖池 / 来源**，不含任何个人购彩记录或用户资料。可在插件「设置 → 数据 → 从文件导入」直接载入（导入会逐条复算号码与期号，不一致的整条拒收）。
- 仓库自身不含真实个人账本；截图与 `scripts/preview/demo-data.js` 都是确定性演示数据。

## 宿主能力与兼容

- `dsh.bundle.patch: ./cordis.patch.yml`；`dsh.client.platform: "web"`。
- Client 半边挂载在 `sidebar.panellist`（导航行）与 `main`（整页工作台），注入 `slots` / `theme` / `locale` / `uiWorkspace`。
- Host 半边注入 `webServer` / `connection` / `tools` / `skills` / `schedule`；`apply()` 分阶段失败会在数据目录写 `_diag-host-error.json` 留证。
- 仅用 Node 内置模块与 DSH 宿主能力；构建与验证脚本需要 Node ≥ 22.19。

## 仓库结构

```
dsh-goodluck/
├─ lib/            Host 半边（host / store / service / api / tools / skills / automation）
├─ lib/client.js   客户端构建产物（npm run build 生成）
├─ client/         客户端源码（index.html / tokens.css / app.css / app.js / boot.js）
├─ shared/core.js  规则内核（期号、奖级、兑奖、热力、农历，纯函数，Host 与 Client 共用）
├─ skills/         四个内嵌技能（intake / draw-sync / recommend / migrate）
├─ locale/         zh / en 插件文案
├─ docs/           DETAIL.md、public-draws.json、screenshots/
├─ assets/         icon-180.png / icon-512.png（市场图标）
├─ scripts/        构建、离线判据、冒烟与预览截图脚本
└─ icon.svg        侧栏图标
```

## Agent 工具与技能

| 工具 | actions | 对应技能 |
| --- | --- | --- |
| `lottery_record` | stage / confirm_draft / save_ticket / list_tickets / get_ticket / delete_ticket / mark_redeemed | `lottery-intake` |
| `lottery_draw` | upsert / list / status / pending / calendar / set_calendar | `lottery-draw-sync` |
| `lottery_stats` | month / calendar / overview | `lottery-intake`、`lottery-draw-sync` |
| `lottery_profile` | get / save / save_recommendation / list_recommendations | `lottery-recommend` |
| `lottery_import` | import / report | `lottery-migrate` |
| `lottery_automation` | status / ensure / disable | `lottery-draw-sync` |

技能正文与工具 schema 的契约（工具名、action 枚举、实现分支）由 `scripts/check-contract.mjs` 机器校验：技能里写错工具名或 action 不会有运行时报错，只会让模型安静地调错。

## 开发与验证

```bash
npm run build            # 重新生成 lib/client.js（改 client/ 或 shared/core.js 后必须跑）
npm run check            # node --check 语法检查
npm run verify           # check + 规则内核 + 契约 + 假宿主路由/工具 + service 冒烟
node scripts/check-contrast.mjs   # tokens.css 浅/深两套令牌对比度（正文 ≥ 4.5，非文字 ≥ 3）
```

| 判据 | 覆盖 | 断言 |
| --- | --- | --- |
| `scripts/check-issue-calendar.mjs` | 纯规则：期号 / 奖级 / 兑奖 / 热力 / 农历 / 休市覆盖 | 47 |
| `scripts/check-contract.mjs` | 技能正文 ↔ 工具 schema 契约（含反向自检） | 15 |
| `scripts/check-host.mjs` | 假 ctx 跑 `apply()`：每条 HTTP 路由与每个工具真实调用（含假 Schedule 的 list / view / create / edit 真实契约） | 69 |
| `scripts/smoke.mjs` | service 层：校验 / 落库 / 派生 / 导入导出 / 重启 | 17 |
| `scripts/preview/check-dsh.mjs` | 无头 Edge + CDP 验 UI 交互 / 主题 / 焦点（需先起预览服务） | 56 |

预览与截图（Windows 上默认调用本机 Edge，可用 `EDGE_PATH` 覆盖）：

```bash
node scripts/preview/serve.mjs 8931          # 起预览服务（演示数据）
node scripts/preview/check-dsh.mjs           # 另开终端跑 UI 判据
node scripts/preview/shot.mjs '[]'           # 另开终端截图，输出到 GL_SHOT_OUT 或系统临时目录
```

`scripts/export-cloud.mjs` 是给自建后端的迁移辅助脚本：连 MySQL 只读导出 `goodluck-export-*.json`，需显式传 `--user <userId>`，再由插件设置页导入。普通用户不需要它。

## 已知边界

- 只记录与统计，不代兑奖：兑奖仍在彩票店 / 彩票中心完成，中奖金额与截止日按规则推算。
- 推荐内容是娱乐性的推演文字，不构成购彩建议，也不代表提高中奖概率。
- 不含地图找店、其他彩种、多人账本或云同步。
- AI 识别与开奖检索的准确性取决于模型与来源网页；插件侧对期号、号码合法性、金额与奖级一律复算，不一致会拒收或标注，不会静默改数。
- 规则与奖级按 2026-02 起的双色球 / 大乐透规则实现（大乐透 2026014 期起 7 档奖级与奖池浮动两档）；后续规则调整需更新 `shared/core.js`。

## 许可

MIT，见 [LICENSE](LICENSE)。详细功能说明见 [docs/DETAIL.md](docs/DETAIL.md)。
