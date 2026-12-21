# PHAR 4345 Pharmacotherapeutics IV: Renal Disorders (Spring 2027) — exam drill

State as of 2026-12-13, after setup (no lecture ingested yet).

- Repository created 2026-12-13 by Claude in Louis's Chrome (github.com/new), public.
  GitHub Pages is not switched on yet: there is no site until the first lecture's
  questions exist (kit rule: no empty exam and no sample questions on a live site).
- `src/` is the kit's `template/` plus `core/` at kit commit e2f7003 (`course.js` `kit.core`).
  `src/q1_topics.js` still holds the template's sample questions; they are replaced at the
  first ingest and are never published.
- Counts: 0 course questions, 0 images, 0 lectures ingested.

## Source: syllabus
Google Drive folder "Renal " (1xa_3NNfpT7GSJ6UoWwpxKHs7KNSswLk_), file
"SyllabusS27+-+PHAR+4345+-+PT+IV+-+Renal+ copy.pdf" (1S_SrZzquReHfF7DRJ4_xtdFtDAeQnwcK).
`Slides/Study+Skills.pdf` is from PHAR 3170 Introduction to Pharmacy, not this course.
`Transcripts/` is empty. A second folder "Renal" (1pBJy1Q0jpdWu2J3NtQqt20I90QceTkq6) returned no files.

Instructors (syllabus, Course Outline): Christina Long and Helen E. Smith (course
co-coordinators), Tina C. Beck, Raghunandan Yendapally. Jahnke is also named on Thu 1/28.

Exam rules (syllabus, Examination Procedures and Quizzes):
- ExamSoft; backward navigation disabled on all quizzes and exams.
- Formats named: multiple choice, fill in the blank, matching, short answer, essay.
- Select all that apply is marked on the question, any number correct, no partial credit.
- All assessments cumulative; closed resource; TI-30X IIS calculator only.
- Weights: quizzes 10%, Exam 1 15%, Exam 2 20%, Exam 3 25%, Exam 4 30%.

Exam schedule (syllabus, schedule table and class outline):
| exam | date and time | length | questions | material |
|---|---|---|---|---|
| Exam 1 | Mon 1/11, 10:30-11:30 am | 60 min | 40 | Fluids & electrolytes, acid-base |
| Exam 2 | Mon 1/25, 9:30-11:00 am | 90 min | 60 | BPH/UI, diuretics, AKI, renal dosing, intro to CKD + Exam 1 |
| Exam 3 | Mon 2/1, 9:30-11:00 am | 90 min | 60 | CKD MBD, anemia of CKD + Exams 1-2 |
| Exam 4 | Mon 2/8, 9:30-11:00 am | 90 min | 60 | Dialysis, solid organ transplant + Exams 1-3 |

Preparation quizzes on ExamSoft: Fri 1/8, Fri 1/22, Fri 1/29 (11:59 pm), Sat 2/6 (noon).

Lecture schedule (syllabus, class outline):
- Exam 1: Mon 1/4 to Thu 1/7, Beck: fluids & electrolytes (DiPiro 70-72), acid-base (DiPiro 73).
- Exam 2: Tue 1/12 Smith, Yendapally BPH & UI (Katzung 8, 10; Foye 24); Wed 1/13 Beck BPH & UI
  (DiPiro 74-75); Thu 1/14 Smith, Yendapally diuretics (Katzung 15; Foye 17); Tue 1/19 Long AKI
  (DiPiro 64, 68); Wed 1/20 Beck renal dosing, intro to CKD (DiPiro e63, 65, 69).
- Exam 3: Thu 1/21 Smith, Yendapally CKD MBD (Katzung 42; Foye 23); Tue 1/26 Beck CKD MBD (KDIGO);
  Wed 1/27 Smith, Yendapally anemia of CKD (Katzung 33; Foye 34); Thu 1/28 Jahnke/Long anemia (KDIGO).
- Exam 4: Tue 2/2 Long dialysis (DiPiro 67); Wed 2/3 Smith, Yendapally transplant (Katzung 55;
  Foye 15); Thu 2/4 and Fri 2/5 Long transplant (Canvas).

## Features Louis picked (2026-12-16, task thread)
His words: "Fill-in and matching, Calculation practice, Structure viewer, and One folder per exam.
One folder per exam and when each opens it has the specific professors split up. I would use the
DEENT REPO as a good reference."
- Fill-in and matching on practice exams: core `exams[].typed: true` and `blanks: n` (syllabus names
  fill in the blank and matching). Turn on per exam once that exam is published.
- Calculation practice: core `numeric` (typed number with units), plus kit module
  `wrong-number-diagnosis` where worked steps exist. Only once the slides show calculations
  (renal dosing, acid-base); no calculation is written before a slide supports it.
