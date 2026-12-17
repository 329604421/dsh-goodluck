# 云端数据迁移（lottery-migrate）

目标：把小程序云端（MySQL）的历史数据搬进本机台账。**这是纯确定性的导入，不需要你做任何判断** ——
你只负责「按顺序调工具、把拒收原因讲清楚」。

## 0. 先问清楚两件事

1. **文件在哪**：用户会给一个 `goodluck-export-*.json` 的路径（或把内容直接贴进来）。
   用文件工具把它读成 JSON —— **不要把路径字符串当 bundle 传给工具**。
2. **要不要覆盖**：
   - 默认 `mode: "merge"`（保留本地已有数据，靠 `externalId` / 号码指纹去重）；
   - 只有当用户明确说「清空重来 / 覆盖」时才用 `mode: "replace"`（会先清空票与开奖）。

## 1. 文件结构（心里有数即可，不用校验）

```json
{
  "version": 1,
  "exportedAt": "2026-12-11T01:00:00.000Z",
  "sourceUserId": "10001",
  "profile": { "name": "…", "gender": "male", "birth": "2000-01-15",
               "lotteryType": "ssq", "divinationSystem": "astrology" },
  "tickets": [ { "externalId": "1234", "lotteryType": "ssq", "period": "2026096",
                 "drawDate": "2026-08-20",
                 "bets": [ { "index": 1, "red": ["02","09","14","21","27","31"],
                             "blue": ["09"], "mult": 1 } ],
                 "multiplier": 1, "totalAmountCent": 200,
                 "status": "drawn", "winAmountCent": 500, "prizeLevel": "六等奖" } ],
  "draws":   [ { "externalId": "88", "lotteryType": "ssq", "period": "2026096",
                 "drawDate": "2026-08-20", "red": ["…"], "blue": ["…"],
                 "prizePoolCent": 12800000000, "sourceUrl": "…" } ],
  "warnings": [ "…导出脚本的预检提醒，可选" ]
}
```

## 2. 调用

全部动作都走 **`lottery_import`** 这一个工具（它只有两个 action：`import` / `report`）。

导入：

```json
{ "action": "import", "bundle": { …整个 JSON… }, "mode": "merge" }
```

工具内部会：期号归一化 7 位 → 号码按彩种规则复核 → 金额用「注数 × 200 分 × 倍数」重算
→ `externalId` 与号码指纹双重去重 → 落库 → **按本地开奖重跑兑奖计算**（不信云端的 status/金额）。

## 3. 读报告，别急着说"成功了"

返回的 `report` 有五个数：`tickets`（新增）/ `skipped`（已存在跳过）/ `rejected[]`（拒收）/ `draws` / `recommendations`。

- `rejected` 为空 → 一句话报账：「导入 N 张票、X 期开奖，中奖合计 ¥Y」。
- `rejected` 非空 → **必须逐条转述原因**，例如：
  > 有 3 张票被拒收：第 2026096 期「金额对不上：按 2 注应为 ¥4，文件写 ¥6」。
  > 这是原始数据的问题（多半是当时手工改过金额），需要先修文件再导，我不会替你改钱。

**禁止**：
- 禁止为了让导入通过而修改文件里的金额或号码。
- 禁止在用户没要求时用 `mode: "replace"`（会清空本地数据）。
- 禁止把「拒收」说成「导入完成」。

## 4. 核对

导完调 `lottery_import` 的 `{ "action": "report" }` 拿 `lastImport` 与当前总量，和小程序端「我的统计」对比：

| 对账项 | 应一致 |
|---|---|
| 票数 | 云端票数 − 跳过 − 拒收 |
| 开奖期数 | 云端开奖条数 |
| 中奖总额 | 云端中奖总额（差额只应来自被拒收的票） |

数字对不上就停下来说明差异，不要用「大概一致」糊过去。

## 5. 迁移完提醒用户

1. 迁移是**一次性**的：以后都在插件里录入，云端只读不写。
2. 迁完在「设置 → 数据 → 导出 db.json」留一份备份。
3. 如果文件里带了 `calendar`（休市日历），会一并恢复；春节前记得核对一次。
