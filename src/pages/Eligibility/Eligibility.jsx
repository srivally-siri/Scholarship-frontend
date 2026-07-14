import { useEffect, useState } from "react";
import { checkEligibility } from "../../services/studentService";
import "./Eligibility.css";

function Eligibility() {
  const [scholarships, setScholarships] = useState([]);

  useEffect(() => {
    fetchEligibleScholarships();
  }, []);

  const fetchEligibleScholarships = async () => {
    try {
      const studentId = localStorage.getItem("studentId");

      const data = await checkEligibility(studentId);

      console.log("Student ID:", studentId);
      console.log("Response:", data);

      setScholarships(data.eligibleScholarships);
    } catch (error) {
      console.log(error);
      alert("Failed to load eligible scholarships");
    }
  };

  return (
    <div className="eligibility-container">
      <h1>Eligible Scholarships</h1>

      {scholarships.length === 0 ? (
        <h3>No Eligible Scholarships Found</h3>
      ) : (
        scholarships.map((scholarship) => (
          <div className="eligibility-card" key={scholarship._id}>
            <h2>{scholarship.title}</h2>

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
              <strong>CGPA Required:</strong> {scholarship.cgpa}
            </p>

            <p>
              <strong>Deadline:</strong>{" "}
              {new Date(scholarship.deadline).toLocaleDateString()}
            </p>
          </div>
        ))
      )}
    </div>
  );
}

export default Eligibility;
