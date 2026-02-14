import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import "./filepicker.css";

const FileUploader = () => {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);  
  const [pageLoad, setPageLoad] = useState(true); 


  useEffect(() => {
    const timer = setTimeout(() => {
      setPageLoad(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const gotologin = () => {
    if (loading) return;
    setLoading(true);

    setTimeout(() => {
      navigate("/Login");
    }, 2000);
  };

  return (
    <>

      {pageLoad && (
        <div className="fullpage-loader">
          <div className="loader-circle"></div>
        </div>
      )}

      <button className="uploadbtnn2" onClick={gotologin} disabled={loading || pageLoad}>
        {loading ? (
          <>
            <span className="spinner"></span>
            Redirecting...
          </>
        ) : (
          "Upload Resume"
        )}
      </button>
    </>
  );
};

export default FileUploader;
