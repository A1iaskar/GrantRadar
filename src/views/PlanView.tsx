import { useMemo } from 'react'
import { cases, data, programByCode, useApp } from '../context.ts'
import { REGIONS, shortMoney, type TextKey } from '../i18n.ts'
import { evaluateProgram, findOptions, type Option } from '../lib/options.ts'
import { sameChoice, suggestPlan, toChoice, verdict, type Verdict } from '../lib/plan.ts'
import { toQuery } from '../state.ts'
import { Chance, CopyButton, Strip } from '../ui/bits.tsx'

const VERDICT_TEXT: Record<Exclude<Verdict, 'empty'>, TextKey> = {
  solid: 'verdictSolid', fair: 'verdictFair', risky: 'verdictRisky',
}

export function PlanView() {
  const { t, lang, profile, plan, setPlan, setCosting, go } = useApp()

  const options = useMemo(() => plan.flatMap((choice) => {
    const program = programByCode.get(choice.program)
    const option = program && evaluateProgram(program, profile, data, cases)?.options.find((o) => o.uniCode === choice.uni)
    return option ? [option] : []
  }), [plan, profile])
  const suggestion = useMemo(() => suggestPlan(findOptions(profile, data, cases)), [profile])

  const judged = verdict(options)
  const sameProgram = options.length > 1 && new Set(options.map((o) => o.program.code)).size === 1
  const remove = (o: Option) => setPlan(plan.filter((c) => !sameChoice(c, toChoice(o))))
  const moveUp = (i: number) => setPlan(plan.with(i - 1, plan[i]).with(i, plan[i - 1]))

  const link = () => `${location.origin}${location.pathname}?${toQuery({ lang, profile, plan })}#plan`
  const asText = () => options
    .map((o, i) => `${i + 1}. ${o.program.code} ${o.program.name[lang]}, ${o.uni.name[lang]} (${o.uniCode}): ${t('minimumIn', { year: data.year })} ${o.minimum}, ${t(o.level)}`)
    .join('\n')

  return (
    <section className="page">
      <h1>{t('planTitle')}</h1>
      <p className="lead">{t('planLead')}</p>
      <div className="actions">
        <button type="button" className="main" disabled={!suggestion.length} onClick={() => setPlan(suggestion.map(toChoice))}>
          {options.length ? t('planReplace') : t('planSuggest')}
        </button>
        <span className="hint">{t('yourScore')}: <b>{profile.score}</b></span>
      </div>
      {judged === 'empty'
        ? <p className="empty">{suggestion.length ? t('planEmpty') : t('planNoSuggest')}</p>
        : (
          <>
            <p className={`verdict ${judged}`}>{t(VERDICT_TEXT[judged])}</p>
            {sameProgram && <p className="verdict risky">{t('planSame')}</p>}
            <ol className="choices">
              {options.map((o, i) => (
                <li key={`${o.program.code}-${o.uniCode}`}>
                  <div className="choice-name">
                    <b>{o.program.name[lang]}</b>
                    <span>{o.uni.name[lang]}</span>
                    <small>{o.program.code}, {REGIONS[o.uni.region]?.[lang]}</small>
                  </div>
                  <div className="choice-strip">
                    <Strip history={o.program.history} contest={o.contest} score={profile.score} />
                    <small>{t('uni')}, {t('minimumIn', { year: data.year }).toLowerCase()}: {o.minimum}{o.separateList ? '*' : ''}</small>
                  </div>
                  <Chance probability={o.probability} level={o.level} />
                  <div className="choice-price">
                    <small>{t('ifPaid')}</small>
                    <b>{o.tuition ? shortMoney(o.tuition[0], lang) : t('noTuition')}</b>
                  </div>
                  <div className="choice-actions">
                    {i > 0 && <button type="button" className="plain" onClick={() => moveUp(i)}>{t('up')}</button>}
                    {o.tuition && <button type="button" className="plain" onClick={() => { setCosting(toChoice(o)); go('money') }}>{t('countAsPaid')}</button>}
                    <button type="button" className="plain" onClick={() => remove(o)}>{t('remove')}</button>
                  </div>
                </li>
              ))}
            </ol>
            <p className="hint">{t('planOrder')}</p>
            {options.some((o) => o.separateList) && <p className="hint">{t('separateNote')}</p>}
            <div className="actions">
              <CopyButton label={t('copyPlan')} text={asText} />
              <CopyButton label={t('copyLink')} text={link} />
            </div>
          </>
        )}
    </section>
  )
}
