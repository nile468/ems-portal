import axios from "axios";

/**
 * Base URL pointing to the Spring Boot REST API for Employee Management.
 */
const REST_API_BASE_URL = "http://localhost:8080/api/emp";

// ==========================================
// Existing Service Methods (Preserved for 100% Backward Compatibility)
// ==========================================

export const listEmployees = () => axios.get(REST_API_BASE_URL);

export const savedEmployee = (employee) => axios.post(REST_API_BASE_URL, employee);

export const editEmployee = (employeeId) => axios.get(`${REST_API_BASE_URL}/${employeeId}`);

export const updateDataEmployee = (employeeId, employee) =>
  axios.put(`${REST_API_BASE_URL}/${employeeId}`, employee);

export const deleteEmployee = (employeeId) =>
  axios.delete(`${REST_API_BASE_URL}/${employeeId}`);

// ==========================================
// Extended / Aliased Service Methods
// ==========================================

export const getEmployeeById = (id) => editEmployee(id);

export const createEmployee = (employee) => savedEmployee(employee);

export const updateEmployee = (id, employee) => updateDataEmployee(id, employee);

export const getEmployeeByEmail = (email) =>
  axios.get(`${REST_API_BASE_URL}/email-id/${encodeURIComponent(email)}`);

/**
 * Search employees by keyword (name, email, code, designation, department).
 * Handled on the backend via Spring JdbcTemplate parameterized LIKE query.
 */
export const searchEmployees = (keyword = "") =>
  axios.get(`${REST_API_BASE_URL}/search`, { params: { keyword } });

/**
 * Filter employees by department.
 */
export const getEmployeesByDepartment = (department) =>
  axios.get(`${REST_API_BASE_URL}/department/${encodeURIComponent(department)}`);

/**
 * Filter employees by status (ACTIVE, ON_LEAVE, RESIGNED).
 */
export const getEmployeesByStatus = (status) =>
  axios.get(`${REST_API_BASE_URL}/status/${encodeURIComponent(status)}`);

/**
 * Retrieve aggregated statistics for dashboard (totals, payroll, department metrics).
 */
export const getEmployeeStats = () =>
  axios.get(`${REST_API_BASE_URL}/stats`);

export default {
  listEmployees,
  savedEmployee,
  editEmployee,
  updateDataEmployee,
  deleteEmployee,
  getEmployeeById,
  createEmployee,
  updateEmployee,
  getEmployeeByEmail,
  searchEmployees,
  getEmployeesByDepartment,
  getEmployeesByStatus,
  getEmployeeStats
};