// src/pages/AdminLogin.jsx
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";
import { login } from "../api/api";
import LoginTabs from "../components/LoginTabs";

export default function AdminLogin({ onLogin }) {
  const [u, setU] = useState("");
  const [p, setP] = useState("");
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      const data = await login(u, p);
      if (data.role !== "ADMIN") { toast.error("Not an admin"); return; }
      onLogin(data);
      nav("/admin", { replace: true });
    } catch {
      toast.error("Login failed");
    }
  };

  return (
    <div style={{ maxWidth: 420 }}>
      <LoginTabs />
      <h3>Admin Login</h3>
      <form onSubmit={submit}>
        <input placeholder="Username" value={u} onChange={e=>setU(e.target.value)} />
        <input placeholder="Password" type="password" value={p} onChange={e=>setP(e.target.value)} />
        <div style={{ display:"flex", gap:12, alignItems:"center", marginTop:8 }}>
          <button type="submit">Sign in</button>
          <Link to="/forgot-simple">Forgot password?</Link>
        </div>
      </form>
      <p style={{ marginTop:12 }}>
        <Link to="/login/employee">Switch to Employee login</Link>
      </p>
    </div>
  );
}
