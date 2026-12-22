import { useEffect, useState } from 'react'
import { useApp } from '../context.ts'
import type { Contest, Level } from '../lib/chance.ts'
import type { YearRecord } from '../lib/types.ts'

/** Rounded to 5%: the model is not precise enough for anything finer. */
export const roundChance = (p: number) => Math.min(95, Math.max(5, Math.round(p * 20) * 5))

export function Chance({ probability, level }: { probability: number; level: Level }) {
  const { t } = useApp()
  return (
    <span className={`chance ${level}`}>
      <span className="mark" aria-hidden="true" />
      <span>
        <b>{t(level)}</b>
        {level !== 'none' && <small>{t('chanceAbout', { n: roundChance(probability) })}</small>}
      </span>
    </span>
  )
}

export const SCALE_MIN = 45
export const SCALE_MAX = 140
export const position = (score: number) =>
  `${((Math.min(SCALE_MAX, Math.max(SCALE_MIN, score)) - SCALE_MIN) / (SCALE_MAX - SCALE_MIN)) * 100}%`

/** Minimum winning scores on the 45–140 scale, one bubble per year. */
export function Strip({ history, contest, score }: { history: YearRecord[]; contest: Contest; score: number }) {
  const points = history.filter((h) => h[contest] !== null)
  const label = points.map((h) => `${h.year}: ${h[contest]}`).join(', ')
  return (
    <div className="strip" role="img" aria-label={label} title={label}>
      <i className="score-line" style={{ left: position(score) }} />
      {points.map((h, i) => (
        <i key={h.year} className={i === points.length - 1 ? 'dot latest' : 'dot'} style={{ left: position(h[contest]!) }} />
      ))}
    </div>
  )
}

export function CopyButton({ text, label }: { text: () => string; label: string }) {
  const { t } = useApp()
  const [state, setState] = useState<'idle' | 'done' | 'failed'>('idle')
  useEffect(() => {
    if (state !== 'done') return
    const timer = setTimeout(() => setState('idle'), 2500)
    return () => clearTimeout(timer)
  }, [state])

  async function copy() {
    try {
      await navigator.clipboard.writeText(text())
      setState('done')
    } catch {
      setState('failed')
    }
  }
  return (
    <span className="copy">
      <button type="button" onClick={copy}>{state === 'done' ? t('copied') : label}</button>
      {state === 'failed' && <span role="alert" className="warn">{t('copyFailed')}</span>}
    </span>
  )
}

export function NumberField({ id, label, value, onChange, step = 1, min = 0, max = 100_000_000 }: {
  id: string; label: string; value: number; onChange: (value: number) => void; step?: number; min?: number; max?: number
}) {
  // Keep what is being typed, so clearing the field does not snap it back to 0.
  const [draft, setDraft] = useState<string | null>(null)
  return (
    <label className="field" htmlFor={id}>
      <span>{label}</span>
      <input
        id={id} type="number" inputMode="decimal" step={step} min={min} max={max} value={draft ?? value}
        onChange={(e) => {
          setDraft(e.target.value)
          const next = Number(e.target.value)
          if (e.target.value !== '' && Number.isFinite(next)) onChange(Math.min(max, Math.max(min, next)))
        }}
        onBlur={() => setDraft(null)}
      />
    </label>
  )
}
