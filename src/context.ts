import { createContext, useContext } from 'react'
import grants from './data/grants.json'
import type { TextKey, Translate } from './i18n.ts'
import { collectCases } from './lib/chance.ts'
import type { Option, Profile } from './lib/options.ts'
import type { Choice } from './lib/plan.ts'
import type { GrantData, Lang } from './lib/types.ts'

export const data = grants as unknown as GrantData
export const cases = collectCases(data.programs)
export const programByCode = new Map(data.programs.map((p) => [p.code, p]))

export type View = 'find' | 'plan' | 'money' | 'switch' | 'dates' | 'answers'
export const VIEWS: { id: View; label: TextKey }[] = [
  { id: 'find', label: 'navFind' },
  { id: 'plan', label: 'navPlan' },
  { id: 'money', label: 'navMoney' },
  { id: 'switch', label: 'navSwitch' },
  { id: 'dates', label: 'navDates' },
  { id: 'answers', label: 'navAnswers' },
]

export interface AppContext {
  lang: Lang
  t: Translate
  profile: Profile
  setProfile: (change: Partial<Profile>) => void
  plan: Choice[]
  setPlan: (plan: Choice[]) => void
  toggle: (option: Option) => void
  go: (view: View) => void
  /** What the money page opens with, set by "Cost it as paid". */
  costing: Choice | null
  setCosting: (choice: Choice | null) => void
}

export const Context = createContext<AppContext | null>(null)
export function useApp(): AppContext {
  const value = useContext(Context)
  if (!value) throw new Error('useApp needs the App provider')
  return value
}
