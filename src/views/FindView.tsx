import { useMemo, useState } from 'react'
import { cases, data, useApp } from '../context.ts'
import { AREAS, formatNumber, PAIRS, REGIONS, shortMoney } from '../i18n.ts'
import { areaOf, findOptions, type Option, type ProgramResult } from '../lib/options.ts'
import { MAX_CHOICES, MAX_SCORE } from '../lib/rules.ts'
import { sameChoice, toChoice } from '../lib/plan.ts'
import type { Level } from '../lib/chance.ts'
import { Chance, position, Strip } from '../ui/bits.tsx'
import { ScoreSheet } from '../ui/ScoreSheet.tsx'

const LEVELS: Level[] = ['high', 'medium', 'low']
const BOOST = 5

export function FindView() {
  const { t, lang, profile } = useApp()
  const [showNone, setShowNone] = useState(false)
  const results = useMemo(() => findOptions(profile, data, cases), [profile])

  // Inside a level show the most competitive programmes first: those are the ones worth using a good score on.
  const inLevel = (level: Level) => results.filter((r) => r.level === level).sort((a, b) => b.minimum - a.minimum)
  const none = inLevel('none')
  const strong = results.filter((r) => r.level === 'high').length

  return (
    <>
      <div className="hero">
        <h1>{t('heroTitle')}</h1>
        <p>{t('heroLead')}</p>
      </div>
      <div className="find">
        <form className="sheet" onSubmit={(e) => e.preventDefault()}>
          <ScoreSheet />
          <Filters />
        </form>
        <section className="results" aria-live="polite">
          <h2>{t('resultTitle', { score: profile.score })}</h2>
          {results.length === 0 ? <p className="empty">{t('nothing')}</p> : (
            <>
              <p className="summary">{t('resultCount', { high: strong, all: results.length })}</p>
              <p className="hint">{t('legend')}</p>
              <Axis score={profile.score} />
              {LEVELS.map((level) => <Group key={level} level={level} list={inLevel(level)} />)}
              {none.length > 0 && (showNone || none.length === results.length
                ? <Group level="none" list={none} />
                : <button type="button" className="wide" onClick={() => setShowNone(true)}>{t('showNone', { n: none.length })}</button>)}
              <Boost results={results} />
              <p className="hint">{t('estimatedNote')}</p>
              <p className="hint">{t('separateNote')}</p>
              <p className="hint" lang={lang}>{t('modelLimit')}</p>
            </>
          )}
        </section>
      </div>
    </>
  )
}

function Filters() {
  const { t, lang, profile, setProfile } = useApp()
  // Only offer areas that exist for the chosen subjects.
  const available = useMemo(
    () => new Set(data.programs.filter((p) => p.pairs.includes(profile.pair)).map(areaOf)),
    [profile.pair],
  )
  const flip = (list: string[], id: string) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id])

  return (
    <>
      <label className="field" htmlFor="pair">
        <span>{t('subjects')}</span>
        <select id="pair" value={profile.pair} onChange={(e) => setProfile({ pair: e.target.value, areas: [] })}>
          {PAIRS.map((p) => <option key={p.id} value={p.id}>{p.name[lang]}</option>)}
        </select>
      </label>
      <label className="check" htmlFor="rural">
        <input id="rural" type="checkbox" checked={profile.rural} onChange={(e) => setProfile({ rural: e.target.checked })} />
        <span>{t('rural')}<small>{t('ruralNote')}</small></span>
      </label>
      {available.size > 1 && (
        <fieldset className="chips">
          <legend>{t('areas')}</legend>
          {AREAS.filter((a) => available.has(a.id)).map((a) => (
            <button
              key={a.id} type="button" aria-pressed={profile.areas.includes(a.id)}
              onClick={() => setProfile({ areas: flip(profile.areas, a.id) })}
            >{a.name[lang]}</button>
          ))}
        </fieldset>
      )}
      <label className="field" htmlFor="region">
        <span>{t('regions')}</span>
        <select id="region" value="" onChange={(e) => setProfile({ regions: e.target.value ? flip(profile.regions, e.target.value) : [] })}>
          <option value="">{profile.regions.length ? profile.regions.map((r) => REGIONS[r]?.[lang]).join(', ') : t('any')}</option>
          {Object.entries(REGIONS).map(([id, name]) => (
            <option key={id} value={id}>{profile.regions.includes(id) ? '✓ ' : ''}{name[lang]}</option>
          ))}
        </select>
      </label>
      {(profile.regions.length > 0 || profile.areas.length > 0) && (
        <button type="button" className="plain" onClick={() => setProfile({ regions: [], areas: [] })}>{t('clear')}</button>
      )}
    </>
  )
}

