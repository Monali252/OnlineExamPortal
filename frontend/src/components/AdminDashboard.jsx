import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "./AdminDashboard.css";

export default function AdminDashboard() {
  const navigate = useNavigate();

  // State for API data
  const [stats, setStats] = useState({
    totalStudents: 0,
    totalExams: 0,
    totalQuestions: 0,
    activeExams: 0
  });
  const [loading, setLoading] = useState(true);

  // Fetch all stats
  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true);

        const [studentsRes, examsRes, questionsRes] = await Promise.all([
          API.get("/total-students/"),
          API.get("/total-exams/"),
          API.get("/total-questions/")
        ]);

        setStats({
          totalStudents: studentsRes.data.count || 0,
          totalExams: examsRes.data.count || 0,
          totalQuestions: questionsRes.data.count || 0,
          activeExams: 3
        });
      } catch (error) {
        console.error("Error fetching stats:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  // Handle logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  // Dashboard Cards Configuration
  const dashboardCards = [
    {
      title: "Manage Subjects",
      desc: "Create, Edit & Delete Subjects",
      route: "/admin/subjects",
      icon: "📚"
    },
    {
      title: "Create Exam",
      desc: "Set title, duration, marks & rules",
      route: "/admin/create-exam",
      icon: "📝"
    },
    {
      title: "Manage Exams",
      desc: "Add questions or edit existing exams",
      route: "/admin/exams",
      icon: "📘"
    },

{
  title: "Results & Analytics",
    desc: "View and export performance reports",
      route: "/admin/results",
        icon: "📊"
},
{
  title: "Manage Students",
    desc: "Student details, activation, results",
      route: "/admin/students",
        icon: "👥"
}
  ];

// Stats Configuration
const statsData = [
  {
    label: "Total Exams",
    value: stats.totalExams,
    color: "text-blue-600"
  },
  {
    label: "Students",
    value: stats.totalStudents,
    color: "text-green-600"
  },
 
  {
    label: "Active Exams",
    value: stats.activeExams,
    color: "text-orange-600"
  }
];
// Admin Responsibilities
const responsibilities = [
  
];

return (
  <div className="admin-dashboard-bg">
    <div className="admin-overlay">
      <div className="max-w-7xl mx-auto">

        {/* NAVBAR */}
        <nav className="w-full bg-black bg-opacity-30 text-white py-4 px-6 flex justify-between items-center backdrop-blur-md mb-6 rounded-lg">
          <h1
            className="text-2xl font-bold cursor-pointer"
            onClick={() => navigate("/admin-dashboard")}
          >
             Admin Panel
          </h1>

          <div className="flex gap-6 text-sm items-center">


            <button
              onClick={handleLogout}
              className="px-4 py-1 bg-red-600 hover:bg-red-700 rounded"
            >
              Logout
            </button>
          </div>
        </nav>

        {/* Header Section */}
        <header className="flex flex-col sm:flex-row items-start sm:items-center justify-between text-white mb-10 gap-4">
          <div>

            <p className="text-sm opacity-80">
              Online Exam Portal — Manage exams, questions & results
            </p>
          </div>



        </header>

        {/* Dashboard Cards Grid */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {dashboardCards.map((card) => (
            <div
              key={card.title}
              className="dashboard-card cursor-pointer"
              onClick={() => navigate(card.route)}
            >
              <div className="text-4xl mb-3">{card.icon}</div>
              <h2 className="text-xl font-semibold mb-2">{card.title}</h2>
              <p className="text-gray-600 text-sm mb-4">{card.desc}</p>
              <button className="px-4 py-2 bg-blue-600 text-white rounded text-sm hover:bg-blue-700 transition-all">
                Open →
              </button>
            </div>
          ))}
        </section>

       
         {/* Quick Stats Section */}
        <section className="bg-white bg-opacity-95 rounded-xl shadow-lg p-6 mb-10">
          <h3 className="text-xl font-bold mb-4 text-gray-800">📈 Quick Stats</h3>
 
          {loading ? (
            <div className="text-center py-8">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-blue-500 border-t-transparent"></div>
              <p className="mt-4 text-gray-600">Loading stats...</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {statsData.map((stat) => (
                <div key={stat.label} className="stats-box">
                  <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                  <h2 className={`text-4xl font-bold ${stat.color}`}>
                    {stat.value}
                  </h2>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Admin Responsibilities Section */}
        <section className="bg-white bg-opacity-95 rounded-xl shadow-lg p-6 mb-10">
          <h3 className="text-xl font-bold mb-4 text-gray-800">
            
          </h3>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {responsibilities.map((item, index) => (
              <li key={index} className="flex items-start gap-2 text-gray-700 text-sm">
                <span className="text-green-500 font-bold mt-1">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

      </div>
    </div>
  </div>
);
}
