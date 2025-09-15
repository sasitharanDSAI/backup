// src/pages/admin/DepartmentList.jsx
import { useEffect, useState } from "react";
import { listDepartments, createDepartment } from "../api/api";

export default function DepartmentList() {
  const [rows, setRows] = useState([]);
  const [deptName, setDeptName] = useState("");
  const [location, setLocation] = useState("");

  const load = async () => setRows(await listDepartments()); // GET /api/admin/departments
  useEffect(() => { load(); }, []);

  const add = async (e) => {
    e.preventDefault();
    await createDepartment({ deptName, location: location || undefined }); // POST body matches backend
    setDeptName("");
    setLocation("");
    load();
  };

  return (
    <div>
      <h3>Add Department</h3>
      <form onSubmit={add}>
        <label htmlFor="deptName">Department name</label>
        <input id="deptName" value={deptName} onChange={(e) => setDeptName(e.target.value)} />

        <label htmlFor="location">Location (optional)</label>
        <input id="location" value={location} onChange={(e) => setLocation(e.target.value)} />

        <button type="submit">Add Department</button>
      </form>

      <ul>
        {rows.map((d) => (
          <li key={d.deptId}>{d.deptName} — {d.location || "Head Office"}</li>
        ))}
      </ul>
    </div>
  );
}
