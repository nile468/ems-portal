import { useState, useEffect, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  listEmployees,
  searchEmployees,
  deleteEmployee
} from '../service/EmployeeService';
import EmployeeAvatar from '../component/EmployeeAvatar';
import StatusBadge from '../component/StatusBadge';
import Pagination from '../component/Pagination';
import ConfirmModal from '../component/ConfirmModal';
import Toast from '../component/Toast';
import Loader from '../component/Loader';
import { formatSalary, formatDate } from '../utils/formatters';

const DEPARTMENTS = [
  'All Departments',
  'Engineering',
  'HR',
  'Finance',
  'Marketing',
  'Sales',
  'Operations',
  'IT Support'
];

const STATUSES = ['All Statuses', 'ACTIVE', 'ON_LEAVE', 'RESIGNED'];

/**
 * Employees directory listing page.
 * Includes search bar, department and status filters, column sorting,
 * client-side pagination (10/page), delete confirmation modal, and toasts.
 */
function EmployeeList() {
  const [searchParams, setSearchParams] = useSearchParams();
  const deptQuery = searchParams.get('dept');

  // State
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [serverError, setServerError] = useState(null);

  // Filters & Search
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDept, setSelectedDept] = useState(deptQuery || 'All Departments');
  const [selectedStatus, setSelectedStatus] = useState('All Statuses');
  const [sortBy, setSortBy] = useState('newest');

  // Pagination (10 per page)
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;

  // Deletion Modal State
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [employeeToDelete, setEmployeeToDelete] = useState(null);

  // Toast Notifications State
  const [toasts, setToasts] = useState([]);

  const addToast = (type, title, message) => {
    setToasts((prev) => [...prev, { id: Date.now() + Math.random(), type, title, message }]);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Sync with URL query parameter when navigating from dashboard
  useEffect(() => {
    if (deptQuery) {
      setSelectedDept(deptQuery);
      setCurrentPage(1);
    }
  }, [deptQuery]);

  useEffect(() => {
    loadEmployees();
  }, []);

  const loadEmployees = async () => {
    setLoading(true);
    setServerError(null);
    try {
      const response = await listEmployees();
      setEmployees(response.data || []);
    } catch (err) {
      console.error('Failed to load employee list:', err);
      setServerError('Unable to connect to EMS backend. Please check server status.');
    } finally {
      setLoading(false);
    }
  };

  // Perform backend search when user submits query
  const handleSearchSubmit = async (e) => {
    if (e) e.preventDefault();
    setLoading(true);
    try {
      const response = await searchEmployees(searchQuery.trim());
      setEmployees(response.data || []);
      setCurrentPage(1);
    } catch (err) {
      console.error('Search failed:', err);
      addToast('error', 'Search Error', 'Failed to fetch search results from server.');
    } finally {
      setLoading(false);
    }
  };

  const handleClearSearch = () => {
    setSearchQuery('');
    loadEmployees();
    setCurrentPage(1);
  };

  const handleResetAllFilters = () => {
    setSearchQuery('');
    setSelectedDept('All Departments');
    setSelectedStatus('All Statuses');
    setSortBy('newest');
    setCurrentPage(1);
    setSearchParams({});
    loadEmployees();
  };

  // Counts for the summary strip
  const counts = useMemo(() => {
    let active = 0;
    let leave = 0;
    let resigned = 0;
    employees.forEach((e) => {
      const st = (e.status || 'ACTIVE').toUpperCase();
      if (st === 'ACTIVE') active++;
      else if (st === 'ON_LEAVE') leave++;
      else if (st === 'RESIGNED') resigned++;
    });
    return { total: employees.length, active, leave, resigned };
  }, [employees]);

  // Client-side filtering & sorting
  const filteredAndSortedEmployees = useMemo(() => {
    let list = [...employees];

    // Department filter
    if (selectedDept !== 'All Departments') {
      list = list.filter(
        (emp) => (emp.department || '').toLowerCase() === selectedDept.toLowerCase()
      );
    }

    // Status filter
    if (selectedStatus !== 'All Statuses') {
      list = list.filter(
        (emp) => (emp.status || 'ACTIVE').toUpperCase() === selectedStatus.toUpperCase()
      );
    }

    // Sorting
    list.sort((a, b) => {
      if (sortBy === 'name_asc') {
        return `${a.firstName} ${a.lastName}`.localeCompare(`${b.firstName} ${b.lastName}`);
      }
      if (sortBy === 'name_desc') {
        return `${b.firstName} ${b.lastName}`.localeCompare(`${a.firstName} ${a.lastName}`);
      }
      if (sortBy === 'salary_desc') {
        return (Number(b.salary) || 0) - (Number(a.salary) || 0);
      }
      if (sortBy === 'salary_asc') {
        return (Number(a.salary) || 0) - (Number(b.salary) || 0);
      }
      if (sortBy === 'exp_desc') {
        return (Number(b.workExperienceYears) || 0) - (Number(a.workExperienceYears) || 0);
      }
      if (sortBy === 'joining_date') {
        return new Date(b.dateOfJoining || 0) - new Date(a.dateOfJoining || 0);
      }
      // default: ID descending (newest additions first)
      return (b.id || 0) - (a.id || 0);
    });

    return list;
  }, [employees, selectedDept, selectedStatus, sortBy]);

  // Paginated subset
  const totalItems = filteredAndSortedEmployees.length;
  const totalPages = Math.ceil(totalItems / pageSize) || 1;
  const paginatedEmployees = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredAndSortedEmployees.slice(start, start + pageSize);
  }, [filteredAndSortedEmployees, currentPage, pageSize]);

  // Delete Action Handlers
  const promptDelete = (employee) => {
    setEmployeeToDelete(employee);
    setDeleteModalOpen(true);
  };

  const confirmDelete = async () => {
    if (!employeeToDelete) return;
    try {
      await deleteEmployee(employeeToDelete.id);
      addToast(
        'success',
        'Record Deleted',
        `Employee ${employeeToDelete.firstName} ${employeeToDelete.lastName} was deleted successfully.`
      );
      setEmployees((prev) => prev.filter((e) => e.id !== employeeToDelete.id));
    } catch (err) {
      console.error('Delete employee failed:', err);
      addToast('error', 'Delete Failed', 'Failed to delete employee from database.');
    } finally {
      setDeleteModalOpen(false);
      setEmployeeToDelete(null);
    }
  };

  return (
    <div className="page-container">
      {/* Toast Notifications */}
      <Toast toasts={toasts} onDismiss={removeToast} />

      {/* Delete Confirmation Modal */}
      <ConfirmModal
        isOpen={deleteModalOpen}
        title="Delete Employee"
        message={
          employeeToDelete
            ? `Are you sure you want to delete ${employeeToDelete.firstName} ${employeeToDelete.lastName} (${employeeToDelete.employeeCode || 'EMP' + employeeToDelete.id})? This action cannot be undone.`
            : ''
        }
        confirmText="Confirm Delete"
        cancelText="Cancel"
        onConfirm={confirmDelete}
        onCancel={() => {
          setDeleteModalOpen(false);
          setEmployeeToDelete(null);
        }}
      />

      {/* Page Header */}
      <section className="page-header" aria-label="Employees Directory Header">
        <div className="page-header-text">
          <h1>Employees Directory</h1>
          <p>Search, filter, and manage employee profiles and assignments</p>
        </div>
        <Link to="/add-employee" className="btn-primary-custom">
          <i className="bi bi-person-plus-fill"></i>
          <span>Add Employee</span>
        </Link>
      </section>

      {/* Server Offline Alert */}
      {serverError && (
        <div className="server-error-banner">
          <i className="bi bi-exclamation-triangle-fill"></i>
          <h3>Failed to Connect to Server</h3>
          <p>{serverError}</p>
          <button type="button" className="btn-primary-custom" onClick={loadEmployees}>
            <i className="bi bi-arrow-clockwise"></i> Try Again
          </button>
        </div>
      )}

      {/* Filter and Search Toolbar */}
      <section className="table-toolbar" aria-label="Search and filter toolbar">
        {/* Search input with backend JDBC LIKE query */}
        <form className="search-box-wrapper" onSubmit={handleSearchSubmit}>
          <i className="bi bi-search search-input-icon"></i>
          <input
            type="text"
            className="search-input"
            placeholder="Search by name, email, employee code, or designation..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {searchQuery && (
            <button
              type="button"
              className="search-clear-btn"
              onClick={handleClearSearch}
              aria-label="Clear search"
            >
              <i className="bi bi-x-circle-fill"></i>
            </button>
          )}
        </form>

        <div className="filters-group">
          {/* Department Filter */}
          <select
            className="filter-select"
            value={selectedDept}
            onChange={(e) => {
              setSelectedDept(e.target.value);
              setCurrentPage(1);
            }}
            aria-label="Filter by department"
          >
            {DEPARTMENTS.map((dept) => (
              <option key={dept} value={dept}>
                {dept}
              </option>
            ))}
          </select>

          {/* Status Filter */}
          <select
            className="filter-select"
            value={selectedStatus}
            onChange={(e) => {
              setSelectedStatus(e.target.value);
              setCurrentPage(1);
            }}
            aria-label="Filter by status"
          >
            {STATUSES.map((st) => (
              <option key={st} value={st}>
                {st === 'All Statuses' ? st : st.replace('_', ' ')}
              </option>
            ))}
          </select>

          {/* Sort By Dropdown */}
          <select
            className="filter-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            aria-label="Sort employees"
          >
            <option value="newest">Sort: Newly Registered</option>
            <option value="name_asc">Name: A to Z</option>
            <option value="name_desc">Name: Z to A</option>
            <option value="salary_desc">Salary: High to Low</option>
            <option value="salary_asc">Salary: Low to High</option>
            <option value="exp_desc">Experience: High to Low</option>
            <option value="joining_date">Joining Date: Recent First</option>
          </select>

          {/* Reset Filters Button */}
          {(searchQuery || selectedDept !== 'All Departments' || selectedStatus !== 'All Statuses' || sortBy !== 'newest') && (
            <button
              type="button"
              className="btn-reset-filters"
              onClick={handleResetAllFilters}
              title="Reset all filters"
            >
              <i className="bi bi-x-lg"></i> Reset
            </button>
          )}
        </div>
      </section>

      {/* Meta Strip */}
      {!loading && employees.length > 0 && (
        <div className="directory-meta-strip">
          <span>
            Showing <strong>{filteredAndSortedEmployees.length}</strong> of <strong>{counts.total}</strong> employees
          </span>
          <div className="directory-meta-pills">
            <span className="meta-pill active">{counts.active} Active</span>
            <span className="meta-pill leave">{counts.leave} On Leave</span>
            <span className="meta-pill resigned">{counts.resigned} Resigned</span>
          </div>
        </div>
      )}

      {/* Main Table Card */}
      <section className="table-card" aria-label="Employees Directory Table">
        {loading ? (
          <Loader message="Loading employees..." />
        ) : paginatedEmployees.length === 0 ? (
          <div className="empty-state-card">
            <i className="bi bi-person-x empty-state-icon"></i>
            <h3>No Employees Found</h3>
            <p>
              {searchQuery || selectedDept !== 'All Departments' || selectedStatus !== 'All Statuses'
                ? 'No staff members matched your current filter criteria. Try resetting filters or adjusting search text.'
                : 'No employees are registered in the system yet. Click "Add Employee" above to create one.'}
            </p>
            {searchQuery || selectedDept !== 'All Departments' || selectedStatus !== 'All Statuses' ? (
              <button
                type="button"
                className="btn-outline-custom"
                onClick={handleResetAllFilters}
              >
                Reset All Filters
              </button>
            ) : (
              <Link to="/add-employee" className="btn-primary-custom">
                <i className="bi bi-plus-lg"></i> Add First Employee
              </Link>
            )}
          </div>
        ) : (
          <>
            <div className="table-responsive-wrapper">
              <table className="custom-data-table">
                <thead>
                  <tr>
                    <th>Employee Name</th>
                    <th>Code</th>
                    <th>Department</th>
                    <th>Designation</th>
                    <th>Monthly Salary</th>
                    <th>Status</th>
                    <th>Joining Date</th>
                    <th style={{ textAlign: 'center' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedEmployees.map((emp) => (
                    <tr key={emp.id}>
                      {/* Name & Avatar */}
                      <td>
                        <div className="employee-cell">
                          <EmployeeAvatar firstName={emp.firstName} lastName={emp.lastName} size="md" />
                          <div className="employee-name-group">
                            <span className="employee-full-name">
                              {emp.firstName} {emp.lastName}
                            </span>
                            <span className="employee-email-sub">{emp.email}</span>
                          </div>
                        </div>
                      </td>

                      {/* Code */}
                      <td>
                        <span className="emp-code-pill">
                          {emp.employeeCode || `EMP${String(emp.id).padStart(3, '0')}`}
                        </span>
                      </td>

                      {/* Department */}
                      <td>
                        <span className="dept-pill">
                          <span
                            className="dept-pill-dot"
                            style={{
                              backgroundColor:
                                emp.department === 'Engineering'
                                  ? '#2563eb'
                                  : emp.department === 'HR'
                                  ? '#ec4899'
                                  : emp.department === 'Finance'
                                  ? '#10b981'
                                  : emp.department === 'Sales'
                                  ? '#8b5cf6'
                                  : emp.department === 'Marketing'
                                  ? '#f59e0b'
                                  : emp.department === 'Operations'
                                  ? '#06b6d4'
                                  : '#64748b'
                            }}
                          ></span>
                          {emp.department || 'General'}
                        </span>
                      </td>

                      {/* Designation */}
                      <td>{emp.designation || 'Staff'}</td>

                      {/* Salary */}
                      <td className="salary-text">{formatSalary(emp.salary)}</td>

                      {/* Status */}
                      <td>
                        <StatusBadge status={emp.status} />
                      </td>

                      {/* Joined Date */}
                      <td>{formatDate(emp.dateOfJoining)}</td>

                      {/* Action buttons: View, Edit, Delete */}
                      <td>
                        <div className="table-actions" style={{ justifyContent: 'center' }}>
                          <Link
                            to={`/employee/${emp.id}`}
                            className="btn-action view"
                            title="View Employee Profile"
                            aria-label={`View ${emp.firstName} ${emp.lastName}`}
                          >
                            <i className="bi bi-eye"></i>
                          </Link>

                          <Link
                            to={`/edit-employee/${emp.id}`}
                            className="btn-action edit"
                            title="Edit Employee"
                            aria-label={`Edit ${emp.firstName} ${emp.lastName}`}
                          >
                            <i className="bi bi-pencil"></i>
                          </Link>

                          <button
                            type="button"
                            className="btn-action delete"
                            title="Delete Employee"
                            onClick={() => promptDelete(emp)}
                            aria-label={`Delete ${emp.firstName} ${emp.lastName}`}
                          >
                            <i className="bi bi-trash3"></i>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination Controls */}
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              totalItems={totalItems}
              pageSize={pageSize}
              onPageChange={(page) => setCurrentPage(page)}
            />
          </>
        )}
      </section>
    </div>
  );
}

export default EmployeeList;
