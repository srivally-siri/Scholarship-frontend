import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  createStudentProfile,
  getStudentProfile,
  updateStudentProfile,
} from "../../services/studentService";
function Profile() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const studentId = localStorage.getItem("studentId");

  const [isEdit, setIsEdit] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    college: "",
    degree: "",
    branch: "",
    year: "",
    cgpa: "",
    familyIncome: "",
    state: "",
    category: "",
    gender: "",
  });

  useEffect(() => {
    if (studentId) {
      fetchProfile();
    }
  }, []);

  const fetchProfile = async () => {
    try {
      const data = await getStudentProfile(studentId);

      setFormData({
        fullName: data.student.fullName,
        phone: data.student.phone,
        college: data.student.college,
        degree: data.student.degree,
        branch: data.student.branch,
        year: data.student.year,
        cgpa: data.student.cgpa,
        familyIncome: data.student.familyIncome,
        state: data.student.state,
        category: data.student.category,
        gender: data.student.gender,
      });

      setIsEdit(true);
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
      if (isEdit) {
        await updateStudentProfile(studentId, formData);

        alert("Profile updated successfully!");
      } else {
        const response = await createStudentProfile({
          user: user.id,
          ...formData,
        });

        localStorage.setItem("studentId", response.student._id);

        alert("Profile created successfully!");
      }

      navigate("/dashboard");
    } catch (error) {
      console.log(error.response);

      alert(error.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div style={{ width: "60%", margin: "30px auto" }}>
      <h1>{isEdit ? "My Profile" : "Complete Your Profile"}</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="fullName"
          placeholder="Full Name"
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="phone"
          placeholder="Phone Number"
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="college"
          placeholder="College"
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="degree"
          placeholder="Degree"
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="branch"
          placeholder="Branch"
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="year"
          placeholder="Year"
          onChange={handleChange}
          required
        />

        <input
          type="number"
          step="0.1"
          name="cgpa"
          placeholder="CGPA"
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="familyIncome"
          placeholder="Family Income"
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="state"
          placeholder="State"
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="category"
          placeholder="Category"
          onChange={handleChange}
          required
        />

        <select name="gender" onChange={handleChange} required>
          <option value="">Select Gender</option>
          <option>Male</option>
          <option>Female</option>
          <option>Other</option>
        </select>

        <br />
        <br />

        <button type="submit">
          {isEdit ? "Update Profile" : "Save Profile"}
        </button>
      </form>
    </div>
  );
}

export default Profile;
