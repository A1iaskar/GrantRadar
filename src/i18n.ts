import { parseLocal } from './lib/dates.ts'
import type { Lang, Localized } from './lib/types.ts'

export const LANGS: { id: Lang; label: string }[] = [
  { id: 'kk', label: 'Қазақша' },
  { id: 'ru', label: 'Русский' },
  { id: 'en', label: 'English' },
]

const L = (ru: string, kk: string, en: string): Localized => ({ ru, kk, en })

export const TEXT = {
  // navigation
  navFind: L('Куда пройду', 'Қайда түсемін', 'Where I get in'),
  navPlan: L('Мой план', 'Менің жоспарым', 'My plan'),
  navMoney: L('Деньги', 'Ақша', 'Money'),
  navSwitch: L('С платного на грант', 'Ақылыдан грантқа', 'Paid to grant'),
  navDates: L('Сроки', 'Мерзімдер', 'Dates'),
  navAnswers: L('Ответы', 'Жауаптар', 'Answers'),
  language: L('Язык', 'Тіл', 'Language'),

  // score form
  heroTitle: L('Закрась свой балл ЕНТ, и увидишь, где тебя ждёт грант', 'ҰБТ балыңды боя да, гранттың қайда екенін көр', 'Fill in your ENT score and see where a grant is within reach'),
  heroLead: L(
    'ЕНТ — единый экзамен для поступления в вузы Казахстана, максимум 140 баллов. Сравниваем твой балл с тем, с каким выигрывали гранты в 2021–2026 годах.',
    'Балыңды 2021–2026 жылдары грант жеңіп алғандардың балымен салыстырамыз. Ең жоғары балл — 140.',
    'The ENT is Kazakhstan’s national university entrance exam, scored out of 140. We compare your score with the ones that won state grants in 2021–2026.',
  ),
  score: L('Балл ЕНТ', 'ҰБТ балы', 'ENT score'),
  hundreds: L('Сотни', 'Жүздік', 'Hundreds'),
  tens: L('Десятки', 'Ондық', 'Tens'),
  ones: L('Единицы', 'Бірлік', 'Ones'),
  notTaken: L('Экзамен ещё впереди? Поставь балл пробного.', 'Әлі тапсырмадың ба? Сынақ балын қой.', 'Haven’t sat it yet? Use a practice score.'),
  bySubjects: L('Посчитать по предметам', 'Пәндер бойынша есептеу', 'Add up by subject'),
  history: L('История Казахстана', 'Қазақстан тарихы', 'History of Kazakhstan'),
  mathLiteracy: L('Математическая грамотность', 'Математикалық сауаттылық', 'Mathematical literacy'),
  readingLiteracy: L('Грамотность чтения', 'Оқу сауаттылығы', 'Reading literacy'),
  profile1: L('Первый профильный', 'Бірінші бейіндік пән', 'First profile subject'),
  profile2: L('Второй профильный', 'Екінші бейіндік пән', 'Second profile subject'),
  outOf: L('из {n}', '{n}-ден', 'of {n}'),
  subjectTooLow: L(
    'Нужно минимум {n}. Иначе результат не засчитают, даже если сумма высокая.',
    'Кемінде {n} керек. Әйтпесе жалпы балл жоғары болса да, нәтиже есептелмейді.',
    'You need at least {n}. Below that the result does not count, even with a high total.',
  ),
  subjects: L('Профильные предметы', 'Бейіндік пәндер', 'Profile subjects'),
  rural: L('Я из сельской школы', 'Ауыл мектебіненмін', 'I went to a rural school'),
  ruralNote: L('Участвуешь и в общем конкурсе, и по сельской квоте. Берём лучший вариант.', 'Жалпы конкурсқа да, ауыл квотасына да қатысасың. Тиімдісін аламыз.', 'You compete both openly and under the rural quota. We use the better one.'),
  areas: L('Что интересно', 'Не қызықтырады', 'Interests'),
  regions: L('Где учиться', 'Қайда оқу', 'Where to study'),
  any: L('Всё равно', 'Бәрібір', 'Any'),
  clear: L('Сбросить', 'Тазалау', 'Clear'),

  // results
  resultTitle: L('С баллом {score}', '{score} балмен', 'With a score of {score}'),
  resultCount: L('Высокий шанс на {high} из {all} направлений', '{all} бағыттың {high}-інде мүмкіндік жоғары', 'A strong chance in {high} of {all} programmes'),
  high: L('Высокий шанс', 'Мүмкіндік жоғары', 'Strong chance'),
  medium: L('Есть шанс', 'Мүмкіндік бар', 'Fair chance'),
  low: L('Рискованно', 'Тәуекел', 'Long shot'),
  none: L('Пока не хватает', 'Әзірге жетпейді', 'Out of reach for now'),
  showNone: L('Показать, где пока не хватает ({n})', 'Әзірге жетпейтіндерін көрсету ({n})', 'Show what is out of reach for now ({n})'),
  chanceAbout: L('около {n}%', 'шамамен {n}%', 'about {n}%'),
  yourScore: L('твой балл', 'сенің балың', 'your score'),
  minimumIn: L('Минимум в {year}', '{year} жылғы ең төменгі', '{year} minimum'),
  legend: L(
    'Кружок — минимальный балл, с которым выиграли грант в этом году: бледные 2021–2025, закрашенный 2026. Синяя линия — твой балл.',
    'Дөңгелек — сол жылы грант алған ең төменгі балл: бозғылттары 2021–2025, боялғаны 2026. Көк сызық — сенің балың.',
    'A circle is the lowest score that won a grant that year: pale for 2021–2025, filled for 2026. The blue line is your score.',
  ),
  grantsCount: L('{n} грантов', '{n} грант', '{n} grants'),
  unisCount: L('{n} вузов', '{n} ЖОО', '{n} universities'),
  blocked: L('Чтобы подать документы, нужно минимум {n}', 'Құжат тапсыру үшін кемінде {n} керек', 'You need at least {n} to apply'),
  needMore: L('Не хватает {n}', '{n} балл жетпейді', '{n} points short'),
  spare: L('Запас {n}', 'Артық {n}', '{n} to spare'),
  exact: L('Ровно минимум', 'Дәл ең төменгі балл', 'Exactly the minimum'),
  uni: L('Вуз', 'ЖОО', 'University'),
  minimum: L('Минимум', 'Ең төменгі', 'Minimum'),
  chance: L('Шанс', 'Мүмкіндік', 'Chance'),
  tuitionYear: L('Платно, в год', 'Ақылы, жылына', 'Tuition per year'),
  noTuition: L('нет данных', 'дерек жоқ', 'no data'),
  add: L('В план', 'Жоспарға', 'Add to plan'),
  added: L('В плане', 'Жоспарда', 'In plan'),
  planFull: L('В плане уже 4 варианта', 'Жоспарда 4 нұсқа бар', 'Your plan already has 4 choices'),
  moreUnis: L('Ещё {n}', 'Тағы {n}', '{n} more'),
  estimatedNote: L('≈ В этом вузе по такому конкурсу мало победителей, поэтому взят минимум по стране.', '≈ Бұл ЖОО-да мұндай конкурс бойынша жеңгендер аз, сондықтан ел бойынша ең төменгі балл алынды.', '≈ Few people won here in this contest, so we use the country-wide minimum.'),
  separateNote: L('* Минимум из отдельного списка: госзаказ на педагогов или заказ Минздрава. Условия уточни в вузе.', '* Ең төменгі балл бөлек тізімнен: педагогтерге мемлекеттік тапсырыс немесе Денсаулық сақтау министрлігінің тапсырысы. Шартын ЖОО-дан біл.', '* The minimum comes from a separate list (state order for teachers or the Health Ministry). Ask the university about its conditions.'),
  ruralTag: L('сельская квота', 'ауыл квотасы', 'rural quota'),
  nothing: L('По таким фильтрам ничего нет. Убери регион или интерес, и список вернётся.', 'Мұндай сүзгімен ештеңе табылмады. Өңірді немесе қызығушылықты алып таста.', 'Nothing matches these filters. Remove a region or an interest to see the list again.'),
  boostTitle: L('Что даст +5 баллов', '+5 балл не береді', 'What 5 more points would do'),
  boostSome: L('С баллом {score} высокий шанс появится ещё на {n}: {list}.', '{score} балмен тағы {n} бағытта мүмкіндік жоғары болады: {list}.', 'At {score} you would have a strong chance in {n} more: {list}.'),
  boostNone: L('С баллом {score} новых направлений с высоким шансом не добавится.', '{score} балмен мүмкіндігі жоғары жаңа бағыт қосылмайды.', 'At {score} no new programme becomes a strong chance.'),

  // plan
  planTitle: L('Четыре варианта для заявления', 'Өтінішке төрт нұсқа', 'Four choices for your application'),
  planLead: L('В заявлении на грант можно указать до четырёх групп программ. Собери их так, чтобы была и мечта, и надёжный вариант.', 'Грантқа өтініште төрт бағдарлама тобына дейін көрсетуге болады. Арман да, сенімді нұсқа да болатындай етіп жина.', 'A grant application can list up to four programme groups. Combine a dream choice with a safe one.'),
  planSuggest: L('Подобрать за меня', 'Мен үшін таңдап бер', 'Suggest a plan'),
  planReplace: L('Подобрать заново', 'Қайта таңдау', 'Suggest again'),
  planEmpty: L('Здесь пока пусто. Нажми «Подобрать за меня» или добавь варианты из списка «Куда пройду».', 'Әзірге бос. «Мен үшін таңдап бер» түймесін бас немесе «Қайда түсемін» тізімінен қос.', 'Nothing here yet. Press “Suggest a plan” or add choices from “Where I get in”.'),
  planNoSuggest: L('С этим баллом и фильтрами подобрать не из чего. Убери фильтры или смотри раздел «Деньги».', 'Бұл балл мен сүзгілерге лайық нұсқа жоқ. Сүзгіні алып таста немесе «Ақша» бөлімін қара.', 'Nothing fits this score and these filters. Remove filters, or look at “Money”.'),
  verdictSolid: L('План надёжный: есть вариант с высоким шансом.', 'Жоспар сенімді: мүмкіндігі жоғары нұсқа бар.', 'A solid plan: at least one choice is a strong chance.'),
  verdictFair: L('Неплохо, но подстраховки нет. Добавь вариант с высоким шансом.', 'Жаман емес, бірақ сақтық нұсқасы жоқ. Мүмкіндігі жоғары бағытты қос.', 'Not bad, but there is no safety net. Add a strong-chance choice.'),
  verdictRisky: L('Рискованно: можно остаться без гранта. Замени хотя бы один вариант на более доступный.', 'Тәуекелді: грантсыз қалуың мүмкін. Кемінде бір нұсқаны қолжетімдірек бағытқа ауыстыр.', 'Risky: you could end up without a grant. Swap at least one choice for an easier one.'),
  planSame: L('Все варианты из одного направления. Если минимум по нему вырастет, пропадут все сразу. Добавь другое направление.', 'Барлық нұсқа бір бағыттан. Ол бойынша ең төменгі балл өссе, бәрінен бірдей айырыласың. Басқа бағыт қос.', 'All choices are the same programme. If its minimum rises, you lose them all at once. Add a different one.'),
  planOrder: L('Ставь первым то, чего хочешь больше всего, а не то, куда проще попасть. Кружки на шкале — минимумы по стране, число под ними — по вузу.', 'Бірінші орынға оңайын емес, ең қалағаныңды қой. Шкаладағы шеңберлер — ел бойынша минимумдар, астындағы сан — ЖОО бойынша.', 'Put what you want most first, not what is easiest to get. The circles show country-wide minimums, the number below is for the university.'),
  up: L('Выше', 'Жоғары', 'Move up'),
  remove: L('Убрать', 'Алып тастау', 'Remove'),
  ifPaid: L('Если платно', 'Ақылы болса', 'If you pay'),
  copyLink: L('Скопировать ссылку', 'Сілтемені көшіру', 'Copy link'),
  copyPlan: L('Скопировать план', 'Жоспарды көшіру', 'Copy plan'),
  copied: L('Скопировано', 'Көшірілді', 'Copied'),
  copyFailed: L('Браузер не дал скопировать. Выдели текст вручную.', 'Браузер көшіруге рұқсат бермеді. Мәтінді қолмен белгіле.', 'The browser blocked copying. Select the text by hand.'),
  countAsPaid: L('Посчитать платное', 'Ақылысын есептеу', 'Cost it as paid'),

  // money
  moneyTitle: L('Во сколько обойдётся платное и что даёт грант', 'Ақылы оқу қанша тұрады және грант не береді', 'What paying costs and what a grant is worth'),
  moneyLead: L('Поставь свои цифры. Всё считается у тебя в браузере.', 'Өз сандарыңды қой. Бәрі браузеріңде есептеледі.', 'Put in your own numbers. Everything is calculated in your browser.'),
  pickUni: L('Вуз и направление', 'ЖОО мен бағыт', 'University and programme'),
  custom: L('Ввести цену вручную', 'Бағасын қолмен енгізу', 'Enter the price myself'),
  tuition: L('Обучение за первый год, ₸', 'Бірінші жылдың ақысы, ₸', 'First-year tuition, ₸'),
  years: L('Лет учиться', 'Оқу жылы', 'Years of study'),
  growth: L('Рост цены в год, %', 'Бағаның жылдық өсуі, %', 'Yearly price growth, %'),
  budget: L('Семья может платить в год, ₸', 'Отбасы жылына төлей алады, ₸', 'Family can pay per year, ₸'),
  rate: L('Ставка кредита, % годовых', 'Несие мөлшерлемесі, жылдық %', 'Loan interest, % per year'),
  loanYears: L('Срок кредита после выпуска, лет', 'Бітіргеннен кейінгі несие мерзімі, жыл', 'Years to repay after graduation'),
  moneyAssume: L('Рост цены, ставка и срок — наши примерные значения. Подставь условия своего банка и договора.', 'Баға өсімі, мөлшерлеме мен мерзім — біздің шамамен алған мәндеріміз. Өз банкің мен шартыңның талаптарын қой.', 'Price growth, interest and term are our placeholders. Replace them with your bank’s and contract’s terms.'),
  grantWorth: L('С грантом выгоднее на', 'Грантпен ұтатының', 'A grant is worth'),
  grantWorthNote: L('Это {tuition} за обучение плюс {stipend} стипендии за всё время.', 'Бұл — оқу ақысы {tuition} және бүкіл кезеңдегі шәкіртақы {stipend}.', 'That is {tuition} of tuition plus {stipend} in stipends over the whole course.'),
  payAll: L('Платно, всего', 'Ақылы, барлығы', 'Paying, in total'),
  familyPays: L('Платит семья', 'Отбасы төлейді', 'Family pays'),
  youBorrow: L('Придётся занять', 'Қарызға алу керек', 'You borrow'),
  perMonth: L('Платёж после выпуска', 'Бітіргеннен кейінгі төлем', 'Payment after graduation'),
  monthly: L('{n} в месяц', 'айына {n}', '{n} a month'),
  interestNote: L('Из них проценты банку: {n}.', 'Оның ішінде банкке пайыз: {n}.', 'Of that, interest to the bank: {n}.'),
  noLoan: L('Кредит не нужен: семья покрывает обучение целиком.', 'Несие керек емес: отбасы оқу ақысын толық жабады.', 'No loan needed: your family covers the full tuition.'),
  yearN: L('{n} курс', '{n} курс', 'Year {n}'),
  grantDutyTitle: L('У гранта есть условие', 'Гранттың шарты бар', 'A grant has a condition'),
  grantDuty: L(
    'После выпуска нужно отработать три года в любой организации Казахстана. Педагоги и медики работают в своей сфере, а врачи, учителя, ветеринары и аграрии по сельской квоте — в селе. Если не отработать, деньги за обучение возвращают.',
    'Бітіргеннен кейін Қазақстандағы кез келген ұйымда үш жыл жұмыс істеу керек. Педагогтер мен медиктер өз саласында, ал ауыл квотасымен оқыған дәрігер, мұғалім, ветеринар және аграршылар ауылда жұмыс істейді. Өтемесең, оқу ақысы қайтарылады.',
    'After graduating you work three years for any organisation in Kazakhstan. Teachers and medics work in their field; doctors, teachers, vets and agriculture graduates on the rural quota work in a village. If you don’t, you pay the tuition back.',
  ),
  cheaperTitle: L('То же направление дешевле', 'Сол бағыт арзанырақ', 'The same programme for less'),
  cheaperNote: L('Цены с univision.kz, в основном за 2025 год. Перед договором проверь на сайте вуза.', 'Бағалар univision.kz сайтынан, негізінен 2025 жылғы. Шарт жасамас бұрын ЖОО сайтынан тексер.', 'Prices from univision.kz, mostly for 2025. Check the university’s site before you sign.'),
  saves: L('на {n} меньше', '{n} аз', '{n} less'),
  cheapest: L('Дешевле в наших данных нет.', 'Біздің деректе бұдан арзаны жоқ.', 'Nothing cheaper in our data.'),

  // switch
  switchTitle: L('Уже учишься платно? Вот три дороги к гранту', 'Ақылы оқып жүрсің бе? Грантқа үш жол бар', 'Already paying? Three ways to a grant'),
  switchLead: L('Гранты освобождаются, когда студентов отчисляют или они уходят. Дважды в год их отдают тем, кто учится платно.', 'Студенттер оқудан шыққанда гранттар босайды. Олар жылына екі рет ақылы оқитындарға беріледі.', 'Grants free up when students leave or are expelled. Twice a year they go to students who pay.'),
  course: L('Сейчас на курсе', 'Қазіргі курсың', 'Current year'),
  gpa: L('Средний GPA', 'Орташа GPA', 'Average GPA'),
  payingNow: L('Плачу в год, ₸', 'Жылына төлеймін, ₸', 'I pay per year, ₸'),
  wayVacant: L('Вакантный грант в своём вузе', 'Өз ЖОО-ңдағы бос грант', 'A vacated grant at your university'),
  wayVacantText: L(
    'Конкурс идёт по среднему GPA за всё время учёбы. При равном GPA преимущество у тех, у кого только A и A-, потом у тех, у кого оценки от A до C+. В правилах 2026 года упомянут и балл ЕНТ, но летом Astana IT University отбирал по GPA. Спроси в своём вузе, как будет зимой.',
    'Конкурс бүкіл оқу кезеңіндегі орташа GPA бойынша өтеді. GPA тең болса, алдымен тек A және A- алғандар, содан кейін A-дан C+-ке дейін алғандар басым. 2026 жылғы ережеде ҰБТ балы да аталған, бірақ жазда Astana IT University GPA бойынша іріктеді. Қыста қалай болатынын өз ЖОО-ңнан сұра.',
    'It is decided by your average GPA for the whole time you have studied. With equal GPA, students with only A and A- go first, then those with grades from A to C+. The 2026 rules also mention the ENT score, but this summer Astana IT University still ranked by GPA. Ask your university how it will work this winter.',
  ),
  deadlineNow: L('Идёт сейчас. До отправки списков в министерство: {n} дн.', 'Қазір өтіп жатыр. Тізімдер министрлікке {n} күннен кейін кетеді.', 'Open now. {n} days until lists go to the ministry.'),
  deadlineAhead: L('До отправки списков в министерство: {n} дн.', 'Тізімдердің министрлікке кетуіне {n} күн қалды.', '{n} days until lists go to the ministry.'),
  save: L('Сэкономишь {n}', '{n} үнемдейсің', 'You save {n}'),
  saveNote: L('за оставшиеся {n} г. обучения', 'қалған {n} жыл оқуға', 'over the {n} years you have left'),
  checklist: L('Что сделать', 'Не істеу керек', 'What to do'),
  check1: L('Спросить в Центре обслуживания обучающихся (ЦОО), есть ли вакантные гранты по твоей группе программ и до какого числа берут заявления', 'Білім алушыларға қызмет көрсету орталығынан (БАҚО) бағдарлама тобың бойынша бос грант бар-жоғын және өтініш қай күнге дейін қабылданатынын сұрау', 'Ask the student service centre whether your programme group has vacated grants and when applications close'),
  check2: L('Закрыть сессию: с долгами к конкурсу не допускают', 'Сессияны жабу: қарызы барлар конкурсқа жіберілмейді', 'Pass every exam: students with failed courses are not admitted'),
  check3: L('Взять транскрипт с GPA', 'GPA көрсетілген транскрипт алу', 'Get a transcript showing your GPA'),
  check4: L('Подать заявление с согласием на публикацию GPA и копию удостоверения', 'GPA жариялауға келісім берілген өтініш пен жеке куәлік көшірмесін тапсыру', 'Hand in the application with consent to publish your GPA, plus a copy of your ID'),
  check5: L('Если за учёбу платит организация, приложить её письмо-согласие', 'Оқу ақысын ұйым төлесе, оның келісім хатын қосу', 'If an organisation pays for you, attach its letter of consent'),
  check6: L('Проверить себя в опубликованном списке претендентов', 'Жарияланған үміткерлер тізімінен өзіңді тексеру', 'Find yourself in the published list of candidates'),
  letterTitle: L('Заявление', 'Өтініш', 'Application letter'),
  letterNote: L('Впиши данные, и текст соберётся сам. Они никуда не отправляются. У вуза может быть своя форма, спроси в ЦОО.', 'Деректерді жаз, мәтін өзі құралады. Олар ешқайда жіберілмейді. ЖОО-ның өз үлгісі болуы мүмкін, БАҚО-дан сұра.', 'Fill in the details and the letter writes itself (in Russian or Kazakh, as universities require). Nothing is sent anywhere. Your university may have its own form.'),
  letterLang: L('Язык заявления', 'Өтініш тілі', 'Letter language'),
  letterUni: L('Вуз', 'ЖОО', 'University'),
  letterRector: L('Ректор (кому)', 'Ректор (кімге)', 'Rector (to whom)'),
  letterName: L('Твои фамилия и имя', 'Аты-жөнің', 'Your full name'),
  letterProgram: L('Образовательная программа', 'Білім беру бағдарламасы', 'Degree programme'),
  copyLetter: L('Скопировать заявление', 'Өтінішті көшіру', 'Copy letter'),
  wayTransfer: L('Перевод в вуз, где дешевле', 'Арзанырақ ЖОО-ға ауысу', 'Transfer to a cheaper university'),
  wayTransferText: L(
    'Переводят только в зимние и летние каникулы. Вуз сверит предметы, и разницу придётся досдать. Для педагогических программ нужен сертификат ЕНТ с баллом не ниже порога. На новом месте тоже можно участвовать в конкурсе на вакантный грант, когда академической разницы не останется.',
    'Тек қысқы және жазғы каникулда ауыстырады. ЖОО пәндерді салыстырады, айырмасын тапсыру керек. Педагогикалық бағдарламаларға шекті балдан төмен емес ҰБТ сертификаты қажет. Академиялық айырма қалмаса, жаңа жерде де бос гранттар конкурсына қатысуға болады.',
    'Transfers happen only in the winter and summer breaks. The university compares courses and you catch up on the difference. Teaching programmes need an ENT certificate at or above the minimum. You can enter the vacated-grant contest there too, once you have caught up.',
  ),
  pickProgram: L('Твоё направление', 'Сенің бағытың', 'Your programme'),
  wayResit: L('Пересдать ЕНТ и поступить на грант заново', 'ҰБТ-ны қайта тапсырып, грантқа жаңадан түсу', 'Resit the ENT and start again on a grant'),
  wayResitText: L(
    'Работает основное ЕНТ, с 10 мая по 10 июля. Начинать, скорее всего, придётся с первого курса, поэтому посчитай, что дороже: доплатить или потерять годы. Сначала уточни в вузе, что будет с текущим зачислением.',
    'Негізгі ҰБТ жарайды: 10 мамыр – 10 шілде. Бірінші курстан бастауға тура келуі мүмкін, сондықтан не қымбат екенін есепте: төлеп бітіру ме, әлде жыл жоғалту ма. Алдымен ЖОО-дан қазіргі оқуың не болатынын біл.',
    'The main ENT counts, 10 May to 10 July. You will most likely start from year one, so weigh the cost: pay for what is left, or lose the years. First ask your university what happens to your current place.',
  ),
  resitWorth: L('Если доучиться платно, останется заплатить {pay}. Лет потеряешь, если начать заново: {n}.', 'Ақылы оқып бітірсең, {pay} төлейсің. Қайта бастасаң, {n} жыл жоғалтасың.', 'Finishing as a paying student costs {pay} more. Years lost by starting again: {n}.'),
  seeChances: L('Проверить свой балл', 'Балымды тексеру', 'Check my score'),
  loseGrant: L('Имей в виду: гранты, выданные под конкретный вуз, и педагогические по квоте при переводе не сохраняются.', 'Есіңде болсын: нақты ЖОО-ға бөлінген және квотамен берілген педагогикалық гранттар ауысқанда сақталмайды.', 'Note: grants tied to one university, and teaching grants under a quota, are lost when you transfer.'),

  // dates
  datesTitle: L('Что и когда делать до августа 2027', '2027 жылдың тамызына дейін не істеу керек', 'What to do and when, until August 2027'),
  datesLead: L('Официально объявлено только январское ЕНТ. Остальные даты следуют из действующих правил и могут сдвинуться.', 'Ресми түрде тек қаңтардағы ҰБТ жарияланды. Қалған күндер қолданыстағы ережеден алынған, өзгеруі мүмкін.', 'Only the January ENT is officially announced. The other dates follow from the rules in force and may shift.'),
  official: L('Объявлено официально', 'Ресми жарияланған', 'Officially announced'),
  byRule: L('По действующим правилам', 'Қолданыстағы ереже бойынша', 'Expected under current rules'),
  forApplicant: L('Поступающим', 'Түсушілерге', 'For applicants'),
  forStudent: L('Студентам на платном', 'Ақылы оқитындарға', 'For paying students'),
  forBoth: L('Всем', 'Барлығына', 'For everyone'),
  nowLeft: L('Идёт сейчас, осталось {n} дн.', 'Қазір жүріп жатыр, {n} күн қалды', 'On now, {n} days left'),
  lastDay: L('Сегодня последний день', 'Бүгін соңғы күн', 'Today is the last day'),
  inDays: L('Через {n} дн.', '{n} күннен кейін', 'In {n} days'),
  past: L('Прошло', 'Өтіп кетті', 'Over'),
  toCalendar: L('В Google Календарь', 'Google Күнтізбеге', 'Add to Google Calendar'),
  allToCalendar: L('Скачать все даты для календаря', 'Барлық күнді күнтізбеге жүктеу', 'Download all dates for your calendar'),
  source: L('Источник', 'Дереккөз', 'Source'),

  // answers
  answersTitle: L('Коротко о главном', 'Ең маңыздысы қысқаша', 'Short answers'),
  search: L('Найти ответ', 'Жауап іздеу', 'Search answers'),
  noAnswers: L('Такого ответа пока нет. Спроси в приёмной комиссии вуза или на testcenter.kz.', 'Мұндай жауап әзірге жоқ. ЖОО қабылдау комиссиясынан немесе testcenter.kz сайтынан сұра.', 'No answer to that yet. Ask a university admissions office or testcenter.kz.'),
  modelTitle: L('Как мы считаем шанс', 'Мүмкіндікті қалай есептейміз', 'How we work out the chance'),
  modelText: L(
    'Минимальный балл каждый год меняется. Мы берём минимум 2026 года и смотрим, как минимумы двигались год к году в похожих случаях с 2021 года. Шанс показывает, в какой доле таких случаев твоего балла хватило бы.',
    'Ең төменгі балл жыл сайын өзгереді. 2026 жылғы ең төменгі балды аламыз да, 2021 жылдан бері ұқсас жағдайларда ол қалай өзгергенін қараймыз. Мүмкіндік — осындай жағдайлардың қанша бөлігінде балың жеткен болар еді.',
    'The minimum changes every year. We take the 2026 minimum and look at how minimums moved from year to year in similar cases since 2021. The chance is the share of those cases in which your score would have been enough.',
  ),
  modelCheck: L(
    'Мы проверили это на 2024, 2025 и 2026 годах: прятали результат года, делали прогноз и сравнивали. Когда сервис говорил «высокий шанс», балла хватало в {high}% случаев, «есть шанс» — в {medium}%, «рискованно» — в {low}%. Ошибка на {better}% меньше, чем если просто сравнить балл с прошлогодним минимумом.',
    'Мұны 2024, 2025 және 2026 жылдары тексердік: жыл нәтижесін жасырып, болжам жасап, салыстырдық. «Мүмкіндік жоғары» дегенде балл {high}% жағдайда жетті, «мүмкіндік бар» дегенде — {medium}%, «тәуекел» дегенде — {low}%. Балды өткен жылғы ең төменгімен жай салыстырғаннан қате {better}% аз.',
    'We tested this on 2024, 2025 and 2026: hid the year’s result, made a forecast and compared. When we said “strong chance” the score was enough {high}% of the time, “fair chance” {medium}%, “long shot” {low}%. The error is {better}% smaller than simply comparing with last year’s minimum.',
  ),
  modelLimit: L(
    'Это не гарантия. Мы не знаем, сколько грантов выделят в 2027 году и кто подаст документы. По другим квотам (многодетные, сироты, инвалидность, кандасы) у нас нет минимумов.',
    'Бұл кепілдік емес. 2027 жылы қанша грант бөлінетінін және кім өтініш беретінін білмейміз. Басқа квоталар (көпбалалы, жетім, мүгедектік, қандас) бойынша ең төменгі балдар бізде жоқ.',
    'This is no guarantee. We don’t know how many grants 2027 will bring or who will apply. We have no minimums for the other quotas (large families, orphans, disability, kandas).',
  ),
  groupShare: L('балла хватило', 'балл жетті', 'score was enough'),

  // footer
  footData: L('Минимальные баллы: официальные списки обладателей грантов в сводке grantkz.com. Цены: univision.kz. Имён и личных данных у нас нет.', 'Ең төменгі балдар: grantkz.com жинақтаған грант иегерлерінің ресми тізімдері. Бағалар: univision.kz. Бізде есімдер мен жеке деректер жоқ.', 'Minimum scores: official grant-holder lists as summarised by grantkz.com. Prices: univision.kz. We hold no names or personal data.'),
  footCheck: L('Это студенческий проект, а не сайт министерства. Перед подачей сверься с testcenter.kz и своим вузом.', 'Бұл — оқушылар жобасы, министрлік сайты емес. Құжат тапсырмас бұрын testcenter.kz және ЖОО-дан тексер.', 'This is a student project, not a ministry site. Check with testcenter.kz and your university before you apply.'),
  skip: L('К содержанию', 'Мазмұнға өту', 'Skip to content'),
} satisfies Record<string, Localized>

