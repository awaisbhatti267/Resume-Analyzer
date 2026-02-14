// ResumeUploadList.jsx

import React from "react";
import { FaCheckCircle, FaSpinner, FaPlay } from "react-icons/fa";

const ResumeUploadList = ({ index, file, status, onAnalyze }) => {
  return (
    <div
      style={{
        width: "650px",
        margin: "20px auto",
        border: "1px solid #ddd",
        padding: "15px",
        borderRadius: "8px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        background: "#fff",
      }}
    >
      {/* Index */}
      <div style={{ width: "40px", textAlign: "center" }}>{index}</div>

      {/* File Name */}
      <div style={{ flex: 1 }}>{file.name}</div>

      {/* Status Icon */}
      <div style={{ width: "60px", textAlign: "center" }}>
        {status === "uploading" && (
          <FaSpinner className="spin" size={20} color="#2196f3" />
        )}

        {status === "uploaded" && (
          <FaCheckCircle size={22} color="green" />
        )}
      </div>

      {/* Analyze Button */}
      <button
        onClick={onAnalyze}
        disabled={status !== "uploaded"}
        style={{
          background: "black",
          color: "white",
          border: "none",
          padding: "8px 12px",
          borderRadius: "6px",
          cursor: status === "uploaded" ? "pointer" : "not-allowed",
          opacity: status === "uploaded" ? 1 : 0.5,
        }}
      >
        <FaPlay />
      </button>
    </div>
  );
};

export default ResumeUploadList;
