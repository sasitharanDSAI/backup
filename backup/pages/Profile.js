// src/pages/Profile.jsx
import { useEffect, useState } from "react";
import { getProfileByUsername } from "../api/api";

export default function Profile({ session, onLogout }) {
  const [emp, setEmp] = useState(null);

  useEffect(() => {
    getProfileByUsername(String(session.employeeId)).then(setEmp);
  }, [session.employeeId]);

  if (!emp) return <p>Loading...</p>;
  return (
    <div>
      <h2>My Profile</h2>
      <p>ID: {emp.employeeId}</p>
      <p>Name: {emp.firstName} {emp.lastName}</p>
      <p>Email: {emp.email}</p>
      <p>Phone: {emp.phoneNumber}</p>
      <p>Role: {emp.role}</p>
      <button onClick={onLogout}>Logout</button>
    </div>
  );
}
