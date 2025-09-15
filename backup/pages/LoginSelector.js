// src/pages/LoginSelector.jsx
import { Link } from "react-router-dom";

export default function LoginSelector() {
  const box = { maxWidth: 520, margin: "40px 16px" };
  const tabs = { display: "flex", gap: 12, marginBottom: 16, borderBottom: "1px solid #999" };
  const btn = { padding: "12px 20px", border: "1px solid #999", borderRadius: 8, textDecoration: "none", background: "#f3f3f3", color: "#222" };

  return (
    <div style={box}>
      <div style={tabs}>
        <Link to="/login/admin" style={btn}>Admin</Link>
        <Link to="/login/employee" style={btn}>Employee</Link>
      </div>
      <p>Select a login type above.</p>
    </div>
  );
}