- Structure viewer: `structure-atlas` v2-deent (DEENT `src/atlas_ui.js`, `gen_atlas.py`, `mol_ui.js`,
  `exfig_ui.js`). For Dr. Yendapally's lectures (Foye's). Not in the kit yet: kit port queue item 41.
- One folder per exam, each split by professor inside: `exam-groups` v2-deent (DEENT
  `src/examfold_ui.js`, tests `examfold_test.js`, `examswitch_test.js`). Not in the kit yet: kit port
  queue item 37.
- Not picked: no-going-back practice exams (strict-exam-mode). Leave off.
- Louis, 2026-12-16: "when the slides and transcripts come in, evaluate and see if the structure viewer
  and layout is still a good option". So at the first ingest, check both against the Renal decks and
  transcripts before switching either on, and report the result to him.
- 2026-12-17: both are now kit modules on the kit's `main`, off by default: `exam-groups` v2 (kit merge c97bf05)
  and `structure-atlas` v2 (kit merge 4915934), on Louis's "Add both". To switch on here (only after the
  re-check against the first slides): exam-groups needs an `EXAM_GROUPS` data file mapping section ids to
  lectures; structure-atlas needs `atlas_data.json` run through the module's `gen_atlas.py` (RDKit) into
  `atlas.js`, each structure checked with `verify_pubchem.py`. Both store settings in the browser, so the
  first switch-on still shows Louis a /preview/ example first.
- Both v2-deent features are built into the kit first (skill rule: never copy another course's files by
  hand), then switched on here. Both save a setting in the browser (exam shown, folders open; atlas study
  controls); Louis picked them on 2026-12-16, which is his yes to that storage for this course.

## Waiting on Louis
- The first slide decks and transcripts in the Drive folder (classes start Mon 1/4).

## Course drug list (Drive, added by Louis 2026-12-17)
`PT+IV+Renal+Drug+List+2027.xlsx` (Drive id 1LKOyIfCW7A3b9d72ZQ1ISQfP-zht5OpH; file author Dr. Helen E. Smith):
101 rows (96 distinct generics plus Neutra-Phos), by topic: Fluids and Electrolytes 36, Diuretics 6, BPH 7,
Erectile Dysfunction 3, Urinary Incontinence 7, Drug-Induced Nephrotoxicity 1, Mineral and Bone Disorders 12,
Anemia 12, Solid Organ Transplantation 17. Columns: generic, brand, topic, Rx/OTC. Summary in
/mnt/project-files/.notes/inputs.md.
Louis's answers (2026-12-18): keep finasteride under Urinary Incontinence and fesoterodine under BPH, as the
professor gave them; the generic is spelled etelcalcetide; ED and nephrotoxicity stay as listed (the list is
mainly for the drug list tab).

## Drug list tab (Louis, 2026-12-18: "Add the tab"; "Yes add the tab please")
Kit module `drug-list-tab` v2, data `src/drug_tables.js` (DRUG_TABLES, written by `tools/make_drug_tables.py`
from the spreadsheet: 9 tables, one per topic, 101 rows; fields generic, brand, rx, topic). Switch on at the
first build: copy the module into `src/features/drug-list-tab/`, add `drug_tables.js` to `files`, and set
columns generic/brand/rx, searchFields generic/brand/topic, groups per exam (Exam 1 fluids and electrolytes;
Exam 2 diuretics, BPH, ED, urinary incontinence, nephrotoxicity; Exam 3 bone disorders, anemia; Exam 4
transplant; ED and nephrotoxicity placed by guess until the slides show their lectures). Leave `recallFields`
empty: the tab then stores nothing in the browser.

## Readings in Drive (Louis saved them, 2026-12-13)
DiPiro 13e and Katzung 16e chapter PDFs under `Renal /Readings`. Foye's 9e has no chapter download;
9e matches by topic: BPH Ch 25, urinary incontinence Ch 28, diuretics Ch 19, CKD-MBD Ch 27; anemia and
transplant immunosuppressants have no clear 9e chapter (syllabus cites 8e Ch 34 and Ch 15).
Handoff from the renal-exam-drill channel (2026-12-21): Louis is getting Foye's 8e himself.

## Handoff (2026-12-21)
Louis sent a catch-up from his renal-exam-drill channel: changes to this repo are made from this
session from now on; that channel's helper no longer changes the repo.
- Weekly kit update: Louis chose "Attach Renal", but the Kit updater chat needs him to type it there,
  so Renal is not attached to the weekly kit update yet.

## Restore after a container restart
Clone this repo and lglouis3-create/exam-drill-kit; re-read the syllabus from Drive by the id above.
