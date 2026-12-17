/**
 * 技能 ↔ 工具契约判据（方案 V1.1 R8）。
 *
 * 为什么需要这一层：
 *   技能正文是给模型看的「说明书」，工具 schema 是给模型看的「能力表」。
 *   两者对不上时**没有任何运行时报错** —— 模型只会安静地调错 action、
 *   或者根本不知道该调哪个工具，最后表现成「AI 不好用」，而不是「代码有 bug」。
 *
 * 真实踩过的例子：skills/lottery-migrate/SKILL.md 里只写了
 *   { "action": "import", "bundle": {…} }
 * 却从头到尾没出现过 `lottery_import` 这个词 —— 模型看完仍然不知道该调谁。
 *
 * 判据（全部离线，不碰 wx / 不发请求 / 不写数据）：
 *   1. 技能正文里出现的每个 lottery_xxx 都必须是已注册工具；
 *   2. 技能正文里引用的每个 action 字面量，必须被**同一个技能里点名的工具**接受；
 *   3. 引用了 action 却一个工具名都没点名的技能 = 缺陷；
 *   4. 每个已注册工具都必须至少被一个技能点名（否则模型永远不知道它存在）；
 *   5. 工具 schema 的 action 枚举 ↔ 实现里的 case 分支必须双向对齐；
 *   6. 技能目录 / 正文 / 描述 / whenToUse 完整性。
 *
 * 用法：node scripts/check-contract.mjs
 */
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')

let pass = 0
let fail = 0
const ok = (label, cond, detail = '') => {
  if (cond) pass++
  else fail++
  console.log(`${cond ? 'PASS' : 'FAIL'}  ${label}${detail ? '  — ' + detail : ''}`)
}

/* ------------------------------------------------------------ 收集真实注册面 */
const tools = new Map()
const skills = new Map()

const ctx = {
  tools: {
    register(def) {
      tools.set(def.name, def)
      return () => {}
    },
  },
  skills: {
    register(def) {
      skills.set(def.name, def)
      return () => {}
    },
  },
  logger: { info() {}, warn() {}, error() {} },
}

const { registerTools } = await import('../lib/tools.js')
const { registerSkills } = await import('../lib/skills.js')

/* registerTools 需要 service，但只用来调方法；这里给一个永不调用的桩，
   因为本判据只读 schema，不执行任何 action。 */
const serviceStub = new Proxy(
  {},
  {
    get(_t, key) {
      return () => {
        throw new Error(`契约判据不应执行 service.${String(key)}()`)
      }
    },
  },
)
registerTools(ctx, serviceStub)
registerSkills(ctx)

const toolNames = [...tools.keys()]
const skillNames = [...skills.keys()]

/* ------------------------------------------------------------ 1. 工具自身完整性 */
ok('工具名唯一且形如 lottery_xxx', toolNames.every((n) => /^lottery_[a-z_]+$/.test(n)), toolNames.join(', '))
ok('每个工具都有非空 description',
  toolNames.every((n) => (tools.get(n).description || '').length >= 10),
  toolNames.filter((n) => (tools.get(n).description || '').length < 10).join(', '))
ok('每个工具的参数 schema 都是 object 且有 properties',
  toolNames.every((n) => {
    const s = tools.get(n).parameters
    return s && s.type === 'object' && s.properties && Object.keys(s.properties).length > 0
  }))

/* ------------------------------------------------------------ 2. schema 的 action 枚举 ↔ 实现分支 */
const toolsSrc = readFileSync(join(ROOT, 'lib', 'tools.js'), 'utf8')
const caseLabels = new Set([...toolsSrc.matchAll(/case\s+'([a-z_]+)'\s*:/g)].map((m) => m[1]))

const declaredActions = new Map() // action -> [toolName]
for (const name of toolNames) {
  const props = tools.get(name).parameters.properties
  const action = props.action
  if (!action?.enum) continue
  for (const a of action.enum) {
    if (!declaredActions.has(a)) declaredActions.set(a, [])
    declaredActions.get(a).push(name)
  }
}

const unimplemented = [...declaredActions.keys()].filter((a) => !caseLabels.has(a))
ok('schema 里声明的 action 都有实现分支', unimplemented.length === 0, unimplemented.join(', '))

const orphanCases = [...caseLabels].filter((a) => !declaredActions.has(a))
ok('实现里的 action 分支都在 schema 中声明（模型能选到）', orphanCases.length === 0, orphanCases.join(', '))

/* ------------------------------------------------------------ 3. 技能自身完整性 */
ok('技能名唯一且形如 lottery-xxx', skillNames.every((n) => /^lottery-[a-z-]+$/.test(n)), skillNames.join(', '))
ok('每个技能都有 description 与 whenToUse',
  skillNames.every((n) => (skills.get(n).description || '').length >= 10 && (skills.get(n).whenToUse || '').length >= 10))