export type TextKey = keyof typeof TEXT
export type Translate = (key: TextKey, vars?: Record<string, string | number>) => string

export const translator = (lang: Lang): Translate => (key, vars = {}) =>
  TEXT[key][lang].replace(/\{(\w+)\}/g, (whole, name: string) => (name in vars ? String(vars[name]) : whole))

export function detectLang(): Lang {
  for (const tag of navigator.languages ?? [navigator.language]) {
    const base = tag.slice(0, 2)
    if (base === 'kk' || base === 'ru' || base === 'en') return base
  }
  return 'en'
}

const LOCALE: Record<Lang, string> = { ru: 'ru-RU', kk: 'kk-KZ', en: 'en-GB' }
const MONTHS_KK = ['қаңтар', 'ақпан', 'наурыз', 'сәуір', 'мамыр', 'маусым', 'шілде', 'тамыз', 'қыркүйек', 'қазан', 'қараша', 'желтоқсан']

/** 1 234 567 with thin gaps in every language, so columns look the same. */
export const formatNumber = (n: number) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0')
export const formatMoney = (n: number) => `${formatNumber(n)}\u00a0₸`

/** 6 912 000 -> "6,9 млн ₸" */
export function shortMoney(n: number, lang: Lang): string {
  if (n < 1_000_000) return formatMoney(n)
  const value = (n / 1_000_000).toFixed(1).replace(/\.0$/, '')
  if (lang === 'en') return `${value}M\u00a0₸`
  return `${value.replace('.', ',')}\u00a0млн\u00a0₸`
}

