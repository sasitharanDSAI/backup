import React, { useState } from "react";
import { Dialog, DialogTitle, DialogContent, DialogActions, Button, TextField } from "@mui/material";
import { createEmployee, updateEmployee } from "../api/api";
import { toast } from "react-toastify";

export default function EmployeeDialog({ employee, onClose }) {
  const [emp, setEmp] = useState(employee || {});

  const handleSubmit = async () => {
    try {
      if (emp.employeeId) {
        await updateEmployee(emp.employeeId, emp);
        toast.success("Employee updated!");
      } else {
        await createEmployee(emp);
        toast.success("Employee created!");
      }
      onClose();
    } catch (err) {
      toast.error(err.response?.data?.message || "Operation failed");
    }
  };

  return (
    <Dialog open onClose={onClose}>
      <DialogTitle>{emp.employeeId ? "Edit Employee" : "Add Employee"}</DialogTitle>
      <DialogContent>
        <TextField fullWidth margin="dense" label="First Name" value={emp.firstName || ""} onChange={e => setEmp({ ...emp, firstName: e.target.value })} />
        <TextField fullWidth margin="dense" label="Last Name" value={emp.lastName || ""} onChange={e => setEmp({ ...emp, lastName: e.target.value })} />
        <TextField fullWidth margin="dense" label="Email" value={emp.email || ""} onChange={e => setEmp({ ...emp, email: e.target.value })} />
        <TextField fullWidth margin="dense" label="Role" value={emp.role || ""} onChange={e => setEmp({ ...emp, role: e.target.value })} />
        {!emp.employeeId && <TextField fullWidth margin="dense" label="Password" type="password" value={emp.password || ""} onChange={e => setEmp({ ...emp, password: e.target.value })} />}
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button onClick={handleSubmit} variant="contained">Save</Button>
      </DialogActions>
    </Dialog>
  );
}
