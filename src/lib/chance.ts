import type { Program } from './types.ts'

/**
 * How likely is a score to win a grant next year?
 *
 * The minimum winning score is only known after the competition, so we look at
 * how it moved from one year to the next in the past. Every such move is a
 * "case": programme X went from 96 to 99, a change of +3. To judge a score we
 * replay the relevant cases on top of the latest minimum and count how often the
 * score would still have been enough.
 *
 * Two kinds of cases count more:
 *   - the programme's own history (OWN_WEIGHT)
 *   - programmes whose minimum was at a similar level (LEVEL_WIDTH), because a
 *     minimum of 60 jumps around far more than a minimum of 130.
 *
 * `npm run backtest` checks the result against years the model has not seen.
 */
export interface Case {
  code: string
  /** Minimum in the earlier year. */
  from: number
  /** Change to the next year. */
  change: number
}

export const OWN_WEIGHT = 3
export const LEVEL_WIDTH = 20
/** Softens the step so that one point more or less never flips the answer. */
export const SMOOTHING = 2

export type Contest = 'general' | 'rural'

/** Collects year-to-year changes, optionally only those known before `beforeYear`. */
export function collectCases(programs: Program[], beforeYear = Infinity): Case[] {
  const cases: Case[] = []
  for (const { code, history } of programs) {
    for (const contest of ['general', 'rural'] as const) {
      for (let i = 1; i < history.length; i++) {
        const previous = history[i - 1]
        const current = history[i]
        if (current.year >= beforeYear || current.year !== previous.year + 1) continue
        const from = previous[contest]
        const to = current[contest]
        if (from !== null && to !== null) cases.push({ code, from, change: to - from })
      }
    }
  }
  return cases
}

const logistic = (x: number) => 1 / (1 + Math.exp(-x))

/** Share of past cases (0..1) in which `score` would have reached next year's minimum. */
export function chance(score: number, latestMinimum: number, code: string, cases: Case[]): number {
  let passed = 0
  let total = 0
  for (const item of cases) {
    const distance = (item.from - latestMinimum) / LEVEL_WIDTH
    let weight = Math.exp(-(distance ** 2) / 2)
    if (item.code === code) weight *= OWN_WEIGHT
    passed += weight * logistic((score - latestMinimum - item.change + 0.5) / (SMOOTHING / 1.7))
    total += weight
  }
  return total === 0 ? Number(score >= latestMinimum) : passed / total
}

export type Level = 'high' | 'medium' | 'low' | 'none'

export function levelOf(probability: number): Level {
  if (probability >= 0.8) return 'high'
  if (probability >= 0.45) return 'medium'
  if (probability >= 0.15) return 'low'
  return 'none'
}
