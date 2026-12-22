import type { Localized } from './types.ts'

/** official: announced for this year. rule: follows from the rules in force, exact days may shift. */
export type DateStatus = 'official' | 'rule'

export interface KeyDate {
  id: string
  /** Local dates, YYYY-MM-DD. `end` is included. */
  start: string
  end: string
  status: DateStatus
  forWhom: 'applicant' | 'student' | 'both'
  title: Localized
  note: Localized
  source: string
}

export const KEY_DATES: KeyDate[] = [
  {
    id: 'jan-reg', start: '2026-12-20', end: '2026-12-30', status: 'official', forWhom: 'both',
    title: { ru: 'Регистрация на январское ЕНТ', kk: 'Қаңтардағы ҰБТ-ға тіркелу', en: 'Register for the January ENT' },
    note: {
      ru: 'До 18:00 30 декабря на app.testcenter.kz или в приложении UTO. Стоит 5 640 ₸. Подходит только для платного обучения, гранта по нему не дают.',
      kk: '30 желтоқсан сағат 18:00-ге дейін app.testcenter.kz сайтында немесе UTO қосымшасында. Құны 5 640 ₸. Тек ақылы оқуға жарайды, грантқа қатыспайды.',
      en: 'Until 18:00 on 30 December at app.testcenter.kz or in the UTO app. Costs 5,640 ₸. Valid for paid places only, not for grants.',
    },
    source: 'https://tengrinews.kz/newseducation/ent-2027-registratsiya-skolko-stoit-kakie-ballyi-nujnyi-615662/',
  },
  {
    id: 'jan-ent', start: '2027-01-10', end: '2027-02-10', status: 'official', forWhom: 'both',
    title: { ru: 'Январское ЕНТ', kk: 'Қаңтардағы ҰБТ', en: 'January ENT' },
    note: {
      ru: 'Хорошая репетиция перед основным: тот же формат, 120 заданий за 4 часа.',
      kk: 'Негізгі ҰБТ алдындағы жақсы дайындық: форматы бірдей, 4 сағатта 120 тапсырма.',
      en: 'A good rehearsal for the main exam: same format, 120 tasks in 4 hours.',
    },
    source: 'https://www.inform.kz/ru/priem-zayavleniy-nayanvarskoe-ent-startuet-20dekabrya-51c6b94f',
  },
  {
    id: 'vacant-winter', start: '2027-01-05', end: '2027-01-25', status: 'rule', forWhom: 'student',
    title: { ru: 'Зимний конкурс на вакантные гранты', kk: 'Бос гранттарға қысқы конкурс', en: 'Winter contest for vacated grants' },
    note: {
      ru: 'До 25 января вуз отправляет списки в министерство, поэтому заявления закрывает раньше, часто к середине января. Точный день узнай в своём вузе сейчас.',
      kk: 'ЖОО тізімдерді 25 қаңтарға дейін министрлікке жібереді, сондықтан өтінішті ертерек, көбіне қаңтардың ортасына дейін қабылдайды. Нақты күнін қазір өз ЖОО-ңнан біл.',
      en: 'Universities send their lists to the ministry by 25 January, so they stop taking applications earlier, often by mid-January. Ask yours for the exact day now.',
    },
    source: 'https://astanait.edu.kz/ru/student-grants',
  },
  {
    id: 'mar-ent', start: '2027-03-01', end: '2027-04-06', status: 'rule', forWhom: 'applicant',
    title: { ru: 'Мартовское ЕНТ', kk: 'Наурыздағы ҰБТ', en: 'March ENT' },
    note: {
      ru: 'Тоже только для платного обучения. Дни регистрации центр тестирования объявит отдельно.',
      kk: 'Бұл да тек ақылы оқуға арналған. Тіркелу күндерін тестілеу орталығы бөлек жариялайды.',
      en: 'Also for paid places only. The testing centre will announce registration days separately.',
    },
    source: 'https://tengrinews.kz/newseducation/ent-2027-registratsiya-skolko-stoit-kakie-ballyi-nujnyi-615662/',
  },
  {
    id: 'main-ent', start: '2027-05-10', end: '2027-07-10', status: 'rule', forWhom: 'applicant',
    title: { ru: 'Основное ЕНТ', kk: 'Негізгі ҰБТ', en: 'Main ENT' },
    note: {
      ru: 'Именно этот результат даёт право на грант. В 2026 году его можно было сдать дважды, засчитывали лучший балл.',
      kk: 'Грантқа дәл осы нәтиже құқық береді. 2026 жылы екі рет тапсыруға болатын, жоғары балы есептелді.',
      en: 'This is the result that counts for a grant. In 2026 you could sit it twice and the better score was used.',
    },
    source: 'https://tengrinews.kz/newseducation/ent-2027-registratsiya-skolko-stoit-kakie-ballyi-nujnyi-615662/',
  },
  {
    id: 'apply', start: '2027-07-13', end: '2027-07-20', status: 'rule', forWhom: 'applicant',
    title: { ru: 'Заявление на грант', kk: 'Грантқа өтініш беру', en: 'Apply for a grant' },
    note: {
      ru: 'Через eGov или приёмную комиссию вуза. Подготовь четыре варианта заранее: на всё восемь дней.',
      kk: 'eGov арқылы немесе ЖОО қабылдау комиссиясында. Төрт нұсқаны алдын ала дайында: небәрі сегіз күн беріледі.',
      en: 'Through eGov or a university admissions office. Have your four choices ready: the window is only eight days.',
    },
    source: 'https://www.zakon.kz/obshestvo/6521707-v-kazakhstane-obyavili-sroki-priema-zayavleniy-na-obrazovatelnye-granty.html',
  },
  {
    id: 'vacant-summer', start: '2027-07-01', end: '2027-08-05', status: 'rule', forWhom: 'student',
    title: { ru: 'Летний конкурс на вакантные гранты', kk: 'Бос гранттарға жазғы конкурс', en: 'Summer contest for vacated grants' },
    note: {
      ru: 'До 5 августа списки уходят в министерство. Astana IT University в 2026 году принимал заявления до 25 июля.',
      kk: '5 тамызға дейін тізімдер министрлікке жіберіледі. Astana IT University 2026 жылы өтінішті 25 шілдеге дейін қабылдады.',
      en: 'Lists go to the ministry by 5 August. In 2026 Astana IT University took applications until 25 July.',
    },
    source: 'https://astanait.edu.kz/ru/student-grants',
  },
  {
    id: 'aug-ent', start: '2027-08-10', end: '2027-08-20', status: 'rule', forWhom: 'applicant',
    title: { ru: 'Августовское ЕНТ', kk: 'Тамыздағы ҰБТ', en: 'August ENT' },
    note: {
      ru: 'Последний шанс поступить в этом году, на платное обучение.',
      kk: 'Биыл ақылы бөлімге түсудің соңғы мүмкіндігі.',
      en: 'The last chance to get in this year, for paid places.',
    },
    source: 'https://tengrinews.kz/newseducation/ent-2027-registratsiya-skolko-stoit-kakie-ballyi-nujnyi-615662/',
  },
]

