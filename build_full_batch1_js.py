import os
import json

# We will construct a clean Python script that generates the complete window.EEE_DATA_BATCH1 JS file.

out_file = r"C:\Users\sriph\Downloads\EED Material\Dashboard_App\js\data_batch1.js"
os.makedirs(os.path.dirname(out_file), exist_ok=True)

# Helper function to generate standardized lecture object
def make_lec(subj, num, unit, title, concepts, eqs, deriv, stmt, sol, objs, board, misc, ref, assess):
    lec_id = f"{subj}_L{num:02d}"
    return {
        "id": lec_id,
        "lectureNum": num,
        "unit": unit,
        "title": title,
        "duration": "50 Minutes",
        "timeBreakdown": {
            "intro": f"0-10 min: Prerequisites review & introduction to {title.split(':')[0]}",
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

print("Helper defined successfully.")
