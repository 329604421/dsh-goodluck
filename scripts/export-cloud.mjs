/**
 * 云端数据导出 —— 把小程序的 MySQL 数据导成插件可导入的 goodluck-export-*.json
 * （方案 §5.5 第 1 步）。
 *
 * 读库方式：直接用 backend 里已经 generate 好的 `@prisma/client`（后端自己就用它），
 * 所以**不需要额外装 mysql2**，也不会因为驱动版本和 Prisma 不一致读出奇怪的字段。
 *
 * 在哪里跑：
 *   · 服务器上（DATABASE_URL 指向 127.0.0.1:3306，最省事）；
 *   · 或本机 + SSH 隧道（ssh -L 3306:127.0.0.1:3306 root@<host>），再把 DATABASE_URL 指到 127.0.0.1:3306。
 *
 * 用法：
 *   node scripts/export-cloud.mjs                      # 用 backend/.env 的 DATABASE_URL + GOODLUCK_USER_ID
 *   node scripts/export-cloud.mjs --user <userId> --out goodluck-export.json
 *   node scripts/export-cloud.mjs --database-url "mysql://user:pass@host:3306/db"
 *   node scripts/export-cloud.mjs --dry                 # 只统计，不写文件
 *
 * ★ 导出时会按插件同一套规则**预检金额**（注数 × 200 分 × 倍数）：
 *   不一致的票会列进 warnings，但**照原样导出** —— 真正拒收发生在导入端（插件），
 *   这里只是让你先知道大概会有多少条会被拒。
 */
import { createRequire } from 'node:module'
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import '../shared/core.js'

const HERE = dirname(fileURLToPath(import.meta.url))
const ROOT = join(HERE, '..')
const C = globalThis.GL_CORE

/* ---------------------------------------------------------------- 参数 */
const argv = process.argv.slice(2)
const arg = (name, fallback = null) => {
  const i = argv.indexOf(`--${name}`)
  return i >= 0 && argv[i + 1] && !argv[i + 1].startsWith('--') ? argv[i + 1] : fallback
}
const has = (name) => argv.includes(`--${name}`)

const USER_RAW = String(arg('user', process.env.GOODLUCK_USER_ID || '')).trim()
const DRY = has('dry')
const OUT = arg('out', `goodluck-export-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}.json`)

