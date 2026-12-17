/**
 * 好运夹 goodluck+ —— Host HTTP 路由。
 *
 * 范式照抄官方 @deepseek-ai/dsh-host-open-in-app：
 *   ① 每条路由先问 composition 的 `connection` 服务要不要拒绝（Host/Origin 信任 + 浏览器认证）；
 *   ② 再校验方法、读取有上限的 JSON body、参数校验；
 *   ③ 统一 JSON 响应，错误带可执行原因。
 *
 * ★★ 铁律：DSH 的 `webServer.register` 里，`kind: 'exact'` 表是**按 path 唯一**的，
 *    不看 method —— 同一个 path 注册第二次会直接抛
 *    `webserver: duplicate exact route "..."`，而它跑在 `ctx.effect` 里，
 *    抛错等于**整个 Host 半边不加载**（页面只会看到一句「请求失败（HTTP 400）」，
 *    因为 /goodluck/api/* 一条都不存在）。
 *    所以这里的 `route(path, { GET, POST })` 必须把方法收进同一个 handler，
 *    由内部按 `req.method` 分发 —— 一个 path 只能注册一次。
 */
import { ServiceError } from './service.js'
import { appendFileSync, readFileSync, writeFileSync, existsSync } from 'node:fs'
import { join } from 'node:path'

const PREFIX = '/goodluck/api'
const MAX_BODY_BYTES = 4 * 1024 * 1024

function sendJson(res, status, payload) {
  const body = JSON.stringify(payload)
  res.statusCode = status
  res.setHeader('content-type', 'application/json; charset=utf-8')
  res.setHeader('cache-control', 'no-store')
  res.setHeader('content-length', Buffer.byteLength(body))
  res.end(body)
}

/** 读 GET 的查询串（`?weeks=54`）。解析失败一律给默认值，不让 URL 异常变成 500。 */
function q(req, key, fallback = '') {
  try {
    const v = new URL(req.url, 'http://127.0.0.1').searchParams.get(key)
    return v === null ? fallback : v
  } catch {
    return fallback
  }
}

async function readJson(req) {
  const chunks = []
  let size = 0
  for await (const chunk of req) {
    size += chunk.length
    if (size > MAX_BODY_BYTES) {
      req.resume()
      throw new ServiceError('too-large', '请求体过大（上限 4MB）')
    }
    chunks.push(chunk)
  }
  const text = Buffer.concat(chunks).toString('utf8')
  if (!text.trim()) return {}
  try {
    return JSON.parse(text)
  } catch {
    throw new ServiceError('bad-json', '请求体不是合法 JSON')
  }
}

/**
 * 注册全部路由。
 * @param {import('@deepseek-ai/cordis').Context} ctx
 * @param {import('./service.js').GoodluckService} service
 * @param {() => boolean} rejected 信任校验：返回 true 表示已拒绝并写好响应
 */
