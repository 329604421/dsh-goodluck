/**
 * 内嵌技能：把「拍照录入 / 开奖同步 / 号码推荐」的判断题交给模型，
 * 确定性规则（号码、期号、奖级、金额）仍然在 shared/core.js 与 service.js 里。
 *
 * 正文放在 skills/<name>/SKILL.md，注册时把 {{ROOT}} 替换成插件真实路径。
 */
import { readFileSync, existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')

const SKILLS = [
  {
    name: 'lottery-intake',
    description: '把彩票照片识别成结构化号码，并生成本地待确认草稿（不直接入账）。',
    whenToUse: '用户发来彩票照片、要求录入/记账/识别号码时；或用户说“帮我记一下这张票”。',
  },
  {
    name: 'lottery-draw-sync',
    description: '查询双色球/大乐透最近一期开奖，写入本地并在工具内自动结算待开奖彩票。',
    whenToUse: '用户要求更新开奖、看某期开奖号码、或问“我中了吗”且本地缺这期开奖时。',
  },
  {
    name: 'lottery-recommend',
    description: '按星座占星或五行推命生成号码，并保存到本地推荐库（仅供娱乐）。',
    whenToUse: '用户要求生成/推荐号码、重新推演、或查看今天的推演结果时。',
  },
  {
    name: 'lottery-migrate',
    description: '把小程序云端导出的 goodluck-export-*.json 迁移进本地库，并给出对账报告。',
    whenToUse: '用户要把旧数据搬进来（“导入导出的 json”“迁移小程序的数据”“上次迁移导了多少”）时。日常录入不要用这个技能。',
  },
]

function loadBody(name) {
  const file = join(ROOT, 'skills', name, 'SKILL.md')
  if (!existsSync(file)) return null
  return readFileSync(file, 'utf8').replaceAll('{{ROOT}}', ROOT).replaceAll('<ROOT>', ROOT)
}

/**
 * @param {import('@deepseek-ai/cordis').Context} ctx
 * @returns {() => void} disposer
 */
export function registerSkills(ctx) {
  const disposers = []
  let registered = 0
  for (const skill of SKILLS) {
    const content = loadBody(skill.name)
    if (!content) continue
    disposers.push(
      ctx.skills.register({
        name: skill.name,
        description: skill.description,
        whenToUse: skill.whenToUse,
        /* DSH 新版 SkillRegistration 继承 SkillDefinition：source 必填字符串（缺 → 加载时报 source must be a string） */
        source: 'runtime',
        content,
        resourceBase: { kind: 'directory', path: join(ROOT, 'skills', skill.name) },
        invocation: { modelInvocable: true, userInvocable: true },
      }),
    )
    registered++
  }
  ctx.logger?.info?.(`[goodluck] registered ${registered} skill(s) from ${ROOT}`)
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