ok('每个技能正文都非空且带一级标题',
  skillNames.every((n) => /^#\s+\S/m.test(skills.get(n).content || '')))
ok('每个技能都有 resourceBase 目录且真实存在',
  skillNames.every((n) => {
    const base = skills.get(n).resourceBase
    return base?.kind === 'directory' && existsSync(base.path)
  }))
ok('技能正文里没有残留的 {{ROOT}} / <ROOT>',
  skillNames.every((n) => !/\{\{ROOT\}\}|<ROOT>/.test(skills.get(n).content)))
const dirNames = (() => {
  try {
    return readdirSync(join(ROOT, 'skills')).filter((d) => {
      try {
        return statSync(join(ROOT, 'skills', d)).isDirectory() && existsSync(join(ROOT, 'skills', d, 'SKILL.md'))
      } catch {
        return false
      }
    })
  } catch {
    return []
  }
})()
ok('技能注册表与 skills/ 目录一一对应',
  skillNames.length === dirNames.length && skillNames.every((n) => dirNames.includes(n)),
  `注册 ${skillNames.length} 个 / 目录 ${dirNames.length} 个（${dirNames.join(', ')}）`)

/* ------------------------------------------------------------ 4. 技能 → 工具引用 */
const mentionRe = /lottery_[a-z_]+/g
const actionRe = /"action"\s*:\s*"([a-z_]+)"|action\s*[:=]\s*'([a-z_]+)'|action\s*[:=]\s*"([a-z_]+)"/g

const mentionedBy = new Map() // toolName -> Set(skillName)
const refProblems = []
const actionProblems = []

for (const name of skillNames) {
  const body = skills.get(name).content || ''
  const mentioned = new Set([...body.matchAll(mentionRe)].map((m) => m[0]))
  for (const t of mentioned) {
    if (!mentionedBy.has(t)) mentionedBy.set(t, new Set())
    mentionedBy.get(t).add(name)
    if (!tools.has(t)) refProblems.push(`${name} → ${t}（未注册）`)
  }

  const actions = new Set()
  for (const m of body.matchAll(actionRe)) {
    const a = m[1] || m[2] || m[3]
    if (a) actions.add(a)
  }
  if (!actions.size) continue

  // 引用了 action 却一个工具名都没点名 = 模型不知道该调谁（lottery-migrate 的历史缺陷）
  if (!mentioned.size) {
    actionProblems.push(`${name}：引用了 action(${[...actions].join('/')}) 但正文未点名任何工具`)
    continue
  }

  // 每个 action 必须被本技能点名的某个工具接受
  const accepted = new Set()
  for (const t of mentioned) {
    const en = tools.get(t)?.parameters?.properties?.action?.enum
    if (en) for (const a of en) accepted.add(a)
  }
  for (const a of actions) {
    if (!accepted.has(a)) {
      const owners = (declaredActions.get(a) || []).join('/') || '无'
      actionProblems.push(`${name}：action "${a}" 不被本技能点名的工具接受（实际属于 ${owners}）`)
    }
  }
}

ok('技能正文引用的工具全部已注册', refProblems.length === 0, refProblems.join('; '))
ok('技能正文引用的 action 都能被该技能点名的工具接受', actionProblems.length === 0, actionProblems.join('; '))

const neverMentioned = toolNames.filter((t) => !mentionedBy.has(t))
ok('每个工具都至少被一个技能点名（否则模型不知道它存在）',
  neverMentioned.length === 0, neverMentioned.join(', '))

/* ------------------------------------------------------------ 5. 反例自检：判据真的会报警吗 */
/* 用一个刻意写坏的技能样本喂同一套逻辑，确认「不点名工具」会被抓到。
   没有这一步，判据本身可能因为正则写错而永远绿灯。 */
{
  const brokenBody = '## 调用\n\n```json\n{ "action": "import", "bundle": {…} }\n```\n'
  const mentioned = new Set([...brokenBody.matchAll(mentionRe)].map((m) => m[0]))
  const actions = [...brokenBody.matchAll(actionRe)].map((m) => m[1] || m[2] || m[3]).filter(Boolean)
  ok('反向自检：只写 action 不点名工具会被判为缺陷',
    actions.length === 1 && actions[0] === 'import' && mentioned.size === 0,
    `actions=${actions.join('/')} mentioned=${mentioned.size}`)
}

/* ------------------------------------------------------------ 收尾 */
console.log('')
console.log(`断言 ${pass}/${pass + fail} 通过`)
process.exit(fail ? 1 : 0)