export function registerRoutes(ctx, service, rejected) {
  const disposers = []

  /**
   * 一条 path 一个注册项，方法在 handler 内部分发。
   * @param {string} path
   * @param {Record<string, (body: any, req: any) => any>} handlers 例如 `{ GET, POST }`
   */
  const route = (path, handlers) => {
    const allowed = Object.keys(handlers)
    const dispose = ctx.webServer.register({
      kind: 'exact',
      path,
      handler: async (req, res) => {
        if (rejected(req, res)) return
        const method = String(req.method || 'GET').toUpperCase()
        const fn = handlers[method]
        if (typeof fn !== 'function') {
          res.statusCode = 405
          res.setHeader('allow', allowed.join(', '))
          res.end()
          return
        }
        try {
          const body = method === 'POST' ? await readJson(req) : undefined
          const out = await fn(body, req)
          if (out && out.__file) {
            res.statusCode = 200
            res.setHeader('content-type', out.contentType || 'application/json; charset=utf-8')
            res.setHeader('content-disposition', out.disposition)
            res.setHeader('cache-control', 'no-store')
            res.end(out.body)
            return
          }
          sendJson(res, 200, { ok: true, data: out })
        } catch (err) {
          const code = err instanceof ServiceError ? err.code : 'internal'
          const status = err instanceof ServiceError ? 400 : 500
          sendJson(res, status, {
            ok: false,
            code,
            message: err?.message || String(err),
            details: err?.details,
          })
        }
      },
    })
    disposers.push(dispose)
  }

  route(`${PREFIX}/health`, { GET: () => ({ schemaVersion: 1, dataPath: service.store.dataPath }) })
  route(`${PREFIX}/version`, { GET: () => ({ rev: service.revision() }) })
  route(`${PREFIX}/snapshot`, { GET: () => service.snapshot() })

  /* ---- 方案 §6.3 的读接口：页面现在主要走 /snapshot（一次拿全，少往返），
     但这几个独立入口是契约的一部分，也让外部调试与工具不必解析整份快照 ---- */
  route(`${PREFIX}/overview`, { GET: () => service.overview() })
  route(`${PREFIX}/calendar`, {
    GET: (_body, req) => {
      const weeks = Number(q(req, 'weeks', 54))
      return service.calendarData(Number.isFinite(weeks) && weeks >= 4 && weeks <= 60 ? weeks : 54)
    },
  })
  route(`${PREFIX}/tickets`, {
    GET: (_body, req) => {
      const limit = Number(q(req, 'limit', 0))
      return {
        tickets: service.ticketViews({
          status: q(req, 'status') || undefined,
          lotteryType: q(req, 'type') || undefined,
          month: q(req, 'month') || undefined,
          limit: Number.isFinite(limit) && limit > 0 ? limit : undefined,
        }),
      }
    },
  })
  route(`${PREFIX}/recommendations`, {
    GET: () => {
      const snap = service.snapshot()
      const today = snap.lunar?.date || ''
      return {
        date: today,
        list: snap.recommendations.filter((r) => r.date === today),
        history: snap.recommendations.filter((r) => r.date !== today).slice(0, 20),
      }
    },
    POST: (body) => service.saveRecommendations(body?.list || []),
  })
  route(`${PREFIX}/automation`, {
    GET: () => service.automationStatus(),
    POST: (body) => service.setAutomation(!!body?.enabled, body?.time || '09:30'),
  })
  route(`${PREFIX}/market-calendar`, {
    GET: () => service.marketCalendar(),
    POST: (body) => service.setMarketCalendar(body || {}),
  })

  /* 浏览器侧启动自检：客户端 bundle 加载/注册失败时，这是唯一能看到原因的地方 */
  route(`${PREFIX}/client-log`, {
    POST: (body) => {
      const file = join(service.store.dir, '_diag-client-runtime.json')
      let list = []
      try {
        if (existsSync(file)) list = JSON.parse(readFileSync(file, 'utf8').replace(/^\uFEFF/, ''))
      } catch {
        list = []
      }
      if (!Array.isArray(list)) list = []
      list.push({ at: new Date().toISOString(), stage: String(body?.stage || ''), detail: body?.detail ?? null })
      writeFileSync(file, JSON.stringify(list.slice(-60), null, 2), 'utf8')
      void appendFileSync
      return { ok: true }
    },
  })

  route(`${PREFIX}/ticket`, {
    POST: (body) => ({ ticket: service.saveTicket({ ...body, source: body?.source || 'manual' }) }),
  })
  route(`${PREFIX}/ticket/confirm`, {
    POST: (body) => ({ ticket: service.confirmDraft(body?.draftId, body?.patch) }),
  })
  route(`${PREFIX}/ticket/delete`, { POST: (body) => service.deleteTicket(String(body?.id || '')) })
  route(`${PREFIX}/ticket/redeem`, { POST: (body) => service.markRedeemed(String(body?.id || '')) })

  route(`${PREFIX}/drafts`, {
    /* 只回未过期的草稿：过期的留着会让人以为还能采用（Host 启动时也会清一次） */
    GET: () => {
      const snap = service.snapshot()
      return { drafts: snap.drafts, count: snap.drafts.length }
    },
  })
  route(`${PREFIX}/draft/stage`, { POST: (body) => service.stageDraft(body || {}) })
  route(`${PREFIX}/draft/discard`, { POST: (body) => service.discardDraft(String(body?.id || '')) })

  route(`${PREFIX}/profile`, {
    GET: () => service.snapshot().profile,
    POST: (body) => service.saveProfile(body || {}),
  })

  route(`${PREFIX}/import`, {
    POST: (body) => service.importBundle(body?.bundle || body, body?.mode === 'replace' ? 'replace' : 'merge'),
  })
  route(`${PREFIX}/clear`, { POST: () => service.clearAll() })

  route(`${PREFIX}/export`, {
    GET: () => {
      const body = JSON.stringify(service.exportBundle(), null, 2)
      const stamp = new Date().toISOString().slice(0, 10).replace(/-/g, '')
      return {
        __file: true,
        contentType: 'application/json; charset=utf-8',
        disposition: `attachment; filename="goodluck-export-${stamp}.json"`,
        body,
      }
    },
  })

  return () => {
    for (const dispose of disposers) {
      try {
        dispose()
      } catch {
        /* 已卸载 */
      }
    }
  }
}

export { PREFIX }