const DAY = 86_400_000
/** Midnight local time; `new Date('2027-01-10')` would be parsed as UTC. */
export function parseLocal(date: string): Date {
  const [y, m, d] = date.split('-').map(Number)
  return new Date(y, m - 1, d)
}

export type Phase = { kind: 'past' } | { kind: 'now'; daysLeft: number } | { kind: 'ahead'; daysUntil: number }

export function daysTo(date: string, now: Date): number {
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime()
  return Math.round((parseLocal(date).getTime() - today) / DAY)
}

export function phaseOf(item: Pick<KeyDate, 'start' | 'end'>, now: Date): Phase {
  const days = (date: string) => daysTo(date, now)
  if (days(item.end) < 0) return { kind: 'past' }
  if (days(item.start) <= 0) return { kind: 'now', daysLeft: days(item.end) }
  return { kind: 'ahead', daysUntil: days(item.start) }
}

const compact = (date: string) => date.replaceAll('-', '')
/** Calendar formats treat the end date as excluded, so it has to be the next day. */
function dayAfter(date: string): string {
  const next = parseLocal(date)
  next.setDate(next.getDate() + 1)
  return [next.getFullYear(), next.getMonth() + 1, next.getDate()].map((n) => String(n).padStart(2, '0')).join('')
}

export function googleCalendarUrl(item: KeyDate, lang: keyof Localized): string {
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: item.title[lang],
    dates: `${compact(item.start)}/${dayAfter(item.end)}`,
    details: `${item.note[lang]}\n${item.source}`,
  })
  return `https://calendar.google.com/calendar/render?${params}`
}

const escapeIcs = (text: string) => text.replace(/[\\;,]/g, (c) => `\\${c}`).replace(/\n/g, '\\n')

export function toIcs(items: KeyDate[], lang: keyof Localized): string {
  const events = items.flatMap((item) => [
    'BEGIN:VEVENT',
    `UID:${item.id}-2027@grantradar`,
    'DTSTAMP:20261222T000000Z',
    `DTSTART;VALUE=DATE:${compact(item.start)}`,
    `DTEND;VALUE=DATE:${dayAfter(item.end)}`,
    `SUMMARY:${escapeIcs(item.title[lang])}`,
    `DESCRIPTION:${escapeIcs(`${item.note[lang]}\n${item.source}`)}`,
    'BEGIN:VALARM', 'ACTION:DISPLAY', 'TRIGGER:-P3D', `DESCRIPTION:${escapeIcs(item.title[lang])}`, 'END:VALARM',
    'END:VEVENT',
  ])
  return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//GrantRadar//EN', ...events, 'END:VCALENDAR'].join('\r\n')
}
