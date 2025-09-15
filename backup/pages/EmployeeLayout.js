// src/pages/EmployeeLayout.jsx
import { Outlet, Link } from "react-router-dom";

export default function EmployeeLayout({ onLogout }) {
  return (
    <div>
      <header style={{ padding: "8px 12px", borderBottom: "1px solid #ddd" }}>
        <nav style={{ display: "flex", gap: 12 }}>
          <Link to="/employee/home">Home</Link>
          <Link to="/employee/pto">PTO Calendar</Link>
        </nav>
      </header>

      <main style={{ padding: "12px" }}>
        <Outlet />
      </main>

      <footer style={{ padding: "12px", borderTop: "1px solid #ddd", display: "flex", justifyContent: "flex-start" }}>
        <button onClick={onLogout}>Logout</button>
      </footer>
    </div>
  );
}