/** 从 backend/.env 里取 DATABASE_URL（不引 dotenv） */
function databaseUrlFromEnvFile() {
  const candidates = [join(ROOT, '..', 'backend', '.env'), join(ROOT, 'backend', '.env')]
  for (const file of candidates) {
    if (!existsSync(file)) continue
    const line = readFileSync(file, 'utf8').split(/\r?\n/).find((l) => /^\s*DATABASE_URL\s*=/.test(l))
    if (!line) continue
    return line.replace(/^\s*DATABASE_URL\s*=\s*/, '').trim().replace(/^["']|["']$/g, '')
  }
  return null
}

const DATABASE_URL = arg('database-url', process.env.DATABASE_URL || databaseUrlFromEnvFile())
if (!DATABASE_URL) {
  console.error('缺少 DATABASE_URL：用 --database-url 传入，或在 backend/.env 里配置')
  process.exit(1)
}
if (!/^\d+$/.test(USER_RAW)) {
  console.error('缺少用户 ID：用 --user <userId> 传入，或设置 GOODLUCK_USER_ID')
  process.exit(1)
}
const USER_ID = Number(USER_RAW)
process.env.DATABASE_URL = DATABASE_URL

/* ---------------------------------------------------------------- Prisma */
function loadPrismaClient() {
  const require = createRequire(import.meta.url)
  const bases = [
    join(ROOT, '..', 'backend', 'node_modules'),
    join(process.cwd(), 'node_modules'),
    join(ROOT, 'node_modules'),
  ]
  const tried = []
  for (const base of bases) {
    const entry = join(base, '@prisma', 'client')
    tried.push(entry)
    try {
      const mod = require(entry)
      if (mod && typeof mod.PrismaClient === 'function') return mod.PrismaClient
    } catch {
      /* 换下一个 */
    }
  }
  console.error('找不到已生成的 @prisma/client。请在 backend 目录执行 `npx prisma generate` 后再跑。')
  console.error('尝试过的路径：\n  ' + tried.join('\n  '))
  process.exit(1)
}

/* ---------------------------------------------------------------- 工具 */
const pad2 = (n) => String(n).padStart(2, '0')
const ymd = (v) => {
  if (!v) return null
  const d = v instanceof Date ? v : new Date(v)
  if (Number.isNaN(d.getTime())) return null
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`
}
const asArray = (v) => {
  if (Array.isArray(v)) return v
  if (typeof v === 'string') {
    try {
      const parsed = JSON.parse(v)
      return Array.isArray(parsed) ? parsed : []
    } catch {
      return []
    }
  }
  return []
}
const balls = (v) => asArray(v).map((x) => String(x).padStart(2, '0')).sort()
const num = (v) => (v === null || v === undefined ? null : Number(v))
const typeOf = (v) => (v === 'dlt' ? 'dlt' : 'ssq')

/* ---------------------------------------------------------------- 主流程 */
const PrismaClient = loadPrismaClient()
const prisma = new PrismaClient()
const warnings = []
const stats = { tickets: 0, bets: 0, draws: 0, skippedNoBets: 0 }

try {
  const userId = BigInt(USER_ID)

  const cfg = await prisma.userConfig.findUnique({ where: { userId } }).catch(() => null)
  const profile = {
    name: cfg?.name || '',
    gender: cfg?.gender === 'female' ? 'female' : 'male',
    birth: ymd(cfg?.birth) || '',
    lotteryType: cfg?.lotteryType === 'dlt' ? 'dlt' : 'ssq',
    divinationSystem: cfg?.divinationSystem === 'iching' ? 'iching' : 'astrology',
  }

  const ticketRows = await prisma.ticket.findMany({
    where: { userId },
    include: { bets: { orderBy: { betIndex: 'asc' } } },
    orderBy: { id: 'asc' },
  })

  const tickets = []
  for (const t of ticketRows) {
    if (!t.bets.length) {
      stats.skippedNoBets++
      warnings.push(`票 ${t.id}（${t.lotteryType} ${t.period}）没有注记录，已跳过`)
      continue
    }
    const bets = t.bets.map((b, i) => ({
      index: Number(b.betIndex) || i + 1,
      red: balls(b.redBalls),
      blue: balls(b.blueBalls),
      mult: Number(b.mult) || 1,
    }))
    const rule = C.RULES[typeOf(t.lotteryType)]
    const expectCent = bets.reduce((s, b) => s + rule.unitCent * b.mult, 0)
    const actualCent = Number(t.totalAmountCent) || 0
    if (expectCent !== actualCent) {
      warnings.push(
        `票 ${t.id}（${t.lotteryType} ${t.period}）金额对不上：按注数应为 ${expectCent} 分，库里 ${actualCent} 分 → 导入时会被拒收`,
      )
    }
    tickets.push({
      externalId: String(t.id),
      lotteryType: typeOf(t.lotteryType),
      period: String(t.period),
      drawDate: ymd(t.drawDate),
      bets,
      multiplier: Number(t.multiplier) || 1,
      totalAmountCent: actualCent,
      status: t.status,
      winAmountCent: Number(t.winAmountCent) || 0,
      prizeLevel: t.prizeLevel || null,
      source: t.source || 'ocr',
      createdAt: t.createdAt ? new Date(t.createdAt).toISOString() : undefined,
    })
    stats.tickets++
    stats.bets += bets.length
  }

  const drawRows = await prisma.drawResult.findMany({
    orderBy: [{ drawDate: 'asc' }, { id: 'asc' }],
  })
  /* 摇奖前奖池 = 上一期公告的「下期奖池」(prevDraw)；导入后 DSH 靠它判定大乐透固定奖档位 */
  const lastPoolByType = new Map()
  const draws = drawRows.map((d) => {
    const type = typeOf(d.lotteryType)
    const poolBeforeCent = lastPoolByType.get(type) ?? null
    const poolCent = num(d.prizePoolCent)
    if (poolCent != null && poolCent > 0) lastPoolByType.set(type, poolCent)
    return {
      externalId: String(d.id),
      lotteryType: type,
      period: String(d.period),
      drawDate: ymd(d.drawDate),
      red: balls(d.redBalls),
      blue: balls(d.blueBalls),
      prizePoolCent: poolCent,
      poolBeforeCent,
      sourceUrl: d.sourceUrl || '',
    }
  })
  stats.draws = draws.length

  const bundle = {
    version: 1,
    exportedAt: new Date().toISOString(),
    sourceUserId: String(USER_ID),
    source: 'lottery-helper-backend',
    profile,
    tickets,
    draws,
    warnings,
  }

  console.log(`用户 ${USER_ID}：票 ${stats.tickets} 张 / 注 ${stats.bets} 注 / 开奖 ${stats.draws} 期`)
  if (stats.skippedNoBets) console.log(`跳过 ${stats.skippedNoBets} 张没有注记录的票`)
  if (warnings.length) {
    console.log(`\n预检提醒 ${warnings.length} 条（导入时可能被拒收）：`)
    for (const w of warnings.slice(0, 20)) console.log('  · ' + w)
    if (warnings.length > 20) console.log(`  … 其余 ${warnings.length - 20} 条见文件里的 warnings`)
  }

  if (DRY) {
    console.log('\n--dry：不写文件')
  } else {
    const target = resolve(OUT)
    writeFileSync(target, JSON.stringify(bundle, null, 2), 'utf8')
    console.log(`\n已写出 ${target}`)
    console.log('下一步：插件「设置 → 从云端迁移 → 选择文件」，导入后核对票数 / 开奖数 / 中奖总额。')
  }
} catch (err) {
  /* 只打 message：Prisma 的初始化错误会把压缩过的 runtime 源码塞进 stack，刷屏且没用 */
  const msg = String(err?.message || err)
  if (/Can't reach database server|ECONNREFUSED|ETIMEDOUT/i.test(msg)) {
    console.error('\n连不上数据库。两种跑法：')
    console.error('  ① 把本脚本拷到服务器上跑（DATABASE_URL 用 127.0.0.1:3306）；')
    console.error('  ② 本机开 SSH 隧道：ssh -L 3306:127.0.0.1:3306 root@<服务器地址>')
    console.error('    然后 --database-url "mysql://user:pass@127.0.0.1:3306/lottery_helper"')
  } else {
    console.error('\n导出失败：' + msg)
  }
  process.exitCode = 1
} finally {
  await prisma.$disconnect()
}