export function formatDay(date: Date, lang: Lang): string {
  // Not every browser ships Kazakh month names.
  if (lang === 'kk') return `${date.getDate()} ${MONTHS_KK[date.getMonth()]}`
  return date.toLocaleDateString(LOCALE[lang], { day: 'numeric', month: 'long' })
}

export const formatRange = (start: string, end: string, lang: Lang) =>
  `${formatDay(parseLocal(start), lang)} – ${formatDay(parseLocal(end), lang)}`

export const PAIRS: { id: string; name: Localized }[] = [
  { id: 'math-inf', name: L('Математика и информатика', 'Математика және информатика', 'Maths and computer science') },
  { id: 'math-phys', name: L('Математика и физика', 'Математика және физика', 'Maths and physics') },
  { id: 'math-geo', name: L('Математика и география', 'Математика және география', 'Maths and geography') },
  { id: 'bio-chem', name: L('Биология и химия', 'Биология және химия', 'Biology and chemistry') },
  { id: 'bio-geo', name: L('Биология и география', 'Биология және география', 'Biology and geography') },
  { id: 'chem-phys', name: L('Химия и физика', 'Химия және физика', 'Chemistry and physics') },
  { id: 'hist-law', name: L('Всемирная история и основы права', 'Дүниежүзі тарихы және құқық негіздері', 'World history and law') },
  { id: 'hist-lang', name: L('Всемирная история и иностранный язык', 'Дүниежүзі тарихы және шет тілі', 'World history and foreign language') },
  { id: 'hist-geo', name: L('Всемирная история и география', 'Дүниежүзі тарихы және география', 'World history and geography') },
  { id: 'lang-geo', name: L('Иностранный язык и география', 'Шет тілі және география', 'Foreign language and geography') },
  { id: 'kaz-lit', name: L('Казахский язык и литература', 'Қазақ тілі мен әдебиеті', 'Kazakh language and literature') },
  { id: 'rus-lit', name: L('Русский язык и литература', 'Орыс тілі мен әдебиеті', 'Russian language and literature') },
  { id: 'creative', name: L('Творческий экзамен', 'Шығармашылық емтихан', 'Creative exam') },
]

