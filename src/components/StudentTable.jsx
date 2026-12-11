
import { Pencil, Trash2, Users, GraduationCap } from "lucide-react";

function StudentTable({ students, onEdit, onDelete }) {
  return (
    <div className="table-section">
      <div className="table-heading">
        <div className="table-title">
          <div className="table-heading-icon">
            <Users size={21} />
          </div>
          <div>
            <span className="form-eyebrow">STUDENT DIRECTORY</span>
            <h2>Registered Students</h2>
            <p>View and manage all student information.</p>
          </div>
        </div>

        <div className="student-count">
          <Users size={15} />
          {students.length} Students
        </div>
      </div>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>STUDENT</th>
              <th>EMAIL ADDRESS</th>
              <th>PHONE</th>
              <th>DATE OF BIRTH</th>
              <th>GENDER</th>
              <th>COURSE</th>
              <th>ACTIONS</th>
            </tr>
          </thead>

          <tbody>
            {students.length === 0 ? (
              <tr>
                <td colSpan="8">
                  <div className="empty-state">
                    <div className="empty-icon">
                      <GraduationCap size={35} />
                    </div>
                    <h3>No students yet</h3>
                    <p>Registered students will appear here.</p>
                  </div>
                </td>
              </tr>
            ) : (
              students.map((student) => (
                <tr key={student.id}>
                  <td>
                    <span className="student-id">#{student.id}</span>
                  </td>

                  <td>
                    <div className="student-name">
                      <div className="student-avatar">
                        {student.full_name?.charAt(0).toUpperCase()}
                      </div>
                      <strong>{student.full_name}</strong>
                    </div>
                  </td>

                  <td>{student.email}</td>
                  <td>{student.phone}</td>
                  <td>{student.dob}</td>

                  <td>
                    <span className={`gender-badge ${student.gender?.toLowerCase()}`}>
                      {student.gender}
                    </span>
                  </td>

                  <td>
                    <span className="course-badge">{student.course}</span>
                  </td>

                  <td>
                    <div className="action-buttons">
                      <button
                        className="edit-btn"
                        onClick={() => onEdit(student)}
                        title="Edit student"
                      >
                        <Pencil size={15} />
                      </button>

                      <button
                        className="delete-btn"
                        onClick={() => onDelete(student.id)}
                        title="Delete student"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default StudentTable;
