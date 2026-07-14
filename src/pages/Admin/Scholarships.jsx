import { useEffect, useState } from "react";
import {
  getScholarships,
  addScholarship,
  deleteScholarship,
} from "../../services/scholarshipService";
import "./Scholarships.css";

function Scholarships() {
  const [scholarships, setScholarships] = useState([]);

  const [formData, setFormData] = useState({
    title: "",
    provider: "",
    amount: "",
    degree: "",
    state: "",
    incomeLimit: "",
    category: "",
    cgpa: "",
    deadline: "",
    website: "",
    description: "",
  });

  useEffect(() => {
    fetchScholarships();
  }, []);

  const fetchScholarships = async () => {
    try {
      const data = await getScholarships();
      setScholarships(data.scholarships);
    } catch (error) {
      console.log(error);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await addScholarship(formData);

      alert("Scholarship added successfully!");

      setFormData({
        title: "",
        provider: "",
        amount: "",
        degree: "",
        state: "",
        incomeLimit: "",
        category: "",
        cgpa: "",
        deadline: "",
        website: "",
        description: "",
      });

      fetchScholarships();
    } catch (error) {
      console.log(error);
      alert("Failed to add scholarship");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this scholarship?")) {
      return;
    }

    try {
      await deleteScholarship(id);
      alert("Scholarship deleted successfully!");
      fetchScholarships();
    } catch (error) {
      console.log(error);
      alert("Failed to delete scholarship");
    }
  };

  return (
    <div className="admin-scholarships">

      <h1>Manage Scholarships</h1>

      <form className="scholarship-form" onSubmit={handleSubmit}>

        <input
          type="text"
          name="title"
          placeholder="Scholarship Title"
          value={formData.title}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="provider"
          placeholder="Provider"
          value={formData.provider}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="amount"
          placeholder="Amount"
          value={formData.amount}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="degree"
          placeholder="Degree"
          value={formData.degree}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="state"
          placeholder="State"
          value={formData.state}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="incomeLimit"
          placeholder="Income Limit"
          value={formData.incomeLimit}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="category"
          placeholder="Category"
          value={formData.category}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          step="0.1"
          name="cgpa"
          placeholder="Minimum CGPA"
          value={formData.cgpa}
          onChange={handleChange}
          required
        />

        <input
          type="date"
          name="deadline"
          value={formData.deadline}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="website"
          placeholder="Website"
          value={formData.website}
          onChange={handleChange}
          required
        />

        <textarea
          name="description"
          placeholder="Description"
          value={formData.description}
          onChange={handleChange}
          required
        />

        <button type="submit">
          Add Scholarship
        </button>

      </form>

      <hr />

      <h2>All Scholarships</h2>

      {scholarships.length === 0 ? (
        <p>No Scholarships Found</p>
      ) : (
        scholarships.map((scholarship) => (
          <div
            key={scholarship._id}
            className="scholarship-card"
          >
            <h3>{scholarship.title}</h3>

            <p>
              <strong>Provider:</strong> {scholarship.provider}
            </p>

            <p>
              <strong>Amount:</strong> ₹{scholarship.amount}
            </p>

            <p>
              <strong>State:</strong> {scholarship.state}
            </p>

            <button
              onClick={() => handleDelete(scholarship._id)}
            >
              Delete
            </button>

          </div>
        ))
      )}

    </div>
  );
}

export default Scholarships;