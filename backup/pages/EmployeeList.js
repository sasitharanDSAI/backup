// src/pages/EmployeeList.js
import { useEffect, useState, useRef } from "react";
import {
  listEmployees,
  softDeleteEmployee,
  bulkSoftDeleteEmployees
} from "../api/api";
import { Link, useNavigate } from "react-router-dom";

export default function EmployeeList() {
  const [rows, setRows] = useState([]);
  const [selected, setSelected] = useState(new Set());
  const [showDialog, setShowDialog] = useState(false);
  const [useBulk, setUseBulk] = useState(false);
  const [bulkReason, setBulkReason] = useState("");
  const [perReasons, setPerReasons] = useState({});
  const nav = useNavigate();
  const headerCbRef = useRef(null);

  const load = async () => setRows(await listEmployees());
  useEffect(() => { load(); }, []);

  // keep header checkbox indeterminate in sync
  useEffect(() => {
    if (!headerCbRef.current) return;
    headerCbRef.current.indeterminate = selected.size > 0 && selected.size < rows.length;
  }, [selected, rows.length]);

  const toggle = (id) =>
    setSelected(s => {
      const n = new Set(s);
      n.has(id) ? n.delete(id) : n.add(id);
      return n;
    });

  const toggleAll = (checked) => {
    if (checked) setSelected(new Set(rows.map(r => r.employeeId)));
    else setSelected(new Set());
  };

  const onSoftDelete = async (id) => {
    const reason = window.prompt("Enter reason for delete:");
    if (reason == null) return;
    await softDeleteEmployee(id, reason);
    load();
  };

  // Open modal for bulk reasons
  const openDeleteDialog = () => {
    if (selected.size === 0) return;
    const init = {};
    rows.forEach(r => { if (selected.has(r.employeeId)) init[r.employeeId] = perReasons[r.employeeId] || ""; });
    setPerReasons(init);
    setUseBulk(false);
    setBulkReason("");
    setShowDialog(true);
  };

  const confirmBulkDelete = async () => {
    const items = Array.from(selected).map(id => ({
      id,
      reason: useBulk ? (bulkReason || "N/A") : ((perReasons[id] || "").trim() || "N/A")
    }));
    await bulkSoftDeleteEmployees(items);
    setShowDialog(false);
    setSelected(new Set());
    load();
  };

  return (
    <div>
      <button onClick={() => nav("/admin/employees/new")}>Add Employee</button>
      <button onClick={openDeleteDialog} disabled={selected.size === 0}>
        Bulk Delete
      </button>

      <h4>Employees</h4>
      <table border="1" cellPadding="6">
        <thead>
          <tr>
            <th>
              <input
                type="checkbox"
                ref={headerCbRef}
                onChange={(e) => toggleAll(e.target.checked)}
                checked={selected.size > 0 && selected.size === rows.length}
              />
            </th>
            <th>ID</th><th>First</th><th>Last</th><th>Email</th><th>Role</th><th>Dept</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(emp => (
            <tr key={emp.employeeId}>
              <td>
                <input
                  type="checkbox"
                  checked={selected.has(emp.employeeId)}
                  onChange={() => toggle(emp.employeeId)}
                />
              </td>
              <td>{emp.employeeId}</td>
              <td>{emp.firstName}</td>
              <td>{emp.lastName}</td>
              <td>{emp.email}</td>
              <td>{emp.role}</td>
              <td>{emp.department?.deptName || "-"}</td>
              <td>
                <Link to={`/admin/employees/${emp.employeeId}/edit`}>Edit</Link>{" "}
                <button onClick={() => onSoftDelete(emp.employeeId)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {showDialog && (
        <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.35)" }}>
          <div style={{ background:"#fff", maxWidth:640, margin:"8% auto", padding:16, borderRadius:6 }}>
            <h4>Delete reasons</h4>

            <label style={{ display:"flex", gap:8, alignItems:"center", marginBottom:8 }}>
              <input type="checkbox" checked={useBulk} onChange={e=>setUseBulk(e.target.checked)} />
              Use one reason for all
            </label>

            {useBulk ? (
              <input
                style={{ width:"100%" }}
                placeholder="Bulk reason"
                value={bulkReason}
                onChange={e=>setBulkReason(e.target.value)}
              />
            ) : (
              <div style={{ maxHeight:300, overflow:"auto" }}>
                {rows.filter(r => selected.has(r.employeeId)).map(r => (
                  <div key={r.employeeId} style={{ display:"flex", gap:8, alignItems:"center", marginBottom:8 }}>
                    <span style={{ width:170, whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>
                      {r.firstName} {r.lastName} ({r.employeeId})
                    </span>
                    <input
                      style={{ flex:1 }}
                      placeholder="Reason for this employee"
                      value={perReasons[r.employeeId] || ""}
                      onChange={e=>setPerReasons(s => ({ ...s, [r.employeeId]: e.target.value }))}
                    />
                  </div>
                ))}
              </div>
            )}

            <div style={{ display:"flex", justifyContent:"flex-end", gap:8, marginTop:12 }}>
              <button onClick={()=>setShowDialog(false)}>Cancel</button>
              <button onClick={confirmBulkDelete}>Confirm Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
