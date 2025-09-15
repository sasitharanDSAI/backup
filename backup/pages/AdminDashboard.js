// src/pages/AdminDashboard.js
import { Link, Outlet } from "react-router-dom";

function AdminDashboard() {
  const handleLogout = () => {
    localStorage.removeItem("user");
    window.location.href = "/";
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Admin Dashboard</h2>

      <button onClick={handleLogout} style={{ marginBottom: "20px" }}>
        Logout
      </button>

      <nav>
        <ul>
          <li>
            <Link to="employees">Manage Employees</Link>
          </li>
          <li>
            <Link to="departments">Manage Departments</Link>
          </li>
        </ul>
      </nav>

      {/* Nested routes for employees and departments */}
      <Outlet />
    </div>
  );
}

export default AdminDashboard;
