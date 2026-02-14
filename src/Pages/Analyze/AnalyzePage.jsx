import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { FaArrowLeft, FaCheckCircle } from "react-icons/fa";
import "./analyze.css";

const AnalyzePage = () => {
  const { state } = useLocation();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [analysisData, setAnalysisData] = useState(null);
  const [resumeText, setResumeText] = useState(""); // <-- for raw resume

  const file = state?.file;

  useEffect(() => {
    if (!file) {
      navigate("/home");
      return;
    }
    analyzeResume(file);
  }, [file]);

  const analyzeResume = async (file) => {
    try {
      setLoading(true);

      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch("http://localhost:5000/resume/analyze", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();
      console.log("AI Analysis Response:", data); // 🔹 Debug AI JSON

      setAnalysisData(data.analysis);
      setResumeText(data.resume_text || "No resume text found"); // <-- store resume
    } catch (err) {
      console.error("Analysis Error:", err);
      alert("Failed to analyze resume.");
    } finally {
      setLoading(false);
    }
  };

  const renderList = (items) => {
    if (!items || items.length === 0) return <li>No data found</li>;
    return items.map((item, i) => <li key={i}>{item}</li>);
  };

  return (
    <div className="analyze-container">
      {/* Back Button */}
      <button className="back-btn" onClick={() => navigate("/home")}>
        <FaArrowLeft /> Back
      </button>

      <h1 className="title">Analyzing Resume</h1>
      <p className="subtitle">{file?.name}</p>

      {/* Loading Screen */}
      {loading && (
        <div className="loading-box">
          <div className="loading-circle"></div>
          <p>Analyzing with AI...</p>
        </div>
      )}

      {/* Results */}
      {!loading && (
        <>
          {/* Raw Resume Text */}
          <div className="result-section">
            <h3>Resume Text</h3>
            <pre className="resume-text">{resumeText}</pre>
          </div>

          {/* AI Analysis */}
          {analysisData && (
            <div className="result-box">
              <h2>
                <FaCheckCircle color="green" /> Analysis Complete
              </h2>

              <div className="result-section">
                <h3>Key Skills</h3>
                <ul>{renderList(analysisData.key_skills)}</ul>
              </div>

              <div className="result-section">
                <h3>Strengths</h3>
                <ul>{renderList(analysisData.strengths)}</ul>
              </div>

              <div className="result-section">
                <h3>Weaknesses</h3>
                <ul>{renderList(analysisData.weaknesses)}</ul>
              </div>

              <div className="result-section">
                <h3>Job Fit Suggestions</h3>
                <ul>{renderList(analysisData.job_fit_suggestions)}</ul>
              </div>

              <div className="result-section">
                <h3>ATS Tips</h3>
                <ul>{renderList(analysisData.ats_tips)}</ul>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default AnalyzePage;
