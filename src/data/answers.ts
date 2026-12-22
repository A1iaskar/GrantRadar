import type { Localized } from '../lib/types.ts'

export interface Answer { q: Localized; a: Localized; source?: string }

const MED = 'https://www.zakon.kz/pravo/6538558-priem-na-obuchenie-v-meditsinskie-vuzy-utverzhdeny-pravila.html'
const RULES = 'https://www.zakon.kz/pravo/6524008-skolko-nuzhno-nabrat-ballov-dlya-postupleniya-v-vuzy-vneseny-izmeneniya.html'
const ENT = 'https://tengrinews.kz/newseducation/ent-2027-registratsiya-skolko-stoit-kakie-ballyi-nujnyi-615662/'
const WORK = 'https://tengrinews.kz/tengri-education/vyipusknikov-trebuyut-vernut-dengi-nujno-znat-otrabotke-597211/'
const STIPEND = 'https://tengrinews.kz/newseducation/stipendii-kazahstane-2027-godu-skolko-budut-poluchat-609006/'
const TRANSFER = 'https://tengrinews.kz/newseducation/teryaetsya-li-grant-pri-perevode-iz-vuza-v-vuz-v-kazahstane-561262/'
const APPLY = 'https://www.zakon.kz/obshestvo/6521707-v-kazakhstane-obyavili-sroki-priema-zayavleniy-na-obrazovatelnye-granty.html'
const VACANT = 'https://astanait.edu.kz/ru/student-grants'