export const AREAS: { id: string; name: Localized }[] = [
  { id: '06', name: L('IT', 'IT', 'IT') },
  { id: '07', name: L('Инженерия и стройка', 'Инженерия және құрылыс', 'Engineering') },
  { id: '05', name: L('Естественные науки', 'Жаратылыстану', 'Sciences') },
  { id: '10', name: L('Медицина', 'Медицина', 'Health') },
  { id: '04', name: L('Бизнес и право', 'Бизнес және құқық', 'Business and law') },
  { id: '01', name: L('Преподавание', 'Мұғалімдік', 'Teaching') },
  { id: '03', name: L('Общество и медиа', 'Қоғам және медиа', 'Society and media') },
  { id: '02', name: L('Искусство и языки', 'Өнер және тілдер', 'Arts and languages') },
  { id: '08', name: L('Сельское хозяйство', 'Ауыл шаруашылығы', 'Agriculture') },
  { id: '09', name: L('Ветеринария', 'Ветеринария', 'Veterinary') },
  { id: '11', name: L('Услуги, туризм, транспорт', 'Қызмет, туризм, көлік', 'Services, tourism, transport') },
]

export const REGIONS: Record<string, Localized> = {
  astana: L('Астана', 'Астана', 'Astana'),
  almaty: L('Алматы', 'Алматы', 'Almaty'),
  shymkent: L('Шымкент', 'Шымкент', 'Shymkent'),
  abai: L('Абайская область', 'Абай облысы', 'Abai region'),
  akmola: L('Акмолинская область', 'Ақмола облысы', 'Akmola region'),
  aktobe: L('Актюбинская область', 'Ақтөбе облысы', 'Aktobe region'),
  almaty_obl: L('Алматинская область', 'Алматы облысы', 'Almaty region'),
  atyrau: L('Атырауская область', 'Атырау облысы', 'Atyrau region'),
  eko: L('Восточно-Казахстанская область', 'Шығыс Қазақстан облысы', 'East Kazakhstan'),
  zhambyl: L('Жамбылская область', 'Жамбыл облысы', 'Zhambyl region'),
  zhetisu: L('Жетысуская область', 'Жетісу облысы', 'Zhetysu region'),
  wko: L('Западно-Казахстанская область', 'Батыс Қазақстан облысы', 'West Kazakhstan'),
  karaganda: L('Карагандинская область', 'Қарағанды облысы', 'Karaganda region'),
  kostanay: L('Костанайская область', 'Қостанай облысы', 'Kostanay region'),
  kyzylorda: L('Кызылординская область', 'Қызылорда облысы', 'Kyzylorda region'),
  mangystau: L('Мангистауская область', 'Маңғыстау облысы', 'Mangystau region'),
  pavlodar: L('Павлодарская область', 'Павлодар облысы', 'Pavlodar region'),
  sko: L('Северо-Казахстанская область', 'Солтүстік Қазақстан облысы', 'North Kazakhstan'),
  turkestan: L('Туркестанская область', 'Түркістан облысы', 'Turkistan region'),
  ulytau: L('Улытауская область', 'Ұлытау облысы', 'Ulytau region'),
}
