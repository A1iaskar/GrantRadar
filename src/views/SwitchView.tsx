import { useState } from 'react'
import { useApp } from '../context.ts'
import { letterText } from '../data/letter.ts'
import { formatDay, shortMoney, type TextKey } from '../i18n.ts'
import { daysTo, KEY_DATES, phaseOf } from '../lib/dates.ts'
import { CopyButton, NumberField } from '../ui/bits.tsx'
import { Cheaper } from '../ui/Cheaper.tsx'
import { programOf, ProgramSelect } from '../ui/PlacePicker.tsx'

const CHECKS: TextKey[] = ['check1', 'check2', 'check3', 'check4', 'check5', 'check6']
const COURSE_YEARS = 4

export function SwitchView() {
  const { t, lang, go } = useApp()
  const [course, setCourse] = useState(1)
  const [paying, setPaying] = useState(1_200_000)
  const [gpa, setGpa] = useState('')
  const [programCode, setProgramCode] = useState('B057')
  const [done, setDone] = useState<TextKey[]>([])

  const now = new Date()
  const contest = KEY_DATES
    .filter((d) => d.id.startsWith('vacant') && phaseOf(d, now).kind !== 'past')
    .sort((a, b) => a.start.localeCompare(b.start))[0]
  const phase = contest && phaseOf(contest, now)
  // Winter winners stop paying half a year earlier than summer ones.
  const yearsLeft = Math.max(0, COURSE_YEARS - course + (contest?.id === 'vacant-winter' ? 0.5 : 0))
  const saving = yearsLeft * paying

  return (
    <section className="page">
      <h1>{t('switchTitle')}</h1>
      <p className="lead">{t('switchLead')}</p>
      <form className="sheet inline" onSubmit={(e) => e.preventDefault()}>
        <label className="field" htmlFor="course">
          <span>{t('course')}</span>
          <select id="course" value={course} onChange={(e) => setCourse(Number(e.target.value))}>
            {[1, 2, 3, 4].map((n) => <option key={n} value={n}>{n}</option>)}
          </select>
        </label>
        <NumberField id="paying" label={t('payingNow')} value={paying} step={10_000} onChange={setPaying} />
        <ProgramSelect id="switch-program" label={t('pickProgram')} value={programCode} onChange={setProgramCode} />
      </form>

      <article className="way first">
        <div>
          <h2>{t('wayVacant')}</h2>
          {phase && contest && (
            <p className="deadline">
              {phase.kind === 'ahead' ? t('deadlineAhead', { n: daysTo(contest.end, now) }) : phase.kind === 'now' ? t('deadlineNow', { n: phase.daysLeft }) : ''}
              <small>{contest.note[lang]}</small>
            </p>
          )}
          <p>{t('wayVacantText')}</p>
          <h3>{t('checklist')}</h3>
          <ul className="checks">
            {CHECKS.map((key) => (
              <li key={key}>
                <label className="check" htmlFor={key}>
                  <input
                    id={key} type="checkbox" checked={done.includes(key)}
                    onChange={() => setDone(done.includes(key) ? done.filter((k) => k !== key) : [...done, key])}
                  />
                  <span>{t(key)}</span>
                </label>
              </li>
            ))}
          </ul>
        </div>
        <div className="worth">
          <strong>{t('save', { n: shortMoney(saving, lang) })}</strong>
          <p>{t('saveNote', { n: String(yearsLeft).replace('.', lang === 'en' ? '.' : ',') })}</p>
        </div>
        <Letter course={course} gpa={gpa} setGpa={setGpa} />
      </article>

      <article className="way">
        <h2>{t('wayTransfer')}</h2>
        <p>{t('wayTransferText')}</p>
        <Cheaper program={programOf(programCode)} than={paying} />
        <p className="hint">{t('loseGrant')}</p>
      </article>

      <article className="way">
        <h2>{t('wayResit')}</h2>
        <p>{t('wayResitText')}</p>
        <p><b>{t('resitWorth', { pay: shortMoney(Math.max(0, COURSE_YEARS - course) * paying, lang), n: course })}</b></p>
        <button type="button" className="main" onClick={() => go('find')}>{t('seeChances')}</button>
      </article>
    </section>
  )
}

function Letter({ course, gpa, setGpa }: { course: number; gpa: string; setGpa: (gpa: string) => void }) {
  const { t, lang } = useApp()
  const [letterLang, setLetterLang] = useState<'ru' | 'kk'>(lang === 'kk' ? 'kk' : 'ru')
  const [fields, setFields] = useState({ uni: '', rector: '', name: '', program: '' })
  const today = new Date()
  const text = letterText(letterLang, { ...fields, course, gpa }, `${formatDay(today, letterLang)} ${today.getFullYear()}`)

  const inputs = [
    ['uni', 'letterUni'], ['rector', 'letterRector'], ['name', 'letterName'], ['program', 'letterProgram'],
  ] as const
  return (
    <details className="letter">
      <summary>{t('letterTitle')}</summary>
      <p className="hint">{t('letterNote')}</p>
      <div className="split even">
        <div>
          <label className="field" htmlFor="letter-lang">
            <span>{t('letterLang')}</span>
            <select id="letter-lang" value={letterLang} onChange={(e) => setLetterLang(e.target.value as 'ru' | 'kk')}>
              <option value="ru">Русский</option>
              <option value="kk">Қазақша</option>
            </select>
          </label>
          {inputs.map(([key, label]) => (
            <label className="field" key={key} htmlFor={`letter-${key}`}>
              <span>{t(label)}</span>
              <input id={`letter-${key}`} value={fields[key]} autoComplete="off" onChange={(e) => setFields({ ...fields, [key]: e.target.value })} />
            </label>
          ))}
          <label className="field" htmlFor="letter-gpa">
            <span>{t('gpa')}</span>
            <input id="letter-gpa" value={gpa} inputMode="decimal" placeholder="3.40" onChange={(e) => setGpa(e.target.value)} />
          </label>
        </div>
        <div>
          <pre lang={letterLang}>{text}</pre>
          <CopyButton label={t('copyLetter')} text={() => text} />
        </div>
      </div>
    </details>
  )
}