/** Stays on screen while scrolling, so the score can be changed while watching the list. */
function Axis({ score }: { score: number }) {
  const { t, setProfile } = useApp()
  const set = (value: number) => setProfile({ score: Math.min(MAX_SCORE, Math.max(0, value)) })
  return (
    <div className="axis row-grid">
      <div className="axis-score">
        <button type="button" aria-label="−1" onClick={() => set(score - 1)}>−</button>
        <b>{score}</b>
        <button type="button" aria-label="+1" onClick={() => set(score + 1)}>+</button>
        <span>{t('yourScore')}</span>
      </div>
      <div className="axis-scale" aria-hidden="true">
        {[50, 80, 110, 140].map((n) => <span key={n} style={{ left: position(n) }}>{n}</span>)}
        <i className="score-line" style={{ left: position(score) }} />
      </div>
    </div>
  )
}

function Group({ level, list }: { level: Level; list: ProgramResult[] }) {
  const { t } = useApp()
  if (!list.length) return null
  return (
    <div className="group">
      <h3>{t(level)} <span>{list.length}</span></h3>
      {list.map((r) => <ProgramRow key={r.program.code} result={r} />)}
    </div>
  )
}

function ProgramRow({ result }: { result: ProgramResult }) {
  const { t, lang, profile } = useApp()
  const [open, setOpen] = useState(false)
  const { program } = result
  return (
    <article className={open ? 'program open' : 'program'}>
      <button type="button" className="row-grid program-head" aria-expanded={open} onClick={() => setOpen(!open)}>
        <span className="program-name">
          <b>{program.name[lang]}</b>
          <small>{program.code}, {t('minimumIn', { year: data.year })}: {result.minimum}{program.separateList ? '*' : ''}{result.contest === 'rural' ? ` (${t('ruralTag')})` : ''}</small>
        </span>
        <Strip history={program.history} contest={result.contest} score={profile.score} />
        <Chance probability={result.probability} level={result.level} />
      </button>
      {open && <Universities result={result} />}
    </article>
  )
}

function Universities({ result }: { result: ProgramResult }) {
  const { t } = useApp()
  const [limit, setLimit] = useState(6)
  const { options, program } = result
  return (
    <div className="unis">
      <p className="hint">
        {result.blockedBy ? `${t('blocked', { n: result.blockedBy })}. ` : ''}
        {t('grantsCount', { n: formatNumber(program.grants) })}, {t('unisCount', { n: options.length })}
      </p>
      {options.slice(0, limit).map((o) => <UniRow key={o.uniCode} option={o} />)}
      {options.length > limit && (
        <button type="button" className="wide" onClick={() => setLimit(options.length)}>{t('moreUnis', { n: options.length - limit })}</button>
      )}
    </div>
  )
}

function UniRow({ option }: { option: Option }) {
  const { t, lang, profile, plan, toggle } = useApp()
  const { uni, minimum } = option
  const inPlan = plan.some((c) => sameChoice(c, toChoice(option)))
  const full = plan.length >= MAX_CHOICES
  const gap = profile.score - minimum
  const comment = option.blockedBy ? t('blocked', { n: option.blockedBy })
    : gap > 0 ? t('spare', { n: gap }) : gap < 0 ? t('needMore', { n: -gap }) : t('exact')
  return (
    <div className="uni">
      <div className="uni-name">
        <b>{uni.abbr[lang]}</b>
        <small>{uni.name[lang] === uni.abbr[lang] ? '' : `${uni.name[lang]}. `}{REGIONS[uni.region]?.[lang]}</small>
      </div>
      <div className="uni-min">
        <b>{option.estimated ? '≈ ' : ''}{minimum}{option.separateList ? '*' : ''}</b>
        <small>{comment}</small>
      </div>
      <Chance probability={option.probability} level={option.level} />
      <div className="uni-price">
        <b>{option.tuition ? shortMoney(option.tuition[0], lang) : '—'}</b>
        <small>{option.tuition ? t('tuitionYear') : t('noTuition')}</small>
      </div>
      <button
        type="button" aria-pressed={inPlan} disabled={(!inPlan && full) || option.blockedBy !== null}
        title={!inPlan && full ? t('planFull') : undefined} onClick={() => toggle(option)}
      >{inPlan ? t('added') : t('add')}</button>
    </div>
  )
}

function Boost({ results }: { results: ProgramResult[] }) {
  const { t, lang, profile } = useApp()
  const score = Math.min(MAX_SCORE, profile.score + BOOST)
  const gained = useMemo(() => {
    const already = new Set(results.filter((r) => r.level === 'high').map((r) => r.program.code))
    return findOptions({ ...profile, score }, data, cases).filter((r) => r.level === 'high' && !already.has(r.program.code))
  }, [profile, results, score])
  if (profile.score > MAX_SCORE - BOOST) return null
  return (
    <aside className="boost">
      <h3>{t('boostTitle')}</h3>
      <p>{gained.length
        ? t('boostSome', { score, n: gained.length, list: gained.slice(0, 4).map((r) => r.program.name[lang]).join(', ') })
        : t('boostNone', { score })}</p>
    </aside>
  )
}
