# app.py

from dotenv import load_dotenv
import os

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
ENV_PATH = os.path.join(BASE_DIR, ".env")

# Force overwrite existing OS variables
load_dotenv(dotenv_path=ENV_PATH, override=True)

print("DEBUG API KEY LOADED:", os.getenv("OPENAI_API_KEY"))


from flask import Flask
from auth.routes import auth
from resume.resume_routes import resume
from flask_cors import CORS





app = Flask(__name__)
CORS(app)

# Blueprints
app.register_blueprint(auth, url_prefix="/auth")
app.register_blueprint(resume, url_prefix="/resume")

if __name__ == "__main__":
    app.run(debug=True)
