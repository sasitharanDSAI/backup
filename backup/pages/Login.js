import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { toast } from "react-toastify";
import { login } from "../api/api";

export default function Login({ onLogin }) {
  const navigate = useNavigate(); // was 'nav'
  const location = useLocation();
  useEffect(() => {
      if (location.state?.flash) {
        toast.success(location.state.flash);
        window.history.replaceState({}, document.title);
      }
    }, [location]);
  const [username, setU] = useState("");
  const [password, setP] = useState("");
  const [err, setErr] = useState("");
  const { state } = useLocation();
  useEffect(() => {
    if (state?.flash) toast.success(state.flash);
  }, [state]);

  const submit = async (e) => {
    e.preventDefault();
    setErr("");
    try {
      const data = await login(username, password); // -> {role, employeeId}
      onLogin(data);
    } catch (e) {
      setErr("Login failed");
    }
  };

  return (
    <form onSubmit={submit}>
      <h3>Login</h3>
      <input placeholder="Employee ID" value={username} onChange={e=>setU(e.target.value)} />
      <input placeholder="Password" type="password" value={password} onChange={e=>setP(e.target.value)} />
      <button type="submit">"Sign in"</button>
      {err && <div style={{color:"red"}}>{err}</div>}
      <a href="/forgot-simple">Forgot password?</a>
    </form>
  );
}
