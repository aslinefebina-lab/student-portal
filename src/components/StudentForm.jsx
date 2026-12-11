
import { useState, useEffect } from "react";
import {
  UserRound,
  Mail,
  Phone,
  CalendarDays,
  Users,
  BookOpen,
  UserPlus,
  Save,
  X
} from "lucide-react";

function StudentForm({ onSubmit, editingStudent, onCancel }) {
  const [form, setForm] = useState({
    full_name: "",
    email: "",
    phone: "",
    dob: "",
    gender: "",
    course: ""
  });

  useEffect(() => {
    if (editingStudent) {
      setForm(editingStudent);
    } else {
      setForm({
        full_name: "",
        email: "",
        phone: "",
        dob: "",
        gender: "",
        course: ""
      });
    }
  }, [editingStudent]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);

    if (!editingStudent) {
      setForm({
        full_name: "",
        email: "",
        phone: "",
        dob: "",
        gender: "",
        course: ""
      });
    }
  };

  return (
    <div className="student-form">
      <div className="form-heading">
        <div className="form-heading-icon">
          <UserPlus size={22} />
        </div>
        <div>
          <span className="form-eyebrow">STUDENT INFORMATION</span>
          <h2>{editingStudent ? "Update Student" : "Student Registration"}</h2>
          <p>Enter the student's details in the fields below.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="form-grid">

          <div className="form-field">
            <label htmlFor="full_name">Full Name</label>
            <div className="input-wrapper">
              <UserRound size={18} />
              <input
                id="full_name"
                name="full_name"
                placeholder="Enter full name"
                value={form.full_name}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-field">
            <label htmlFor="email">Email Address</label>
            <div className="input-wrapper">
              <Mail size={18} />
              <input
                id="email"
                name="email"
                type="email"
                placeholder="example@email.com"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-field">
            <label htmlFor="phone">Phone Number</label>
            <div className="input-wrapper">
              <Phone size={18} />
              <input
                id="phone"
                name="phone"
                type="tel"
                placeholder="Enter phone number"
                value={form.phone}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-field">
            <label htmlFor="dob">Date of Birth</label>
            <div className="input-wrapper">
              <CalendarDays size={18} />
              <input
                id="dob"
                name="dob"
                type="date"
                value={form.dob}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-field">
            <label htmlFor="gender">Gender</label>
            <div className="input-wrapper">
              <Users size={18} />
              <select
                id="gender"
                name="gender"
                value={form.gender}
                onChange={handleChange}
                required
              >
                <option value="">Select gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>

          <div className="form-field">
            <label htmlFor="course">Course</label>
            <div className="input-wrapper">
              <BookOpen size={18} />
              <select
                id="course"
                name="course"
                value={form.course}
                onChange={handleChange}
                required
              >
                <option value="">Select course</option>
                <option value="Computer Science">Computer Science</option>
                <option value="Information Technology">Information Technology</option>
                <option value="Electronics">Electronics</option>
                <option value="Mechanical">Mechanical</option>
                <option value="Civil">Civil</option>
              </select>
            </div>
          </div>

        </div>

        <div className="form-actions">
          <button type="submit" className="submit-btn">
            <Save size={17} />
            {editingStudent ? "Update Student" : "Register Student"}
          </button>

          {editingStudent && (
            <button type="button" className="cancel-btn" onClick={onCancel}>
              <X size={17} /> Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

export default StudentForm;
