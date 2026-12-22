import { useMemo, useState } from 'react'
import { useApp } from '../context.ts'
import { formatMoney, shortMoney } from '../i18n.ts'
import { compareMoney } from '../lib/money.ts'
import { STIPEND, STIPEND_TEACHING } from '../lib/rules.ts'
import { NumberField } from '../ui/bits.tsx'
import { Cheaper } from '../ui/Cheaper.tsx'
import { pricedUnis, programOf, ProgramSelect } from '../ui/PlacePicker.tsx'

const CUSTOM = 'custom'

export function MoneyView() {
  const { t, lang, costing, plan } = useApp()
  const start = costing ?? plan[0] ?? { program: 'B057', uni: '522' }
  const [programCode, setProgramCode] = useState(start.program)
  const program = programOf(programCode)
  const places = useMemo(() => pricedUnis(program), [program])

  const [uni, setUni] = useState(places.some((p) => p.code === start.uni) ? start.uni : places[0]?.code ?? CUSTOM)
  const [tuition, setTuition] = useState(places.find((p) => p.code === uni)?.price ?? 1_000_000)
  const [years, setYears] = useState(4)
  const [growth, setGrowth] = useState(5)
  const [budget, setBudget] = useState(800_000)
  const [rate, setRate] = useState(15)
  const [loanYears, setLoanYears] = useState(5)

  function pickUni(code: string, list = places) {
    setUni(code)
    const place = list.find((p) => p.code === code)
    if (place) setTuition(place.price)
  }
  function pickProgram(code: string) {
    setProgramCode(code)
    const list = pricedUnis(programOf(code))
    // Stay at the same university when it teaches the new programme too.
    pickUni(list.some((p) => p.code === uni) ? uni : list[0]?.code ?? CUSTOM, list)
  }

  const stipend = program.field.startsWith('6B01') ? STIPEND_TEACHING : STIPEND
  const result = compareMoney({
    tuition, years, growth: growth / 100, budget, rate: rate / 100, loanYears, stipend, stipendMonths: 10,
  })
  const widest = Math.max(...result.years.map((y) => y.tuition), 1)

  return (
    <section className="page">
      <h1>{t('moneyTitle')}</h1>
      <p className="lead">{t('moneyLead')}</p>
      <div className="split">
        <form className="sheet" onSubmit={(e) => e.preventDefault()}>
          <ProgramSelect id="money-program" label={t('pickProgram')} value={programCode} onChange={pickProgram} />
          <label className="field" htmlFor="money-uni">
            <span>{t('uni')}</span>
            <select id="money-uni" value={uni} onChange={(e) => pickUni(e.target.value)}>
              {places.map((p) => <option key={p.code} value={p.code}>{p.uni.abbr[lang]}: {formatMoney(p.price)}</option>)}
              <option value={CUSTOM}>{t('custom')}</option>
            </select>
          </label>
          <NumberField id="money-tuition" label={t('tuition')} value={tuition} step={10_000} onChange={(v) => { setTuition(v); setUni(CUSTOM) }} />
          <NumberField id="money-budget" label={t('budget')} value={budget} step={10_000} onChange={setBudget} />
          <div className="pair">
            <NumberField id="money-years" label={t('years')} value={years} min={1} max={6} onChange={(v) => setYears(Math.round(v))} />
            <NumberField id="money-growth" label={t('growth')} value={growth} max={50} onChange={setGrowth} />
          </div>
          <div className="pair">
            <NumberField id="money-rate" label={t('rate')} value={rate} max={60} onChange={setRate} />
            <NumberField id="money-loan" label={t('loanYears')} value={loanYears} min={1} max={20} onChange={setLoanYears} />
          </div>
          <p className="hint">{t('moneyAssume')}</p>
        </form>

        <div className="money">
          <div className="worth">
            <h2>{t('grantWorth')}</h2>
            <strong>{shortMoney(result.grantValue, lang)}</strong>
            <p>{t('grantWorthNote', { tuition: shortMoney(result.tuitionTotal, lang), stipend: shortMoney(result.stipendTotal, lang) })}</p>
          </div>

          <h3>{t('payAll')}: {formatMoney(result.tuitionTotal)}</h3>
          <div className="years">
            {result.years.map((y) => (
              <div className="year" key={y.year}>
                <span>{t('yearN', { n: y.year })}</span>
                <span className="bar" style={{ width: `${(y.tuition / widest) * 100}%` }}>
                  <i className="family" style={{ flexGrow: y.family }} />
                  <i className="borrowed" style={{ flexGrow: y.borrowed }} />
                </span>
                <b>{formatMoney(y.tuition)}</b>
              </div>
            ))}
            <p className="keys">
              <span><i className="family" />{t('familyPays')}: {shortMoney(result.tuitionTotal - result.borrowed, lang)}</span>
              {result.borrowed > 0 && <span><i className="borrowed" />{t('youBorrow')}: {shortMoney(result.borrowed, lang)}</span>}
            </p>
          </div>
          {result.borrowed > 0
            ? (
              <p className="verdict risky">
                {t('perMonth')}: <b>{t('monthly', { n: formatMoney(result.monthlyPayment) })}</b>. {t('interestNote', { n: formatMoney(result.interest) })}
              </p>
            )
            : <p className="verdict solid">{t('noLoan')}</p>}

          <h3>{t('cheaperTitle')}</h3>
          <Cheaper program={program} than={tuition} />

          <h3>{t('grantDutyTitle')}</h3>
          <p>{t('grantDuty')}</p>
        </div>
      </div>
    </section>
  )
}
