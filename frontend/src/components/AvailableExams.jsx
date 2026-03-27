import React, { useEffect, useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";
import "./AvailableExams.css";

export default function AvailableExams() {
  const [exams, setExams] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    API.get("/exams/available/")
      .then((res) => setExams(res.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="exam-list">
      <h2>Available Exams</h2>

      {exams.map((exam) => (
        <div key={exam.id} className="exam-card">
          <h3>{exam.title}</h3>
          <p>Duration: {exam.duration_minutes} mins</p>
          <p>Total Marks: {exam.total_marks}</p>
          <button onClick={() => navigate(`/student/exam/${exam.id}`)}>
            Start Exam →
          </button>
        </div>
      ))}
    </div>
  );
}