// Checked on 22 December 2026.
export const ANSWERS: Answer[] = [
  {
    q: { ru: 'Сколько баллов нужно, чтобы вообще подать документы?', kk: 'Құжат тапсыру үшін қанша балл керек?', en: 'What score do I need to apply at all?' },
    a: {
      ru: '50 для большинства вузов, 65 для национальных (кроме сельского хозяйства и ветеринарии: там 50), 75 для педагогики и права. С 23 ноября 2026 года для медицины и стоматологии нужно 90, для педиатрии, фармации, сестринского и медико-профилактического дела и общественного здоровья — 80. Это касается и платного обучения.',
      kk: 'Көп ЖОО үшін 50, ұлттық ЖОО үшін 65 (ауыл шаруашылығы мен ветеринарияда 50), педагогика мен құқыққа 75. 2026 жылғы 23 қарашадан бастап медицина мен стоматологияға 90, педиатрия, фармация, мейіргер ісі, медициналық-профилактикалық іс және қоғамдық денсаулыққа 80 керек. Бұл ақылы оқуға да қатысты.',
      en: '50 for most universities, 65 for national ones (except agriculture and veterinary, 50), 75 for teaching and law. Since 23 November 2026 medicine and dentistry need 90; paediatrics, pharmacy, nursing, preventive medicine and public health need 80. This applies to paid places too.',
    },
    source: MED,
  },
  {
    q: { ru: 'Сумма высокая, но один предмет завален. Что будет?', kk: 'Жалпы балл жоғары, бірақ бір пәннен төмен. Не болады?', en: 'My total is high but I failed one subject. What happens?' },
    a: {
      ru: 'Результат не примут. По истории Казахстана и каждому профильному предмету нужно минимум 5 баллов, по математической грамотности и грамотности чтения — минимум 3.',
      kk: 'Нәтиже қабылданбайды. Қазақстан тарихы мен әр бейіндік пәннен кемінде 5 балл, математикалық сауаттылық пен оқу сауаттылығынан кемінде 3 балл керек.',
      en: 'The result is not accepted. You need at least 5 points in History of Kazakhstan and in each profile subject, and at least 3 in mathematical and in reading literacy.',
    },
    source: RULES,
  },
  {
    q: { ru: 'Чем порог отличается от проходного балла?', kk: 'Шекті балл мен өту балының айырмашылығы неде?', en: 'What is the difference between the threshold and the winning score?' },
    a: {
      ru: 'Порог — это минимум, чтобы допустили к конкурсу, он известен заранее. Проходной балл складывается по итогам конкурса: это самый низкий балл среди тех, кто получил грант. Он каждый год свой.',
      kk: 'Шекті балл — конкурсқа жіберілетін ең төменгі балл, ол алдын ала белгілі. Өту балы конкурс нәтижесінде шығады: грант алғандардың ішіндегі ең төменгі балл. Ол жыл сайын өзгереді.',
      en: 'The threshold is the minimum to be let into the contest and is known in advance. The winning score comes out of the contest itself: it is the lowest score among those who got a grant, and it changes every year.',
    },
    source: ENT,
  },
  {
    q: { ru: 'С каким ЕНТ можно получить грант?', kk: 'Қай ҰБТ-мен грант алуға болады?', en: 'Which ENT session counts for a grant?' },
    a: {
      ru: 'С основным, с 10 мая по 10 июля. Январское и мартовское подходят только для платного обучения.',
      kk: 'Негізгісімен: 10 мамыр – 10 шілде. Қаңтар мен наурыздағысы тек ақылы оқуға жарайды.',
      en: 'The main one, 10 May to 10 July. The January and March sessions are valid for paid places only.',
    },
    source: ENT,
  },
  {
    q: { ru: 'Сколько вариантов можно указать в заявлении на грант?', kk: 'Грантқа өтініште қанша нұсқа көрсетуге болады?', en: 'How many choices can I list in a grant application?' },
    a: {
      ru: 'До четырёх групп образовательных программ, если для них подходят твои профильные предметы. В 2025 и 2026 годах заявления принимали с 13 по 20 июля.',
      kk: 'Бейіндік пәндерің сәйкес келсе, төрт білім беру бағдарламалары тобына дейін. 2025 және 2026 жылдары өтініштер 13–20 шілдеде қабылданды.',
      en: 'Up to four programme groups, as long as your profile subjects match. In 2025 and 2026 applications were taken from 13 to 20 July.',
    },
    source: APPLY,
  },
  {
    q: { ru: 'Может ли вуз не взять меня, если балл выше порога?', kk: 'Балым шектен жоғары болса да, ЖОО алмауы мүмкін бе?', en: 'Can a university turn me down even if I am above the threshold?' },
    a: {
      ru: 'Да. С 1 сентября 2026 года вуз может ввести свой проходной балл или дополнительный экзамен. Проверь условия на сайте вуза до подачи. А минимум гранта у популярных вузов и так выше: на IT в КБТУ нужно было 110, по стране — 100.',
      kk: 'Иә. 2026 жылғы 1 қыркүйектен бастап ЖОО өз өту балын немесе қосымша емтихан енгізе алады. Тапсырмас бұрын ЖОО сайтынан шарттарын тексер. Танымал ЖОО-ларда гранттың ең төменгі балы онсыз да жоғары: IT бойынша ҚБТУ-да 110, ел бойынша 100 болды.',
      en: 'Yes. Since 1 September 2026 a university can set its own passing score or an extra exam. Check its conditions before you apply. Popular universities also have higher grant minimums anyway: IT at KBTU took 110, against 100 nationwide.',
    },
    source: RULES,
  },
  {
    q: { ru: 'Можно ли перейти с платного на грант?', kk: 'Ақылыдан грантқа ауысуға бола ма?', en: 'Can I move from paid tuition to a grant?' },
    a: {
      ru: 'Да, если в твоей группе программ освободился грант. Конкурс проходит в зимние и летние каникулы и идёт по среднему GPA. Подробный план — в разделе «С платного на грант».',
      kk: 'Иә, бағдарлама тобыңда грант босаса. Конкурс қысқы және жазғы каникулда орташа GPA бойынша өтеді. Толық жоспар «Ақылыдан грантқа» бөлімінде.',
      en: 'Yes, if a grant has been vacated in your programme group. The contest runs in the winter and summer breaks and is decided by average GPA. The full plan is under “Paid to grant”.',
    },
    source: VACANT,
  },
  {
    q: { ru: 'Сохранится ли грант, если перевестись в другой вуз?', kk: 'Басқа ЖОО-ға ауыссам, грант сақтала ма?', en: 'Do I keep my grant if I transfer?' },
    a: {
      ru: 'Обычно да. Исключения: гранты, выделенные под конкретный вуз, и педагогические по квоте — с ними переводят только на платное. При переводе в национальный вуз нужно доплатить разницу в стоимости гранта.',
      kk: 'Әдетте иә. Ерекшелік: нақты ЖОО-ға бөлінген және квотамен берілген педагогикалық гранттар — олармен тек ақылы бөлімге ауыстырады. Ұлттық ЖОО-ға ауысқанда грант құнының айырмасын төлеу керек.',
      en: 'Usually yes. The exceptions are grants tied to one university and teaching grants under a quota: with those you can only transfer to a paid place. Moving to a national university means paying the difference in grant value.',
    },
    source: TRANSFER,
  },
  {
    q: { ru: 'Нужно ли отрабатывать грант?', kk: 'Грантты өтеу керек пе?', en: 'Do I have to work after a grant?' },
    a: {
      ru: 'Да, три года в Казахстане. Подойдёт и частная компания. Педагоги и медики работают в своей сфере, выпускники по сельской квоте этих направлений — в селе. Кто не отработал, возвращает деньги за обучение.',
      kk: 'Иә, Қазақстанда үш жыл. Жеке компания да жарайды. Педагогтер мен медиктер өз саласында, ал ауыл квотасымен оқығандары ауылда жұмыс істейді. Өтемегендер оқу ақысын қайтарады.',
      en: 'Yes, three years in Kazakhstan. A private company counts. Teachers and medics work in their own field, and those on the rural quota work in a village. Anyone who doesn’t has to pay the tuition back.',
    },
    source: WORK,
  },
  {
    q: { ru: 'Какая стипендия на гранте?', kk: 'Грантта шәкіртақы қанша?', en: 'How much is the stipend?' },
    a: {
      ru: '52 372 ₸ в месяц для бакалавриата, 84 000 ₸ для педагогов по госзаказу. В 2027 году размер не меняется.',
      kk: 'Бакалавриатта айына 52 372 ₸, мемлекеттік тапсырыспен оқитын педагогтерге 84 000 ₸. 2027 жылы мөлшері өзгермейді.',
      en: '52,372 ₸ a month for bachelor students and 84,000 ₸ for future teachers on a state order. It stays the same in 2027.',
    },
    source: STIPEND,
  },
  {
    q: { ru: 'Отменят ли ЕНТ в 2027 году?', kk: '2027 жылы ҰБТ жойыла ма?', en: 'Will the ENT be scrapped in 2027?' },
    a: {
      ru: 'Нет, экзамен пройдёт как обычно: 120 заданий, 4 часа, максимум 140 баллов. Новый тест AIT запустят только пробно и по желанию.',
      kk: 'Жоқ, емтихан әдеттегідей өтеді: 120 тапсырма, 4 сағат, ең жоғары балл 140. Жаңа AIT тесті тек сынақ ретінде және қалауымен болады.',
      en: 'No, it runs as usual: 120 tasks, 4 hours, 140 points at most. A new test called AIT will only be piloted, and only for volunteers.',
    },
    source: ENT,
  },
]
