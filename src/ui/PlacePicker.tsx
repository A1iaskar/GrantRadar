import { data, programByCode, useApp } from '../context.ts'
import { AREAS } from '../i18n.ts'
import { areaOf, tuitionFor } from '../lib/options.ts'
import type { Program } from '../lib/types.ts'

export function ProgramSelect({ id, label, value, onChange }: {
  id: string; label: string; value: string; onChange: (code: string) => void
}) {
  const { lang } = useApp()
  return (
    <label className="field" htmlFor={id}>
      <span>{label}</span>
      <select id={id} value={value} onChange={(e) => onChange(e.target.value)}>
        {AREAS.map((area) => (
          <optgroup key={area.id} label={area.name[lang]}>
            {data.programs.filter((p) => areaOf(p) === area.id).map((p) => (
              <option key={p.code} value={p.code}>{p.name[lang]}</option>
            ))}
          </optgroup>
        ))}
      </select>
    </label>
  )
}

/** Universities that teach a programme and publish a price, cheapest first. */
export function pricedUnis(program: Program) {
  return program.unis
    .flatMap(([code]) => {
      const range = tuitionFor(data.unis[code], program.field)
      return range ? [{ code, uni: data.unis[code], price: range[0] }] : []
    })
    .sort((a, b) => a.price - b.price)
}

export const programOf = (code: string) => programByCode.get(code) ?? data.programs[0]
