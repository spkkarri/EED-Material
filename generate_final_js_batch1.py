import os
import json

output_filepath = r"C:\Users\sriph\Downloads\EED Material\Dashboard_App\js\data_batch1.js"
os.makedirs(os.path.dirname(output_filepath), exist_ok=True)

def make_lec(subj, num, unit, title, concepts, eqs, deriv, stmt, sol, objs, board, misc, ref, assess):
    return {
        "id": f"{subj}_L{num:02d}",
        "lectureNum": num,
        "unit": unit,
        "title": title,
        "duration": "50 Minutes",
        "timeBreakdown": {
            "intro": f"0-10 min: Review of prerequisites & core concept introduction for {title.split(':')[0]}",
            "theory": f"10-30 min: Derivation and mathematical formulation of {title}",
            "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
            "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
        },
        "studentNotes": {
            "keyConcepts": concepts,
            "equations": eqs,
            "derivation": deriv,
            "solvedProblem": {
                "statement": stmt,
                "solution": sol
            }
        },
        "teacherGuide": {
            "learningObjectives": objs,
            "whiteboardPlan": board,
            "misconceptions": misc,
            "textbookRef": ref,
            "assessmentQuestion": assess
        }
    }

# 1. EE1011
from make_dataset_batch1 import ee1011_data

# 2. EE1021
from ee1021_data import ee1021_data
from generate_all_subjects_batch1 import ee1021_rest
ee1021_all = ee1021_data + ee1021_rest

# 3. EE1031
from ee1031_builder import ee1031_data, ee1031_rest
from ee1031_rest2 import ee1031_part3
ee1031_all = ee1031_data + ee1031_rest + ee1031_part3

# 4. EE2011
from ee2011_builder import ee2011_data
from ee2011_rest import ee2011_rest
ee2011_all = ee2011_data + ee2011_rest

print(f"Loaded EE1011: {len(ee1011_data)} lectures.")
print(f"Loaded EE1021: {len(ee1021_all)} lectures.")
print(f"Loaded EE1031: {len(ee1031_all)} lectures.")
print(f"Loaded EE2011: {len(ee2011_all)} lectures.")

# Build master object
master_data = {
    "EE1011": [make_lec("EE1011", *item) for item in ee1011_data],
    "EE1021": [make_lec("EE1021", *item) for item in ee1021_all],
    "EE1031": [make_lec("EE1031", *item) for item in ee1031_all],
    "EE2011": [make_lec("EE2011", *item) for item in ee2011_all]
}

js_content = "window.EEE_DATA_BATCH1 = " + json.dumps(master_data, indent=2) + ";\n"

with open(output_filepath, "w", encoding="utf-8") as f:
    f.write(js_content)

print(f"Successfully generated {output_filepath}")
print(f"File size: {os.path.getsize(output_filepath)} bytes")
