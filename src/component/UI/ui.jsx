// UI.jsx

import React, { useState } from "react";
import "./ui.css";
import FileUploader from "../../component/UploadBtn/filepicker.jsx";
import ResumeUploadList from "../../component/ResumeUpload/ResumeUploadList";

const UI = () => {
  const [uploadedFile, setUploadedFile] = useState(null);
  const [uploadStatus, setUploadStatus] = useState("idle");

  return (
    <div className="main-container">

      <div className="main-head">
        <h1>Resume Analyzer</h1>
        <p>
          Instantly analyze resumes using AI to highlight skills, experience,
          and job-fit insights.
        </p>
      </div>

      <div className="btnandp">
        <FileUploader
          onFileSelected={setUploadedFile}
          onUploadStatus={setUploadStatus}
        />
        <p>Only .pdf</p>
      </div>

      {uploadedFile && (
        <div className="file-table">
          <ResumeUploadList
            index={1}
            file={uploadedFile}
            status={uploadStatus}
            onAnalyze={() => alert("Analyze clicked!")}
          />
        </div>
      )}
    </div>
  );
};

export default UI;
