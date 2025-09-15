// src/pages/EmployeeDashboard.js
import { useEffect, useState } from "react";
import { getEmployees } from "../api/api";

function EmployeeDashboard() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (!storedUser) return;

    const fetchProfile = async () => {
      try {
        // Fetch full profile from backend by username
        const res = await getEmployees(); // get all employees
        const profile = res.data.find(emp => emp.username === storedUser.username);
        setUser(profile);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  if (loading) return <p>Loading...</p>;
  if (!user) return <p>No profile found.</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>Employee Dashboard</h2>

      <button
        onClick={() => {
          localStorage.removeItem("user");
          window.location.href = "/";
        }}
        style={{ marginBottom: "20px" }}
      >
        Logout
      </button>

      <h3>Welcome, {user.first_name} {user.last_name} 👋</h3>

      <h4>Your Profile</h4>
      <ul>
        <li><b>Username:</b> {user.username}</li>
        <li><b>Email:</b> {user.email}</li>
        <li><b>Phone:</b> {user.phone_number}</li>
        <li><b>Department:</b> {user.department}</li>
        <li><b>Address:</b> {user.address}</li>
        <li><b>Date of Birth:</b> {user.dob}</li>
        <li><b>Joining Date:</b> {user.joining_date}</li>
        <li><b>Role:</b> {user.role}</li>
      </ul>
    </div>
  );
}

export default EmployeeDashboard;
