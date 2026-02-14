import React, { useState, useEffect } from 'react';
import Fimage from '../../../assets/forget.png';
import { FaKey } from "react-icons/fa";
import '../ForgetPass/forgetpass.css';
import { useNavigate } from 'react-router-dom';

const ForgetPassword = () => {

  // ✅ FIX 1 — Create email & message state
  const [email, setEmail] = useState("");   // <-- FIXED
  const [message, setMessage] = useState(""); // <-- FIXED

  const [loading, setLoading] = useState(false);
  const [pageLoad, setPageLoad] = useState(true);

  const navigate = useNavigate();

  const handleForgotPassword = async (e) => {
    e.preventDefault();

    // ✅ FIX 2 — Start loading BEFORE calling API
    setLoading(true);

    try {
      const res = await fetch("http://127.0.0.1:5000/auth/forget-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },

        // ✅ FIX 3 — Send correct email
        body: JSON.stringify({ email }), 
      });

      const data = await res.json();

      if (res.ok) {
        setMessage("✅ Password reset email sent! Redirecting...");
        
        // ✅ FIX 4 — Redirect only if success
        setTimeout(() => {
          navigate("/Login");
        }, 2000);

      } else {
        setMessage("❌ " + data.message);
      }

    } catch (err) {
      setMessage("⚠️ Something went wrong.");
      console.error(err);
    }

    setLoading(false);
  };

  useEffect(() => {
    const timer = setTimeout(() => setPageLoad(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {pageLoad && (
        <div className="fullpage-loader">
          <div className="loader-circle"></div>
        </div>
      )}

      <div className='forget-container'>
        <div className='forget-model'>
          <div className='for-icon'><FaKey /></div>
          <h2>Forgot Password</h2>
          <p>Enter your email-address, and</p>
          <p>we'll give you reset instruction</p>

          {/* ✅ FIX 5 — Show message */}
          {message && <p className="msg-box">{message}</p>}

          <form onSubmit={handleForgotPassword}>

            {/* ✅ FIX 6 — Attach state to input */}
            <input 
              type="email" 
              placeholder="Enter your Email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)} // <-- FIXED
              required
            />

            <button type="submit" disabled={loading || pageLoad}>
              {loading ? (
                <>
                  <span className="spinner"></span> Sending...
                </>
              ) : (
                "Send Reset Link"
              )}
            </button>

          </form>

          <a href="/Login">Back to Login</a>
        </div>

        <div className='sv-Line'></div>
        <div className='forimage'><img src={Fimage} /></div>
      </div>
    </>
  );
};

export default ForgetPassword;
