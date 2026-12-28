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
   {id:'drugs', name:'Mechanisms and nephrotoxic drugs', cite:'slides 29\u201341'},
   {id:'cin',   name:'Contrast-induced nephropathy',     cite:'slides 59\u201363'}]},
];

const QUESTIONS = [];
