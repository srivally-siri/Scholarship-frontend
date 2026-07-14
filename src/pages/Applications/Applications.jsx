import { useEffect, useState } from "react";
import { getApplications } from "../../services/studentService";
import "./Applications.css";

function Applications() {
  const [applications, setApplications] = useState([]);

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      const studentId = localStorage.getItem("studentId");

      const data = await getApplications(studentId);

      setApplications(data.applications);
    } catch (error) {
      console.log(error);
      alert("Failed to load applications");
    }
  };

  return (
    <div className="applications-container">
      <h1>My Applications</h1>

      {applications.length === 0 ? (
        <h3>No Applications Found</h3>
      ) : (
        applications.map((item) => (
          <div className="application-card" key={item._id}>
            <h2>{item.scholarship.title}</h2>

            <p>
              <strong>Provider:</strong> {item.scholarship.provider}
            </p>

            <p>
              <strong>Amount:</strong> ₹{item.scholarship.amount}
            </p>

            <p>
              <strong>Status:</strong> {item.status}
            </p>

            <p>
              <strong>Applied On:</strong>{" "}
              {new Date(item.createdAt).toLocaleDateString()}
            </p>
          </div>
        ))
      )}
    </div>
  );
}

export default Applications;
