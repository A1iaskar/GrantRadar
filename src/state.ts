import { useEffect, useState } from 'react'
import { detectLang, PAIRS } from './i18n.ts'
import { MAX_CHOICES } from './lib/rules.ts'
import type { Profile } from './lib/options.ts'
import type { Choice } from './lib/plan.ts'
import type { Lang } from './lib/types.ts'

export interface AppState {
  lang: Lang
  profile: Profile
  plan: Choice[]
}

const KEY = 'grantradar-v1'

function initial(): AppState {
  return {
    lang: detectLang(),
    profile: { pair: 'math-inf', score: 104, rural: false, areas: [], regions: [] },
    plan: [],
  }
}

/** ?pair=math-inf&score=104&rural=1&plan=B057-522.B058-190 */
export function toQuery({ profile, plan }: AppState): string {
  const params = new URLSearchParams({ pair: profile.pair, score: String(profile.score) })
  if (profile.rural) params.set('rural', '1')
  if (plan.length) params.set('plan', plan.map((c) => `${c.program}-${c.uni}`).join('.'))
  return params.toString()
}

export function fromQuery(query: string, base: AppState): AppState {
  const params = new URLSearchParams(query)
  const score = Number(params.get('score'))
  const pair = params.get('pair')
  if (!pair || !PAIRS.some((p) => p.id === pair) || !Number.isInteger(score) || score < 0 || score > 140) return base
  const plan = (params.get('plan') ?? '').split('.')
    .map((item) => /^(BM?\d{3})-(\d{3})$/.exec(item))
    .filter((match) => match !== null)
    .slice(0, MAX_CHOICES)
    .map(([, program, uni]) => ({ program, uni }))
  return { ...base, profile: { ...base.profile, pair, score, rural: params.get('rural') === '1', areas: [], regions: [] }, plan }
}

function restore(): AppState {
  let state = initial()
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? 'null') as Partial<AppState> | null
    if (saved) state = { ...state, ...saved, profile: { ...state.profile, ...saved.profile } }
  } catch {
    // Private mode or a damaged record: start fresh.
  }
  // A shared link wins over what was saved here before.
  return fromQuery(location.search, state)
}

export function useAppState() {
  const [state, setState] = useState(restore)
  useEffect(() => {
    // The link has been read. Left in the address bar, it would undo later edits on every reload.
    if (new URLSearchParams(location.search).has('score')) history.replaceState(null, '', location.pathname + location.hash)
  }, [])
  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(state))
    } catch {
      // Nothing to do: the app works without saving.
    }
  }, [state])
  return [state, setState] as const
}
