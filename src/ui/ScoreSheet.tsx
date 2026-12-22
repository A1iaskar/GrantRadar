import { useState } from 'react'
import { useApp } from '../context.ts'
import { ENT_SUBJECTS, MAX_SCORE, type SubjectScore } from '../lib/rules.ts'

const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]
const clamp = (n: number, max: number) => Math.min(max, Math.max(0, n))

/** The score is filled in like on an ENT answer sheet: one bubble per digit. */
export function ScoreSheet() {
  const { t, profile, setProfile } = useApp()
  const { score } = profile
  const setScore = (value: number) => setProfile({ score: clamp(value, MAX_SCORE) })
  const digits = { hundreds: Math.floor(score / 100), tens: Math.floor(score / 10) % 10, ones: score % 10 }

  const rows = [
    { key: 'hundreds', step: 100, options: [0, 1] },
    { key: 'tens', step: 10, options: DIGITS },
    { key: 'ones', step: 1, options: DIGITS },
  ] as const

  return (
    <fieldset className="score">
      <legend>{t('score')}</legend>
      <div className="stepper">
        <button type="button" aria-label="−1" onClick={() => setScore(score - 1)}>−</button>
        <input
          id="score" type="number" inputMode="numeric" min={0} max={MAX_SCORE} value={score}
          aria-label={t('score')} onChange={(e) => setScore(Math.round(Number(e.target.value)) || 0)}
        />
        <button type="button" aria-label="+1" onClick={() => setScore(score + 1)}>+</button>
      </div>
      {rows.map((row) => (
        <div className="digits" key={row.key} role="radiogroup" aria-label={t(row.key)}>
          <span className="digits-name">{t(row.key)}</span>
          {row.options.map((digit) => {
            const next = score + (digit - digits[row.key]) * row.step
            const checked = digit === digits[row.key]
            return (
              <button
                key={digit} type="button" role="radio" aria-checked={checked} className="bubble"
                // 1 in the hundreds with 7 tens would be 170: fall back to the maximum instead of refusing.
                disabled={next > MAX_SCORE && row.key !== 'hundreds'}
                onClick={() => setScore(next)}
              >
                {digit}
              </button>
            )
          })}
        </div>
      ))}
      <p className="hint">{t('notTaken')}</p>
      <SubjectSum onSum={setScore} />
    </fieldset>
  )
}

function SubjectSum({ onSum }: { onSum: (total: number) => void }) {
  const { t } = useApp()
  const [marks, setMarks] = useState<Partial<Record<SubjectScore['id'], number>>>({})

  function update(subject: SubjectScore, raw: string) {
    const next = { ...marks, [subject.id]: raw === '' ? undefined : clamp(Math.round(Number(raw)) || 0, subject.max) }
    setMarks(next)
    if (ENT_SUBJECTS.every((s) => next[s.id] !== undefined)) {
      onSum(ENT_SUBJECTS.reduce((sum, s) => sum + next[s.id]!, 0))
    }
  }

  return (
    <details className="by-subject">
      <summary>{t('bySubjects')}</summary>
      {ENT_SUBJECTS.map((s) => {
        const mark = marks[s.id]
        const tooLow = mark !== undefined && mark < s.min
        return (
          <div className="subject" key={s.id}>
            <label htmlFor={`mark-${s.id}`}>{t(s.id)}</label>
            <input
              id={`mark-${s.id}`} type="number" inputMode="numeric" min={0} max={s.max} value={mark ?? ''}
              aria-invalid={tooLow} onChange={(e) => update(s, e.target.value)}
            />
            <span>{t('outOf', { n: s.max })}</span>
            {tooLow && <p className="warn" role="alert">{t('subjectTooLow', { n: s.min })}</p>}
          </div>
        )
      })}
    </details>
  )
}
