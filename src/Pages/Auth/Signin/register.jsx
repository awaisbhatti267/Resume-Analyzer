import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import './signup.css'
import { AiOutlineTeam } from "react-icons/ai";

const Register = () => {
  const navigate = useNavigate();
  const [pageLoad, setPageLoad] = useState(true);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const [loading, setLoading] = useState(false);  // NEW

  const handleSignup = async (e) => {
    e.preventDefault();

    if (loading) return;
    setLoading(true); // disable form

    try {
      const res = await fetch("http://127.0.0.1:5000/auth/signup", {
        method: 'POST',
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await res.json();

      if (res.ok) {
        setMessage("✅ Account created successfully! Redirecting...");
        setName("");
        setEmail("");
        setPassword("");

        setTimeout(() => {
          navigate("/Login");
        }, 2000);
      } else {
        setMessage("⚠️ " + data.message);
        setLoading(false); // RE-ENABLE form
      }

    } catch (error) {
      console.log('Sign UP', error);
      setMessage("⚠️ Something went wrong. Please try again.");
      setLoading(false); // RE-ENABLE form
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => setPageLoad(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {pageLoad && (
        <div className="fullpage-loader">
          <div className="loader-circle"></div>
        </div>
      )}

      <div className="login-background2">
        <div className="full-back2">

          <div className="textvet2">
            <h2>Create Account</h2>
            <p>AI Powered Resume Analyzer</p>
          </div>

          <div className="line2"></div>

          <div className="loginform2">
            <div className="icon2"><AiOutlineTeam /></div>

            <form onSubmit={handleSignup}>

              {/* 🔥 DISABLE THE ENTIRE FORM WHEN LOADING */}
              <fieldset disabled={loading || pageLoad} style={{ border: "none", padding: 0, margin: 0 ,}}>

                <label>Username</label>
                <input
                  type="text"
                  placeholder="Enter Username"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />

                <label>Email</label>
                <input
                  type="email"
                  placeholder="Enter Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />

                <label>Password</label>
                <input
                  type="password"
                  placeholder="Enter Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />

                <button type="submit" className="login">
                  {loading ? "Creating Account..." : "Create Account"}
                </button>

                <p className="signup-link2">
                  Already have an account? <a href="/Login">Login</a>
                </p>

              </fieldset>  
            </form>

            {message && <p>{message}</p>}
          </div>
        </div>
      </div>
    </>
  );
};

export default Register;
