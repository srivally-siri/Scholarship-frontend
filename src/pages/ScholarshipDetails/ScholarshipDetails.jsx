import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  getScholarshipById,
  saveScholarship,
  applyScholarship,
} from "../../services/scholarshipService";
import "./ScholarshipDetails.css";

function ScholarshipDetails() {
  const { id } = useParams();

  const [scholarship, setScholarship] = useState(null);

  useEffect(() => {
    fetchScholarship();
  }, []);

  const fetchScholarship = async () => {
    try {
      const data = await getScholarshipById(id);
      setScholarship(data.scholarship);
    } catch (error) {
      console.log(error);
      alert("Failed to load scholarship");
    }
  };

  const handleSave = async () => {
    try {
      const studentId = localStorage.getItem("studentId");

      if (!studentId) {
        alert("Please complete your student profile first.");
        return;
      }

      await saveScholarship(studentId, scholarship._id);

      alert("Scholarship saved successfully!");
    } catch (error) {
      alert(error.response?.data?.message || "Failed to save scholarship");
    }
  };

  const handleApply = async () => {
    try {
      const studentId = localStorage.getItem("studentId");

      if (!studentId) {
        alert("Please complete your student profile first.");
        return;
      }

      await applyScholarship(studentId, scholarship._id);

      alert("Application submitted successfully!");
    } catch (error) {
      alert(error.response?.data?.message || "Failed to apply");
    }
  };

  if (!scholarship) {
    return <h2>Loading...</h2>;
  }

  return (
    <div className="details-container">
      <h1>{scholarship.title}</h1>

      <p>
        <strong>Provider:</strong> {scholarship.provider}
      </p>

      <p>
        <strong>Amount:</strong> ₹{scholarship.amount}
      </p>

      <p>
        <strong>Degree:</strong> {scholarship.degree}
      </p>

      <p>
        <strong>State:</strong> {scholarship.state}
      </p>

      <p>
        <strong>Category:</strong> {scholarship.category}
      </p>

      <p>
        <strong>CGPA Required:</strong> {scholarship.cgpa}
      </p>

      <p>
        <strong>Income Limit:</strong> ₹{scholarship.incomeLimit}
      </p>

      <p>
        <strong>Deadline:</strong> {scholarship.deadline.substring(0, 10)}
      </p>

      <p>
        <strong>Description:</strong>
      </p>

      <p>{scholarship.description}</p>

      <div style={{ marginTop: "20px" }}>
        <button onClick={handleSave}>❤️ Save Scholarship</button>

        <button onClick={handleApply} style={{ marginLeft: "10px" }}>
          📝 Apply Now
        </button>

        <a
          href={scholarship.website}
          target="_blank"
          rel="noreferrer"
          style={{ marginLeft: "10px" }}
        >
          Visit Official Website
        </a>
      </div>
    </div>
  );
}

export default ScholarshipDetails;
