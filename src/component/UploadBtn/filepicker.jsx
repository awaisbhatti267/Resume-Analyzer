import React, { useState, useEffect } from "react";
import { getFile, uploadFilesTo } from "easy-file-picker";
import { FaFileUpload, FaSpinner, FaCheckCircle, FaPlay } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import "./filepicker.css";

const FileUploader = () => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploadStatus, setUploadStatus] = useState("idle");
  const [pageLoad, setPageLoad] = useState(true);
  const navigate = useNavigate();

  const uploadFile = async () => {
    try {
      const fileObj = await getFile({
        accept: [".pdf"],   // Only PDF
        multiple: false,    // Single file only
      });

      const file = Array.isArray(fileObj) ? fileObj[0] : fileObj?.files?.[0] || fileObj;
      if (!file) return;

      setSelectedFile(file);
      setUploadStatus("uploading");

      // Upload to Flask backend
      await uploadFilesTo("http://localhost:5000/resume/analyze", file);

      setUploadStatus("uploaded");
    } catch (err) {
      console.error("Upload error:", err);
      setUploadStatus("idle");
    }
  };
  useEffect(() => {
    const timer = setTimeout(() => {
      setPageLoad(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);
  const startAnalyze = () => {
    navigate("/analyze", { state: { file: selectedFile } });
  };

  return (
    <>{pageLoad && (
      <div className="fullpage-loader">
        <div className="loader-circle"></div>
      </div>
    )}
      <div className="file-uploader-container">
        <button
          className="uploadbtnn"
          onClick={uploadFile}
          disabled={uploadStatus === "uploading"}
        >
          <FaFileUpload className="icon" />
          {uploadStatus === "uploading" ? "Uploading..." : "Upload Resume"}
        </button>

        {selectedFile && (
          <div className="file-table">
            <div className="file-row">
              <div className="file-index">1</div>
              <div className="file-name">{selectedFile.name}</div>
              <div className="file-status">
                {uploadStatus === "uploading" && <FaSpinner className="spin" />}
                {uploadStatus === "uploaded" && <FaCheckCircle color="green" />}
              </div>
              <button
                className="analyze-btn"
                onClick={startAnalyze}
                disabled={uploadStatus !== "uploaded"}
                style={{
                  opacity: uploadStatus === "uploaded" ? 1 : 0.3,
                  cursor: uploadStatus === "uploaded" ? "pointer" : "not-allowed",
                }}
              >
                <FaPlay size={16} />
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default FileUploader;
