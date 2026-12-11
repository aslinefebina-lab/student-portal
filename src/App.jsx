
import { useState, useEffect } from "react";
import {
  GraduationCap,
  Users,
  BookOpen,
  UserPlus,
  LayoutDashboard,
  Bell,
  Search,
  ArrowUpRight,
  Sparkles
} from "lucide-react";

import StudentForm from "./components/StudentForm";
import StudentTable from "./components/StudentTable";
import "./App.css";

const API = "http://localhost/student-api/";

function App() {
  const [students, setStudents] = useState([]);
  const [editingStudent, setEditingStudent] = useState(null);

  const fetchStudents = async () => {
    try {
      const response = await fetch(API + "read.php");
      const data = await response.json();
      setStudents(Array.isArray(data) ? data : []);
    } catch (error) {
      alert("Unable to connect to the server.");
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleSubmit = async (form) => {
    const endpoint = editingStudent ? "update.php" : "create.php";
    const payload = editingStudent
      ? { ...form, id: editingStudent.id }
      : form;

    try {
      const response = await fetch(API + endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      const result = await response.json();

      if (!response.ok) {
        alert(result.message || "Operation failed");
        return;
      }

      alert(result.message);
      setEditingStudent(null);
      fetchStudents();
    } catch (error) {
      alert("Server connection failed.");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this student?")) {
      return;
    }

    try {
      const response = await fetch(API + "delete.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id })
      });

      const result = await response.json();

      if (!response.ok) {
        alert(result.message || "Delete failed");
        return;
      }

      alert(result.message);
      fetchStudents();
    } catch (error) {
      alert("Unable to delete student.");
    }
  };

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <div className="brand-icon">
            <GraduationCap size={27} />
          </div>
          <div>
            <h2>EduManage</h2>
            <span>STUDENT PORTAL</span>
          </div>
        </div>

        <p className="menu-label">MENU</p>

        <nav className="sidebar-nav">
          <a href="#dashboard" className="nav-link active">
            <LayoutDashboard size={19} />
            Dashboard
          </a>
          <a href="#registration" className="nav-link">
            <UserPlus size={19} />
            Registration
          </a>
          <a href="#students" className="nav-link">
            <Users size={19} />
            Students
          </a>
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-help-icon">
            <BookOpen size={22} />
          </div>
          <h3>Student Management</h3>
          <p>Manage student information in one simple place.</p>
        </div>

        <div className="sidebar-profile">
          <div className="profile-avatar">A</div>
          <div>
            <strong>Administrator</strong>
            <span>Portal Manager</span>
          </div>
        </div>
      </aside>

      <div className="dashboard-area">
        <header className="topbar">
          <div className="topbar-title">
            <span>Pages / Dashboard</span>
            <h2>Dashboard</h2>
          </div>

          <div className="topbar-actions">
            <div className="topbar-search">
              <Search size={17} />
              <span>Student Portal</span>
            </div>
            <button className="notification-btn" aria-label="Notifications">
              <Bell size={19} />
              <span></span>
            </button>
            <div className="topbar-avatar">A</div>
          </div>
        </header>

        <main className="main-content" id="dashboard">
          <section className="welcome-banner">
            <div className="welcome-text">
              <span className="welcome-tag">
                <Sparkles size={14} /> YOUR ACADEMIC WORKSPACE
              </span>
              <h1>Welcome back, Administrator!</h1>
              <p>
                Here's what's happening with your student management portal.
                Keep everything organized in one place.
              </p>
              <a href="#registration" className="welcome-button">
                Register a Student <ArrowUpRight size={17} />
              </a>
            </div>

            <div className="welcome-illustration">
              <div className="illustration-circle">
                <GraduationCap size={92} strokeWidth={1.3} />
              </div>
              <div className="floating-card">
                <Users size={19} />
                <div>
                  <strong>{students.length}</strong>
                  <span>Students</span>
                </div>
              </div>
            </div>
          </section>

          <section className="section-heading">
            <div>
              <span className="section-eyebrow">OVERVIEW</span>
              <h2>Dashboard Overview</h2>
              <p>A quick look at your student records.</p>
            </div>
          </section>

          <section className="stats-grid">
            <div className="stat-card purple-stat">
              <div className="stat-icon"><Users size={23} /></div>
              <span className="stat-label">Total Students</span>
              <h3>{students.length}</h3>
              <span className="stat-note">Registered records</span>
            </div>

            <div className="stat-card blue-stat">
              <div className="stat-icon"><BookOpen size={23} /></div>
              <span className="stat-label">Available Courses</span>
              <h3>5</h3>
              <span className="stat-note">Course categories</span>
            </div>

            <div className="stat-card green-stat">
              <div className="stat-icon"><UserPlus size={23} /></div>
              <span className="stat-label">New Registration</span>
              <h3>{students.length}</h3>
              <span className="stat-note">Total registrations</span>
            </div>
          </section>

          <section id="registration" className="content-section">
            <StudentForm
              onSubmit={handleSubmit}
              editingStudent={editingStudent}
              onCancel={() => setEditingStudent(null)}
            />
          </section>

          <section id="students" className="content-section">
            <StudentTable
              students={students}
              onEdit={setEditingStudent}
              onDelete={handleDelete}
            />
          </section>

          <footer className="dashboard-footer">
            <span>© 2026 EduManage Student Portal</span>
            <span>Designed for smarter student management</span>
          </footer>
        </main>
      </div>
    </div>
  );
}

export default App;
