import { useEffect, useState } from "react";
import { getDashboardStats } from "../../services/adminService";
import "./AdminDashboard.css";

function AdminDashboard() {
  const [stats, setStats] = useState({
    totalStudents: 0,
    totalScholarships: 0,
    totalApplications: 0,
    pendingApplications: 0,
  });

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  const fetchDashboardStats = async () => {
    try {
      const data = await getDashboardStats();
      setStats(data);
    } catch (error) {
      console.log(error);
      alert("Failed to load dashboard");
    }
  };

  return (
    <div className="admin-dashboard">

      <h1>Admin Dashboard</h1>

      <div className="dashboard-grid">

        <div className="card">
          <h2>{stats.totalStudents}</h2>
          <p>Total Students</p>
        </div>

        <div className="card">
          <h2>{stats.totalScholarships}</h2>
          <p>Total Scholarships</p>
        </div>

        <div className="card">
          <h2>{stats.totalApplications}</h2>
          <p>Total Applications</p>
        </div>

        <div className="card">
          <h2>{stats.pendingApplications}</h2>
          <p>Pending Reviews</p>
        </div>

      </div>

    </div>
  );
}

export default AdminDashboard;