import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./components/Login";
import AdminDashboard from "./components/AdminDashboard";
import StudentDashboard from "./components/StudentDashboard";
import ProtectedRoute from "./routes/ProtectedRoute";

// Admin Components
import ManageSubjects from "./components/ManageSubjects";
import CreateExam from "./components/CreateExam";
import AddQuestions from "./components/AddQuestions";
import ResultsAnalytics from "./components/ResultsAnalytics";
import ManageStudents from "./components/ManageStudents";
import ManageExams from "./components/ManageExams";
import ViewQuestions from "./components/ViewQuestions";


// Student Components
import StudentRegister from "./components/StudentRegister";
import AvailableExams from "./components/AvailableExams";
import TakeExam from "./components/TakeExam";
import StudentResults from "./components/StudentResults";

function App() {
  return (
    <Routes>

      {/* Default redirect */}
      <Route path="/" element={<Navigate to="/login" replace />} />

      {/* PUBLIC ROUTES */}
      <Route path="/login" element={<Login />} />
      <Route path="/student-register" element={<StudentRegister />} />

      {/* ------------------------ */}
      {/*         ADMIN ROUTES     */}
      {/* ------------------------ */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute role="admin">
            <AdminDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/subjects"
        element={
          <ProtectedRoute role="admin">
            <ManageSubjects />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/create-exam"
        element={
          <ProtectedRoute role="admin">
            <CreateExam />
          </ProtectedRoute>
        }
      />

     <Route
  path="/admin/exam/:examId/add-questions"
  element={
    <ProtectedRoute role="admin">
      <AddQuestions />
    </ProtectedRoute>
  }
/>

<Route
  path="/admin/exams"
  element={
    <ProtectedRoute role="admin">
      <ManageExams />
    </ProtectedRoute>
  }
/>

<Route
  path="/admin/exam/:examId/questions"
  element={
    <ProtectedRoute role="admin">
      <ViewQuestions />
    </ProtectedRoute>
  }
/>




      <Route
        path="/admin/results"
        element={
          <ProtectedRoute role="admin">
            <ResultsAnalytics />
          </ProtectedRoute>
        }
      />

      <Route
  path="/admin/students"
  element={
    <ProtectedRoute role="admin">
      <ManageStudents />
    </ProtectedRoute>
  }
/>


      {/* ------------------------ */}
      {/*       STUDENT ROUTES     */}
      {/* ------------------------ */}

      {/* Student Dashboard */}
      <Route
        path="/student"
        element={
          <ProtectedRoute role="student">
            <StudentDashboard />
          </ProtectedRoute>
        }
      />

      {/* Available Exams */}
      <Route
        path="/student/exams"
        element={
          <ProtectedRoute role="student">
            <AvailableExams />
          </ProtectedRoute>
        }
      />

      {/* Take Exam */}
      <Route
        path="/student/exam/:examId"
        element={
          <ProtectedRoute role="student">
            <TakeExam />
          </ProtectedRoute>
        }
      />

      {/* Student Results */}
      <Route
        path="/student/results"
        element={
          <ProtectedRoute role="student">
            <StudentResults />
          </ProtectedRoute>
        }
      />

    </Routes>
  );
}

export default App;
