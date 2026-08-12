import os
import json

out_path = r"C:\Users\sriph\Downloads\EED Material\Dashboard_App\js\data_batch1.js"
os.makedirs(os.path.dirname(out_path), exist_ok=True)

def lec(subj, num, unit, title, concepts, eqs, deriv, stmt, sol, objs, board, misc, ref, assess):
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

# Import EE1011 data
from make_dataset_batch1 import ee1011_data
# Import EE1021 initial data
from ee1021_data import ee1021_data

# Create master data dictionary
DATASET = {
    "EE1011": [],
    "EE1021": [],
    "EE1031": [],
    "EE2011": []
}

for item in ee1011_data:
    DATASET["EE1011"].append(lec("EE1011", *item))

for item in ee1021_data:
    DATASET["EE1021"].append(lec("EE1021", *item))

print(f"EE1011 count: {len(DATASET['EE1011'])}, EE1021 initial count: {len(DATASET['EE1021'])}")
