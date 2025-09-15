// src/pages/admin/AdminLayout.jsx
import { Link, Outlet } from "react-router-dom";

export default function AdminLayout({ onLogout }) {
  return (
    <div>
      <h2>Admin</h2>
      <nav>
        <Link to="/admin/employees">Employees</Link>{" | "}
        <Link to="/admin/departments">Departments</Link>{" | "}
        <button onClick={onLogout}>Logout</button>
      </nav>
      <Outlet />
    </div>
  );
}
