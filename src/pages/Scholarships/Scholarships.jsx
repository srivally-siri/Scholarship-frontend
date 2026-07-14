import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { getScholarships } from "../../services/scholarshipService";
import "./Scholarships.css";

function Scholarships() {
  const [scholarships, setScholarships] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchScholarships();
  }, []);

  const fetchScholarships = async () => {
    try {
      const data = await getScholarships();
      setScholarships(data.scholarships);
    } catch (error) {
      console.log(error);
      alert("Failed to load scholarships");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <h2>Loading Scholarships...</h2>;
  }

  return (
    <div className="scholarships-container">
      <h1>Available Scholarships</h1>

      <div className="scholarship-grid">
        {scholarships.map((scholarship) => (
          <div className="scholarship-card" key={scholarship._id}>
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

            <button
             onClick={() =>
                navigate(`/scholarships/${scholarship._id}`)
              }
            >
              View Details
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Scholarships;