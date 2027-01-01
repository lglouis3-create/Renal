# Log

## 2026-12-13 — setup (Mode 1, step 1)
- Created the repository in Louis's Chrome on his request; attached to the session.
- Read the syllabus from Drive; recorded the exam rules, exam schedule and lecture schedule in `CLAUDE.md`.
- Copied the kit's `template/` and `core/` (e2f7003) into `src/`; filled the course name, namespace, output file and instructors in `course.js`.
- Not done: no lecture material exists yet, so no questions, no build, no checks run (NOT RUN: `core/run_checks.sh`, nothing to build), Pages not switched on.

## 2026-12-16 — feature picks recorded
- Louis picked fill-in and matching, calculation practice, the structure viewer, and one folder per exam split by professor (DEENT as reference). Recorded in `CLAUDE.md`; not picked: no-going-back exams.
- Folder layout and structure viewer exist only as DEENT course copies (kit port queue items 37 and 41); to be built into the kit before they are switched on here.
- Not done: no lecture material yet, so no build and no checks (NOT RUN).

## 2026-12-17 — kit features ready
- Kit modules `exam-groups` v2 and `structure-atlas` v2 merged into the kit (off by default) on Louis's yes. Nothing switched on in this course yet; that waits for the first Renal slides and the re-check Louis asked for.
- Checks: NOT RUN in this repo (no course content to build).

## 2026-12-18 — drug list tab planned
- Louis asked for the drug list tab. `tools/make_drug_tables.py` wrote `src/drug_tables.js` from his course drug list (9 tables, 101 rows; one spelling fix he approved: etelcalcetide). Not switched on yet: the site waits on the first slides.
- Checks: NOT RUN (no site build yet); the data file loads in node (9 tables).

## 2026-12-28 — first ingest: Long, AKI and drug-induced nephrotoxicity
- Handoff from the renal-exam-drill channel recorded; question-distribution PDF figures copied into CLAUDE.md.
- Ingested the AKI student deck (69 slides) and the concept map; 49 questions written in `src/q2_AKI.js`
  (single, select-all, 7 matching, 5 numeric, 1 fill-in), every one cited by slide.
- DiPiro 13e Ch 64 and Ch 68 compared against the deck (subagent, full read); conflicts in `note` fields and
  OPEN_QUESTIONS 4-5. Slides keyed throughout.
- Sample questions removed; course.js lecture, Exam 2 (Long section) and files filled in.

## 2026-12-29 — second ingest: Long, medications in dialysis (Exam 4)
- Ingested the dialysis student deck (47 slides, 22 with blanks); 30 questions in `src/q3_dialysis.js`
  (single, select-all, 7 matching, 1 numeric), every one cited by slide. New topic `dial`, Exam 4 Long-section paper.
- DiPiro 13e Ch 67 compared against the deck (subagent, full read); conflicts in `note` fields and OPEN_QUESTIONS 7-8.

## 2026-12-30 — third ingest: Beck, fluid and electrolytes (Exam 1)
- Ingested the F&E deck (102 slides, no blanks); equations on slides 8, 65, 76, 79 read from the pptx XML/images.
- 54 questions in `src/q4_FE.js` (10 numeric, 6 matching, 3 select-all), topics fluids, kmg, na, caphos; Exam 1 paper (28 q), now active.
- DiPiro 13e Ch 70 and 72 compared (subagent, full read); conflicts in `note` fields and OPEN_QUESTIONS 9.
- `src/browser_test.js`: the storage-denied check assumed `TOPICS[0]` opens on a multiple-choice item; with `fluids` first, a numeric or matching item drawn first failed it at random. Patched the same way as the kit pull request (fix/denied-storage-typed-first); the next kit update brings the merged version.
- Checks: 38 PASS, 0 FAIL, 0 NOT RUN, 1 REPORT (explain_check: 98 of 133 questions with at least one explanation issue).
- 2027-01-01: `src/optional_test.js` and `src/browser_test.js` match kit PR #135 (typed first item; subtopics of about 3 questions). optional_test 54 passed.
