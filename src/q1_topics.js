/* ==========================================================================
   TOPICS and the first question file.
   ==========================================================================
   TOPICS is the Topics tab: one entry per topic with its subtopics and the
   slide ranges they cover. Every question names a topic id and a sub id from
   here. Keep this array at the top of the first question file so it is
   declared before any question uses it.

   A topic with `optional: true` is kept in the bank but outside the active exam
   (material a professor left off the assigned pages): its line on Topics says
   "Optional", its own Start and subtopics reach it, and it is left out of
   "Everything", the passes, exam papers, Weak spots' review list and the mastered
   and pool counts. The mark is per topic; put such questions in a topic of their own.

   Dr. Long’s AKI questions are in q2_AKI.js; every cite names the deck and slide.
   ========================================================================== */
const TOPICS = [
 {id:'aki', name:'Acute kidney injury', prof:'Long', open:true,
  cite:'AKI (Tue 1/19) \u2014 AKI_lecture_spring_2027_students.pdf',
  subs:[
   {id:'markers',   name:'Markers of kidney function',          cite:'slides 3\u20138'},
   {id:'stage',     name:'Definition and staging (KDIGO, RIFLE)', cite:'slides 9\u201312'},
   {id:'etiology',  name:'Prerenal, intrinsic and postrenal AKI', cite:'slides 13\u201325'},
   {id:'labs',      name:'Urinalysis, FENa and FEurea',          cite:'slides 26\u201328'},
   {id:'treat',     name:'Prevention, supportive care, dialysis', cite:'slides 42\u201350, 64\u201368'},
   {id:'diuretics', name:'Volume overload and loop diuretics',   cite:'slides 51\u201358'}]},
 {id:'dikd', name:'Drug-induced nephrotoxicity', prof:'Long', open:true,
  cite:'AKI (Tue 1/19) \u2014 AKI_lecture_spring_2027_students.pdf, slides 29\u201341, 59\u201363',
  subs:[
   {id:'drugs', name:'Nephrotoxic drugs and contrast-induced nephropathy', cite:'slides 29\u201341, 59\u201363'}]},
 {id:'dial', name:'Medications in dialysis', prof:'Long', open:true,
  cite:'Dialysis (Tue 2/2) \u2014 Dialysis_Lecture_2027_students.pdf',
  subs:[
   {id:'indic',  name:'Indications, CKD stage 5 and dry weight',   cite:'slides 4\u201314'},
   {id:'access', name:'Hemodialysis access and timing',            cite:'slides 17\u201323'},
   {id:'hdcomp', name:'Hemodialysis complications',                cite:'slides 24\u201332'},
   {id:'pd',     name:'Peritoneal dialysis and HD vs PD',          cite:'slides 33\u201339'},
   {id:'dosing', name:'Drug dosing in dialysis',                   cite:'slides 40\u201346'}]},
];

const QUESTIONS = [];
