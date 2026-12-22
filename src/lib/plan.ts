import { MAX_CHOICES } from './rules.ts'
import type { Option, ProgramResult } from './options.ts'

export interface Choice { program: string; uni: string }

export const sameChoice = (a: Choice, b: Choice) => a.program === b.program && a.uni === b.uni
export const toChoice = (o: Option): Choice => ({ program: o.program.code, uni: o.uniCode })

export type Verdict = 'empty' | 'risky' | 'fair' | 'solid'

/**
 * Judges the whole application by its best single chance.
 * We do not multiply the chances together: if minimums rise, they tend to rise
 * everywhere at once, so four 50% choices are not a 94% plan.
 */
export function verdict(options: Option[]): Verdict {
  if (!options.length) return 'empty'
  const best = Math.max(...options.map((o) => o.probability))
  if (best >= 0.85) return 'solid'
  return best >= 0.5 ? 'fair' : 'risky'
}

/**
 * Suggests up to four choices: one to aim for, two realistic, one safe.
 * Every slot takes a different programme, because a minimum that jumps
 * would sink all choices of the same programme together.
 */
export function suggestPlan(results: ProgramResult[]): Option[] {
  const pool = results.flatMap((r) => r.options).filter((o) => !o.estimated && o.grants >= 3)
  const slots: [low: number, high: number][] = [[0.25, 0.55], [0.55, 0.85], [0.7, 0.93], [0.88, 1.01]]
  const picked: Option[] = []
  const usedPrograms = new Set<string>()

  for (const [low, high] of slots) {
    const candidate = pool
      .filter((o) => o.probability >= low && o.probability < high && !usedPrograms.has(o.program.code))
      // Within a slot prefer the harder place to get into, then the one more winners chose.
      .sort((a, b) => b.minimum - a.minimum || b.grants - a.grants)[0]
    if (candidate) {
      picked.push(candidate)
      usedPrograms.add(candidate.program.code)
    }
  }
  return picked.slice(0, MAX_CHOICES).sort((a, b) => a.probability - b.probability)
}
