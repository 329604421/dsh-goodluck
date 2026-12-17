/**
 * 本地文档库 —— 好运夹 goodluck+ 的唯一持久层。
 *
 * 位置：$DSH_HOME/storages/goodluck/db.json（默认 ~/.dsh/storages/goodluck/db.json）
 * 写法：临时文件 + rename 原子替换，并保留一份 .bak；进程内持有全量索引。
 * 形态：与方案 §4.2 一致；**票不存派生状态**（status / 中奖金额 / 命中数），
 *       一律由 shared/core.js 现算 —— 「不信存进去的状态字段」。
 */
import { mkdirSync, readFileSync, renameSync, writeFileSync, existsSync, statSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'

export const SCHEMA_VERSION = 1

export function defaultDb(now = new Date()) {
  return {
    schemaVersion: SCHEMA_VERSION,
    installedAt: now.toISOString(),
    profile: {
      name: '',
      gender: 'male',
      birth: '',
      lotteryType: 'ssq',
      divinationSystem: 'astrology',
    },
    tickets: [],
    draws: {},
    recommendations: [],
    drafts: [],
    syncLog: [],
    /* null = 用 core.js 内置的休市日历与期号锚点；有值时覆盖（方案 R5） */
    calendar: null,
    /* 最近一次云端迁移的对账报告（方案 §5.5 第 3 步） */
    lastImport: null,
    automation: {
      enabled: false,
      time: '09:30',
      target: 'new_once',
      title: '好运夹 · 每日开奖更新',
      scheduleId: null,
      lastRunAt: null,
    },
  }
}

/** 数据目录：优先宿主给的 DSH_HOME，其次 ~/.dsh（与其它 DSH 插件同源）。 */
export function storageDir() {
  const home = process.env.DSH_HOME || join(homedir(), '.dsh')
  return join(home, 'storages', 'goodluck')
}

export class Store {
  /** @param {string} [dir] 数据目录；默认 storageDir() */
  constructor(dir = storageDir()) {
    this.dir = dir
    this.file = join(dir, 'db.json')
    this.db = null
  }

  get dataPath() {
    return this.file
  }

  /** 读入（首次则建库）。损坏时回退 .bak，再不行就新建并保留坏文件。 */
  read() {
    if (this.db) return this.db
    mkdirSync(this.dir, { recursive: true })
    let db = null
    let corrupt = null
    for (const file of [this.file, `${this.file}.bak`]) {
      if (!existsSync(file)) continue
      try {
        /* 有些编辑器/工具会写 UTF-8 BOM，JSON.parse 会直接炸 —— 先剥掉 */
        const text = readFileSync(file, 'utf8').replace(/^\uFEFF/, '')
        const parsed = JSON.parse(text)
        if (parsed && typeof parsed === 'object') {
          db = migrate(parsed)
          break
        }
      } catch (err) {
        if (file === this.file) corrupt = err
      }
    }
    if (!db) {
      /* 主文件真的坏了：留一份 .corrupt-* 备份再重建，绝不静默丢数据 */
      if (corrupt && existsSync(this.file)) {
        try {
          writeFileSync(`${this.file}.corrupt-${Date.now()}`, readFileSync(this.file))
        } catch {
          /* 留证失败不影响使用 */
        }
      }
      db = defaultDb()
      this.db = db
      this.flush()
      return db
    }
    this.db = db
    return db
  }

  /** 原子写盘：先备份旧文件，再 tmp + rename。 */
  flush() {
    if (!this.db) return
    mkdirSync(this.dir, { recursive: true })
    const body = JSON.stringify(this.db, null, 2)
    const tmp = `${this.file}.tmp`
    if (existsSync(this.file) && safeSize(this.file) > 0) {
      try {
        writeFileSync(`${this.file}.bak`, readFileSync(this.file))
      } catch {
        /* 备份失败不阻塞主流程 */
      }
    }
    writeFileSync(tmp, body, 'utf8')
    renameSync(tmp, this.file)
  }

  /** 改一次并落盘：mutator 直接改 this.db，返回其返回值。 */
  update(mutator) {
    const db = this.read()
    const out = mutator(db)
    this.flush()
    return out
  }

  /** 供 UI 的快照：深拷贝，防止调用方改到内存态。 */
  clone() {
    return structuredClone(this.read())
  }
}

function safeSize(file) {
  try {
    return statSync(file).size
  } catch {
    return 0
  }
}

/** 结构迁移（当前只有 v1；后续加版本时在这里按序升级）。 */
function migrate(db) {
  const out = db
  out.schemaVersion = Number(out.schemaVersion) || SCHEMA_VERSION
  out.profile = { ...defaultDb().profile, ...(out.profile || {}) }
  out.tickets = Array.isArray(out.tickets) ? out.tickets : []
  out.draws = out.draws && typeof out.draws === 'object' ? out.draws : {}
  out.recommendations = Array.isArray(out.recommendations) ? out.recommendations : []
  out.drafts = Array.isArray(out.drafts) ? out.drafts : []
  out.syncLog = Array.isArray(out.syncLog) ? out.syncLog : []
  out.calendar = out.calendar && typeof out.calendar === 'object' ? out.calendar : null
  out.lastImport = out.lastImport && typeof out.lastImport === 'object' ? out.lastImport : null
  out.automation = { ...defaultDb().automation, ...(out.automation || {}) }
  return out
}
