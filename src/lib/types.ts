export type Lang = 'kk' | 'ru' | 'en'
export type Localized = Record<Lang, string>

export interface YearRecord {
  year: number
  grants: number | null
  /** Lowest score that won a grant in the open competition. */
  general: number | null
  /** Lowest score that won under the rural quota. */
  rural: number | null
}

/** [university code, general minimum, rural minimum, grants, taken from a separate list] */
export type UniRow = [string, number | null, number | null, number, 0 | 1]

export interface Program {
  code: string
  name: Localized
  /** Study field (6B0xx) used to look up tuition. */
  field: string
  pairs: string[]
  grants: number
  /** The whole programme is awarded through a separate state order, not the open competition. */
  separateList: boolean
  history: YearRecord[]
  unis: UniRow[]
}

export interface University {
  abbr: Localized
  name: Localized
  region: string
  national: boolean
  /** Study field -> [lowest, highest] yearly tuition in tenge. */
  tuition: Record<string, [number, number]> | null
}

export interface GrantData {
  year: number
  programs: Program[]
  unis: Record<string, University>
}
