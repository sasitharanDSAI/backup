// src/pages/admin/EmployeeBulk.jsx
import { useEffect, useState } from "react";
import { listDepartments, bulkInsertEmployees } from "../api/api";

const blank = {
  firstName: "", lastName: "", email: "", phoneNumber: "", address: "",
  role: "EMPLOYEE", dob: "", joiningDate: "", password: "", departmentId: ""
};

export default function EmployeeBulk() {
  const [rows, setRows] = useState([{ ...blank }]);
  const [departments, setDepartments] = useState([]);
  const [msg, setMsg] = useState("");

  useEffect(() => { listDepartments().then(setDepartments); }, []);

  const setVal = (i, k, v) => {
    setRows(r => r.map((row, idx) => idx === i ? { ...row, [k]: v } : row));
  };

  const addRow = () => setRows(r => [...r, { ...blank }]);
  const removeRow = (i) => setRows(r => r.filter((_, idx) => idx !== i));

  const submitAll = async () => {
    setMsg("");
    // Transform to backend shape (department object + ISO dates)
    const payload = rows.map(x => ({
      firstName: x.firstName,
      lastName: x.lastName,
      email: x.email,
      phoneNumber: x.phoneNumber,
      address: x.address,
      role: x.role,
      dob: x.dob || null,
      joiningDate: x.joiningDate || null,
      password: x.password || null,
      department: x.departmentId ? { deptId: Number(x.departmentId) } : null
    }));
    try {
      await bulkInsertEmployees(payload);
      setMsg("Inserted successfully");
      setRows([{ ...blank }]);
    } catch {
      setMsg("Bulk insert failed");
    }
  };

  return (
    <div>
      <h3>Bulk Add Employees</h3>
      {rows.map((r, i) => (
        <div key={i} style={{ marginBottom: 8 }}>
          <input placeholder="First" value={r.firstName} onChange={e=>setVal(i,"firstName",e.target.value)} />
          <input placeholder="Last" value={r.lastName} onChange={e=>setVal(i,"lastName",e.target.value)} />
          <input placeholder="Email" value={r.email} onChange={e=>setVal(i,"email",e.target.value)} />
          <input placeholder="Phone" value={r.phoneNumber} onChange={e=>setVal(i,"phoneNumber",e.target.value)} />
          <input placeholder="Address" value={r.address} onChange={e=>setVal(i,"address",e.target.value)} />
          <select value={r.role} onChange={e=>setVal(i,"role",e.target.value)}>
            <option>EMPLOYEE</option><option>ADMIN</option>
          </select>
          <input type="date" value={r.dob} onChange={e=>setVal(i,"dob",e.target.value)} />
          <input type="date" value={r.joiningDate} onChange={e=>setVal(i,"joiningDate",e.target.value)} />
          <input type="password" placeholder="Password" value={r.password} onChange={e=>setVal(i,"password",e.target.value)} />
          <select value={r.departmentId} onChange={e=>setVal(i,"departmentId",e.target.value)}>
            <option value="">No Department</option>
            {departments.map(d => <option key={d.deptId} value={d.deptId}>{d.deptName}</option>)}
          </select>
          {rows.length > 1 && <button onClick={() => removeRow(i)}>Remove</button>}
        </div>
      ))}
      <button onClick={addRow}>Add Row</button>
      <button onClick={submitAll}>Submit All</button>
      {msg && <div>{msg}</div>}
    </div>
  );
}
