import React, { useState } from "react";
import { useParams } from "react-router-dom";
import API from "../services/api";
import "./AddQuestions.css";

export default function AddQuestions() {
  const { examId } = useParams();

  const [questionText, setQuestionText] = useState("");
  const [questionType, setQuestionType] = useState("mcq");
  const [options, setOptions] = useState(["", "", "", ""]);
  const [correctAnswer, setCorrectAnswer] = useState("");
  const [correctAnswerFile, setCorrectAnswerFile] = useState(null);
  const [marks, setMarks] = useState("");
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const handleOptionChange = (value, index) => {
    const updated = [...options];
    updated[index] = value;
    setOptions(updated);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");
    setSuccessMsg("");

    try {
      if (questionType === "file") {
        const formData = new FormData();
        formData.append("question_text", questionText);
        formData.append("question_type", questionType);
        formData.append("marks", marks);
        formData.append("correct_answer_file", correctAnswerFile);

        await API.post(`/exams/${examId}/questions/add/`, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      } else {
        const payload = {
          question_text: questionText,
          question_type: questionType,
          options: questionType === "mcq" ? options : [],
          correct_answer: correctAnswer,
          marks: marks,
        };

        await API.post(`/exams/${examId}/questions/add/`, payload);
      }

      setSuccessMsg("Question added successfully!");
      setQuestionText("");
      setCorrectAnswer("");
      setCorrectAnswerFile(null);
      setMarks("");
      setOptions(["", "", "", ""]);
    } catch (err) {
      console.log(err);
      setErrorMsg("Failed to add question");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-question-container">
      <h2>Add Question</h2>

      {successMsg && <p className="success">{successMsg}</p>}
      {errorMsg && <p className="error">{errorMsg}</p>}

      <form onSubmit={handleSubmit}>
        <label>Question Text</label>
        <textarea value={questionText} onChange={(e) => setQuestionText(e.target.value)} required />

        <label>Question Type</label>
        <select value={questionType} onChange={(e) => setQuestionType(e.target.value)}>
          <option value="mcq">MCQ</option>
          <option value="tf">True / False</option>
          <option value="short">Short Answer</option>
          <option value="file">File Upload</option>
        </select>

        {questionType === "mcq" &&
          options.map((opt, i) => (
            <input
              key={i}
              placeholder={`Option ${i + 1}`}
              value={opt}
              onChange={(e) => handleOptionChange(e.target.value, i)}
              required
            />
          ))}

        {questionType !== "file" && (
          <input
            placeholder="Correct Answer"
            value={correctAnswer}
            onChange={(e) => setCorrectAnswer(e.target.value)}
            required
          />
        )}

        {questionType === "file" && (
          <input type="file" onChange={(e) => setCorrectAnswerFile(e.target.files[0])} required />
        )}

        <label>Marks</label>
        <input type="number" value={marks} onChange={(e) => setMarks(e.target.value)} required />

        <button type="submit" disabled={loading}>
          {loading ? "Saving..." : "Add Question"}
        </button>
      </form>
    </div>
  );
}
