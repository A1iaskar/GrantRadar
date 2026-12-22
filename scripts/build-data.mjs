// Builds src/data/grants.json from public pages.
//
//   grantkz.com    aggregated minimum scores from the official grant-holder lists
//                  (statistics only: we never read or store anyone's name or ID)
//   univision.kz   published tuition fees per degree programme
//
// Pages are cached in .cache/ so a re-run does not hit the sites again.
// Delete .cache/ to refresh everything:  rm -r .cache && npm run data
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname } from 'node:path'

const PAUSE_MS = 300
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

async function load(url, cachePath) {
  if (existsSync(cachePath)) return readFileSync(cachePath, 'utf8')
  const response = await fetch(url, { headers: { 'user-agent': 'data-build script (student project)' } })
  if (!response.ok) throw new Error(`${url} answered ${response.status}`)
  const text = await response.text()
  mkdirSync(dirname(cachePath), { recursive: true })
  writeFileSync(cachePath, text)
  await sleep(PAUSE_MS)
  return text
}

const toNumber = (cell) => (/\d/.test(cell) ? Number(cell.replace(/\D/g, '')) : null)
const stripTags = (html) => html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()

/** Which 6B0xx study fields a grant group (GOP) belongs to; used to look up tuition. */
const FIELD_OF = {
  '6B011': ['B001'], '6B012': ['B002'], '6B013': ['B003'], '6B014': ['B004', 'B005', 'B006', 'B007'],
  '6B015': ['B009', 'B010', 'B011', 'B012', 'B013', 'B014'], '6B016': ['B015'], '6B017': ['B016', 'B017', 'B018'],
  '6B018': ['B008', 'B019'], '6B019': ['B020'],
  '6B021': ['B021', 'B023', 'B027', 'B028', 'B029', 'B030', 'B031'],
  '6B022': ['B032', 'B033', 'B034', 'B035', 'B134', 'B135', 'B234'], '6B023': ['B036', 'B037'],
  '6B031': ['B038', 'B039', 'B040', 'B041', 'B140'], '6B032': ['B042', 'B043', 'B142'],
  '6B041': ['B044', 'B045', 'B046', 'B047', 'B048', 'B145'], '6B042': ['B049'],
  '6B051': ['B050'], '6B052': ['B051', 'B052'], '6B053': ['B053', 'B054'], '6B054': ['B055', 'B056', 'B157'],
  '6B061': ['B057'], '6B062': ['B059'], '6B063': ['B058', 'B158'],
  '6B071': ['B060', 'B061', 'B062', 'B063', 'B064', 'B065', 'B066', 'B067', 'B161', 'B162', 'B167', 'B265'],
  '6B072': ['B068', 'B069', 'B070', 'B071', 'B072', 'B171', 'B172'],
  '6B073': ['B073', 'B074', 'B075', 'B126', 'B165', 'B166', 'B176'], '6B075': ['B076'],
  '6B081': ['B077'], '6B082': ['B078'], '6B083': ['B079'], '6B084': ['B080'], '6B086': ['B082', 'B173'],
  '6B087': ['B183'], '6B091': ['B083'], '6B101': ['B084', 'B085', 'BM086', 'BM088', 'BM089'],
  '6B111': ['B091', 'B092', 'B093', 'B098'], '6B112': ['B094'], '6B113': ['B095'], '6B114': ['B090'],
}
const fieldByProgram = Object.fromEntries(
  Object.entries(FIELD_OF).flatMap(([field, codes]) => codes.map((code) => [code, field])),
)

/** Yearly minimum scores. A trailing * on the site means "taken from a separate list". */
function parseHistory(html) {
  const row = /<tr><td><a href="\/ru\/(20\d\d)\/">\d+<\/a><\/td><td class="n">([^<]*)<\/td><td class="n">([^<]*)<\/td><td class="n">([^<]*)/g
  return [...html.matchAll(row)]
    .map(([, year, grants, general, rural]) => ({
      year: Number(year), grants: toNumber(grants), general: toNumber(general), rural: toNumber(rural),
    }))
    .sort((a, b) => a.year - b.year)
}

