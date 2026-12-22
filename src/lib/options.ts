import { chance, levelOf, type Case, type Contest, type Level } from './chance.ts'
import { minimumToApply } from './rules.ts'
import type { GrantData, Program, University } from './types.ts'

export interface Profile {
  pair: string
  score: number
  /** Finished a rural school, so competes under the rural quota as well. */
  rural: boolean
  areas: string[]
  regions: string[]
}

/** One place you can apply to: a programme at a university. */
export interface Option {
  program: Program
  uniCode: string
  uni: University
  /** Latest minimum winning score in the contest that suits this person best. */
  minimum: number
  contest: Contest
  /** True when nobody (or fewer than 3 people) won here, so we use the country-wide minimum. */
  estimated: boolean
  /** The minimum comes from a separate state order, which can have its own conditions. */
  separateList: boolean
  probability: number
  level: Level
  /** Score too low to be admitted to the competition at all. */
  blockedBy: number | null
  grants: number
  tuition: [number, number] | null
}

export interface ProgramResult {
  program: Program
  minimum: number
  contest: Contest
  probability: number
  level: Level
  blockedBy: number | null
  options: Option[]
}

/** First two digits of the study field, e.g. '06' for information technology. */
export const areaOf = (program: Program) => program.field.slice(2, 4)

interface Best { minimum: number; contest: Contest; probability: number }

/** Rural-school graduates take part in both contests, so the better chance counts. */
function bestContest(
  general: number | null, rural: number | null, profile: Profile, code: string, cases: Case[],
): Best | null {
  const candidates: Best[] = []
  if (general !== null) {
    candidates.push({ minimum: general, contest: 'general', probability: chance(profile.score, general, code, cases) })
  }
  if (profile.rural && rural !== null) {
    candidates.push({ minimum: rural, contest: 'rural', probability: chance(profile.score, rural, code, cases) })
  }
  if (!candidates.length) return null
  return candidates.reduce((a, b) => (b.probability > a.probability ? b : a))
}

export function tuitionFor(uni: University, field: string): [number, number] | null {
  if (!uni.tuition) return null
  if (uni.tuition[field]) return uni.tuition[field]
  // No price for the exact study field: fall back to the same broad area.
  const near = Object.entries(uni.tuition).filter(([key]) => key.startsWith(field.slice(0, 4)))
  if (!near.length) return null
  return [Math.min(...near.map(([, r]) => r[0])), Math.max(...near.map(([, r]) => r[1]))]
}

export function evaluateProgram(program: Program, profile: Profile, data: GrantData, cases: Case[]): ProgramResult | null {
  const latest = program.history.at(-1)
  if (!latest) return null
  const national = bestContest(latest.general, latest.rural, profile, program.code, cases)
  if (!national) return null

  const blocked = (minimum: number) => (profile.score < minimum ? minimum : null)
  const options = program.unis.map(([uniCode, general, rural, grants, alt]): Option => {
    const uni = data.unis[uniCode]
    const own = bestContest(general, rural, profile, program.code, cases)
    const best = own ?? national
    const blockedBy = blocked(minimumToApply(program, uni))
    const probability = blockedBy ? 0 : best.probability
    return {
      program, uniCode, uni, grants,
      minimum: best.minimum,
      contest: best.contest,
      estimated: own === null,
      separateList: Boolean(alt) || program.separateList,
      probability,
      level: levelOf(probability),
      blockedBy,
      tuition: tuitionFor(uni, program.field),
    }
  })
  options.sort((a, b) => b.probability - a.probability || b.grants - a.grants)

  const blockedBy = blocked(minimumToApply(program))
  const probability = blockedBy ? 0 : national.probability
  return { program, ...national, probability, level: levelOf(probability), blockedBy, options }
}

export function findOptions(profile: Profile, data: GrantData, cases: Case[]): ProgramResult[] {
  return data.programs
    .filter((p) => p.pairs.includes(profile.pair))
    .filter((p) => !profile.areas.length || profile.areas.includes(areaOf(p)))
    .map((p) => evaluateProgram(p, profile, data, cases))
    .filter((r) => r !== null)
    .map((r) => ({
      ...r,
      options: r.options.filter((o) => !profile.regions.length || profile.regions.includes(o.uni.region)),
    }))
    .filter((r) => r.options.length > 0)
    .sort((a, b) => b.probability - a.probability || b.program.grants - a.program.grants)
}
