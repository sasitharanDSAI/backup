// src/pages/EmployeeTable.js
import { useState, useEffect } from "react";
import {
  getEmployees,
  addEmployee,
  updateEmployee,
  deleteEmployee,
} from "../api/api";

function EmployeeTable() {
  const [employees, setEmployees] = useState([]);
  const [newEmployee, setNewEmployee] = useState({
    first_name: "",
    last_name: "",
    username: "",
    password: "",
    email: "",
    phone_number: "",
    address: "",
    dob: "",
    joining_date: "",
    role: "",
    department_id: "",
  });

  // Fetch employees from backend
  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      const res = await getEmployees();
      setEmployees(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleChange = (e) => {
    setNewEmployee({ ...newEmployee, [e.target.name]: e.target.value });
  };

  const handleAdd = async () => {
    try {
      await addEmployee(newEmployee);
      setNewEmployee({
        first_name: "",
        last_name: "",
        username: "",
        password: "",
        email: "",
        phone_number: "",
        address: "",
        dob: "",
        joining_date: "",
        role: "",
        department_id: "",
      });
      fetchEmployees();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteEmployee(id);
      fetchEmployees();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <h3>Employees</h3>

      {/* Add Employee Form */}
      <div style={{ marginBottom: "15px" }}>
        {Object.keys(newEmployee).map((key) => (
          <input
            key={key}
            name={key}
            type={key.includes("date") ? "date" : "text"}
            placeholder={key.replace("_", " ")}
            value={newEmployee[key]}
            onChange={handleChange}
            style={{ margin: "3px" }}
          />
        ))}
        <button onClick={handleAdd}>Add Employee</button>
      </div>

      {/* Employee Table */}
      <table border="1" cellPadding="10">
        <thead>
          <tr>
            {Object.keys(newEmployee).map((key) => (
              <th key={key}>{key.replace("_", " ")}</th>
            ))}
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((emp) => (
            <tr key={emp.employee_id}>
              {Object.keys(newEmployee).map((key) => (
                <td key={key}>{emp[key]}</td>
              ))}
              <td>
                <button onClick={() => handleDelete(emp.employee_id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default EmployeeTable;
