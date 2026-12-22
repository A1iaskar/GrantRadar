import { useApp } from '../context.ts'
import { formatRange, type TextKey } from '../i18n.ts'
import { googleCalendarUrl, KEY_DATES, phaseOf, toIcs, type KeyDate, type Phase } from '../lib/dates.ts'

const AUDIENCE: Record<KeyDate['forWhom'], TextKey> = { applicant: 'forApplicant', student: 'forStudent', both: 'forBoth' }
// The one-file build is meant for previews in sandboxed frames, where downloads are blocked.
const CAN_DOWNLOAD = import.meta.env.MODE !== 'single'

export function DatesView() {
  const { t, lang } = useApp()
  const now = new Date()
  const items = KEY_DATES.map((item) => ({ item, phase: phaseOf(item, now) }))
    .sort((a, b) => Number(a.phase.kind === 'past') - Number(b.phase.kind === 'past') || a.item.start.localeCompare(b.item.start))

  const when = (phase: Phase) =>
    phase.kind === 'past' ? t('past')
    : phase.kind === 'ahead' ? t('inDays', { n: phase.daysUntil })
    : phase.daysLeft === 0 ? t('lastDay') : t('nowLeft', { n: phase.daysLeft })

  function download() {
    const url = URL.createObjectURL(new Blob([toIcs(KEY_DATES, lang)], { type: 'text/calendar' }))
    const link = Object.assign(document.createElement('a'), { href: url, download: 'grantradar-2027.ics' })
    link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <section className="page">
      <h1>{t('datesTitle')}</h1>
      <p className="lead">{t('datesLead')}</p>
      {CAN_DOWNLOAD && <div className="actions"><button type="button" className="main" onClick={download}>{t('allToCalendar')}</button></div>}
      <ol className="dates">
        {items.map(({ item, phase }) => (
          <li key={item.id} className={phase.kind}>
            <div className="date-when">
              <b>{formatRange(item.start, item.end, lang)}</b>
              <span>{when(phase)}</span>
            </div>
            <div>
              <h2>{item.title[lang]}</h2>
              <p>{item.note[lang]}</p>
              <p className="hint">
                <span>{t(AUDIENCE[item.forWhom])}. {t(item.status === 'official' ? 'official' : 'byRule')}.</span>{' '}
                <a href={item.source} target="_blank" rel="noreferrer">{t('source')}</a>
                {phase.kind !== 'past' && <> <a href={googleCalendarUrl(item, lang)} target="_blank" rel="noreferrer">{t('toCalendar')}</a></>}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
