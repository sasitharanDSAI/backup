import { useState } from "react";
import { forgotSimple } from "../api/api";
import { useNavigate } from "react-router-dom";

export default function ForgotSimple() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setMsg("");
    try {
      await forgotSimple(username.trim(), email.trim());
      nav(`/reset-password-simple?username=${encodeURIComponent(username.trim())}`);
    } catch {
      setMsg("Username and email do not match.");
    }
  };

  return (
    <form onSubmit={submit}>
      <h3>Forgot Password</h3>
      <input placeholder="Username" value={username} onChange={e=>setUsername(e.target.value)} />
      <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
      <button type="submit">Continue</button>
      {msg && <div>{msg}</div>}
    </form>
  );
}
