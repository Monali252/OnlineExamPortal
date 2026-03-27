import React, { useEffect, useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";
import "./ManageExams.css";

export default function ManageExams() {
  const [exams, setExams] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchExams = async () => {
    try {
      const res = await API.get("/exams/");
      setExams(res.data);
    } catch (error) {
      console.log("Error loading exams", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchExams();
  }, []);

  // 🔥 DELETE EXAM
  const handleDelete = async (examId) => {
    const confirm = window.confirm(
      "Are you sure you want to delete this exam?\nThis will remove it for students also."
    );

    if (!confirm) return;

    try {
      await API.delete(`/exams/${examId}/delete/`);
      alert("Exam deleted successfully");

      // remove deleted exam from UI
      setExams((prev) => prev.filter((e) => e.id !== examId));
    } catch (error) {
      console.log(error);
      alert("Failed to delete exam");
    }
  };

  return (
    <div className="exam-container">
      <h2>Manage Exams</h2>

      {loading ? (
        <p>Loading exams...</p>
      ) : (
        <table className="exam-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Title</th>
              <th>Subject</th>
              <th>Total Marks</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {exams.map((exam) => (
              <tr key={exam.id}>
                <td>{exam.id}</td>
                <td>{exam.title}</td>
                <td>{exam.subject?.name}</td>
                <td>{exam.total_marks}</td>

                <td>
                  <button
                    className="btn-add"
                    onClick={() =>
                      navigate(`/admin/exam/${exam.id}/add-questions`)
                    }
                  >
                    ➕ Add Questions
                  </button>

                  <button
                    className="btn-view"
                    onClick={() =>
                      navigate(`/admin/exam/${exam.id}/questions`)
                    }
                  >
                    👁 View
                  </button>

                  {/* 🔥 DELETE BUTTON */}
                  <button
                    className="btn-delete"
                    onClick={() => handleDelete(exam.id)}
                  >
                    🗑 Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
