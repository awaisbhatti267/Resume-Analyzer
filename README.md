# AI-Powered Resume Analyzer

AI-Powered Resume Analyzer is a full-stack web application that analyzes PDF resumes using AI and provides detailed feedback on skills, strengths, weaknesses, and job-fit suggestions.

Built using Flask, React.js, MySQL, and OpenAI API integration.

---

## Features

- Upload and analyze PDF resumes
- Extract resume text automatically
- AI-generated skill analysis
- Strengths and weaknesses detection
- Job-fit recommendations
- Secure user authentication system
- Password reset functionality
- Responsive dashboard UI
- REST API integration between frontend and backend

---

## Tech Stack

### Frontend
- React.js
- HTML5
- CSS3
- JavaScript

### Backend
- Flask
- Python
- REST APIs

### Database
- MySQL

### Authentication & Security
- Bcrypt
- JWT Authentication

### AI & PDF Processing
- OpenAI API
- PyMuPDF

---

## Project Structure

```bash
Resume-Analyzer/
│
├── frontend/
├── backend/
├── screenshots/
├── README.md
└── requirements.txt
```

---

## Installation

### Clone Repository

```bash
git clone https://github.com/awaisbhatti267/Resume-Analyzer.git
```

### Navigate to Project Folder

```bash
cd Resume-Analyzer
```

---

## Backend Setup

### Create Virtual Environment

```bash
python -m venv venv
```

### Activate Virtual Environment

#### Windows
```bash
venv\Scripts\activate
```

#### Linux/Mac
```bash
source venv/bin/activate
```

### Install Dependencies

```bash
pip install -r requirements.txt
```

### Run Flask Server

```bash
python app.py
```

---

## Frontend Setup

### Navigate to Frontend Folder

```bash
cd frontend
```

### Install Dependencies

```bash
npm install
```

### Run React Application

```bash
npm start
```

---

## Environment Variables

Create a `.env` file inside the backend directory and add:

```env
OPENAI_API_KEY=your_api_key
MYSQL_HOST=localhost
MYSQL_USER=root
MYSQL_PASSWORD=your_password
MYSQL_DATABASE=resume_analyzer
SECRET_KEY=your_secret_key
```

---

## Screenshots

### Dashboard
(Add Screenshot Here)

### Resume Upload
(Add Screenshot Here)

### AI Analysis Result
(Add Screenshot Here)

---

## Future Improvements

- Resume scoring system
- ATS compatibility analysis
- Multi-language resume support
- Job recommendation engine
- Export analysis reports as PDF

---

## Author

Muhammad Awais Bhatti

- GitHub: https://github.com/awaisbhatti267
- LinkedIn: https://linkedin.com/in/muhammadawaisbhatti

---

## License

This project is licensed under the MIT License.
