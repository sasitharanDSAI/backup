// src/components/LoginTabs.jsx
import { Link, useLocation } from "react-router-dom";

export default function LoginTabs() {
  const { pathname } = useLocation();
  const isAdmin = pathname.startsWith("/login/admin");
  const isEmp = pathname.startsWith("/login/employee");

  const base = {
    display:"inline-block", padding:"8px 14px", border:"1px solid #999",
    borderBottom:"none", borderRadius:"6px 6px 0 0", textDecoration:"none",
    marginRight:8, background:"#f3f3f3", color:"#333"
  };
  const active = { ...base, background:"#fff", fontWeight:600 };

  return (
    <div style={{ borderBottom:"1px solid #999", marginBottom:16 }}>
      <Link to="/login/admin" style={isAdmin ? active : base}>Admin</Link>
      <Link to="/login/employee" style={isEmp ? active : base}>Employee</Link>
    </div>
  );
}
