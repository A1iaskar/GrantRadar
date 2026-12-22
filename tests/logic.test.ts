import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { chance, collectCases, levelOf } from '../src/lib/chance.ts'
import { KEY_DATES, phaseOf, toIcs } from '../src/lib/dates.ts'
import { compareMoney } from '../src/lib/money.ts'
import { evaluateProgram, findOptions, tuitionFor, type Profile } from '../src/lib/options.ts'
import { suggestPlan, verdict } from '../src/lib/plan.ts'
import { ENT_SUBJECTS, MAX_SCORE, minimumToApply } from '../src/lib/rules.ts'
import type { GrantData } from '../src/lib/types.ts'

const data = JSON.parse(readFileSync('src/data/grants.json', 'utf8')) as GrantData
const cases = collectCases(data.programs)
const program = (code: string) => data.programs.find((p) => p.code === code)!
const profile = (over: Partial<Profile> = {}): Profile =>
  ({ pair: 'math-inf', score: 100, rural: false, areas: [], regions: [], ...over })

describe('data', () => {
  it('matches the published 2026 figures for information technology', () => {
    const latest = program('B057').history.at(-1)!
    expect(latest).toMatchObject({ year: 2026, general: 100, rural: 63, grants: 6912 })
    const kbtu = program('B057').unis.find(([uni]) => uni === '421')!
    expect(kbtu[1]).toBe(110)
  })
  it('has names in all three languages and only plausible scores', () => {
    for (const p of data.programs) {
      expect(p.name.kk && p.name.ru && p.name.en).toBeTruthy()
      expect(p.pairs.length).toBeGreaterThan(0)
      for (const h of p.history) for (const s of [h.general, h.rural]) if (s !== null) expect(s).toBeGreaterThanOrEqual(50)
      for (const [uni] of p.unis) expect(data.unis[uni]).toBeDefined()
    }
  })
})

describe('chance', () => {
  it('never falls when the score goes up', () => {
    let previous = 0
    for (let score = 50; score <= 140; score++) {
      const value = chance(score, 100, 'B057', cases)
      expect(value).toBeGreaterThanOrEqual(previous)
      previous = value
    }
  })
  it('stays between 0 and 1 and reads as expected far from the minimum', () => {
    expect(levelOf(chance(140, 90, 'B057', cases))).toBe('high')
    expect(levelOf(chance(60, 110, 'B057', cases))).toBe('none')
  })
  it('uses only earlier years when asked to', () => {
    expect(collectCases(data.programs, 2024).length).toBeLessThan(cases.length)
    expect(collectCases(data.programs, 2021)).toHaveLength(0)
  })
})

describe('minimum to apply', () => {
  it('follows the 2026 rules', () => {
    expect(minimumToApply(program('BM086'))).toBe(90)
    expect(minimumToApply(program('B085'))).toBe(80)
    expect(minimumToApply(program('B049'))).toBe(75)
    expect(minimumToApply(program('B009'))).toBe(75)
    expect(minimumToApply(program('B057'))).toBe(50)
    expect(minimumToApply(program('B057'), data.unis['027'])).toBe(65)
    expect(minimumToApply(program('B083'), data.unis['024'])).toBe(50)
  })
  it('subject maximums add up to the exam maximum', () => {
    expect(ENT_SUBJECTS.reduce((sum, s) => sum + s.max, 0)).toBe(MAX_SCORE)
  })
})

describe('options', () => {
  it('gives no chance below the legal minimum', () => {
    const result = evaluateProgram(program('B049'), profile({ pair: 'hist-law', score: 74 }), data, cases)!
    expect(result.probability).toBe(0)
    expect(result.blockedBy).toBe(75)
  })
  it('rural quota can only help', () => {
    for (const p of data.programs) {
      const base = profile({ pair: p.pairs[0], score: 85 })
      const city = evaluateProgram(p, base, data, cases)
      const rural = evaluateProgram(p, { ...base, rural: true }, data, cases)
      if (city) expect(rural!.probability).toBeGreaterThanOrEqual(city.probability)
    }
  })
  it('filters by region', () => {
    const results = findOptions(profile({ regions: ['astana'] }), data, cases)
    expect(results.length).toBeGreaterThan(0)
    expect(results.flatMap((r) => r.options).every((o) => o.uni.region === 'astana')).toBe(true)
  })
  it('finds tuition by study field', () => {
    expect(tuitionFor(data.unis['522'], '6B061')).toEqual([2_500_000, 2_500_000])
    expect(tuitionFor(data.unis['421'], '6B061')).toBeNull()
  })
})

describe('plan', () => {
  it('suggests at most four different programmes, hardest first', () => {
    const plan = suggestPlan(findOptions(profile({ score: 104 }), data, cases))
    expect(plan.length).toBeGreaterThan(1)
    expect(plan.length).toBeLessThanOrEqual(4)
    expect(new Set(plan.map((o) => o.program.code)).size).toBe(plan.length)
    expect(plan.map((o) => o.probability)).toEqual(plan.map((o) => o.probability).toSorted((a, b) => a - b))
  })
  it('judges a plan by its best chance', () => {
    expect(verdict([])).toBe('empty')
    const options = findOptions(profile({ score: 60 }), data, cases).flatMap((r) => r.options)
    expect(verdict(options.filter((o) => o.probability < 0.3))).toBe('risky')
  })
})

describe('money', () => {
  const base = { tuition: 1_000_000, years: 4, growth: 0, budget: 1_000_000, rate: 0.12, loanYears: 5, stipend: 50_000, stipendMonths: 10 }
  it('needs no loan when the family covers tuition', () => {
    const result = compareMoney(base)
    expect(result.monthlyPayment).toBe(0)
    expect(result.tuitionTotal).toBe(4_000_000)
    expect(result.grantValue).toBe(6_000_000)
  })
  it('an interest-free loan is paid back exactly', () => {
    const result = compareMoney({ ...base, budget: 400_000, rate: 0 })
    expect(result.borrowed).toBe(2_400_000)
    expect(result.monthlyPayment).toBeCloseTo(40_000)
    expect(result.interest).toBeCloseTo(0)
  })
  it('interest makes the loan dearer', () => {
    expect(compareMoney({ ...base, budget: 0 }).interest).toBeGreaterThan(0)
  })
})

describe('dates', () => {
  it('counts whole days in local time', () => {
    const item = { start: '2027-01-10', end: '2027-02-10' }
    expect(phaseOf(item, new Date(2027, 0, 9, 23, 59))).toEqual({ kind: 'ahead', daysUntil: 1 })
    expect(phaseOf(item, new Date(2027, 1, 10, 23, 59))).toEqual({ kind: 'now', daysLeft: 0 })
    expect(phaseOf(item, new Date(2027, 1, 11))).toEqual({ kind: 'past' })
  })
  it('exports a calendar whose end date is exclusive', () => {
    const ics = toIcs(KEY_DATES, 'ru')
    expect(ics.match(/BEGIN:VEVENT/g)).toHaveLength(KEY_DATES.length)
    expect(ics).toContain('DTSTART;VALUE=DATE:20270713')
    expect(ics).toContain('DTEND;VALUE=DATE:20270721')
  })
})
