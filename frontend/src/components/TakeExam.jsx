import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../services/api";
import "./TakeExam.css";

export default function TakeExam() {
  const { examId } = useParams();
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});

  useEffect(() => {
    API.get(`/exams/${examId}/questions/`)
      .then((res) => setQuestions(res.data))
      .catch((e) => console.log(e));
  }, [examId]);

  const handleChange = (qid, value) => {
    setAnswers({ ...answers, [qid]: value });
  };

  const handleFileChange = (qid, file) => {
    setAnswers({ ...answers, [qid]: file });
  };

  const handleSubmit = async () => {
    const formData = new FormData();

    Object.keys(answers).forEach((qid) => {
      if (answers[qid] instanceof File) {
        formData.append(`file_${qid}`, answers[qid]);
      } else {
        formData.append(`answer_${qid}`, answers[qid]);
      }
    });

    await API.post(`/exams/${examId}/submit/`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    alert("Exam submitted");
  };

  return (
    <div className="take-exam">
      <h2>Exam</h2>

      {questions.map((q, index) => (
        <div key={q.id} className="question-box">
          <p>{index + 1}. {q.question_text}</p>

          {q.question_type === "mcq" &&
            q.options.map((o, i) => (
              <label key={i}>
                <input
                  type="radio"
                  name={`q_${q.id}`}
                  onChange={() => handleChange(q.id, o)}
                />
                {o}
              </label>
            ))}

          {q.question_type === "tf" && (
            <>
              <label><input type="radio" name={`q_${q.id}`} onChange={() => handleChange(q.id, "true")} /> True</label>
              <label><input type="radio" name={`q_${q.id}`} onChange={() => handleChange(q.id, "false")} /> False</label>
            </>
          )}

          {q.question_type === "short" && (
            <input type="text" onChange={(e) => handleChange(q.id, e.target.value)} />
          )}

          {q.question_type === "file" && (
            <input type="file" onChange={(e) => handleFileChange(q.id, e.target.files[0])} />
          )}
        </div>
      ))}

      <button onClick={handleSubmit}>Submit Exam</button>
    </div>
  );
}
