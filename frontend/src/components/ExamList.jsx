import React, { useEffect, useState } from "react";
import API from "../services/api";
import "./ExamList.css"; // (optional if you want styling)

const ExamList = () => {
  const [exams, setExams] = useState([]);

  useEffect(() => {
    const fetchExams = async () => {
      try {
        const res = await API.get("/exams/");
        setExams(res.data);
      } catch (error) {
        console.error("Error fetching exams:", error);
      }
    };

    fetchExams();
  }, []);

  return (
    <div className="exam-list-container">
      <h2>Exams List</h2>

      <div className="exam-grid">
        {exams.length === 0 ? (
          <p>No exams available!</p>
        ) : (
          exams.map((exam) => (
            <div className="exam-card" key={exam.id}>
              <h3>{exam.title}</h3>
              <p>Date: {exam.date}</p>
              <p>Total Marks: {exam.total_marks}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ExamList;
