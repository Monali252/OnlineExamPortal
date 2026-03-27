import React, { useEffect, useState } from "react";
import API from "../services/api";
import "./ManageStudents.css";

const ManageStudents = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchStudents = async () => {
    try {
      const res = await API.get("/admin/students/");
      setStudents(res.data);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch students.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  return (
    <div className="students-container">
      <h2>Manage Students</h2>

      {loading ? (
        <p>Loading students...</p>
      ) : error ? (
        <p className="error">{error}</p>
      ) : (
        <table className="students-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Full Name</th>
              <th>Email</th>
              <th>Subjects & Marks</th>
              <th>Percentage</th>

            </tr>
          </thead>
          <tbody>
  {students.map((s) => (
    <tr key={s.id}>
      <td>{s.id}</td>
      <td>{s.full_name}</td>
      <td>{s.email}</td>

      <td>
        {s.subjects && s.subjects.length > 0 ? (
          <ul>
            {s.subjects.map((sub, i) => (
              <li key={i}>
                {sub.subject} : {sub.marks}
              </li>
            ))}
          </ul>
        ) : (
          "No Exams"
        )}
      </td>

      <td>
        {s.percentage !== null ? `${s.percentage}%` : "—"}
      </td>
    </tr>
  ))}
</tbody>


        </table>
      )}
    </div>
  );
};

export default ManageStudents;
