// Checks the chance model on years it has not seen.
//
// For 2024, 2025 and 2026 we hide that year and everything after it, ask the model
// for the chance of scores from 20 below to 20 above the previous minimum, and
// compare the answers with what really happened.
import { readFileSync, writeFileSync } from 'node:fs'
import { chance, collectCases, levelOf } from '../src/lib/chance.ts'
import type { GrantData } from '../src/lib/types.ts'

const { programs } = JSON.parse(readFileSync('src/data/grants.json', 'utf8')) as GrantData
const TEST_YEARS = [2024, 2025, 2026]

interface Guess { year: number; probability: number; naive: number; passed: number }
const guesses: Guess[] = []

for (const year of TEST_YEARS) {
  const cases = collectCases(programs, year)
  for (const { code, history } of programs) {
    const before = history.find((h) => h.year === year - 1)
    const actual = history.find((h) => h.year === year)
    for (const contest of ['general', 'rural'] as const) {
      const from = before?.[contest]
      const to = actual?.[contest]
      if (from == null || to == null) continue
      for (let score = Math.max(50, from - 20); score <= Math.min(140, from + 20); score++) {
        guesses.push({
          year,
          probability: chance(score, from, code, cases),
          naive: Number(score >= from),
          passed: Number(score >= to),
        })
      }
    }
  }
}

const mean = (values: number[]) => values.reduce((a, b) => a + b, 0) / values.length
const round = (value: number, digits = 3) => Number(value.toFixed(digits))

/** Mean squared error of the probability: 0 is perfect, 0.25 is a coin toss. */
const brier = (list: Guess[], key: 'probability' | 'naive') => mean(list.map((g) => (g[key] - g.passed) ** 2))

const levels = (['high', 'medium', 'low', 'none'] as const).map((level) => {
  const list = guesses.filter((g) => levelOf(g.probability) === level)
  return { level, count: list.length, predicted: round(mean(list.map((g) => g.probability)), 2), actual: round(mean(list.map((g) => g.passed)), 2) }
})

const report = {
  years: TEST_YEARS,
  checks: guesses.length,
  brierModel: round(brier(guesses, 'probability')),
  brierNaive: round(brier(guesses, 'naive')),
  byYear: TEST_YEARS.map((year) => {
    const list = guesses.filter((g) => g.year === year)
    return { year, model: round(brier(list, 'probability')), naive: round(brier(list, 'naive')) }
  }),
  levels,
}
writeFileSync('src/data/backtest.json', JSON.stringify(report, null, 2) + '\n')
console.log(JSON.stringify(report, null, 2))
