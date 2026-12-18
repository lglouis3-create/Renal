// Written by tools/make_drug_tables.py from the course drug list (PT IV (Renal) Drug List 2027).
// Do not edit by hand: change the spreadsheet and run the script again.
const DRUG_TABLES = [
 {
  "id": "fluids-and-electrolytes",
  "title": "Fluids and Electrolytes",
  "rows": [
   {
    "generic": "Normal saline",
    "brand": "",
    "rx": "Prescription",
    "topic": "Fluids and Electrolytes"
   },
   {
    "generic": "1/2 normal saline",
    "brand": "",
    "rx": "Prescription",
    "topic": "Fluids and Electrolytes"
   },
   {
    "generic": "Hypertonic saline",
    "brand": "",
    "rx": "Prescription",
    "topic": "Fluids and Electrolytes"
   },
   {
    "generic": "Lactated Ringer's solution",
    "brand": "",
    "rx": "Prescription",
    "topic": "Fluids and Electrolytes"
   },
   {
    "generic": "Dextrose 5% in water",
    "brand": "",
    "rx": "Prescription",
    "topic": "Fluids and Electrolytes"
   },
   {
    "generic": "Albumin",
    "brand": "",
    "rx": "Prescription",
    "topic": "Fluids and Electrolytes"
   },
   {
    "generic": "Dextran",
    "brand": "",
    "rx": "Prescription",
    "topic": "Fluids and Electrolytes"
   },
   {
    "generic": "Hydroxyethyl starch",
    "brand": "",
    "rx": "Prescription",
    "topic": "Fluids and Electrolytes"
   },
   {
    "generic": "Furosemide",
    "brand": "Lasix",
    "rx": "Prescription",
    "topic": "Fluids and Electrolytes"
   },
   {
    "generic": "Conivaptan",
    "brand": "Vaprisol",
    "rx": "Prescription",
    "topic": "Fluids and Electrolytes"
   },
   {
    "generic": "Tolvaptan",
    "brand": "Samsca",
    "rx": "Prescription",
    "topic": "Fluids and Electrolytes"
   },
   {
    "generic": "Desmopressin",
    "brand": "DDAVP",
    "rx": "Prescription",
    "topic": "Fluids and Electrolytes"
   },
   {
    "generic": "Potassium chloride",
    "brand": "Klor-Con",
    "rx": "Prescription",
    "topic": "Fluids and Electrolytes"
   },
   {
    "generic": "Potassium acetate",
    "brand": "",
    "rx": "Prescription",
    "topic": "Fluids and Electrolytes"
   },
   {
    "generic": "Potassium phosphate",
    "brand": "",
    "rx": "Prescription",
    "topic": "Fluids and Electrolytes"
   },
   {
    "generic": "Calcium gluconate",
    "brand": "",
    "rx": "Prescription or OTC",
    "topic": "Fluids and Electrolytes"
   },
   {
    "generic": "Regular insulin",
    "brand": "",
    "rx": "Prescription or OTC",
    "topic": "Fluids and Electrolytes"
   },
   {
    "generic": "Albuterol",
    "brand": "",
    "rx": "Prescription",
    "topic": "Fluids and Electrolytes"
   },
   {
    "generic": "Sodium bicarbonate",
    "brand": "",
    "rx": "Prescription or OTC",
    "topic": "Fluids and Electrolytes"
   },
   {
    "generic": "Sodium polystyrene sulfonate",
    "brand": "Kayexalate",
    "rx": "Prescription",
    "topic": "Fluids and Electrolytes"
   },
   {
    "generic": "Patiromer",
    "brand": "Veltassa",
    "rx": "Prescription",
    "topic": "Fluids and Electrolytes"
   },
   {
    "generic": "Zoledronic acid",
    "brand": "Reclast, Zometa",
    "rx": "Prescription",
    "topic": "Fluids and Electrolytes"
   },
   {
    "generic": "Denosumab",
    "brand": "Prolia, Xgeva",
    "rx": "Prescription",
    "topic": "Fluids and Electrolytes"
   },
   {
    "generic": "Calcitonin",
    "brand": "Miacalcin",
    "rx": "Prescription",
    "topic": "Fluids and Electrolytes"
   },
   {
    "generic": "Cinacalcet",
    "brand": "Sensipar",
    "rx": "Prescription",
    "topic": "Fluids and Electrolytes"
   },
   {
    "generic": "Calcium chloride",
    "brand": "",
    "rx": "Prescription",
    "topic": "Fluids and Electrolytes"
   },
   {
    "generic": "Calcium carbonate",
    "brand": "",
    "rx": "IV- Prescription; PO- OTC",
    "topic": "Fluids and Electrolytes"
   },
   {
    "generic": "Calcium citrate",
    "brand": "",
    "rx": "IV- Prescription; PO- OTC",
    "topic": "Fluids and Electrolytes"
   },
   {
    "generic": "Calcium acetate",
    "brand": "",
    "rx": "Prescription",
    "topic": "Fluids and Electrolytes"
   },
   {
    "generic": "Magnesium oxide",
    "brand": "",
    "rx": "IV- Prescription; PO- OTC",
    "topic": "Fluids and Electrolytes"
   },
   {
    "generic": "Magnesium hydroxide",
    "brand": "",
    "rx": "OTC",
    "topic": "Fluids and Electrolytes"
   },
   {
    "generic": "Magnesium chloride",
    "brand": "",
    "rx": "OTC",
    "topic": "Fluids and Electrolytes"
   },
   {
    "generic": "Magnesium citrate",
    "brand": "",
    "rx": "OTC",
    "topic": "Fluids and Electrolytes"
   },
   {
    "generic": "Magnesium sulfate",
    "brand": "",
    "rx": "Prescription or OTC",
    "topic": "Fluids and Electrolytes"
   },
   {
    "generic": "",
    "brand": "Neutra-Phos; Neutra-Phos-K",
    "rx": "Prescription",
    "topic": "Fluids and Electrolytes"
   },
   {
    "generic": "Sodium phosphate solution",
    "brand": "Visicol, OsmoPrep",
    "rx": "Brand- Prescription; Generic- OTC",
    "topic": "Fluids and Electrolytes"
   }
  ]
 },
 {
  "id": "diuretics",
  "title": "Diuretics",
  "rows": [
   {
    "generic": "Bumetanide",
    "brand": "Bumex",
    "rx": "Prescription",
    "topic": "Diuretics"
   },
   {
    "generic": "Ethacrynic acid",
    "brand": "Edecrin",
    "rx": "Prescription",
    "topic": "Diuretics"
   },
   {
    "generic": "Furosemide",
    "brand": "Lasix",
    "rx": "Prescription",
    "topic": "Diuretics"
   },
   {
    "generic": "Hydrochlorothiazide",
    "brand": "Microzide",
    "rx": "Prescription",
    "topic": "Diuretics"
   },
   {
    "generic": "Metolazone",
    "brand": "Zaroxolyn",
    "rx": "Prescription",
    "topic": "Diuretics"
   },
   {
    "generic": "Torsemide",
    "brand": "Demadex",
    "rx": "Prescription",
    "topic": "Diuretics"
   }
  ]
 },
 {
  "id": "benign-prostatic-hyperplasia",
  "title": "Benign Prostatic Hyperplasia",
  "rows": [
   {
    "generic": "alfuzosin",
    "brand": "Uroxatral",
    "rx": "Prescription",
    "topic": "Benign Prostatic Hyperplasia"
   },
   {
    "generic": "doxazosin",
    "brand": "Cardura",
    "rx": "",
    "topic": "Benign Prostatic Hyperplasia"
   },
   {
    "generic": "dutasteride",
    "brand": "Avodart",
    "rx": "",
    "topic": "Benign Prostatic Hyperplasia"
   },
   {
    "generic": "fesoterodine",
    "brand": "Toviaz",
    "rx": "",
    "topic": "Benign Prostatic Hyperplasia"
   },
   {
    "generic": "silodosin",
    "brand": "Rapaflo",
    "rx": "",
    "topic": "Benign Prostatic Hyperplasia"
   },
   {
    "generic": "tamsulosin",
    "brand": "Flomax",
    "rx": "",
    "topic": "Benign Prostatic Hyperplasia"
   },
   {
    "generic": "terazosin",
    "brand": "Hytrin",
    "rx": "",
    "topic": "Benign Prostatic Hyperplasia"
   }
  ]
 },
 {
  "id": "erectile-dysfunction",
  "title": "Erectile Dysfunction",
  "rows": [
   {
    "generic": "sildenafil",
    "brand": "Viagra",
    "rx": "Prescription",
    "topic": "Erectile Dysfunction"
   },
   {
    "generic": "tadalafil",
    "brand": "Cialis",
    "rx": "Prescription",
    "topic": "Erectile Dysfunction"
   },
   {
    "generic": "vardenafil",
    "brand": "Levitra",
    "rx": "Prescription",
    "topic": "Erectile Dysfunction"
   }
  ]
 },
 {
  "id": "urinary-incontinence",
  "title": "Urinary Incontinence",
  "rows": [
   {
    "generic": "darifenacin",
    "brand": "Enablex",
    "rx": "Prescription",
    "topic": "Urinary Incontinence"
   },
   {
    "generic": "finasteride",
    "brand": "Proscar",
    "rx": "Prescription",
    "topic": "Urinary Incontinence"
   },
   {
    "generic": "mirabegron",
    "brand": "Myrbetriq",
    "rx": "Prescription",
    "topic": "Urinary Incontinence"
   },
   {
    "generic": "oxybutynin",
    "brand": "Ditropan",
    "rx": "Prescription and OTC (patch)",
    "topic": "Urinary Incontinence"
   },
   {
    "generic": "solifenacin",
    "brand": "Vesicare",
    "rx": "Prescription",
    "topic": "Urinary Incontinence"
   },
   {
    "generic": "trospium",
    "brand": "Sanctura",
    "rx": "Prescription",
    "topic": "Urinary Incontinence"
   },
   {
    "generic": "tolterodine",
    "brand": "Detrol LA",
    "rx": "Prescription",
    "topic": "Urinary Incontinence"
   }
  ]
 },
 {
  "id": "drug-induced-nephrotoxicity",
  "title": "Drug-Induced Nephrotoxicity",
  "rows": [
   {
    "generic": "amifostine",
    "brand": "Ethiofos",
    "rx": "Prescription",
    "topic": "Drug-Induced Nephrotoxicity"
   }
  ]
 },
 {
  "id": "mineral-and-bone-disorders",
  "title": "Mineral and Bone Disorders",
  "rows": [
   {
    "generic": "aluminum hydroxide",
    "brand": "Amphojel",
    "rx": "Prescription",
    "topic": "Mineral and Bone Disorders"
   },
   {
    "generic": "calcitriol",
    "brand": "Rocaltrol",
    "rx": "Prescription",
    "topic": "Mineral and Bone Disorders"
   },
   {
    "generic": "calcium acetate",
    "brand": "Phoslo",
    "rx": "Prescription",
    "topic": "Mineral and Bone Disorders"
   },
   {
    "generic": "calcium carbonate",
    "brand": "Tums, Oscal-500, Caltrate-600",
    "rx": "OTC",
    "topic": "Mineral and Bone Disorders"
   },
   {
    "generic": "cholecalciferol",
    "brand": "",
    "rx": "OTC",
    "topic": "Mineral and Bone Disorders"
   },
   {
    "generic": "cinacalcet",
    "brand": "Sensipar",
    "rx": "Prescription",
    "topic": "Mineral and Bone Disorders"
   },
   {
    "generic": "doxercalciferol",
    "brand": "Hectorol",
    "rx": "Prescription",
    "topic": "Mineral and Bone Disorders"
   },
   {
    "generic": "ergocalciferol",
    "brand": "",
    "rx": "Prescription",
    "topic": "Mineral and Bone Disorders"
   },
   {
    "generic": "etelcalcetide",
    "brand": "Parsabiv",
    "rx": "Prescription",
    "topic": "Mineral and Bone Disorders"
   },
   {
    "generic": "lanthanum carbonate",
    "brand": "Fosrenol",
    "rx": "Prescription",
    "topic": "Mineral and Bone Disorders"
   },
   {
    "generic": "paricalcitol",
    "brand": "Zemplar",
    "rx": "Prescription",
    "topic": "Mineral and Bone Disorders"
   },
   {
    "generic": "sevelamer carbonate",
    "brand": "Renvela",
    "rx": "Prescription",
    "topic": "Mineral and Bone Disorders"
   }
  ]
 },
 {
  "id": "anemia",
  "title": "Anemia",
  "rows": [
   {
    "generic": "darbepoetin",
    "brand": "Aranesp",
    "rx": "Prescription",
    "topic": "Anemia"
   },
   {
    "generic": "epoetin alfa",
    "brand": "Epogen, Procrit",
    "rx": "Prescription",
    "topic": "Anemia"
   },
   {
    "generic": "ferric carboxymaltose",
    "brand": "Injectafer",
    "rx": "Prescription",
    "topic": "Anemia"
   },
   {
    "generic": "ferric citrate",
    "brand": "Auryxia",
    "rx": "Prescription",
    "topic": "Anemia"
   },
   {
    "generic": "ferric gluconate",
    "brand": "Ferrlecit",
    "rx": "Prescription",
    "topic": "Anemia"
   },
   {
    "generic": "ferrous fumarate",
    "brand": "",
    "rx": "OTC",
    "topic": "Anemia"
   },
   {
    "generic": "ferrous gluconate",
    "brand": "",
    "rx": "OTC",
    "topic": "Anemia"
   },
   {
    "generic": "ferrous sulfate",
    "brand": "",
    "rx": "OTC",
    "topic": "Anemia"
   },
   {
    "generic": "ferumoxytol",
    "brand": "Feraheme",
    "rx": "Prescription",
    "topic": "Anemia"
   },
   {
    "generic": "iron dextran",
    "brand": "INFeD, Dexferrum",
    "rx": "Prescription",
    "topic": "Anemia"
   },
   {
    "generic": "iron sucrose",
    "brand": "Venofer",
    "rx": "Prescription",
    "topic": "Anemia"
   },
   {
    "generic": "sucroferric oxyhydroxide",
    "brand": "Velphoro",
    "rx": "Prescription",
    "topic": "Anemia"
   }
  ]
 },
 {
  "id": "solid-organ-transplantation",
  "title": "Solid Organ Transplantation",
  "rows": [
   {
    "generic": "alemtuzumab",
    "brand": "Campath",
    "rx": "Prescription",
    "topic": "Solid Organ Transplantation"
   },
   {
    "generic": "azathioprine",
    "brand": "Imuran",
    "rx": "Prescription",
    "topic": "Solid Organ Transplantation"
   },
   {
    "generic": "basiliximab",
    "brand": "Simulect",
    "rx": "Prescription",
    "topic": "Solid Organ Transplantation"
   },
   {
    "generic": "belatacept",
    "brand": "Nulojix",
    "rx": "Prescription",
    "topic": "Solid Organ Transplantation"
   },
   {
    "generic": "bortezomib",
    "brand": "Velcade",
    "rx": "Prescription",
    "topic": "Solid Organ Transplantation"
   },
   {
    "generic": "cyclosporine",
    "brand": "Neoral, Gengraf, Sandimmune",
    "rx": "Prescription",
    "topic": "Solid Organ Transplantation"
   },
   {
    "generic": "eculizumab",
    "brand": "Soliris",
    "rx": "Prescription",
    "topic": "Solid Organ Transplantation"
   },
   {
    "generic": "equine anti-thymocyte globulin",
    "brand": "Atgam",
    "rx": "Prescription",
    "topic": "Solid Organ Transplantation"
   },
   {
    "generic": "everolimus",
    "brand": "Zortress",
    "rx": "Prescription",
    "topic": "Solid Organ Transplantation"
   },
   {
    "generic": "IV immune globulin (IVIG)",
    "brand": "Privigen, Octagam, etc.",
    "rx": "Prescription",
    "topic": "Solid Organ Transplantation"
   },
   {
    "generic": "methylprednisolone",
    "brand": "Solumedrol",
    "rx": "Prescription",
    "topic": "Solid Organ Transplantation"
   },
   {
    "generic": "mycophenolate",
    "brand": "Cellcept, Myfortic",
    "rx": "Prescription",
    "topic": "Solid Organ Transplantation"
   },
   {
    "generic": "prednisone",
    "brand": "Deltasone",
    "rx": "Prescription",
    "topic": "Solid Organ Transplantation"
   },
   {
    "generic": "rabbit anti-thymocyte globulin",
    "brand": "Thymoglobulin",
    "rx": "Prescription",
    "topic": "Solid Organ Transplantation"
   },
   {
    "generic": "rituximab",
    "brand": "Rituxan",
    "rx": "Prescription",
    "topic": "Solid Organ Transplantation"
   },
   {
    "generic": "sirolimus",
    "brand": "Rapamune",
    "rx": "Prescription",
    "topic": "Solid Organ Transplantation"
   },
   {
    "generic": "tacrolimus",
    "brand": "Prograf, Astagraf XL, Envarsus XR",
    "rx": "Prescription",
    "topic": "Solid Organ Transplantation"
   }
  ]
 }
];
