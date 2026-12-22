# GrantRadar

**Fill in your exam score and see where a state grant is within reach.**

Every summer in Kazakhstan about 75,000 school leavers win a state grant: free tuition plus a monthly stipend.
Everyone else pays, or gives up a place. The grant depends mostly on one number, the score in the national
exam (ENT, 0–140). But the information needed to use that number well is spread over score tables, news
articles, university sites and eGov.

GrantRadar puts it on one page, in Kazakh, Russian and English.

![Results for a score of 104](docs/screenshots/find.png)

## What it does

| Section | Question it answers |
| --- | --- |
| **Where I get in** | Which of 110 programme groups and 90 universities can I win a grant for, and how likely is it? What would 5 more points change? |
| **My plan** | Which four choices should I put in the application, so that one is a dream and one is safe? Can be copied or sent as a link. |
| **Money** | What does a paid place really cost over four years, how big would the loan be, and where is the same programme cheaper? |
| **Paid to grant** | I already pay. How do I move to a grant that someone else has lost? Includes a checklist and a ready application letter. |
| **Dates** | What is due when? Export to any calendar. |
| **Answers** | 11 common questions, each with a source. |

Nothing is sent anywhere: there is no server, no account and no tracking. Your data stays in your browser.

<p>
  <img src="docs/screenshots/plan.png" alt="Application plan with four choices" width="68%">
  <img src="docs/screenshots/phone-kk.png" alt="Kazakh version on a phone" width="26%">
</p>

## How the chance is calculated

The minimum winning score is only known after the competition, so last year's table alone can mislead:
information technology went 96 → 110 → 99 → 100 in four years.

GrantRadar collects every year-to-year change since 2021. For your score it replays those changes on top of the
2026 minimum and counts how often you would still have won. Changes of the same programme weigh more, and so do
changes of programmes with a similar minimum. The code is about 40 lines: [`src/lib/chance.ts`](src/lib/chance.ts).

We checked it on years it had not seen (2024, 2025 and 2026, 15,598 checks, `npm run backtest`):

| When GrantRadar said | The score was enough |
| --- | --- |
| Strong chance | 91% |
| Fair chance | 55% |
| Long shot | 18% |
| Out of reach for now | 4% |

The error (Brier score) is 0.108, against 0.155 for simply comparing with last year's minimum: 30% lower.
"Fair chance" is a little optimistic: the model expected 65% there. The same table is shown inside the app.

## Data

| What | Source |
| --- | --- |
| Minimum winning scores 2021–2026 | [grantkz.com](https://grantkz.com), which summarises the official lists of grant holders. We take statistics only, never names. |
| Tuition | [univision.kz](https://univision.kz), mostly 2025 prices, 60 of 90 universities |
| Rules, dates, stipends | News reports on ministry orders and a university's own announcement, linked next to each fact |

`npm run data` rebuilds `src/data/grants.json` from the source pages.

## Limits

- It is a forecast, not a promise. Nobody knows yet how many grants 2027 will bring.
- Only the open and the rural competitions are covered. There are no published minimums for the other quotas.
- Only the January exam dates for 2027 are official. The rest follow the rules in force or last year's dates, and the app says so.
- This is a student project, not a ministry website. Check with the university before you apply.

## Run it

Needs Node 22.18 or newer.

```bash
npm install
npm run dev
```

| Command | Does |
| --- | --- |
| `npm test` | Runs the tests |
| `npm run build` | Builds the static site into `dist/site` |
| `npm run build:single` | Builds one self-contained HTML file into `dist/single` |
| `npm run backtest` | Measures the model again |

Built with React, TypeScript and Vite.

```
scripts/     data pipeline and backtest
src/data/    grant data, answers, letter template
src/lib/     logic without any interface: chance, plan, money, dates, rules
src/views/   one file per section
src/i18n.ts  all texts in three languages
tests/       tests for src/lib
```

## Cosmo Hacks 2026

Theme: Tech for Student & Community Life. Also entered in the GradBuddy track, for helping students make informed
decisions about paying for education. The GradBuddy API is not used, because it covers US colleges and US federal
loans only.

**AI disclosure.** Claude Code (Anthropic) was used to research the data sources, write the code, the texts and
the tests. The project idea is the team's. The project was started during the event, with no earlier code.
