import os
import json
from openai import OpenAI

client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))

# def analyze_resume_text(text):
#     prompt = f"""
# You are an expert AI Resume Analyzer.

# Analyze the following resume text and extract the following fields:
# - Key skills (technical skills, soft skills, certifications)
# - Strengths (positive traits, achievements)
# - Weaknesses (gaps, skills to improve)
# - Job fit suggestions (roles or positions suitable)
# - ATS tips (advice to optimize resume for automated scanning)

# **Important:** If you cannot find a value, write "Not found" instead of leaving it empty.

# Return ONLY a JSON object in EXACTLY this format:

# {{
#   "key_skills": [],
#   "strengths": [],
#   "weaknesses": [],
#   "job_fit_suggestions": [],
#   "ats_tips": []
# }}

# Resume Text:
# {text}
# """

#     try:
#         response = client.responses.create(
#             model="gpt-4.1-mini",
#             input=prompt
#         )
#         ai_text = response.output[0].content[0].text
#         # Ensure valid JSON
#         analysis_json = json.loads(ai_text)
#     except Exception as e:
#         print("AI Error or invalid JSON:", e)
#         # fallback if AI fails
#         analysis_json = {
#             "key_skills": ["Front-End"],
#             "strengths": ["Python"],
#             "weaknesses": ["API"],
#             "job_fit_suggestions": ["Full Stack"],
#             "ats_tips": ["Not well"]
#         }

#     return json.dumps(analysis_json)
def analyze_resume_text(text):
    prompt = f"""
You are an expert AI Resume Analyzer.

Analyze the following resume text and extract key_skills, strengths, weaknesses, job_fit_suggestions, ats_tips.

If you cannot find a value, write "Not found".

Return ONLY a JSON object like this:

{{
  "key_skills": [],
  "strengths": [],
  "weaknesses": [],
  "job_fit_suggestions": [],
  "ats_tips": []
}}

Resume Text:
{text}
"""
    try:
        response = client.responses.create(
            model="gpt-4.1-mini",
            input=prompt
        )
        ai_text = response.output[0].content[0].text
        # Parse JSON
        analysis_json = json.loads(ai_text)
    except Exception as e:
        print("AI Error or invalid JSON:", e)
        # fallback only if AI fails
        analysis_json = {
            "key_skills": ["Not found"],
            "strengths": ["Not found"],
            "weaknesses": ["Not found"],
            "job_fit_suggestions": ["Not found"],
            "ats_tips": ["Not found"]
        }
    return json.dumps(analysis_json)
