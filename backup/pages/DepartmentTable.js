// src/pages/DepartmentTable.js
import { useState, useEffect } from "react";
import {
  getDepartments,
  addDepartment,
  updateDepartment,
  deleteDepartment,
} from "../api/api";

function DepartmentTable() {
  const [departments, setDepartments] = useState([]);
  const [newDept, setNewDept] = useState({ dept_name: "", location: "" });

  useEffect(() => {
    fetchDepartments();
  }, []);

  const fetchDepartments = async () => {
    try {
      const res = await getDepartments();
      setDepartments(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleChange = (e) => {
    setNewDept({ ...newDept, [e.target.name]: e.target.value });
  };

  const handleAdd = async () => {
    try {
      await addDepartment(newDept);
      setNewDept({ dept_name: "", location: "" });
      fetchDepartments();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteDepartment(id);
      fetchDepartments();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <h3>Departments</h3>

      {/* Add Department */}
      <div>
        <input
          name="dept_name"
          placeholder="Department Name"
          value={newDept.dept_name}
          onChange={handleChange}
        />
        <input
          name="location"
          placeholder="Location"
          value={newDept.location}
          onChange={handleChange}
        />
        <button onClick={handleAdd}>Add Department</button>
      </div>

      {/* Department Table */}
      <table border="1" cellPadding="10" style={{ marginTop: "10px" }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Department Name</th>
            <th>Location</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {departments.map((dept) => (
            <tr key={dept.id}>
              <td>{dept.id}</td>
              <td>{dept.dept_name}</td>
              <td>{dept.location}</td>
              <td>
                <button onClick={() => handleDelete(dept.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default DepartmentTable;
