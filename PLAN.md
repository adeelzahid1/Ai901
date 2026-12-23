# Plan

Phases 0-24 are done (0-7: portal, 1,065 questions, accuracy review, CI/CD, Roman Urdu). Phases 8-18 come from
a review of the portal from a teacher's point of view. Every step ends with validation, unit tests, a
build, a browser check, a commit and a check of the live site.

## Why

A learner who knows nothing but picks the longest option, expects exactly one "No" in every Yes/No set and
distrusts words such as "always" scored about 607 of 1000 (random guessing gives about 259). The score has
to mean something before anything is built on top of it.

| Measure | Before phase 8 | After phase 8 | Target |
| --- | --- | --- | --- |
| Multiple choice: the answer is the longest option | 368 of 516 (71%) | 22% | 35% or less |
| Multiple choice: the answer is 1.5 times longer than every other option | 276 of 516 (53%) | 0% | 10% or less |
| Multiple choice: most common length rank of the answer | 72% | 34% | 35% or less |
| Yes/No: exactly one "No" in the set | 144 of 146 (99%) | 54 of 146 (37%) | 45% or less |
| Yes/No: statements with absolute words that are false | 87 of 102 (85%) | 48 of 85 (56%) | 40-60% |
| Multi-select: exactly two answers | 108 of 108 (100%) | 69 of 108 (64%) | 70% or less |
| Multi-select: the answers are the longest options | 60 of 108 (56%) | 0% | 30% or less |
| Multi-select: the longest option is an answer | 93% | 44% | 60% or less |
| Exam score from test-taking tricks alone | about 607 of 1000 | about 252 | 300 or less |

`npm run validate:bank` prints these numbers and fails when one of them gets worse than the last step.

## Phase 8 - Fair questions

| Step | Work | Status |
| --- | --- | --- |
| 8.1 | Fairness checks in the validator; Yes/No sets with 0-3 "No"; absolute words in true statements too | done |
| 8.2 | Multi-select questions with three answers | done |
| 8.3 | Multiple choice, D1: shorter answers, stronger distractors | done |
| 8.4 | Multiple choice, D2: shorter answers, stronger distractors | done |
| 8.5 | Multi-select option lengths; final limits | done |

## Phase 9 - Honest scores

| Step | Work |
| --- | --- |
| 9.1 | 200 questions (240 since phase 12) that appear only in the Exam tab, never in Study, Practice or Mock Test (done) |
| 9.2 | Readiness score per domain, from first attempts only (done) |

## Phase 10 - Hands-on labs (done)

8-10 labs in the Foundry portal and the Python SDK (deploy and test a model, prompts, chat client, agent,
text analysis, speech, vision, image generation, Content Understanding), each with cost notes, checks and
clean-up, checked against Microsoft Learn.

## Phase 11 - Code, REST and CLI questions (done)

40 new questions that read Python code, REST calls and Azure CLI commands (`d2-ext21`).

## Phase 12 - Scenario questions (done)

48 new questions (`d1-ext15`, `d2-ext22`) that start from a short business scenario and ask for the best decision.

## Phase 13 - Lessons (done)

A lesson for each of the 14 sections in English and Roman Urdu: concepts, a small example, "remember" points,
"which service when" tables and five check questions.

## Phase 14 - Exam day (done)

Exam sandbox, free Practice Assessment, the 30 extra minutes for candidates whose language is not offered,
timing and question-type tips.

## Phase 15 - Detailed notes (done)

A note of about 350-400 words for each of the 29 official skills in English and Roman Urdu, with diagrams and a
glossary, checked against Microsoft Learn on 2026-11-25.

## Phase 16 - Cheat sheet (done)

One page with numbers, tables, status codes and commands, an A4 print layout, and a search over all notes.

## Phase 17 - Own notes and backup (done)

Own notes at questions, sections and skills, a page for all of them, and a backup file for the saved progress.

## Phase 18 - Notes and questions linked (done)

The note of a skill opens under every shown answer, weak areas link to lessons and notes, and each note ends with
three questions of its skill.

## Phase 19 - Concepts in depth (done)

Phases 19-22 close the gaps to the official course AI-901T00 (15 modules, compared on 2026-11-25). Phase 19: 76 new
questions (d1-ext16, d1-ext17, d2-ext23), topics inside six notes, 29 glossary terms and two cheat sheet tables about
text analysis, speech, vision, OCR, RAG and video generation from the inside.

## Phase 20 - Code like in the official course (done)

45 new questions (d2-ext24): Content Understanding SDK for Python, vision with the Responses API, speech events,
reading Python, endpoints and Azure levels. New topics in six notes (with the Python primer), 13 glossary terms,
two cheat sheet code groups and one new step in two labs.

## Phase 21 - New Foundry topics (done)

40 new questions (d1-ext18, d2-ext25) about MCP, Foundry IQ, voice agents, Voice Live, multi-agent systems and the
groups of the model catalog, with topics in five notes, 11 glossary terms and two cheat sheet tables.

## Phase 22 - Fresh content (done)

`npm run check:freshness` compares the Learn pages behind the content (114 pages with the units of the course modules),
the skills outline and the module list of the course with the last review (`scripts/freshness.json`). The first run
led to: retirement dates of Language features, the model lifecycle (8 questions, d1-ext19) and the web search tool
instead of Grounding with Bing Search. The dashboard shows the date of the last comparison.

## Cheat sheet update (done)

The cheat sheet became a top-bar tab with a language switch (English, Roman Urdu, both), section and keyword filters,
presets, core concepts, exam-day tips, a glossary and tables for endpoints and the model lifecycle.

## Phase 23 - Diagrams (done)

42 diagrams (`src/app/data/diagrams/`) of 13 kinds for all 29 skills and 14 lessons, a `/diagrams` page with every diagram
by section, the main diagram in the short note below an answer, and diagram text in the search. Before that, 20 notes had
a plain row of boxes, and 9 notes and all lessons had nothing. Also fixed: the top bar no longer takes three rows and no
longer covers the first links of the sidebars, and the text on primary buttons is readable in dark mode.

## Phase 24 - Diagrams step by step (done)

Every diagram has Play, back and next, a dot per step, "Show all" and "One step at a time". The current part glows, the
others step back, and a numbered line explains it: 208 lines for the 42 diagrams and 135 for the 28 flows in the notes, in
both languages. Arrows slide in, messages travel between the lanes, bars grow, frames are drawn around the objects of the
photo. On phones and low screens only the current line shows, and the buttons stay in view below a tall diagram. Diagrams is
now a tab of the top bar.
