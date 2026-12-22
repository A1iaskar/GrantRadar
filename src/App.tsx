import { useCallback, useEffect, useMemo, useState } from 'react'
import { Context, VIEWS, type AppContext, type View } from './context.ts'
import { LANGS, translator } from './i18n.ts'
import { MAX_CHOICES } from './lib/rules.ts'
import { sameChoice, toChoice, type Choice } from './lib/plan.ts'
import { useAppState } from './state.ts'
import { AnswersView } from './views/AnswersView.tsx'
import { DatesView } from './views/DatesView.tsx'
import { FindView } from './views/FindView.tsx'
import { MoneyView } from './views/MoneyView.tsx'
import { PlanView } from './views/PlanView.tsx'
import { SwitchView } from './views/SwitchView.tsx'

const viewFromHash = (): View => VIEWS.find((v) => v.id === location.hash.slice(1))?.id ?? 'find'

const PAGES: Record<View, () => React.JSX.Element> = {
  find: FindView, plan: PlanView, money: MoneyView, switch: SwitchView, dates: DatesView, answers: AnswersView,
}

export function App() {
  const [state, setState] = useAppState()
  const [view, setView] = useState(viewFromHash)
  const [costing, setCosting] = useState<Choice | null>(null)

  useEffect(() => {
    const follow = () => setView(viewFromHash())
    addEventListener('hashchange', follow)
    return () => removeEventListener('hashchange', follow)
  }, [])
  useEffect(() => {
    document.documentElement.lang = state.lang
  }, [state.lang])
  useEffect(() => {
    scrollTo(0, 0)
    // On a phone the menu scrolls sideways: keep the open section visible.
    document.querySelector('nav [aria-current]')?.scrollIntoView({ block: 'nearest', inline: 'center' })
  }, [view])

  const go = useCallback((next: View) => {
    location.hash = next
    setView(next)
  }, [])

  const app = useMemo<AppContext>(() => ({
    lang: state.lang,
    t: translator(state.lang),
    profile: state.profile,
    setProfile: (change) => setState((s) => ({ ...s, profile: { ...s.profile, ...change } })),
    plan: state.plan,
    setPlan: (plan) => setState((s) => ({ ...s, plan })),
    toggle: (option) => setState((s) => {
      const choice = toChoice(option)
      const without = s.plan.filter((c) => !sameChoice(c, choice))
      if (without.length < s.plan.length) return { ...s, plan: without }
      return s.plan.length < MAX_CHOICES ? { ...s, plan: [...s.plan, choice] } : s
    }),
    go, costing, setCosting,
  }), [state, setState, go, costing])

  const { t } = app
  const Page = PAGES[view]
  /** Switches the section ourselves: inside an embedded frame a plain #link can load an empty page. */
  const open = (id: View) => (e: React.MouseEvent) => {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return
    e.preventDefault()
    go(id)
  }
  return (
    <Context value={app}>
      <a className="skip" href="#main" onClick={(e) => { e.preventDefault(); document.getElementById('main')?.focus() }}>{t('skip')}</a>
      <header className="top">
        <a className="brand" href="#find" onClick={open('find')}>GrantRadar</a>
        <nav>
          {VIEWS.map((v) => (
            <a key={v.id} href={`#${v.id}`} onClick={open(v.id)} aria-current={v.id === view ? 'page' : undefined}>
              {t(v.label)}
              {v.id === 'plan' && state.plan.length > 0 && <span className="badge">{state.plan.length}</span>}
            </a>
          ))}
        </nav>
        <select
          id="language" aria-label={t('language')} value={state.lang}
          onChange={(e) => setState((s) => ({ ...s, lang: e.target.value as typeof s.lang }))}
        >
          {LANGS.map((l) => <option key={l.id} value={l.id}>{l.label}</option>)}
        </select>
      </header>
      <main id="main" tabIndex={-1}><Page /></main>
      <footer>
        <p>{t('footData')}</p>
        <p>{t('footCheck')}</p>
      </footer>
    </Context>
  )
}
