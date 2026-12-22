import { useApp } from '../context.ts'
import { formatMoney, REGIONS, shortMoney } from '../i18n.ts'
import type { Program } from '../lib/types.ts'
import { pricedUnis } from './PlacePicker.tsx'

export function Cheaper({ program, than, limit = 5 }: { program: Program; than: number; limit?: number }) {
  const { t, lang } = useApp()
  const list = pricedUnis(program).filter((x) => x.price < than).slice(0, limit)
  if (!list.length) return <p className="hint">{t('cheapest')}</p>
  return (
    <>
      <ul className="cheaper">
        {list.map(({ code, uni, price }) => (
          <li key={code}>
            <span><b>{uni.abbr[lang]}</b><small>{REGIONS[uni.region]?.[lang]}</small></span>
            <span className="bar"><i style={{ width: `${(price / than) * 100}%` }} /></span>
            <span className="figures"><b>{formatMoney(price)}</b><small>{t('saves', { n: shortMoney(than - price, lang) })}</small></span>
          </li>
        ))}
      </ul>
      <p className="hint">{t('cheaperNote')}</p>
    </>
  )
}
