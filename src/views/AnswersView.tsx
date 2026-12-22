import { useState } from 'react'
import { useApp } from '../context.ts'
import { ANSWERS } from '../data/answers.ts'
import backtest from '../data/backtest.json'
import type { Level } from '../lib/chance.ts'

const percent = (share: number) => Math.round(share * 100)
const actual = (level: Level) => percent(backtest.levels.find((l) => l.level === level)!.actual)

export function AnswersView() {
  const { t, lang } = useApp()
  const [query, setQuery] = useState('')
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  const found = ANSWERS.filter(({ q, a }) => {
    const text = `${q[lang]} ${a[lang]}`.toLowerCase()
    return words.every((w) => text.includes(w))
  })
  return (
    <section className="page">
      <h1>{t('answersTitle')}</h1>
      <label className="field search" htmlFor="search">
        <span>{t('search')}</span>
        <input id="search" type="search" value={query} onChange={(e) => setQuery(e.target.value)} />
      </label>
      {found.length === 0 && <p className="empty">{t('noAnswers')}</p>}
      <div className="answers">
        {found.map(({ q, a, source }) => (
          <details key={q.en} open={words.length > 0 || undefined}>
            <summary>{q[lang]}</summary>
            <p>{a[lang]}</p>
            {source && <p className="hint"><a href={source} target="_blank" rel="noreferrer">{t('source')}: {new URL(source).hostname.replace('www.', '')}</a></p>}
          </details>
        ))}
      </div>

      <h2>{t('modelTitle')}</h2>
      <p>{t('modelText')}</p>
      <div className="calibration">
        {(['high', 'medium', 'low', 'none'] as const).map((level) => (
          <div key={level}>
            <span className={`chance ${level}`}><span className="mark" aria-hidden="true" /><b>{t(level)}</b></span>
            <span className="bar"><i style={{ width: `${actual(level)}%` }} /></span>
            <span>{actual(level)}% <small>{t('groupShare')}</small></span>
          </div>
        ))}
      </div>
      <p>{t('modelCheck', {
        high: actual('high'), medium: actual('medium'), low: actual('low'),
        better: percent(1 - backtest.brierModel / backtest.brierNaive),
      })}</p>
      <p>{t('modelLimit')}</p>
    </section>
  )
}
