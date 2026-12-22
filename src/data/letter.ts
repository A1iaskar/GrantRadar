export interface LetterFields {
  uni: string
  rector: string
  name: string
  program: string
  course: number
  gpa: string
}

const blank = (value: string) => value.trim() || '____________________'

/** The application is submitted in Kazakh or Russian, so there is no English version. */
export function letterText(lang: 'ru' | 'kk', f: LetterFields, date: string): string {
  if (lang === 'kk') {
    return `${blank(f.uni)} ректоры
${blank(f.rector)} мырзаға/ханымға
${f.course} курс студенті ${blank(f.name)} атынан
Білім беру бағдарламасы: ${blank(f.program)}

ӨТІНІШ

Мені ақылы негізден бос мемлекеттік білім беру гранты бойынша одан әрі оқуға ауыстыру конкурсына қатыстыруыңызды сұраймын.

Бүкіл оқу кезеңіндегі орташа GPA: ${blank(f.gpa)}.

GPA балымды ашық қолжетімді түрде жариялауға келісемін.

Қосымша: жеке куәлік көшірмесі, транскрипт.

Күні: ${date}
Қолы: ____________________`
  }
  return `Ректору ${blank(f.uni)}
${blank(f.rector)}
от студента (студентки) ${f.course} курса
${blank(f.name)}
Образовательная программа: ${blank(f.program)}

ЗАЯВЛЕНИЕ

Прошу допустить меня к участию в конкурсе на перевод с платной основы на дальнейшее обучение по вакантному государственному образовательному гранту.

Средний балл GPA за весь период обучения: ${blank(f.gpa)}.

Даю согласие на публикацию моего балла GPA в открытом доступе.

Приложение: копия удостоверения личности, транскрипт.

Дата: ${date}
Подпись: ____________________`
}
