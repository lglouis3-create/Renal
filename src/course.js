/* ==========================================================================
   COURSE MANIFEST — everything that is specific to this course lives here.
   The engine (shell.html, views.js) reads COURSE and nothing else about the
   course. Fill this in first; the checks read it too.
   ==========================================================================
   id, title, short   names shown in the header and the page title
   output             file name of the built page (the site serves it under this name)
   atlas              true only when atlas.js carries drawn structures for an Atlas tab
   atlasTitle, atlasNoun, atlasExampleLabel
                      optional, the Atlas's own words: its heading (default
                      'Functional group atlas'); what one tile is, a word
                      ('structure', plural + "s") or [one, many] (default
                      ['group', 'groups']), used in its intro, search box and
                      count; the label before a tile's `e` line (default 'e.g.';
                      '' drops it, for `e` lines that are facts, not examples)
   ns                 storage namespace: keep it the same for the whole course so
                      progress carries from Exam 1 through the final
   oldCachePrefix     optional, only for a drill that had its own service worker
                      before it moved onto the core: that worker's cache name
                      prefix (for example 'phar4342-drill-'); the core's worker
                      deletes those caches. It must end with '-'.
   professors         names exactly as the questions' `prof` field spells them
   lectures           one entry per deck: `deck` is the file name as the citations
                      spell it (dots in the stem become underscores), `exam` the
                      exam it is tested on, `module` the block the course groups
                      it under. Questions are labelled by the deck their `cite`
                      names, so every cite must name its deck.
   exams              blueprint per exam: questions, minutes, select-all count,
                      and the pools with their marks. A pool `filter` is an object
                      of field:value that a question must match; a value may be
                      an array meaning "one of". Pools' marks add up to `questions`.
                      `date` is the string shown in the header; add `when` (ISO)
                      and the page counts the days down to it.
                      Optional `typed: true`: this exam's papers draw the
                      numeric and matching items too (typed and picked on the
                      paper); without it they stay off papers.
                      Optional `blueprint`: use it only when the professor has
                      announced counts per topic. See the commented example.
   activeExam         which exam the simulator and the weighted pass follow
   skills             this course's taxonomy of what a question asks the student
                      to do; every question carries one `skill`; Weak spots groups
                      by it. Replace the defaults with the kinds this course
                      tests (a drug course: brand, generic, category, indication,
                      essential; a calculation course: setup, unit, algebra, …).
   paceDefault        review pace for a new profile: cram | weekly | semester
   scheduler          which scheduler picks the next question (core/README.md
                      "The scheduler"). model 'concept' (the default when the
                      field is absent): concepts are scheduled by box, and an
                      exam with a `when` shortens the day-clock gap for the
                      concepts its pools cover. preset:'calc' for a
                      calculation course: no two questions of one skill in a
                      row, and due questions of earlier lectures mixed in.
                      model 'fsrs': FSRS-7 per question (ts-fsrs, from the
                      kit's core/vendor/, which the build then inlines).
                      model 'concept-fsrs' (off by default): FSRS-7 per
                      concept with question rotation; it ships with
                      compare:true, which assigns each concept at random to
                      it or to 'concept' and logs which.
   files              the data files, in the order the build puts them into the
                      page: atlas.js and diagrams.js, then every question file
                      (q<N>_<topic>.js), the first of which declares TOPICS and
                      QUESTIONS. Add each new question file here. The list
                      belongs to the course, so a core update (which replaces
                      build.py) keeps it; without the field the build uses
                      ['atlas.js', 'diagrams.js', 'q1_topics.js']. A question
                      file in src/ that is not listed stops the build.
   manifest           optional: {description, orientation} for the web
                      manifest the build writes (description: one sentence;
                      orientation: 'portrait-primary', 'any', ... as the web
                      manifest allows). Leave it out and the manifest has
                      neither.
   tools              optional: the course's own tables for three core tools.
                      They live here because a core update copies the tools
                      over the course's copies (Mode 7) and never replaces
                      course.js. Every field is optional; the build stops on a
                      field name that no tool reads.
                        citeAliases   cite_check.py: how a citation spells a
                                      deck, in lower case -> the file on disk,
                                      or null for a deck that is not a PDF on
                                      hand (its slide numbers are then
                                      reported unchecked)
                        citeLectures  cite_check.py: lecture number -> file,
                                      only for "Lecture #11" citations that
                                      number a lecture differently from the
                                      digits of its `lectures` id
                        citeBareMap   cite_check.py: a deck named in words in
                                      a citation ('Absorption I slide 24') ->
                                      its file, or null
                        explainTerms  explain_check.js: ['gloss key', 'regex
                                      source'] for each term the course leans
                                      on; one whose key is not in the glossary
                                      is reported where it is used. Appended
                                      to the kit's own list.
                        harvestMasks  harvest_mask.py: ['images.json key',
                                      ['phrase', ...]] for each question crop
                                      that prints its own answer; the phrases
                                      are whited out on the question image
   features           optional: the feature modules this course switches on,
                      {<name>: {version:'v1', ...options}}, each copied from
                      the kit's features/<name>/current/ to src/features/<name>/
                      (the kit's features/README.md). The version pins it; only
                      Mode 7 changes it. Leave it out and the page has no
                      module code at all.
   numeric            optional, for a course with typed calculations:
                      {margin: 0.02} reads a typed number with its unit after
                      it (2.6 hr, 0.17 1/hr), never joins two numbers, and
                      grades an item within max(tol, margin x |key|). Leave it
                      out and typed numbers are read and graded as before
                      (core/README.md, Typed numbers).
   kit                {core:'<kit commit>'}: the exam-drill-kit commit this
                      src/ engine was copied from (core/), written when the
                      course is set up; only Mode 7 (a drill update) changes it
   ========================================================================== */
