import { useEffect, useState } from "react";
import { resetSimple } from "../api/api";
import { useNavigate } from "react-router-dom";

export default function ResetSimple() {
  const [username, setUsername] = useState("");
  const [pw1, setPw1] = useState("");
  const [pw2, setPw2] = useState("");
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const u = new URL(window.location.href);
    setUsername(u.searchParams.get("username") || "");
  }, []);

  const submit = async (e) => {
    e.preventDefault(); // stop GET/page reload [19]
    if (pw1 !== pw2) { window.alert("Passwords do not match"); return; }
    try {
      await resetSimple(username, pw1); // POST helper [17]
      window.alert("Password changed successfully.");
      setTimeout(() => navigate("/login", { replace: true }), 400);
    } catch (err) {
      window.alert(err.response?.data?.error || "Could not update password.");
    }
  };

  return (
     <form onSubmit={submit}>
        <h3>Create New Password</h3>
        <div>For user: {username}</div>
        <input type="password" placeholder="New password" value={pw1} onChange={e=>setPw1(e.target.value)} />
        <input type="password" placeholder="Confirm password" value={pw2} onChange={e=>setPw2(e.target.value)} />
        <button type="submit">Reset</button>
        {msg && <div>{msg}</div>}
      </form>
  );
}
