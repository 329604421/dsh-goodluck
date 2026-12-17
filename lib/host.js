/**
 * 好运夹 goodluck+ —— Host 半边入口。
 *
 * 组成：本地文档库（store）→ 唯一操作层（service）→ {
 *   HTTP 路由（页面用）、Agent 工具（会话用）、内嵌技能、每日 Schedule 任务 }
 *
 * 依赖都在 inject 里声明：任一服务缺失时插件保持惰性，不会把整个 profile 带崩。
 */
import { Store } from './store.js'
import { GoodluckService } from './service.js'
import { registerRoutes } from './api.js'
import { registerTools } from './tools.js'
import { registerSkills } from './skills.js'
import { Automation } from './automation.js'
import { existsSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

export const inject = ['webServer', 'connection', 'tools', 'skills', 'schedule']

export function apply(ctx) {
  const store = new Store()
  const automation = new Automation(ctx)

  /** 自动化开关 → Schedule 任务（启用返新 id，停用返 null）。 */
  const onScheduleChange = async (enabled, time, title, currentId) => {
    if (!enabled) {
      await automation.remove(currentId)
      return null
    }
    if (currentId) await automation.remove(currentId)
    return automation.ensure(time, title)
  }

  const service = new GoodluckService(store, {
    onScheduleChange,
    /* 设置页要显示「下次执行」的真实值，而不是插件自己按 09:30 估的 */
    viewSchedule: (id) => automation.view(id),
    /* 自动化任务清单：用来确认每日更新任务是否仍真实存在（被删 / 暂停 / 换了 id） */
    listSchedules: () => automation.list(),
    removeSchedule: (id) => automation.remove(id),
  })
  ctx.logger?.info?.(`[goodluck] local store: ${store.dataPath}`)

  /* 启动时清一次过期草稿（方案 §5.1）；失败不影响插件启动 */
  try {
    const purged = service.purgeExpiredDrafts()
    if (purged) ctx.logger?.info?.(`[goodluck] purged ${purged} expired draft(s)`)
  } catch (err) {
    ctx.logger?.warn?.(`[goodluck] purge drafts failed: ${err?.message || err}`)
  }

  // ---- HTTP（页面唯一通道）----
  const connectionOf = () => Reflect.get(ctx, 'connection')
  const rejected = (req, res) => {
    const conn = connectionOf()
    if (!conn || typeof conn.requestRejection !== 'function') return false
    const rejection = conn.requestRejection(req)
    if (rejection === undefined) return false
    res.statusCode = rejection
    res.end()
    return true
  }

  /* 启动阶段失败要留证据。
     ★ 为什么需要：apply() 抛错时 DSH 会**撤销整个插件 context**，连已经注册好的路由
       也一起消失，页面只剩一句「请求失败（HTTP 400）」—— 完全看不出原因。
       2026-12-11 就因为在同 path 上注册了两次（GET+POST）而踩过这个坑。
       这里 fail-fast（照样抛出，不掩盖），但把失败阶段与堆栈写进数据目录。 */
  const stage = (label, fn) => ctx.effect(() => {
    try {
      return fn()
    } catch (err) {
      try {
        writeFileSync(join(store.dir, '_diag-host-error.json'), JSON.stringify({
          at: new Date().toISOString(),
          stage: label,
          message: String(err?.message || err),
          stack: String(err?.stack || ''),
        }, null, 2), 'utf8')
      } catch {
        /* 数据目录不可写：放弃留证，不要因此改变启动行为 */
      }
      throw err
    }
  }, `goodluck: ${label}`)

  stage('http-routes', () => registerRoutes(ctx, service, rejected))

  // ---- Agent 工具 ----
  stage('tools', () => registerTools(ctx, service))

  // ---- 内嵌技能 ----
  stage('skills', () => registerSkills(ctx))

  /* 自检：把「客户端图里有没有我们这个包」写进数据目录，供排障时直接读。
     （浏览器侧加载失败时，Host 这边是唯一能给出确定答案的地方。） */
  ctx.inject(['clientModules'], (child) => {
    try {
      const graph = child.clientModules.graph()
      const entries = Array.isArray(graph?.entries) ? graph.entries : []
      const ids = entries.map((e) => e.id)
      const clientPath = child.clientModules.clientPath?.('dsh-goodluck') ?? null
      const report = {
        at: new Date().toISOString(),
        entryCount: ids.length,
        entryIds: ids,
        included: ids.includes('dsh-goodluck'),
        clientPath,
        clientPathExists: clientPath ? existsSync(clientPath) : false,
      }
      writeFileSync(join(store.dir, '_diag-client.json'), JSON.stringify(report, null, 2), 'utf8')
      ctx.logger?.info?.(`[goodluck] client graph: included=${report.included} path=${clientPath}`)
    } catch (err) {
      try {
        writeFileSync(join(store.dir, '_diag-client.json'), JSON.stringify({ at: new Date().toISOString(), error: String(err?.message || err) }, null, 2), 'utf8')
      } catch {
        /* 数据目录不可写：放弃自检 */
      }
    }
  })

  /** 供 Client 的「本地数据」标签显示真实路径（走同一套路由之外的一处只读查询）。 */
  ctx.logger?.info?.('[goodluck] host ready')
}

export { Store, GoodluckService }
