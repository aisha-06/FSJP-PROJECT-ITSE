import React, { useState } from "react";
import "./AdminLogin.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBolt, faEnvelope, faLock } from "@fortawesome/free-solid-svg-icons";

export default function AdminLogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("admin");
  const [message, setMessage] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    const res = await fetch("http://localhost:8080/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password, role }),
    });
    const data = await res.json();
    setMessage(data.message);
    if (data.success) {
      localStorage.setItem("isAdmin", "true");
      window.location.href = "/admin/dashboard";
    }
  };

  return (
    <div className="modern-login-container">
  <div className="login-card">
    <div className="login-header">
      <FontAwesomeIcon icon={faBolt} className="login-icon " />
      <h2><strong>  Electricity Billing System</strong></h2>
    </div>
        <p className="login-subtitle">
          Access your Electricity Billing System dashboard securely.
        </p>

        <form onSubmit={handleLogin}>
          <div className="input-group">
            <FontAwesomeIcon icon={faEnvelope} className="input-icon" />
            <input
              type="text"
              placeholder="Email or Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <div className="input-group">
            <FontAwesomeIcon icon={faLock} className="input-icon" />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div className="forgot-row">
            <a href="#forgot" className="forgot-link">Forgot password?</a>
          </div>

          <button type="submit" className="btn-login">
            Get Started
          </button>

          <div className="divider">Or sign in with</div>

          <div className="social-login">
            <button type="button" className="social-btn google">
              <img
                src="https://tse2.mm.bing.net/th/id/OIP.88Q8RMyq2SW7_J-j5-9B2QHaHa?w=2000&h=2000&rs=1&pid=ImgDetMain&o=7&rm=3"
                alt="Google"
              />
              Google
            </button>
            <button type="button" className="social-btn facebook">
              <i className="fab fa-facebook-f"></i> Facebook
            </button>
            <button type="button" className="social-btn apple">
              <i className="fab fa-apple"></i> Apple
            </button>
          </div>

          {message && <p className="login-message">{message}</p>}
        </form>
      </div>
    </div>
  );
}
