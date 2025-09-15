// src/pages/admin/EmployeeForm.jsx
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  getEmployee, updateEmployee, listDepartments, bulkInsertEmployees
} from "../api/api";

const blank = {
  firstName:"", lastName:"", email:"", phoneNumber:"", address:"",
  role:"EMPLOYEE", dob:"", joiningDate:"", password:"", departmentId:""
};

export default function EmployeeForm() {
  const { id } = useParams();
  const nav = useNavigate();

  const [departments, setDepartments] = useState([]);
  const [msg, setMsg] = useState("");

  // Edit mode state (single record)
  const [values, setValues] = useState({ ...blank });

  // Add mode state (multi-row)
  const [rows, setRows] = useState([{ ...blank }]);

  // Load departments once
  useEffect(() => { listDepartments().then(setDepartments); }, []); // GET /api/admin/departments [2]

  // If id exists, load employee for edit
  useEffect(() => {
    if (id) {
      getEmployee(id).then(e => {
        setValues({
          ...blank,
          ...e,
          dob: e.dob || "",
          joiningDate: e.joiningDate || "",
          departmentId: e.department?.deptId || ""
        });
      });
    }
  }, [id]); // GET /api/employees/{id} [2]

  const toPayload = (x) => ({
    firstName: x.firstName,
    lastName: x.lastName,
    email: x.email,
    phoneNumber: x.phoneNumber,
    address: x.address,
    role: x.role,
    dob: x.dob || null,            // ISO yyyy-MM-dd maps to LocalDate [3]
    joiningDate: x.joiningDate || null,
    ...(x.password ? { password: x.password } : {}), // keep existing hash if empty [2]
    department: x.departmentId ? { deptId: Number(x.departmentId) } : null
  });

  const submit = async (e) => {
    e.preventDefault();
    setMsg("");
    try {
      if (id) {
        await updateEmployee(id, toPayload(values));     // PUT /api/employees/{id} [2]
      } else {
        await bulkInsertEmployees(rows.map(toPayload));  // POST /api/employees/bulk [2]
      }
      nav("/admin/employees");
    } catch {
      setMsg("Save failed");
    }
  };

  if (id) {
    // Single-record edit UI
    return (
      <form onSubmit={submit}>
        <h3>Edit Employee</h3>
        <label>First</label>
        <input value={values.firstName} onChange={e=>setValues(v=>({ ...v, firstName:e.target.value }))} />
        <label>Last</label>
        <input value={values.lastName} onChange={e=>setValues(v=>({ ...v, lastName:e.target.value }))} />
        <label>Email</label>
        <input value={values.email} onChange={e=>setValues(v=>({ ...v, email:e.target.value }))} />
        <label>Phone</label>
        <input value={values.phoneNumber} onChange={e=>setValues(v=>({ ...v, phoneNumber:e.target.value }))} />
        <label>Address</label>
        <input value={values.address} onChange={e=>setValues(v=>({ ...v, address:e.target.value }))} />
        <label>Role</label>
        <select value={values.role} onChange={e=>setValues(v=>({ ...v, role:e.target.value }))}>
          <option>EMPLOYEE</option><option>ADMIN</option>
        </select>
        <label>Date of Birth</label>
        <input type="date" value={values.dob} onChange={e=>setValues(v=>({ ...v, dob:e.target.value }))} />
        <label>Joining Date</label>
        <input type="date" value={values.joiningDate} onChange={e=>setValues(v=>({ ...v, joiningDate:e.target.value }))} />
        <label>Password (leave blank to keep)</label>
        <input type="password" value={values.password} onChange={e=>setValues(v=>({ ...v, password:e.target.value }))} />
        <label>Department</label>
        <select value={values.departmentId} onChange={e=>setValues(v=>({ ...v, departmentId:e.target.value }))}>
          <option value="">No Department</option>
          {departments.map(d => <option key={d.deptId} value={d.deptId}>{d.deptName}</option>)}
        </select>
        <div style={{ textAlign:"center", marginTop:12 }}>
          <button type="submit">Save</button>
        </div>
        {msg && <div style={{ textAlign:"center" }}>{msg}</div>}
      </form>
    );
  }

  // Multi-row add UI
  const setVal = (i, k, v) => setRows(r => r.map((row, idx) => idx === i ? { ...row, [k]: v } : row));
  const addRow = () => setRows(r => [...r, { ...blank }]);
  const removeRow = (i) => setRows(r => r.filter((_, idx) => idx !== i));

  return (
    <form onSubmit={submit}>
      <h3>Add Employees</h3>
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
          {rows.length > 1 && <button type="button" onClick={() => removeRow(i)}>Remove</button>}
        </div>
      ))}
      <div style={{ display:"flex", justifyContent:"center", gap:8, marginTop:12 }}>
        <button type="button" onClick={addRow}>Add Row</button>
        <button type="submit">Submit All</button>
      </div>
      {msg && <div style={{ textAlign:"center", marginTop:8 }}>{msg}</div>}
    </form>
  );
}
