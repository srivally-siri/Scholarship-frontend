import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getSavedScholarships } from "../../services/studentService";
import "./SavedScholarships.css";

function SavedScholarships() {
  const [savedScholarships, setSavedScholarships] = useState([]);

  useEffect(() => {
    fetchSavedScholarships();
  }, []);

  const fetchSavedScholarships = async () => {
    try {
      const studentId = localStorage.getItem("studentId");

      const data = await getSavedScholarships(studentId);

      setSavedScholarships(data.savedScholarships);
    } catch (error) {
      console.log(error);
      alert("Failed to load saved scholarships");
    }
  };

  return (
    <div className="saved-container">
      <h1>Saved Scholarships</h1>

      {savedScholarships.length === 0 ? (
        <h3>No Saved Scholarships</h3>
      ) : (
        savedScholarships.map((item) => (
          <div className="saved-card" key={item._id}>
            <h2>{item.scholarship.title}</h2>

            <p>
              <strong>Provider:</strong> {item.scholarship.provider}
            </p>

            <p>
              <strong>Amount:</strong> ₹{item.scholarship.amount}
            </p>

            <Link to={`/scholarships/${item.scholarship._id}`}>
              View Details
            </Link>
          </div>
        ))
      )}
    </div>
  );
}

export default SavedScholarships;
