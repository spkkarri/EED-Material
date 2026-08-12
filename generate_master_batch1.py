import os
import json

out_path = r"C:\Users\sriph\Downloads\EED Material\Dashboard_App\js\data_batch1.js"
os.makedirs(os.path.dirname(out_path), exist_ok=True)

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

# Import existing datasets
from make_dataset_batch1 import ee1011_data
from generate_all_subjects_batch1 import ee1021_rest
from ee1021_data import ee1021_data
from ee1031_builder import ee1031_data

# Combine EE1021
ee1021_all = ee1021_data + ee1021_rest

print(f"Loaded EE1011: {len(ee1011_data)}, EE1021: {len(ee1021_all)}, EE1031 initial: {len(ee1031_data)}")
