import React from "react";
import { useNavigate } from "react-router-dom";
import "./StudentDashboard.css";

export default function StudentDashboard() {
  const navigate = useNavigate();

  return (
    <div className="student-dashboard">
      <h1>Welcome, Student 🎓</h1>

      <div className="dash-buttons">
        <button onClick={() => navigate("/student/exams")} className="dash-btn">
          📘 Available Exams
        </button>

        <button onClick={() => navigate("/student/results")} className="dash-btn">
          📊 My Results
        </button>

        <button
          onClick={() => {
            localStorage.clear();
            navigate("/login");
          }}
          className="logout-btn"
        >
          🚪 Logout
        </button>
      </div>
    </div>
  );
}
