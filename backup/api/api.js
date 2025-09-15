// src/api/api.js
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8080/api",
  headers: { "Content-Type": "application/json" }
});

// Auth (backend expects username = employeeId string)
export const login = (username, password) =>
  api.post("/login", { username, password }).then(r => r.data);

// Employees
export const listEmployees = () => api.get("/employees").then(r => r.data);
export const createEmployee = (payload) => api.post("/employees", payload).then(r => r.data);
export const deleteEmployee = (id) => api.delete(`/employees/${id}`).then(r => r.data); // new
export const bulkInsertEmployees = (list) => api.post("/employees/bulk", list).then(r => r.data); // new
export const getEmployee = (id) => api.get(`/employees/${id}`).then(r => r.data);
export const updateEmployee = (id, data) => api.put(`/employees/${id}, data`).then(r => r.data);
export const softDeleteEmployee = (id, reason) =>
  api.patch(`/employees/${id}/soft-delete`, { reason }).then(r => r.data);
export const bulkSoftDeleteEmployees = (items) =>
  api.patch("/employees/soft-delete/bulk", items).then(r => r.data); // [{ id, reason }]
export const forgotSimple = (username, email) =>
  api.post("/forgot-simple", { username, email }).then(r => r.data);
export const resetSimple = (username, newPassword) =>
  api.post("/reset-simple", { username, newPassword }).then(r => r.data);
console.log("API:", api.defaults.baseURL);


export const restoreEmployee = (id) =>
  api.patch(`/employees/${id}/restore`).then(r => r.data);

// Departments
export const listDepartments = () => api.get("/admin/departments").then(r => r.data);
export const createDepartment = (data) => api.post("/admin/departments", data).then(r => r.data);

// Profile for logged-in employee (backend maps username to employeeId string)
export const getProfileByUsername = (username) =>
  api.get(`/employees/profile/${username}`).then(r => r.data);

// Employees

