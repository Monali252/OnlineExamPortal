import React, { useEffect, useState } from "react";
import API from "../services/api";
import "./StudentResults.css";

export default function StudentResults() {
  const [results, setResults] = useState([]);

  useEffect(() => {
    API.get("/results/")
      .then((res) => setResults(res.data))
      .catch((e) => console.log(e));
  }, []);

  return (
    <div className="results-page">
      <h2>My Results</h2>

      {results.map((r) => (
        <div className="result-card" key={r.id}>
          <h3>{r.exam.title}</h3>
          <p>Score: {r.score}</p>
          <p>Percentage: {r.percentage}%</p>
          <p>Status: {r.status}</p>

          {r.uploaded_file && (
            <p>
              Uploaded File:
              <a href={r.uploaded_file} target="_blank" rel="noreferrer">
                View
              </a>
            </p>
          )}
        </div>
      ))}
    </div>
  );
}
