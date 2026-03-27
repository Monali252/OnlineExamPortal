import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../services/api";
import "./ViewQuestions.css";

export default function ViewQuestions() {
  const { examId } = useParams();
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchQuestions = async () => {
    try {
      const res = await API.get(`/exams/${examId}/questions/`);
      setQuestions(res.data);
    } catch (error) {
      console.log("Error fetching questions:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQuestions();
  }, []);

  return (
    <div className="view-questions-container">
      <h2>Questions for Exam #{examId}</h2>

      {loading ? (
        <p>Loading questions...</p>
      ) : questions.length === 0 ? (
        <p>No questions added yet.</p>
      ) : (
        <table className="questions-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Question</th>
              <th>Type</th>
              <th>Marks</th>
              <th>Options / Answer</th>
            </tr>
          </thead>

          <tbody>
            {questions.map((q) => (
              <tr key={q.id}>
                <td>{q.id}</td>
                <td>{q.question_text}</td>
                <td>{q.question_type.toUpperCase()}</td>
                <td>{q.marks}</td>

                <td>
                  {q.question_type === "mcq" ? (
                    <ul>
                      {q.options.map((opt, i) => (
                        <li key={i}>{opt}</li>
                      ))}
                    </ul>
                  ) : q.question_type === "tf" ? (
                    <span>True / False</span>
                  ) : (
                    <span>Short Answer</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      )}
    </div>
  );
}
