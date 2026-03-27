import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "./Login.css";

export default function Login() {
  const [email, setEmail] = useState("");   
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/login/", { email, password });

      localStorage.setItem("token", res.data.access);
      localStorage.setItem("role", res.data.role);

      if (res.data.role === "admin") navigate("/admin");
      else navigate("/student");

    } catch (err) {
      alert("Invalid credentials");
      console.log(err.response?.data);
    }
  };

  return (
    <div className="login-page">
      <div className="login-box">
        <h2 className="login-title">Online Exam Portal</h2>

        <form onSubmit={handleLogin} className="login-form">

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="login-input"
            required
            autoComplete="email"
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="login-input"
            required
            autoComplete="current-password"
          />

          <button type="submit" className="login-btn">Login</button>
        </form>

        {/* 👉 Registration Link */}
        <p className="register-text">
          Not registered?{" "}
          <span 
            className="register-link"
            onClick={() => navigate("/student-register")}
          >
            Create Student Account
          </span>
        </p>

      </div>
    </div>
  );
}
