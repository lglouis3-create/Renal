"""Write src/drug_tables.js (DRUG_TABLES for the kit's drug-list-tab module) from the course's
drug list spreadsheet, as given: one table per lecture topic, in the sheet's order, with the
generic name, brand name(s) and the Rx/OTC column. Merged topic and Rx/OTC cells are read down
their merged range. Nothing is added or reordered; a blank cell stays blank. The only change is
the spelling fix in FIXES, which Louis decided on 2026-12-18.

Usage: python3 -I tools/make_drug_tables.py <PT IV Renal Drug List xlsx> src/drug_tables.js
Source: PT+IV+Renal+Drug+List+2027.xlsx (Drive 1LKOyIfCW7A3b9d72ZQ1ISQfP-zht5OpH), added by Louis 2026-12-17.
"""
import json, re, sys
import openpyxl

src, out = sys.argv[1], sys.argv[2]
ws = openpyxl.load_workbook(src).active
merged = {}
for m in ws.merged_cells.ranges:
    v = ws.cell(m.min_row, m.min_col).value
    for r in range(m.min_row, m.max_row + 1):
        for c in range(m.min_col, m.max_col + 1):
            merged[(r, c)] = v

def cell(r, c):
    v = merged.get((r, c), ws.cell(r, c).value)
    return re.sub(r'\s+', ' ', str(v).replace('\xa0', ' ')).strip() if v is not None else ''

# Louis, 2026-12-18 (timeline): "You're right ... The spelling" -> the generic is etelcalcetide.
# He kept finasteride and fesoterodine in the topics the professor gave them.
FIXES = {'etelcalcitide': 'etelcalcetide'}

head = [cell(3, c) for c in range(1, 5)]
assert head == ['Medication (generic name)', 'Medication (brand name)', 'Lecture Topic', 'Prescription or OTC'], head
tables, topic = [], None
for r in range(4, ws.max_row + 1):
    g, b, t, rx = (cell(r, c) for c in range(1, 5))
    g = FIXES.get(g, g)
    if not (g or b):
        continue
    if t and t != topic:
        topic = t
        tables.append({'id': re.sub(r'[^a-z0-9]+', '-', t.lower()).strip('-'), 'title': t, 'rows': []})
    tables[-1]['rows'].append({'generic': g, 'brand': b, 'rx': rx, 'topic': topic})

js = ('// Written by tools/make_drug_tables.py from the course drug list (PT IV (Renal) Drug List 2027).\n'
      '// Do not edit by hand: change the spreadsheet and run the script again.\n'
      'const DRUG_TABLES = ' + json.dumps(tables, indent=1, ensure_ascii=False) + ';\n')
open(out, 'w').write(js)
print(f'wrote {out}: {len(tables)} tables, {sum(len(t["rows"]) for t in tables)} rows')
for t in tables:
    print(f'  {t["id"]}: {len(t["rows"])}')
