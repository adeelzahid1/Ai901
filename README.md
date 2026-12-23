# AI-901 Prep

Study portal for Microsoft exam **AI-901: Microsoft Azure AI Fundamentals** (skills outline of April 15, 2026).
Built with Angular 20 (standalone, signals, zoneless, SSR with only the landing page prerendered).

**Live:** https://ai901.surge.sh

## Exam blueprint

| Domain | Weight | Study sections |
| --- | --- | --- |
| D1 Identify AI concepts and capabilities | 40-45% | 1.1-1.7 |
| D2 Implement AI solutions by using Microsoft Foundry | 55-60% | 2.1-2.7 |

Domains, official sub-skills, study sections and per-section question targets live in
[`src/app/data/blueprint.json`](src/app/data/blueprint.json).

## Features

- **Dashboard**: bank size, answered, accuracy, open mistakes, last exam score, domain coverage, recent tests.
- **Study** (`/study?s=1.1`): sidebar with every section and an understood/total badge (a section picker below 860px), search, level and filters (not understood, bookmarked, due for review, mistakes), study list with Show answer, bookmarks and "I understand this", 20 at a time, and flashcards with spaced repetition (Again 10 min, Hard max(1, ivl x 1.2) days, Good 1 -> 3 -> ivl x 2.5 days). Cards can be passed without a rating (Previous / Next) and shown full screen. Saved in `ai901-study-v1`.
- **Lessons** (Study, mode "Lesson", `/study?s=2.3&m=lesson`): one lesson per section with concepts, diagrams, an example, a "which one when" table, key points, exam traps and five check questions (`src/app/data/lessons/`, both languages). Read lessons and results are saved in `ai901-lessons`.
- **Notes** (`/notes?n=genai-how`): a detailed note for each of the 29 official skills (explanation, diagrams, example, differences, common mistakes, how the exam asks it), three questions per note, a glossary with a filter and a search over all notes and their diagrams (`src/app/data/notes/`, `src/app/data/glossary.json`, both languages). Read notes are saved in `ai901-notes`.
- **Diagrams** (`/diagrams?s=1.2`, a tab of the top bar): every diagram of the lessons and notes on one page, by section. Loops, decision ladders, message lanes, tables, token bars, a map of embeddings and drawn pictures (vision tasks, diffusion, invoice), in both languages, light and dark, down to phone width. Each one can be played step by step: the current part glows, the others step back, and a line below explains why. See [Diagrams](#diagrams).
- **Cheat sheet** (`/cheat-sheet`, a tab of the top bar): blueprint, numbers, core concepts and the "which one when" tables of all lessons, reference tables, commands, exam traps, exam-day tips and an optional glossary on one page. It can show English, Roman Urdu or both, filter by domain, section and keyword, use presets (core, quick cram, full) and print on A4 (`src/app/data/cheat-sheet.json`).
- **My notes** (`/my-notes`): own notes at questions (shown with the answer), sections and skill notes, saved in `ai901-own-notes`, with search, edit and delete. The same page saves everything in a backup file and loads it again (merge or replace, checked before use, can be undone once).
- **Notes at answers**: every shown answer (Study, flashcards, practice, checks, results) opens the short note of its skill with its main diagram in place, and Weak areas link each section to its lesson and each sub-skill to its note.
- **Exam day** (`/exam-day`, linked from Exam and Dashboard): key facts, a checklist, timing and question tips, what happens after the exam and the official links (`src/app/data/exam-day.json`, both languages). Ticks are saved in `ai901-exam-day`.
- **Labs** (`/labs`): ten hands-on labs in the Foundry portal and with the Python SDKs, with cost notes, checks and clean-up (`src/app/data/labs.json`, both languages). Finished steps are saved in `ai901-labs`.
- **Practice**: filter by domain, section, level, type, new questions or mistakes; instant feedback.
- **Mock Test**: choose sections, question types, levels, size, timer (off, exam pace or custom) and feedback mode.
- **Exam**: 50 questions in 45 minutes from a pool that no other tab uses (`src/app/data/exam-pool.json`; questions you have not answered come first), weighted 21/29 by domain, every section, real-exam type and level mix, mark for review, auto-submit.
- **Results**: score out of 1000 (pass 700), domain and section breakdown, review with explanations.
- **Weak areas**: accuracy per domain, section and official sub-skill.
- **Exam readiness** (dashboard and weak areas): per domain from first answers only; answers seen in Study before do not count, and few answers count less (Wilson lower bound).
- **Keyboard shortcuts** in Practice, Mock Test, Exam and flashcards: `1`-`9` or `A`-`G` answer, `Enter` check / next, arrows move, `M` mark, `Space` flip a card, `1`-`3` rate it, `F` full screen, `?` shows the list. `Enter` never submits a test by itself. They can be turned off in the list (`ai901-keys`), and the list is hidden on touch screens.
- **EN | Roman** switch in the top bar: the whole interface in English or Roman Urdu (saved in `ai901-lang`, `html lang="ur-Latn"`). Switching in the middle of a test keeps the answers.
- Options are shuffled per session (`optOrder` is kept for translations). Progress is stored in `localStorage` (`ai901-progress`, `ai901-history`).

## Question bank

**1,322 original questions** across 14 study sections and all 29 official sub-skills (D1: 553, D2: 769), including code, REST and CLI questions and business scenarios. Mix: Basic 30%, Intermediate 52%, Advanced 18%; multiple choice 50%, Yes/No 13%, drop-down 12%, matching 10%, multi-select 9%, ordering 5%.

- Questions are JSON files in `src/app/data/bank/` (`d1-core.json`, `d1-ext1.json`, ...), listed in
  `blueprint.json` under `bankFiles` and registered in `question-bank.ts`. Each file is a lazy chunk.
- Types: `mcq`, `multi`, `yesno`, `order`, `dropdown`, `match` (see `src/app/data/schema.ts`).
- Every question is original, scenario-based, explains why the answer is right and why the other
  choices are wrong, and links to Microsoft Learn.

### Roman Urdu

- Interface text: [`src/app/i18n/ui-text.ts`](src/app/i18n/ui-text.ts), an English and a Roman Urdu object with the same shape.
- Section, domain and sub-skill names: `ro` fields in `blueprint.json`.
- Questions: `src/app/data/roman/<bank file>.json` maps question ids to translated text and is registered in `roman-bank.ts` (lazy chunks, loaded only when Roman Urdu is on). Fields that are left out and `null` list entries stay in English, so Azure terms, commands and code are not translated. Drop-down choices go in `blanks`. A question without a translation is shown in English with a label.
- All 1,322 questions are translated. `npm run validate:bank` prints the coverage per section and checks the translations.

### Validation

```bash
npm run validate:bank
```

checks ids, answers for every type, explanation length, Learn links, section mapping, duplicates and
answer-position balance, and prints coverage per section. It also measures clues that give answers away
(`scripts/fairness.mjs`, for example "the answer is the longest option") and fails when one gets worse.

The next steps are in [PLAN.md](PLAN.md).

```bash
npm run check:links
```

opens every Microsoft Learn reference and reports links that are broken or redirect (needs network
access, so it is not part of CI). `npm run check:links -- --write` replaces redirected links with
their final address, except redirects to the classic Foundry docs, which need a current page chosen
by hand.

```bash
npm run check:freshness
```

reads every Microsoft Learn page behind the content (training modules with all their units), the study guide and the
list of modules in the official course, and compares them with the last review in
[`scripts/freshness.json`](scripts/freshness.json). It lists pages whose text changed, new retirement notices, a new
skills outline and new modules, each with the questions, notes, lessons and labs to look at. After the review,
`npm run check:freshness -- --write` saves the new state and the date on the dashboard; `-- --notices` prints all
retirement notices. `npm run test:scripts` tests the comparison.

The bank was last checked against Microsoft Learn in November 2026: deployment types, default
guardrails (content filters), Foundry role names (Foundry User, formerly Azure AI User), agent
tools, Responses API, audio and image-generation APIs, Speech and Language features, Image
Analysis retirement notes, Content Understanding REST flow and reasoning-model parameters.

## Diagrams

- The content is data: `src/app/data/diagrams/d1.ts` and `d2.ts`, one object per diagram with a `kind` (`types.ts` lists the
  13 kinds and their fields), the skill whose note explains it, and a title and caption in both languages.
- `src/app/shared/diagram/` draws them with HTML and CSS (SVG only for lines and pictures), so the text stays selectable,
  readable for screen readers and searchable. `<app-diagram id="generate-loop" />` shows one.
- Notes, note topics and lessons name their diagrams in a `diagrams` list. The first one of a note is its main diagram.
  The unit tests check that every id exists, every diagram is used and every skill and section has one.
- **Step by step:** `diagram-frame.ts` holds the current step, Play and the explanations. The lines are in `walks1.ts` and
  `walks2.ts` (by diagram id), and in `say` for the flows in the notes. A line says more than the box: a reason, an example
  or a trap. A plain text lights up the part with its own number; `at([5, 0], …)` lights up others. Parts are counted in
  reading order (`partCount` in `diagrams.ts`), and a drawing marks them with `[appPart]="i"`.
- Only one diagram plays at a time, nothing starts by itself, and there is no motion with "reduce motion" switched on. The
  looks of the steps are in `src/styles.css`. The unit tests check that every part lights up and has a line in both languages.
- `ng serve` can show an old version of a component after a page reload, when only its template or styles have changed.
  Restart it then.
- Simple step flows can stay in the note itself (`flow`, `flows`).

## Development

```bash
npm start
```

serves the app on http://localhost:4300.

```bash
npx ng test --watch=false --browsers=ChromeHeadless
```

```bash
npm run build
```

## Deployment

[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) runs on every push and pull request
to `master`: `npm ci`, `validate:bank`, unit tests in headless Chrome, production build, and a
`200.html` copy of `index.csr.html` so Surge serves the app for deep links such as
`/study?s=1.1`. The built site is kept as the `site` artifact for 7 days. Pushes to `master`
(and manual runs) then deploy it to [Surge](https://surge.sh).

One-time setup:

1. Pick the address to publish to, for example `ai901-prep.surge.sh`.
2. On your computer run `npx surge login`, then create a token for CI that can only publish to
   that address: `npx surge tokens add --domain ai901-prep.surge.sh -m github-actions`.
   The token is shown once, so copy it. (`npx surge token` also works, but it prints the token
   for your whole account.)
3. In GitHub open **Settings > Secrets and variables > Actions** and add two repository secrets:
   - `SURGE_TOKEN`: the token from step 2
   - `SURGE_DOMAIN`: the address from step 1
4. Open **Actions > Build and deploy > Run workflow**, or push to `master`.

If a secret is missing, the deploy step stops and names the missing secret. `SURGE_LOGIN` (your
Surge email) is optional and only needed for older setups.
