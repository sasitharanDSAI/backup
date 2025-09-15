import React, { useState } from "react";
import { createDepartment } from "../services/api";
import { Dialog, DialogTitle, DialogContent, DialogActions, TextField, Button } from "@mui/material";

const DepartmentForm = ({ onClose, refresh }) => {
  const [deptName, setDeptName] = useState("");
  const [location, setLocation] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    await createDepartment({ deptName, location });
    refresh();
    onClose();
  };

  return (
    <Dialog open onClose={onClose}>
      <DialogTitle>Add Department</DialogTitle>
      <DialogContent sx={{ display: "flex", flexDirection: "column", gap: 2, mt: 1 }}>
        <TextField label="Department Name" value={deptName} onChange={e => setDeptName(e.target.value)} required />
        <TextField label="Location" value={location} onChange={e => setLocation(e.target.value)} required />
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button variant="contained" sx={{ backgroundColor: "#002d72" }} onClick={handleSubmit}>Save</Button>
      </DialogActions>
    </Dialog>
  );
};

export default DepartmentForm;
