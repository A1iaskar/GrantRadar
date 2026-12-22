import type { Program, University } from './types.ts'

/**
 * Minimum ENT score needed to enter the grant competition at all (also for paid places).
 * This is a legal floor, not the score that wins a grant.
 *
 * Sources, checked 22 December 2026:
 *   general rules: zakon.kz/pravo/6524008 (July 2026)
 *   health:        zakon.kz/pravo/6538558 (in force since 23 November 2026)
 */
export function minimumToApply(program: Program, uni?: University): number {
  const { code, field } = program
  if (code === 'BM086') return 90
  if (field === '6B101') return 80
  if (field.startsWith('6B01') || field === '6B042') return 75
  const isAgriculture = field.startsWith('6B08') || field.startsWith('6B09')
  if (uni?.national && !isAgriculture) return 65
  return 50
}

export interface SubjectScore {
  id: 'history' | 'mathLiteracy' | 'readingLiteracy' | 'profile1' | 'profile2'
  max: number
  /** Below this the whole result does not count, however high the total is. */
  min: number
}

export const ENT_SUBJECTS: SubjectScore[] = [
  { id: 'history', max: 20, min: 5 },
  { id: 'mathLiteracy', max: 10, min: 3 },
  { id: 'readingLiteracy', max: 10, min: 3 },
  { id: 'profile1', max: 50, min: 5 },
  { id: 'profile2', max: 50, min: 5 },
]

export const MAX_SCORE = 140
export const MAX_CHOICES = 4

/** Tenge per month. tengrinews.kz/newseducation/609006, unchanged from 1 January 2027. */
export const STIPEND = 52_372
export const STIPEND_TEACHING = 84_000
