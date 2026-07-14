import { useEffect, useState } from "react";
import { getAllStudents } from "../../services/studentService";
import "./Students.css";

function Students() {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const data = await getAllStudents();
      setStudents(data.students);
    } catch (error) {
      console.log(error);
      alert("Failed to load students");
    }
  };

  return (
    <div className="students-container">
      <h1>Manage Students</h1>

      {students.length === 0 ? (
        <h3>No Students Found</h3>
      ) : (
        students.map((student) => (
          <div className="student-card" key={student._id}>
            <h2>{student.fullName}</h2>

            <p>
              <strong>College:</strong> {student.college}
            </p>

            <p>
              <strong>Degree:</strong> {student.degree}
            </p>

            <p>
              <strong>Branch:</strong> {student.branch}
            </p>

            <p>
              <strong>CGPA:</strong> {student.cgpa}
            </p>

            <p>
              <strong>State:</strong> {student.state}
            </p>

            <p>
              <strong>Category:</strong> {student.category}
            </p>
          </div>
        ))
      )}
    </div>
  );
}

export default Students;