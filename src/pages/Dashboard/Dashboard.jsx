import { useEffect, useState } from "react";

function Dashboard() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    setUser(storedUser);
  }, []);

  return (
    <div style={{ padding: "30px" }}>
      <h1>Student Dashboard</h1>

      <hr />

      <h2>
        Welcome {user ? user.name : "Student"} 👋
      </h2>

      <p>This is your Smart Scholarship Dashboard.</p>
    </div>
  );
}

export default Dashboard;