const COURSE = {
  id: 'phar4345',
  title: 'PHAR 4345 — Pharmacotherapeutics IV: Renal Disorders',
  short: 'PHAR 4345',
  ns: 'phar4345-drill',
  output: 'PHAR4345_Drill.html',
  atlas: false,
  professors: ['Long', 'Smith', 'Beck', 'Yendapally'],

  lectures: [
    {id:'FE', deck:'Fluid_Electrolytes_STUDENT_2027.pdf', label:'Fluid and electrolytes (Mon 1/4\u2013Thu 1/7)', prof:'Beck', exam:1, module:'Beck'},
    {id:'AKI', deck:'AKI_lecture_spring_2027_students.pdf', label:'AKI and drug-induced nephrotoxicity (Tue 1/19)', prof:'Long', exam:2, module:'Long'},
    {id:'DIAL', deck:'Dialysis_Lecture_2027_students.pdf', label:'Medications in dialysis (Tue 2/2)', prof:'Long', exam:4, module:'Long'},
  ],

  exams: [
    {id:'exam1', name:'Exam 1 (fluids and electrolytes)', date:'Mon 1/11, 10:30 am', when:'2027-01-11T10:30',
     questions:28, minutes:null, sata:0,
     blurb:'Exam 1 has 40 questions in 60 minutes; 28 of them are on Dr. Beck\u2019s fluids and electrolytes lectures. This paper covers only those until the acid-base deck arrives.',
     pools:[
       {key:'fe', name:'Beck: fluids and electrolytes', marks:28, filter:{exam:1}},
     ]},
    {id:'exam2', name:'Exam 2 (Dr. Long section)', date:'Mon 1/25, 9:30 am', when:'2027-01-25T09:30',
     questions:13, minutes:null, sata:0,
     blurb:'Exam 2 has 60 questions in 90 minutes; 13 of them are on Dr. Long\u2019s AKI and drug-induced nephrotoxicity lecture. This paper covers only that lecture until the other Exam 2 decks arrive.',
     pools:[
       {key:'aki', name:'Long: AKI and drug-induced nephrotoxicity', marks:13, filter:{exam:2}},
     ]},
    {id:'exam4', name:'Exam 4 (Dr. Long dialysis section)', date:'Mon 2/8, 9:30 am', when:'2027-02-08T09:30',
     questions:12, minutes:null, sata:0,
     blurb:'Exam 4 has 60 questions in 90 minutes; 12 of them are on Dr. Long\u2019s medications in dialysis lecture. This paper covers only that lecture until the transplant decks arrive.',
     pools:[
       {key:'dial', name:'Long: medications in dialysis', marks:12, filter:{exam:4}},
     ]},
  ],
  activeExam: 'exam1',

  skills: [
    {id:'recall', label:'Recall the fact',            short:'Recall'},
    {id:'tell',   label:'Tell apart',                 short:'Tell apart'},
    {id:'apply',  label:'Apply to a case',            short:'Apply'},
    {id:'read',   label:'Read a figure or scheme',    short:'Read'},
    {id:'calc',   label:'Calculate',                  short:'Calc'},
  ],

  paceDefault: 'weekly',

  scheduler: {model:'concept'},

  files: ['atlas.js', 'diagrams.js',
          'q1_topics.js', 'q2_AKI.js', 'q3_dialysis.js', 'q4_FE.js'],                 // add each new question file here, in order

  tools: {citeAliases:{}, citeLectures:{}, citeBareMap:{},   // the course's tables for cite_check.py,
          explainTerms:[], harvestMasks:[]},                  // explain_check.js and harvest_mask.py

  kit: {core: 'e2f7003ff4f7168303c6498f1cca96e2ef4559be'},                         // the kit commit src/ was copied from (set at setup)
};
