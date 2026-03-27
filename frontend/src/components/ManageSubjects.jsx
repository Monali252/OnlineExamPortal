import React, { useEffect, useState } from "react";
import API from "../services/api"; 
import "./ManageSubjects.css";

const ManageSubjects = () => {
  const [subjects, setSubjects] = useState([]);
  const [newSubject, setNewSubject] = useState("");
  const [editIndex, setEditIndex] = useState(null);
  const [editValue, setEditValue] = useState("");

  // Fetch subjects
  const loadSubjects = async () => {
    try {
      const res = await API.get("/subjects/");
      setSubjects(res.data);
    } catch (error) {
      console.log("Error loading subjects:", error);
    }
  };

  useEffect(() => {
    loadSubjects();
  }, []);

  // Add subject
  const handleAdd = async () => {
    if (!newSubject.trim()) return;
    try {
      await API.post("/subjects/", { name: newSubject });
      setNewSubject("");
      loadSubjects();
    } catch (error) {
      console.log("Error adding subject:", error);
    }
  };

  // Start editing
  const startEdit = (index, name) => {
    setEditIndex(index);
    setEditValue(name);
  };

  // Save edited subject
  const handleSave = async (id) => {
    try {
      await API.put(`/subjects/${id}/`, { name: editValue });
      setEditIndex(null);
      loadSubjects();
    } catch (error) {
      console.log("Error updating subject:", error);
    }
  };

  // Delete subject
  const handleDelete = async (id) => {
    try {
      await API.delete(`/subjects/${id}/`);
      loadSubjects();
    } catch (error) {
      console.log("Error deleting subject:", error);
    }
  };

  return (
    <div className="subject-container">
      <h2>Manage Subjects</h2>

      <div className="add-box">
        <input
          type="text"
          placeholder="Enter subject"
          value={newSubject}
          onChange={(e) => setNewSubject(e.target.value)}
        />
        <button onClick={handleAdd}>Add</button>
      </div>

      <table className="subject-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Subject Name</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {subjects.map((sub, i) => (
            <tr key={sub.id}>
              <td>{i + 1}</td>

              <td>
                {editIndex === i ? (
                  <input
                    className="edit-input"
                    value={editValue}
                    onChange={(e) => setEditValue(e.target.value)}
                  />
                ) : (
                  sub.name
                )}
              </td>

              <td>
                {editIndex === i ? (
                  <button className="save-btn" onClick={() => handleSave(sub.id)}>
                    Save
                  </button>
                ) : (
                  <button className="edit-btn" onClick={() => startEdit(i, sub.name)}>
                    Edit
                  </button>
                )}

                <button
                  className="delete-btn"
                  onClick={() => handleDelete(sub.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}

          {subjects.length === 0 && (
            <tr>
              <td colSpan={3} className="empty-row">
                No Subjects Found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ManageSubjects;
