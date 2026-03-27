import React, { useEffect, useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";
import "./CreateExam.css";

export default function CreateExam() {
  const [subjects, setSubjects] = useState([]);
  const [form, setForm] = useState({
    title: "",
    subject: "",
    description: "",
    date: "",
    duration: "",
    total_marks: "",
    passing_marks: "",
    negative_marking: ""
  });

  const navigate = useNavigate();

  // Load all subjects on mount
  useEffect(() => {
    API.get("/subjects/")
      .then((res) => setSubjects(res.data))
      .catch((err) => console.log(err.response?.data || err));
  }, []);

  // Handle input change
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  // Converts YYYY-MM-DD → DD-MM-YYYY 00:00:00
  const convertDate = (dateString) => {
    const date = new Date(dateString);

    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();

    return `${day}-${month}-${year} 00:00:00`;
  };

  // FINAL FIXED SUBMIT FUNCTION
 const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const payload = {
      title: form.title,
      description: form.description,
      start_datetime: convertDate(form.date),
      duration_minutes: parseInt(form.duration),
      total_marks: parseInt(form.total_marks),
      negative_marking: parseFloat(form.negative_marking) || 0,
      subject_id: parseInt(form.subject)
    };

    const res = await API.post("/exams/", payload);

    const examId = res.data.id;  // ⭐ this is now returned by backend

    alert("Exam Created Successfully!");

    // ⭐ AUTO REDIRECT TO ADD QUESTION PAGE
    navigate(`/admin/exam/${examId}/add-questions`);

  } catch (err) {
    console.log("Backend Error:", err.response?.data || err);
    alert("Error creating exam");
  }
};


  return (
    <div className="container">
      <h2>Create Exam</h2>

      <form onSubmit={handleSubmit} className="exam-form">

        <label>Exam Title</label>
        <input
          type="text"
          name="title"
          value={form.title}
          onChange={handleChange}
          required
        />

        <label>Select Subject</label>
        <select
          name="subject"
          value={form.subject}
          onChange={handleChange}
          required
        >
          <option value="">-- Select Subject --</option>

          {subjects.map((sub) => (
            <option key={sub.id} value={sub.id}>
              {sub.name}
            </option>
          ))}
        </select>

        <label>Description</label>
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
        ></textarea>

        <label>Exam Date</label>
        <input
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
          required
        />

        <div className="input-row">
          <div className="half">
            <label>Duration (minutes)</label>
            <input
              type="number"
              name="duration"
              value={form.duration}
              onChange={handleChange}
              required
            />
          </div>

          <div className="half">
            <label>Total Marks</label>
            <input
              type="number"
              name="total_marks"
              value={form.total_marks}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="input-row">
          <div className="half">
            <label>Passing Marks</label>
            <input
              type="number"
              name="passing_marks"
              value={form.passing_marks}
              onChange={handleChange}
              required
            />
          </div>

          <div className="half">
            <label>Negative Marking (optional)</label>
            <input
              type="number"
              name="negative_marking"
              value={form.negative_marking}
              onChange={handleChange}
              placeholder="0.25"
              step="0.01"
            />
          </div>
        </div>

        <button type="submit" className="btn-create">
          Create Exam
        </button>

      </form>
    </div>
  );
}
