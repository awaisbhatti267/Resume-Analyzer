import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./LoginPage.css";
import { AiOutlineTeam } from "react-icons/ai";

const LoginPage = () => {
  const navigate = useNavigate();
  const [pageLoad, setPageLoad] = useState(true);
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  // Redirect if already logged in
  useEffect(() => {
    const user = localStorage.getItem("user");
    if (user) navigate("/home");
  }, [navigate]);

  const handlelogin = async (e) => {
    e.preventDefault();

    if (loading) return;
    setLoading(true); // Disable form

    try {
      const res = await fetch("http://127.0.0.1:5000/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ identifier, password }),
      });

      const data = await res.json();

      if (res.ok) {
        const email = data.user?.email || identifier;
        const username =
          data.user?.username || email.split("@")[0] || "User";

        const userObj = { username, email };
        localStorage.setItem("user", JSON.stringify(userObj));

        setTimeout(() => {
          navigate("/home");
        }, 1000);
      } else {
        setMessage("❌ " + data.message);
        setLoading(false); // Re-enable form
      }
    } catch (error) {
      console.error("Login error:", error);
      setMessage("⚠️ Something went wrong.");
      setLoading(false); // Re-enable form
    }
  };

  const forgettp = () => navigate("/FrogotPassword");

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

      <div className="login-background">
        <div className="full-back">
          <div className="textvet">
            <h2>Welcome To</h2>
            <p>AI Powered Resume Analyzer</p>
          </div>

          <div className="line"></div>

          <div className="loginform">
            <div className="icon">
              <AiOutlineTeam />
            </div>

            <form onSubmit={handlelogin}>

              {/* DISABLE ENTIRE FORM WHEN LOADING */}
              <fieldset
                disabled={loading || pageLoad}
                style={{ border: "none", padding: 0, margin: 0 }}
              >
                <label>Username / Email</label>
                <input
                  type="text"
                  placeholder="Enter Username or Email"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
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

                <button
                  type="button"
                  className="forgot-pass"
                  onClick={forgettp}
                >
                  Forgot Password?
                </button>

                <button type="submit" className="login">
                  {loading ? (
                    <>
                      <span className="spinner"></span> Logging in...
                    </>
                  ) : (
                    "Login"
                  )}
                </button>
              </fieldset>

              {message && <p className="login-message">{message}</p>}

              <p className="signup-link">
                Don’t have an account? <a href="/signup">Sign up</a>
              </p>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default LoginPage;