/** { '6B061': [min, max] } in tenge per year, bachelor programmes only. */
function parseTuition(html) {
  const ranges = {}
  for (const [, row] of html.matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/g)) {
    const match = stripTags(row).match(/^(6B\d{3})\d*.*?(\d[\d\s\u00a0]{4,})\s*тенге/)
    if (!match) continue
    // The last number before "тенге" is the price; names never contain 5+ digits.
    const price = Number(match[2].replace(/\D/g, ''))
    if (price < 200_000 || price > 10_000_000) continue
    const range = (ranges[match[1]] ??= [price, price])
    range[0] = Math.min(range[0], price)
    range[1] = Math.max(range[1], price)
  }
  return ranges
}

const english = JSON.parse(readFileSync(new URL('names.en.json', import.meta.url), 'utf8'))
const calc = JSON.parse(await load('https://grantkz.com/assets/calc.json', '.cache/grantkz/calc.json'))

// --- tuition -------------------------------------------------------------
const sitemap = await load('https://univision.kz/sitemap/univ.xml', '.cache/univision/sitemap.xml')
const uniPages = [...new Set(sitemap.match(/https:\/\/univision\.kz\/univ\/\d+-[^/<]+\//g))]
const tuition = {}
for (const url of uniPages) {
  const slug = url.split('/').at(-2)
  const main = await load(url, `.cache/univision/m_${slug}.html`)
  const code = stripTags(main).match(/Код ВУЗа - (\d+)/)?.[1]?.padStart(3, '0')
  if (!code) continue
  const ranges = parseTuition(await load(`${url}price`, `.cache/univision/p_${slug}.html`))
  if (Object.keys(ranges).length) tuition[code] = ranges
}

// --- universities ----------------------------------------------------------
const unis = {}
for (const [code, [abbrKk, nameKk, region, , abbrRu, nameRu]] of Object.entries(calc.u)) {
  if (!english.unis[code]) continue // one placeholder record without a name
  const [abbrEn, nameEn] = english.unis[code]
  unis[code] = {
    abbr: { kk: abbrKk, ru: abbrRu, en: abbrEn },
    name: { kk: nameKk, ru: nameRu, en: nameEn },
    region,
    national: /национальн/i.test(nameRu),
    tuition: tuition[code] ?? null,
  }
}

// --- programmes --------------------------------------------------------------
const programs = []
for (const [code, record] of Object.entries(calc.s)) {
  const [nameKk, nameRu, , , separateList, grants, , , uniRows] = record
  const slug = code.toLowerCase()
  const history = parseHistory(await load(`https://grantkz.com/ru/${slug}/`, `.cache/grantkz/${slug}_.html`))
  if (!english.programs[code]) throw new Error(`No English name for ${code}`)
  if (!fieldByProgram[code]) throw new Error(`No study field for ${code}`)
  programs.push({
    code,
    name: { kk: nameKk, ru: nameRu, en: english.programs[code] },
    field: fieldByProgram[code],
    pairs: Object.keys(calc.pairs).filter((pair) => calc.pairs[pair].includes(code)),
    grants,
    separateList: Boolean(separateList),
    history,
    // [university, general minimum, rural minimum, grants, taken from a separate list]
    unis: uniRows.filter(([uni]) => unis[uni]).map(([uni, general, rural, n, alt]) => [uni, general, rural, n, alt]),
  })
}

const out = { year: Number(calc.y), programs, unis }
writeFileSync('src/data/grants.json', JSON.stringify(out))
console.log(`${programs.length} programmes, ${Object.keys(unis).length} universities, ${Object.keys(tuition).length} with tuition`)
console.log(`programme+university pairs: ${programs.reduce((sum, p) => sum + p.unis.length, 0)}`)
