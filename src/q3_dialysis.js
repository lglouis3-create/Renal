/* Dr. Long — Medications in dialysis (Tue 2/2), Exam 4.
   Source: the student deck Dialysis_Lecture_2027_students.pdf (47 slides, posted on Canvas).
   Slides with fill-in blanks (4, 7, 8, 9, 10, 11, 12, 19, 20, 21, 23, 25, 26, 27, 29, 32, 37, 38,
   43, 44, 45, 46) are keyed only where another slide prints the word; the rest wait for the
   lecture transcript or Louis's filled-in slides. */
QUESTIONS.push(

/* ---- indications and goals (slides 4–14) ------------------------------ */
{id:'dia-i1', type:'match', skill:'recall', prof:'Long', tier:'new', topic:'dial', sub:'indic', concept:'dia-aeiou-criteria',
 tags:['matching'], source:'slide',
 stem:'Match each dialysis indication to the point at which Dr. Long says to dialyze.',
 left:'Indication', right:'Dialyze when',
 pairs:[
  {l:'Metabolic acidosis', r:'All other treatments have failed and/or the patient is symptomatic', why:'Slide 9.'},
  {l:'Hyperkalemia', r:'K\u207a >6.5 mEq/L or rapidly rising despite other treatments', why:'Slide 10.'},
  {l:'Volume overload', r:'Overload is refractory to diuretics', why:'Slide 12.'},
  {l:'Uremia', r:'Overt signs and symptoms are present', why:'Slide 13.'}],
 teach:'Each AEIOU indication has its own trigger: acidosis after other treatment fails, potassium above 6.5 mEq/L or rising, overload that diuretics cannot fix, and overt uremic signs such as encephalopathy, pericarditis or bleeding (slides 9\u201313).',
 cite:'Dialysis (Dialysis_Lecture_2027_students.pdf) slides 9\u201313'},

{id:'dia-i2', skill:'recall', prof:'Long', tier:'new', topic:'dial', sub:'indic', concept:'dia-dry-weight',
 tags:['recall'], source:'slide',
 stem:'What is a dialysis patient\u2019s dry weight?',
 options:[
  {t:'The target post-dialysis weight at which the patient is normotensive and free of edema', correct:true, why:'Slide 14 defines dry weight in these words.'},
  {t:'The patient\u2019s weight before the dialysis session starts', correct:false, why:'Dry weight is a post-dialysis target (slide 14); the pre-session weight carries the fluid gained since the last session.'},
  {t:'The ideal body weight calculated from height', correct:false, why:'Slide 14 defines dry weight by blood pressure and edema, not by height.'},
  {t:'The lowest weight the patient can reach during ultrafiltration', correct:false, why:'A dry weight set too low is a risk factor for intradialytic hypotension (slide 26), not the goal.'}],
 teach:'Returning the patient to dry weight is one of the goals of dialysis, with a normal quality-adjusted life expectancy and adequate removal of urea and other toxins (slide 14).',
 cite:'Dialysis (Dialysis_Lecture_2027_students.pdf) slide 14'},

{id:'dia-i3', skill:'apply', prof:'Long', tier:'new', topic:'dial', sub:'indic', concept:'dia-uremia-signs', multi:true,
 tags:['list'], source:'slide',
 stem:'Which findings are overt signs of uremia that indicate dialysis? Select all that apply.',
 options:[
  {t:'Encephalopathy', correct:true, why:'Slide 13 lists encephalopathy.'},
  {t:'Pericarditis', correct:true, why:'Slide 13 lists uremic pericarditis.'},
  {t:'Uremic bleeding', correct:true, why:'Slide 13 lists uremic bleeding.'},
  {t:'Serum bicarbonate above normal', correct:false, why:'CKD lowers bicarbonate through bicarbonate loss and reduced acid excretion (slide 9); a high bicarbonate is not a uremic sign.'},
  {t:'Hypotension during the session', correct:false, why:'Intradialytic hypotension is a complication of hemodialysis (slide 26), not an indication.'}],
 teach:'Uremia means the kidneys cannot filter uremic wastes from the blood. Dialysis starts when overt signs appear: a sudden, sharp decline in mental status, encephalopathy, uremic bleeding or pericarditis (slide 13).',
 cite:'Dialysis (Dialysis_Lecture_2027_students.pdf) slide 13'},

{id:'dia-i4', skill:'recall', prof:'Long', tier:'new', topic:'dial', sub:'indic', concept:'dia-ckd-stage5',
 tags:['recall'], source:'slide',
 stem:'Which GFR defines CKD stage 5?',
 options:[
  {t:'<15 mL/min/1.73 m\u00b2 or dialysis dependent', correct:true, why:'Slide 7: stage 5 is GFR <15 mL/min/1.73 m\u00b2 or dialysis dependent.'},
  {t:'15\u201329 mL/min/1.73 m\u00b2', correct:false, why:'This is stage 4 on slide 7.'},
  {t:'30\u201359 mL/min/1.73 m\u00b2', correct:false, why:'This is stage 3 on slide 7.'},
  {t:'60\u201389 mL/min/1.73 m\u00b2 with kidney damage', correct:false, why:'This is stage 2 on slide 7.'}],
 teach:'The CKD stages on slide 7 fall by GFR: >90 with damage (1), 60\u201389 with damage (2), 30\u201359 (3), 15\u201329 (4), and <15 or dialysis dependent (5). ESRD is the requirement of renal replacement therapy.',
 cite:'Dialysis (Dialysis_Lecture_2027_students.pdf) slide 7'},

/* ---- hemodialysis access and timing (slides 17–23) -------------------- */
{id:'dia-a1', type:'match', skill:'tell', prof:'Long', tier:'new', topic:'dial', sub:'access', concept:'dia-access-mature',
 tags:['matching'], source:'slide',
 stem:'Match each hemodialysis access to its time to maturity.',
 left:'Access', right:'Mature time',
 pairs:[
  {l:'AV fistula', r:'1\u20133 months', why:'Slide 22.'},
  {l:'AV graft', r:'2\u20133 weeks', why:'Slide 22.'},
  {l:'Central venous catheter', r:'Immediate', why:'Slide 22.'}],
 teach:'The fistula takes longest to mature but survives longest with the fewest complications; the catheter is usable at once but survives the shortest time with the most complications (slide 22).',
 note:'The DiPiro 13e Ch 67 text (p. 8) appears to give about 1\u20132 months for a fistula and 2\u20134 weeks for a graft (extracted text unclear, not confirmed on the page); slide 22 gives 1\u20133 months and 2\u20133 weeks. An exam written from the lecture keys the slide.',
 cite:'Dialysis (Dialysis_Lecture_2027_students.pdf) slide 22'},

{id:'dia-a2', skill:'tell', prof:'Long', tier:'new', topic:'dial', sub:'access', concept:'dia-access-preferred',
 tags:['recall'], source:'slide',
 stem:'Which hemodialysis access is the preferred long-term access?',
 options:[
  {t:'Arteriovenous fistula', correct:true, why:'Slide 19: the AV fistula, made by joining an artery and a vein in the arm with no foreign substance embedded, is the preferred long-term access.'},
  {t:'Arteriovenous graft', correct:false, why:'Slide 20: the graft is the alternative when veins are too small or weak.'},
  {t:'Central venous catheter', correct:false, why:'Slide 21: the CVC is kept only until a fistula or graft can be used, and carries the highest risk of thrombosis and infection.'},
  {t:'Peritoneal catheter', correct:false, why:'The PD catheter is the access for peritoneal dialysis (slide 34), not hemodialysis.'}],
 teach:'Survival time runs fistula > graft > catheter and complication risk the reverse (slide 22). A fistula can be difficult in the elderly and in peripheral vascular disease (slide 19).',
 cite:'Dialysis (Dialysis_Lecture_2027_students.pdf) slides 19\u201322'},

{id:'dia-a3', skill:'apply', prof:'Long', tier:'new', topic:'dial', sub:'access', concept:'dia-cvc-use',
 tags:['case'], source:'slide',
 stem:'A patient presents with refractory hyperkalemia and needs dialysis today. No access is in place. Which access is used?',
 options:[
  {t:'Central venous catheter', correct:true, why:'Slides 21\u201322: a CVC is used when immediate access is needed for urgent dialysis; it is usable immediately.'},
  {t:'AV fistula', correct:false, why:'A fistula takes 1\u20133 months to mature (slide 22).'},
  {t:'AV graft', correct:false, why:'A graft takes 2\u20133 weeks to mature (slide 22).'},
  {t:'Peritoneal dialysis catheter', correct:false, why:'A PD catheter takes a few days to 2 weeks to mature (slide 34).'}],
 teach:'Urgent dialysis needs access the same day, and only the CVC matures immediately. It is kept until a fistula or graft can be used because it carries the highest risk of thrombosis and infection and must be kept dry (slides 21\u201322).',
 cite:'Dialysis (Dialysis_Lecture_2027_students.pdf) slides 21\u201322'},

{id:'dia-a4', skill:'recall', prof:'Long', tier:'new', topic:'dial', sub:'access', concept:'dia-timing',
 tags:['recall'], source:'slide',
 stem:'Which description fits planned dialysis initiation?',
 options:[
  {t:'Modality chosen and access ready for use before initiation', correct:true, why:'Slide 23: planned initiation means the modality is chosen before initiation and the access is ready for use.'},
  {t:'Access not ready for use at initiation', correct:false, why:'Slide 23 places this under unplanned initiation.'},
  {t:'Dialysis started with a modality that may not be the patient\u2019s choice', correct:false, why:'Slide 23 places this under unplanned initiation.'},
  {t:'Dialysis started more than 48 hours after presentation', correct:false, why:'That defines non-urgent timing on slide 23, a separate axis from planned versus unplanned.'}],
 teach:'Slide 23 sorts initiation two ways: by timing (urgent versus non-urgent, more than 48 hours after presentation) and by preparation (planned, with modality and access ready, versus unplanned).',
 cite:'Dialysis (Dialysis_Lecture_2027_students.pdf) slide 23'},

/* ---- hemodialysis complications (slides 24–32) ------------------------ */
{id:'dia-c1', skill:'recall', prof:'Long', tier:'new', topic:'dial', sub:'hdcomp', concept:'dia-mortality',
 tags:['recall'], source:'slide',
 stem:'What causes the largest share of deaths among patients on hemodialysis?',
 options:[
  {t:'Complications of cardiovascular disease', correct:true, why:'Slide 24: about 40% of deaths are related to complications of cardiovascular disease.'},
  {t:'Infection', correct:false, why:'Slide 24 names infection as the second most common cause of death.'},
  {t:'Hyperkalemia', correct:false, why:'Slide 24 does not list hyperkalemia as a leading cause of death.'},
  {t:'Access thrombosis', correct:false, why:'Thrombosis is an access complication (slide 31), not the leading cause of death on slide 24.'}],
 teach:'Mortality is higher on dialysis than in healthy patients or transplant recipients: about 40% of deaths are cardiovascular and infection is second (slide 24).',
 cite:'Dialysis (Dialysis_Lecture_2027_students.pdf) slide 24'},

{id:'dia-c2', skill:'recall', prof:'Long', tier:'new', topic:'dial', sub:'hdcomp', concept:'dia-infection-tx',
 tags:['recall'], source:'slide',
 stem:'A patient with a hemodialysis catheter has a suspected catheter-related infection. Which order of treatment steps matches Dr. Long\u2019s approach?',
 options:[
  {t:'Blood cultures \u2192 broad-spectrum antibiotic \u2192 narrow to culture results \u2192 remove catheter if needed', correct:true, why:'The treatment sequence on slide 25.'},
  {t:'Remove catheter \u2192 blood cultures \u2192 broad-spectrum antibiotic \u2192 narrow to culture results', correct:false, why:'Catheter removal is the last step, "if needed", on slide 25.'},
  {t:'Narrow-spectrum antibiotic \u2192 blood cultures \u2192 broaden if no response', correct:false, why:'Slide 25 starts broad and narrows to the culture result, not the reverse.'},
  {t:'Broad-spectrum antibiotic \u2192 blood cultures \u2192 continue broad therapy for the full course', correct:false, why:'Cultures come first to identify the pathogen, and therapy is narrowed to the result (slide 25).'}],
 teach:'Cultures identify the pathogen before antibiotics start, empiric broad-spectrum therapy covers the patient meanwhile, and the result narrows it. Common pathogens come from the skin, and the CVC carries the highest risk (slide 25).',
 cite:'Dialysis (Dialysis_Lecture_2027_students.pdf) slide 25'},

{id:'dia-c3', skill:'apply', prof:'Long', tier:'new', topic:'dial', sub:'hdcomp', concept:'dia-idh-definition',
 tags:['case'], source:'slide',
 stem:'During hemodialysis a patient\u2019s systolic blood pressure falls from 142 to 118 mmHg. Does this meet the definition of intradialytic hypotension?',
 options:[
  {t:'Yes: SBP fell by more than 20 mmHg', correct:true, why:'Slide 26: intradialytic hypotension is a fall in SBP of >20 mmHg or in MAP of >10 mmHg; 142 \u2212 118 = 24 mmHg.'},
  {t:'No: SBP must fall by more than 40 mmHg', correct:false, why:'Slide 26 sets the SBP threshold at >20 mmHg.'},
  {t:'No: SBP must fall below 90 mmHg', correct:false, why:'Slide 26 defines it by the size of the fall, not an absolute value.'},
  {t:'No: only a MAP fall counts', correct:false, why:'Slide 26 accepts either an SBP fall of >20 mmHg or a MAP fall of >10 mmHg.'}],
 teach:'Intradialytic hypotension occurs in 20\u201330% of sessions, brings nausea and vomiting, lowers dialysis efficacy and raises mortality (slide 26).',
 cite:'Dialysis (Dialysis_Lecture_2027_students.pdf) slide 26'},

{id:'dia-c4', skill:'recall', prof:'Long', tier:'new', topic:'dial', sub:'hdcomp', concept:'dia-idh-risk', multi:true,
 tags:['list'], source:'slide',
 stem:'Which are key risk factors for intradialytic hypotension? Select all that apply.',
 options:[
  {t:'Low target dry weight', correct:true, why:'Slide 26: hypovolemia and a low target dry weight.'},
  {t:'Meal ingestion before or during dialysis', correct:true, why:'Slide 26.'},
  {t:'Diastolic dysfunction', correct:true, why:'Slide 26.'},
  {t:'Midodrine taken 30 minutes before dialysis', correct:false, why:'Midodrine prevents hypotension (slide 28).'},
  {t:'Antihypertensives taken in the evening after dialysis', correct:false, why:'Slide 28 counsels this timing to prevent hypotension; medications taken before dialysis are the risk (slide 26, slide 46).'}],
 teach:'Hypovolemia, a low dry weight, diastolic dysfunction, food around the session and blood-pressure-lowering medications before dialysis all raise the risk (slide 26), which is why antihypertensives are moved to the evening or after the session (slides 28, 46).',
 cite:'Dialysis (Dialysis_Lecture_2027_students.pdf) slides 26, 28'},

{id:'dia-c5', skill:'apply', prof:'Long', tier:'new', topic:'dial', sub:'hdcomp', concept:'dia-idh-acute',
 tags:['case'], source:'slide',
 stem:'A patient becomes hypotensive in the middle of a hemodialysis session. Which is an acute management step?',
 options:[
  {t:'Decrease the ultrafiltration rate', correct:true, why:'Slide 27 lists decreasing the ultrafiltration rate, with Trendelenburg position, a shorter session and a fluid bolus.'},
  {t:'Increase the ultrafiltration rate', correct:false, why:'Removing fluid faster worsens hypotension; slide 27 decreases the rate.'},
  {t:'Lengthen the session', correct:false, why:'Slide 27 decreases the duration of the session.'},
  {t:'Start midodrine in the middle of the session', correct:false, why:'Midodrine is given 30 minutes before hemodialysis for prevention (slide 28).'}],
 teach:'Acute steps on slide 27: Trendelenburg position, lower ultrafiltration rate, shorter session, and a bolus of 100\u2013200 mL normal saline IV, 10\u201320 mL 23.4% hypertonic saline IV over 3\u20135 minutes, or 12.5 g mannitol.',
 cite:'Dialysis (Dialysis_Lecture_2027_students.pdf) slide 27'},

{id:'dia-c6', skill:'recall', prof:'Long', tier:'new', topic:'dial', sub:'hdcomp', concept:'dia-midodrine',
 tags:['recall'], source:'slide',
 stem:'How is midodrine used to prevent intradialytic hypotension?',
 options:[
  {t:'2.5\u201310 mg PO 30 minutes before hemodialysis, starting at 2.5 mg', correct:true, why:'Slide 28.'},
  {t:'2.5\u201310 mg PO at bedtime after hemodialysis', correct:false, why:'Bedtime and after-dialysis timing is the counseling for antihypertensives (slide 28); midodrine is given before the session.'},
  {t:'12.5 g IV during the session', correct:false, why:'12.5 g is the mannitol bolus for acute hypotension (slide 27).'},
  {t:'2 mg instilled per catheter lumen', correct:false, why:'2 mg/2 mL per lumen is the alteplase dose for catheter thrombosis (slide 32).'}],
 teach:'Midodrine is an \u03b1\u2081 agonist: vasoconstriction raises blood pressure. It is started at 2.5 mg and titrated; droxidopa is the alternative (slide 28).',
 cite:'Dialysis (Dialysis_Lecture_2027_students.pdf) slide 28'},

{id:'dia-c7', skill:'tell', prof:'Long', tier:'new', topic:'dial', sub:'hdcomp', concept:'dia-midodrine-moa',
 tags:['mechanism'], source:'slide',
 stem:'What is midodrine\u2019s mechanism in preventing intradialytic hypotension?',
 options:[
  {t:'\u03b1\u2081 agonist causing vasoconstriction', correct:true, why:'Slide 28: alpha-1 agonist \u2192 vasoconstriction of blood vessels \u2192 \u2191 BP.'},
  {t:'\u03b2\u2081 agonist increasing heart rate', correct:false, why:'Slide 28 names alpha-1 agonism, not beta-1.'},
  {t:'Volume expansion by osmotic effect', correct:false, why:'Osmotic volume expansion describes the mannitol and hypertonic saline boluses (slide 27).'},
  {t:'\u03b1\u2081 antagonist causing vasodilation', correct:false, why:'Vasodilation would lower blood pressure; slide 28 has midodrine as an agonist.'}],
 teach:'Constricting blood vessels raises blood pressure before the fluid shifts of the session begin, so midodrine is given 30 minutes ahead (slides 28, 46).',
 cite:'Dialysis (Dialysis_Lecture_2027_students.pdf) slide 28'},

{id:'dia-c8', skill:'recall', prof:'Long', tier:'new', topic:'dial', sub:'hdcomp', concept:'dia-cramps',
 tags:['recall'], source:'slide',
 stem:'Which agent is the second-line, off-label pharmacologic option for hemodialysis muscle cramps?',
 options:[
  {t:'Quinine', correct:true, why:'Slide 29: second line, off-label: quinine.'},
  {t:'Midodrine', correct:false, why:'Midodrine prevents intradialytic hypotension (slide 28), not cramps.'},
  {t:'Alteplase', correct:false, why:'Alteplase treats catheter thrombosis (slide 32).'},
  {t:'Mupirocin', correct:false, why:'Mupirocin is a topical antibiotic for infection prevention (slide 25).'}],
 teach:'Cramps come from decreased muscle perfusion, aggressive fluid removal, hypotension and electrolyte or acid-base imbalance. Acute care is 100\u2013200 mL normal saline, 10\u201320 mL hypertonic saline, or 50 mL of 50% glucose in non-diabetic patients; stretching, compression and an accurate dry weight help (slide 29).',
 note:'DiPiro 13e Ch 67 (p. 20, extracted text unclear) appears to list quinine with an FDA warning against off-label use for muscle cramps; slide 29 lists it as second line, off-label.',
 cite:'Dialysis (Dialysis_Lecture_2027_students.pdf) slide 29'},

{id:'dia-c9', skill:'apply', prof:'Long', tier:'new', topic:'dial', sub:'hdcomp', concept:'dia-cramps-glucose',
 tags:['case'], source:'slide',
 stem:'A patient with type 2 diabetes has an acute muscle cramp during hemodialysis. Which acute option on Dr. Long\u2019s list is avoided in this patient?',
 options:[
  {t:'50 mL of 50% IV glucose', correct:true, why:'Slide 29 limits 50 mL of 50% IV glucose to non-diabetic patients.'},
  {t:'100\u2013200 mL normal saline IV', correct:false, why:'Slide 29 lists normal saline without a diabetes restriction.'},
  {t:'10\u201320 mL hypertonic saline IV', correct:false, why:'Slide 29 lists hypertonic saline without a diabetes restriction.'},
  {t:'Stretching and massage', correct:false, why:'A non-pharmacologic option on slide 29 with no diabetes restriction.'}],
 teach:'All three acute options on slide 29 expand or draw fluid into the vascular space; the glucose option carries a glucose load, so it is reserved for non-diabetic patients.',
 cite:'Dialysis (Dialysis_Lecture_2027_students.pdf) slide 29'},

{id:'dia-c10', type:'match', skill:'tell', prof:'Long', tier:'new', topic:'dial', sub:'hdcomp', concept:'dia-other-comp',
 tags:['matching'], source:'slide',
 stem:'Match each hemodialysis complication to a key predisposing factor.',
 left:'Complication', right:'Predisposing factor',
 pairs:[
  {l:'Headache', r:'Caffeine withdrawal due to dialysis removal', why:'Slide 30.'},
  {l:'Pruritus', r:'Secondary hyperparathyroidism', why:'Slide 30 (also inadequate dialysis, skin dryness, histamine release).'},
  {l:'Nausea and vomiting', r:'Disequilibrium syndrome', why:'Slide 30 (also hypotension).'},
  {l:'Chest and back pain', r:'Unknown', why:'Slide 30.'}],
 teach:'Slide 30 lists the predisposing factors: nausea and vomiting (hypotension, disequilibrium syndrome), headache (caffeine withdrawal), pruritus (inadequate dialysis, dry skin, secondary hyperparathyroidism, histamine), chest and back pain (unknown).',
 cite:'Dialysis (Dialysis_Lecture_2027_students.pdf) slide 30'},

{id:'dia-c11', skill:'recall', prof:'Long', tier:'new', topic:'dial', sub:'hdcomp', concept:'dia-alteplase',
 tags:['recall'], source:'slide',
 stem:'How is alteplase (Cathflo Activase) used for an occluded hemodialysis catheter?',
 options:[
  {t:'2 mg/2 mL per lumen, dwell 30 minutes, aspirate, repeat once if still occluded', correct:true, why:'Slide 32: 2 mg/2 mL per catheter lumen, FDA approved; instill for 30 minutes, attempt to aspirate, may repeat if still occluded.'},
  {t:'2 mg/2 mL IV push systemically over 1 minute', correct:false, why:'Slide 32 instills alteplase into the catheter lumen, not systemically.'},
  {t:'12.5 g per lumen, dwell 3\u20135 minutes', correct:false, why:'12.5 g is the mannitol bolus and 3\u20135 minutes the hypertonic saline push for hypotension (slide 27).'},
  {t:'400 IU at bedtime', correct:false, why:'The 400 IU bedtime dose is the pharmacologic cramp option on slide 29.'}],
 teach:'Thrombosis is most common in CVCs and prevention matters most; catheter-locking solutions reduce it. Management is a forced saline flush, vascular surgery referral, or the thrombolytic alteplase into each lumen (slides 31\u201332).',
 cite:'Dialysis (Dialysis_Lecture_2027_students.pdf) slides 31\u201332'},

/* ---- peritoneal dialysis (slides 33–39) ------------------------------- */
{id:'dia-p1', type:'match', skill:'tell', prof:'Long', tier:'new', topic:'dial', sub:'pd', concept:'dia-pd-comp',
 tags:['matching'], source:'slide',
 stem:'Match each medical complication of peritoneal dialysis to its treatment.',
 left:'Complication', right:'Treatment',
 pairs:[
  {l:'Exacerbation of diabetes from the glucose load', r:'Intraperitoneal insulin', why:'Slide 36.'},
  {l:'Fibrin formation in the dialysate', r:'Intraperitoneal heparin', why:'Slide 36.'},
  {l:'Chemical peritonitis', r:'Discontinue PD additives', why:'Slide 36.'},
  {l:'Hyper- or hypocalcemia', r:'Alter the calcium content of the dialysate', why:'Slide 36.'},
  {l:'Heart failure exacerbation from fluid overload', r:'Increase ultrafiltration', why:'Slide 36 (\u00b1 diuretics if residual renal function).'}],
 teach:'PD complications follow from what the dialysate carries in or pulls out: glucose (insulin), additives (stop them), calcium (adjust dialysate), fluid (more ultrafiltration), and albumin or amino acid loss (diet, parenteral nutrition) (slide 36).',
 cite:'Dialysis (Dialysis_Lecture_2027_students.pdf) slide 36'},

{id:'dia-p2', skill:'tell', prof:'Long', tier:'new', topic:'dial', sub:'pd', concept:'dia-hd-vs-pd', multi:true,
 tags:['list'], source:'slide',
 stem:'Which are advantages of peritoneal dialysis over hemodialysis? Select all that apply.',
 options:[
  {t:'Better preservation of residual kidney function', correct:true, why:'Slide 38, PD advantages; HD brings a more rapid decline in residual function.'},
  {t:'Better hemodynamic stability', correct:true, why:'Slide 38, PD advantages (useful especially for the elderly and very young).'},
  {t:'Convenient intraperitoneal route for medications such as insulin', correct:true, why:'Slide 38, PD advantages.'},
  {t:'Low technique failure rate', correct:false, why:'A low technique failure rate is an HD advantage; PD has a high technique failure rate (slide 38).'},
  {t:'Convenient access for IV iron', correct:false, why:'An HD advantage on slide 38.'}],
 teach:'HD gives closer in-center monitoring, early detection of inadequate therapy and IV access; PD gives hemodynamic stability, residual function, less blood loss and the intraperitoneal route, at the cost of peritonitis, hernias and mechanical catheter problems (slide 38).',
 cite:'Dialysis (Dialysis_Lecture_2027_students.pdf) slide 38'},

{id:'dia-p3', skill:'recall', prof:'Long', tier:'new', topic:'dial', sub:'pd', concept:'dia-pd-catheter',
 tags:['recall'], source:'slide',
 stem:'How long does a peritoneal dialysis catheter take to mature?',
 options:[
  {t:'A few days to 2 weeks', correct:true, why:'Slide 34.'},
  {t:'Immediately', correct:false, why:'Immediate use describes the hemodialysis CVC (slide 22).'},
  {t:'1\u20133 months', correct:false, why:'1\u20133 months is the AV fistula (slide 22).'},
  {t:'6 months', correct:false, why:'No access on the slides takes 6 months; the longest is the fistula at 1\u20133 months (slide 22).'}],
 teach:'The PD catheter is a flexible tube in the abdomen with a short piece outside the body; it needs no needles during dialysis and matures in a few days to 2 weeks (slide 34).',
 note:'DiPiro 13e Ch 67 (p. 28) says a PD catheter can be used immediately with small volumes but prefers a maturation period of at least 2 weeks; slide 34 gives a few days to 2 weeks. An exam written from the lecture keys the slide.',
 cite:'Dialysis (Dialysis_Lecture_2027_students.pdf) slide 34'},

/* ---- drug dosing in dialysis (slides 40–46) --------------------------- */
{id:'dia-d1', skill:'tell', prof:'Long', tier:'new', topic:'dial', sub:'dosing', concept:'dia-protein-binding',
 tags:['mechanism'], source:'slide',
 stem:'Why is apixaban not removed by hemodialysis?',
 options:[
  {t:'It is highly bound to albumin, a high-molecular-weight protein', correct:true, why:'Slide 41: principal binding proteins such as albumin have a high MW; a high-MW binding protein plus a highly protein-bound drug is NOT removed by HD (e.g., apixaban).'},
  {t:'It is highly water soluble', correct:false, why:'Slide 41 explains apixaban by protein binding, not water solubility.'},
  {t:'It has a very low volume of distribution', correct:false, why:'A very low volume of distribution favors removal (slide 44); slide 41 attributes apixaban to protein binding.'},
  {t:'Modern HD membranes have small pores', correct:false, why:'Slide 41: modern HD membranes have larger pore sizes.'}],
 teach:'A drug bound to albumin travels with a protein too large to cross the membrane, so high protein binding lowers dialyzability (slide 41). Slide 43 lists apixaban among highly protein-bound drugs unlikely to be removed.',
 cite:'Dialysis (Dialysis_Lecture_2027_students.pdf) slides 41, 43'},

{id:'dia-d3', skill:'recall', prof:'Long', tier:'new', topic:'dial', sub:'dosing', concept:'dia-removed-list', multi:true,
 tags:['list'], source:'slide',
 stem:'Which drugs are removed by hemodialysis and need dose adjustment? Select all that apply.',
 options:[
  {t:'Metformin', correct:true, why:'Slide 42, endocrine.'},
  {t:'Lithium', correct:true, why:'Slide 42, neurological.'},
  {t:'Enoxaparin', correct:true, why:'Slide 42, hematologic.'},
  {t:'Rivaroxaban', correct:false, why:'Slide 43: highly protein bound and unlikely to be removed.'},
  {t:'Sertraline', correct:false, why:'Slide 43: highly protein bound and unlikely to be removed.'}],
 teach:'The slide 42 list (A.B.C.D.E. G.L.A.M.P.) is not all-inclusive, and antimicrobials are reviewed one by one because many are removed.',
 cite:'Dialysis (Dialysis_Lecture_2027_students.pdf) slides 42\u201343'},

{id:'dia-d4', skill:'tell', prof:'Long', tier:'new', topic:'dial', sub:'dosing', concept:'dia-ace-vs-arb',
 tags:['recall'], source:'slide',
 stem:'A patient on hemodialysis takes lisinopril and losartan. How does hemodialysis affect each, by Dr. Long\u2019s tables?',
 options:[
  {t:'Lisinopril is removed; losartan is unlikely to be removed', correct:true, why:'Slide 42 lists ACE inhibitors (-pril) as removed; slide 43 lists ARBs (-artan) as highly protein bound and unlikely to be removed.'},
  {t:'Losartan is removed; lisinopril is unlikely to be removed', correct:false, why:'This reverses slides 42 and 43.'},
  {t:'Both are removed', correct:false, why:'ARBs are on the not-removed list on slide 43.'},
  {t:'Neither is removed', correct:false, why:'ACE inhibitors are on the removed list on slide 42.'}],
 teach:'Two drugs from the same pathway sit on opposite tables: ACE inhibitors are removed by HD (slide 42), while ARBs are highly protein bound and stay (slide 43).',
 cite:'Dialysis (Dialysis_Lecture_2027_students.pdf) slides 42\u201343'},

{id:'dia-d5', skill:'recall', prof:'Long', tier:'new', topic:'dial', sub:'dosing', concept:'dia-pd-dosing',
 tags:['recall'], source:'slide',
 stem:'How are most drugs dosed for a patient on peritoneal dialysis?',
 options:[
  {t:'As for a CrCl <15 mL/min', correct:true, why:'Slide 44: PD is often prescribed to attain a urea clearance of 10 mL/min, which is unlikely to affect drug clearance, so patients are dosed for a CrCl <15 mL/min.'},
  {t:'As for normal kidney function', correct:false, why:'PD removes little drug (slide 44), so drugs are dosed for severe impairment.'},
  {t:'With a supplemental dose after every exchange', correct:false, why:'Supplemental dosing is a hemodialysis consideration (slide 45); PD drug removal is limited (slide 44).'},
  {t:'As for a CrCl of 30\u201359 mL/min', correct:false, why:'Slide 44 sets the dose for a CrCl <15 mL/min.'}],
 teach:'PD removes drugs only when they have a low molecular weight, a very low volume of distribution and low protein binding. With a urea clearance near 10 mL/min, most drugs are dosed as for a CrCl <15 mL/min (slide 44).',
 cite:'Dialysis (Dialysis_Lecture_2027_students.pdf) slide 44'},

{id:'dia-d6', type:'numeric', skill:'calc', prof:'Long', tier:'new', topic:'dial', sub:'dosing', concept:'dia-supplemental-dose',
 tags:['calculation'], source:'slide',
 stem:'A drug\u2019s normal dose is 500 mg, and hemodialysis removes 40% of it. Calculate the supplemental dose after the session.',
 units:'mg', answer:200, tol:0.5,
 steps:[
  {k:'setup', t:'Supplemental dose = normal dose \u00d7 fraction removed by dialysis', why:'The equation on slide 45.'},
  {k:'unit', t:'500 mg \u00d7 0.40', why:'40% written as the fraction 0.40; mg carries through.'},
  {k:'algebra', t:'= 200 mg', why:'500 \u00d7 0.40 = 200; nothing to round.'}],
 teach:'A supplemental dose replaces the portion removed by dialysis. It is needed when more than 30% is removed by HD, and 40% exceeds that (slide 45).',
 cite:'Dialysis (Dialysis_Lecture_2027_students.pdf) slide 45'},

{id:'dia-d7', skill:'apply', prof:'Long', tier:'new', topic:'dial', sub:'dosing', concept:'dia-supplement-threshold',
 tags:['case'], source:'slide',
 stem:'Hemodialysis removes 15% of a patient\u2019s drug. Is a supplemental dose needed?',
 options:[
  {t:'No: supplemental dosing is needed when more than 30% is removed', correct:true, why:'Slide 45: supplemental dosing is needed if >30% is removed by HD.'},
  {t:'Yes: any removal requires a supplemental dose', correct:false, why:'Slide 45 sets the threshold at >30%.'},
  {t:'Yes: removal above 10% requires a supplemental dose', correct:false, why:'Slide 45 sets the threshold at >30%, not 10%.'},
  {t:'No: supplemental doses are used only in peritoneal dialysis', correct:false, why:'Supplemental dosing is a hemodialysis consideration on slide 45; PD removes little drug (slide 44).'}],
 teach:'The algorithm on slide 45: review the list for renally eliminated drugs, check pharmacokinetic properties in drug information resources, dose after HD if significantly removed, and add a supplemental dose when more than 30% is removed.',
 cite:'Dialysis (Dialysis_Lecture_2027_students.pdf) slide 45'},

{id:'dia-d8', type:'match', skill:'apply', prof:'Long', tier:'new', topic:'dial', sub:'dosing', concept:'dia-timing-hd',
 tags:['matching'], source:'slide',
 stem:'Match each medication action to when it happens around a hemodialysis session.',
 left:'Action', right:'Timing',
 pairs:[
  {l:'Hold antihypertensive medications', r:'Before the session', why:'Slide 46: the hold bracket sits before hemodialysis.'},
  {l:'Administer midodrine if needed', r:'Just before the session starts', why:'Slide 46; slide 28 gives 30 minutes before hemodialysis.'},
  {l:'Administer supplemental doses when needed', r:'After the session', why:'Slide 46: the supplemental-dose bracket sits after hemodialysis.'}],
 teach:'Blood-pressure-lowering drugs are held before the session and midodrine is given just before it, both to prevent hypotension; intradialytic medications are given during it; supplemental doses replace what dialysis removed after it (slides 28, 46).',
 cite:'Dialysis (Dialysis_Lecture_2027_students.pdf) slides 28, 46'},

{id:'dia-d9', skill:'recall', prof:'Long', tier:'new', topic:'dial', sub:'dosing', concept:'dia-hd-vs-pd-removal',
 tags:['recall'], source:'slide',
 stem:'Which statement about drug removal by hemodialysis is correct?',
 options:[
  {t:'Current literature likely underestimates HD drug clearance because modern membranes have larger pores', correct:true, why:'Slide 41: literature likely underestimates the impact of HD on drug clearance; modern membranes have larger pores, so larger drugs pass through.'},
  {t:'HD removes drugs less effectively than PD', correct:false, why:'Slide 41: HD is more effective in removing drugs than PD.'},
  {t:'Highly protein-bound drugs are removed well by HD', correct:false, why:'Slide 41: a highly protein-bound drug on a high-MW protein is NOT removed by HD.'},
  {t:'Dialysis conditions do not affect drug removal', correct:false, why:'Slide 41 says to consider dialysis conditions: conventional versus high flux, membrane type, flow rates and duration.'}],
 teach:'HD outperforms PD at drug removal, and newer high-flux membranes pass larger molecules, so older clearance data may understate removal. Protein binding and volume of distribution still limit it (slide 41).',
 cite:'Dialysis (Dialysis_Lecture_2027_students.pdf) slide 41'}
);
