# PHAR 4345 Pharmacotherapeutics IV: Renal Disorders (Spring 2027) — exam drill

State as of 2026-12-30, after three ingests (Beck F&E, Long AKI, Long dialysis; not published).

- Repository created 2026-12-13 by Claude in Louis's Chrome (github.com/new), public.
  GitHub Pages is not switched on yet: there is no site until the first lecture's
  questions exist (kit rule: no empty exam and no sample questions on a live site).
- `src/` is the kit's `template/` plus `core/` at kit commit e2f7003 (`course.js` `kit.core`).
- First ingest 2026-12-28: Long's AKI deck (`AKI_lecture_spring_2027_students.pptx` converted to
  `src/decks/AKI_lecture_spring_2027_students.pdf`, gitignored) plus her "Acute Kidney Injury Concept Map.pdf".
  Questions in `src/q2_AKI.js` (topics `aki`, `dikd`). Sample questions removed.
- Second ingest 2026-12-29: Long's dialysis deck (`Dialysis_Lecture_2027_students.pptx` -> `src/decks/...pdf`,
  47 slides, 22 with blanks). Questions in `src/q3_dialysis.js` (topic `dial`). Canvas "Study Tools: coming soon".
- Third ingest 2026-12-30: Beck's `Fluid_Electrolytes_STUDENT_2027.pptx` (102 slides, no blanks; equations on
  slides 8, 65, 76, 79 are images or OMML, read from the pptx). Questions in `src/q4_FE.js` (topics fluids, kmg, na,
  caphos). DiPiro Ch 70 (1lDqNfTW9dm__D9Z1uEfDAkd-VE0UfqYu) and Ch 72 (15M97_0iU_KTtdehz7qGICLvwtccvK1ml) compared;
  no DiPiro Ch 71 (calcium/phosphate) in the Drive folder.
- `course.js` exams: "Exam 1 (fluids and electrolytes)" 28 q, "Exam 2 (Dr. Long section)" 13 q and "Exam 4 (Dr. Long
  dialysis section)" 12 q, all untimed until the other decks exist. activeExam exam1.
- Both Long decks are student versions with fill-in blanks; no question keys a blank-only word.
- Counts: 133 course questions (54 F&E, 49 AKI, 30 dialysis), 0 images, 3 lectures ingested. Nothing published; Pages off.
- DiPiro 13e Ch 64, 68 (2026-12-28) and Ch 67 (2026-12-29, id 1EJmCFHE9Xpwk27RVpOavyiki3PyxXTpU) compared
  against the decks; conflicts in OPEN_QUESTIONS. Drive: `Renal /Slides/Exam 1..4` subfolders; DiPiro folder
  1ITcrZCqc_9lIn7kmhppSsLsCrUNk-yuh (Ch64 1Px_v1Tr3YTXT-2RSviyox3-gVrmQYxN0, Ch68 1kqa3P0Ry0o8TNFgpQdhVFKJTSGNBapwo).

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

## Question distribution (Louis shared 2026-12-28)
Source: "Renal_Assessment_Question_Distribution_2027_students.pdf" (2 pages), uploaded by Louis in this
session; whether Drive has a copy was not checked. Not committed here (public repo); figures copied below.
Section = new material; cum = earlier material. Format "prof topic: hours / questions".

Exam 1 (40): Beck fluids & electrolytes 7 / 28; Beck acid-base 3 / 12. Total 10 h / 40.
Exam 2 (60 = 54 section + 6 cum): Smith BPH & UI 1.5 / 6; Smith diuretics 1.5 / 6; Yendapally BPH & UI
  1.5 / 6; Yendapally diuretics 1.5 / 6; Long AKI & drug-induced nephrotoxicity 3 / 13; Beck BPH & UI 2 / 9;
  Beck intro to CKD & renal dosing 2 / 8. Cum: Beck fluids & electrolytes 4, Beck acid-base 2.
Exam 3 (60 = 48 + 12): Smith CKD-MBD 1.5 / 6; Smith anemia of CKD 1.5 / 6; Yendapally CKD-MBD 1.5 / 6;
  Yendapally anemia 1.5 / 6; Beck CKD-MBD 3 / 12; Beck anemia 3 / 12. Cum: Smith BPH & UI 1, Smith
  diuretics 1, Yendapally BPH & UI 1, Yendapally diuretics 1, Long AKI 3, Beck F&E 2, Beck acid-base 1,
  Beck BPH & UI 1, Beck intro CKD & renal dosing 1.
Exam 4 (60 = 48 + 12): Smith transplant 1.5 / 6; Yendapally transplant 1.5 / 6; Long medications in
  dialysis 3 / 12; Long solid organ transplant 6 / 24. Cum (some cells shared across two topics):
  Smith BPH&UI+diuretics 1, Smith MBD+anemia 1, Yendapally BPH&UI+diuretics 1, Yendapally MBD+anemia 1,
  Long AKI 2, Beck F&E+acid-base 1, Beck BPH&UI+intro CKD 1, Beck MBD 2, Beck anemia 2.
Prep quizzes: E1 Beck 10 (total 10); E2 Smith 3, Yendapally 3, Long 4, Beck 5 (15); E3 Smith 5,
  Yendapally 5, Long 1, Beck 9 (20); E4 Smith 3, Yendapally 3, Long 12, Beck 2 (20).
Arithmetic checked 2026-12-28: every row sum matches its printed total except Exam 4 lecture hours, where
  the rows sum to 12 (1.5+1.5+3+6) and the PDF prints 11. Section questions run 4 per lecture hour
  except Long AKI (3 h / 13) and Beck BPH & UI (2 h / 9).
Conflicts with the syllabus (not resolved; ask Louis if it matters):
- Anemia of CKD: syllabus class outline gives Thu 1/28 to Jahnke/Long; this PDF gives Beck 3 h / 12 and
  no Long or Jahnke row on Exam 3.
- Drug-induced nephrotoxicity is Long's, Exam 2 (this PDF), so the drug list tab places it under Exam 2.
  Erectile dysfunction has no row here; it stays under Exam 2 by guess (BPH & UI lectures).
Use: practice exams mirror these counts per professor and topic (core `exams[].parts`), and the
  exam-groups folders split by the same professor rows.

## Waiting on Louis
- Louis's yes on the 133 questions (Beck F&E, Long AKI, Long dialysis) (shown at /preview/ once Pages is on; asks-first rule for content).
- The 1/19 AKI and 2/2 dialysis transcripts or filled-in slides; the Sample AKI Staging Questions answer key;
  the dialysis Study Tools when Canvas posts them.
- The other decks (Beck acid-base deck; Smith, Yendapally, Beck Exam 2 decks; Long dialysis and transplant).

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
- Weekly kit update: the kit's COURSES.md records Renal attached to the Kit updater on 2026-12-24.

## Restore after a container restart
Clone this repo and lglouis3-create/exam-drill-kit; re-read the syllabus from Drive by the id above.
