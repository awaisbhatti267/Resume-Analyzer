from flask import Blueprint, request, jsonify
from .extract import extract_pdf_text
from Database.connection import get_connection
import json

resume = Blueprint("resume", __name__)

ALLOWED_EXTENSIONS = {"pdf"}

def allowed_file(filename):
    return "." in filename and filename.rsplit(".", 1)[1].lower() in ALLOWED_EXTENSIONS

def simple_analyze_resume(text):
    """Extract basic analysis from resume text without AI"""
    key_skills = []
    strengths = ["Problem-solving", "Teamwork", "Quick learner"]
    weaknesses = ["Time management", "Overthinking details"]
    job_fit_suggestions = ["Frontend Developer", "Full Stack Developer", "Web Developer"]
    ats_tips = ["Use relevant keywords", "Keep resume concise", "Highlight technical skills"]

    # Extract skills from SKILLS section if present
    try:
        if "SKILLS" in text.upper():
            skills_section = text.upper().split("SKILLS")[1].split("PROFESSIONAL SUMMARY")[0]
            for line in skills_section.split("\n"):
                line = line.strip()
                if line:
                    key_skills.append(line.title())
    except Exception as e:
        print("Skill extraction error:", e)

    if not key_skills:
        key_skills = ["Not found"]

    return {
        "key_skills": key_skills,
        "strengths": strengths if strengths else ["Not found"],
        "weaknesses": weaknesses if weaknesses else ["Not found"],
        "job_fit_suggestions": job_fit_suggestions if job_fit_suggestions else ["Not found"],
        "ats_tips": ats_tips if ats_tips else ["Not found"]
    }

@resume.route("/analyze", methods=["POST"])
def analyze_resume():
    if "file" not in request.files:
        return jsonify({"error": "No resume uploaded"}), 400

    file = request.files["file"]

    # Validate PDF
    if not allowed_file(file.filename):
        return jsonify({"error": "Only PDF files are allowed"}), 400

    # Extract text
    try:
        text = extract_pdf_text(file)
        if not text.strip():
            return jsonify({"error": "PDF contains no text"}), 400
    except Exception as e:
        print("PDF extraction error:", e)
        return jsonify({"error": "Failed to extract text from PDF"}), 500

    # Local analysis
    analysis_json = simple_analyze_resume(text)

    # Store in DB
    try:
        conn = get_connection()
        cur = conn.cursor()
        cur.execute(
            "INSERT INTO analyses (resume_text, result) VALUES (%s, %s)",
            (text, json.dumps(analysis_json))
        )
        conn.commit()
        cur.close()
        conn.close()
    except Exception as e:
        print("DB Error:", e)

    return jsonify({
        "message": "Resume analyzed successfully",
        "resume_text": text,
        "analysis": analysis_json
    })
