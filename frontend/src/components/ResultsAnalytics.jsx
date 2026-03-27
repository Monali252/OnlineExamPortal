// ResultsAnalytics.jsx
import React, { useState, useEffect, useMemo } from "react";
import API from "../services/api";

export default function ResultsAnalytics() {
  const [results, setResults] = useState([]);
  const [showDetails, setShowDetails] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    setError(null);

    API.get("/admin/results/")
      .then((res) => {
        if (!mounted) return;
        setResults(Array.isArray(res.data) ? res.data : []);
      })
      .catch((err) => {
        console.error("Error fetching admin results:", err);
        if (!mounted) return;
        setError("Unable to load results. Make sure you are logged in as admin.");
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, []);

  const totalStudents = useMemo(() => results.length, [results]);

  const averageScore = useMemo(() => {
    if (!results.length) return 0;
    const sum = results.reduce((s, r) => s + Number(r.percentage || 0), 0);
    return Math.round(sum / results.length);
  }, [results]);

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Results & Analytics</h2>
        <p style={styles.subtitle}>View and export performance reports</p>

        <div style={styles.metrics}>
          <div style={styles.metricBox}>
            <div style={styles.metricLabel}>Total Students</div>
            <div style={styles.metricValue}>{totalStudents}</div>
          </div>

          <div style={styles.metricBox}>
            <div style={styles.metricLabel}>Average Score</div>
            <div style={styles.metricValue}>{averageScore}%</div>
          </div>
        </div>

        <div style={{ marginTop: 16 }}>
          <button
            style={styles.button}
            onClick={() => setShowDetails((s) => !s)}
          >
            {showDetails ? "Hide Details" : "Show Details"}
          </button>
        </div>

        {loading && <p style={{ marginTop: 12 }}>Loading results...</p>}
        {error && <p style={{ marginTop: 12, color: "red" }}>{error}</p>}

        {showDetails && (
          <div style={styles.details}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  <th style={styles.th}>Date</th>
                  <th style={styles.th}>Exam</th>
                  <th style={styles.th}>Student</th>
                  <th style={styles.th}>Score</th>
                  <th style={styles.th}>Percentage</th>
                  <th style={styles.th}>Status</th>
                  <th style={styles.th}>Answer File</th> {/* ✅ ADDED */}
                </tr>
              </thead>
              <tbody>
                {!results.length && !loading ? (
                  <tr>
                    <td colSpan="7" style={{ textAlign: "center", padding: 12 }}>
                      No results found.
                    </td>
                  </tr>
                ) : (
                  results.map((r) => (
                    <tr key={r.id}>
                      <td style={styles.td}>
                        {r.submitted_at
                          ? new Date(r.submitted_at).toLocaleString()
                          : "-"}
                      </td>

                      <td style={styles.td}>
                        {r.exam && typeof r.exam === "object"
                          ? r.exam.title
                          : r.exam || "-"}
                      </td>

                      <td style={styles.td}>
                        {r.student && typeof r.student === "object"
                          ? r.student.username || r.student.email
                          : r.student || "-"}
                      </td>

                      <td style={styles.td}>{r.score ?? "-"}</td>

                      <td style={styles.td}>
                        {r.percentage
                          ? `${Math.round(r.percentage)}%`
                          : "-"}
                      </td>

                      <td style={styles.td}>{r.status || "-"}</td>

                      {/* ✅ ONLY NEW LOGIC ADDED */}
                      <td style={styles.td}>
                        {r.uploaded_file ? (
                          <a
                            href={r.uploaded_file}
                            target="_blank"
                            rel="noreferrer"
                            download
                          >
                            View / Download
                          </a>
                        ) : (
                          "-"
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: { display: "flex", justifyContent: "center", padding: 20 },
  card: {
    width: 360,
    padding: 20,
    background: "#fff",
    borderRadius: 10,
    boxShadow: "0 6px 18px rgba(0,0,0,0.08)",
  },
  title: { margin: 0, fontSize: 20 },
  subtitle: { marginTop: 6, color: "#666", fontSize: 13 },
  metrics: { display: "flex", gap: 12, marginTop: 14 },
  metricBox: { flex: 1, background: "#f7f9fc", padding: 10, borderRadius: 8 },
  metricLabel: { fontSize: 12, color: "#666" },
  metricValue: { fontSize: 18, fontWeight: 700 },
  button: {
    padding: "8px 14px",
    borderRadius: 8,
    background: "#2563eb",
    color: "#fff",
    border: "none",
    cursor: "pointer",
  },
  details: { marginTop: 12 },
  th: { textAlign: "left", padding: "6px 8px", fontSize: 13, color: "#444" },
  td: {
    padding: "6px 8px",
    fontSize: 13,
    color: "#333",
    borderTop: "1px solid #eee",
  },
};
