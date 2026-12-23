import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  Legend
} from 'recharts';
import { getEmployeeStats, listEmployees } from '../service/EmployeeService';
import StatCard from '../component/StatCard';
import StatusBadge from '../component/StatusBadge';
import EmployeeAvatar from '../component/EmployeeAvatar';
import Loader from '../component/Loader';
import { formatSalary, formatDate } from '../utils/formatters';

const STATUS_PIE_COLORS = {
  'Active': '#10b981',
  'On Leave': '#f59e0b',
  'Resigned': '#ef4444'
};

/**
 * Dashboard page displaying key organization KPIs, department distribution charts,
 * status breakdown, and recent hires.
 */
function Dashboard() {
  const [stats, setStats] = useState(null);
  const [recentEmployees, setRecentEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [serverError, setServerError] = useState(null);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    setLoading(true);
    setServerError(null);

    try {
      const [statsRes, employeesRes] = await Promise.all([
        getEmployeeStats(),
        listEmployees()
      ]);

      setStats(statsRes.data);
      const allEmps = employeesRes.data || [];
      setRecentEmployees(allEmps.slice(0, 5));
    } catch (err) {
      console.error('Error loading dashboard data:', err);
      setServerError('Unable to reach the EMS backend server. Please verify Spring Boot is running on port 8080.');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <Loader message="Loading dashboard metrics..." />;
  }

  if (serverError) {
    return (
      <div className="page-container">
        <div className="server-error-banner">
          <i className="bi bi-hdd-network"></i>
          <h3>Backend Server Not Responding</h3>
          <p>{serverError}</p>
          <button type="button" className="btn-primary-custom" onClick={fetchDashboardData}>
            <i className="bi bi-arrow-clockwise"></i> Try Again
          </button>
        </div>
      </div>
    );
  }

  // Prepare chart data
  const deptChartData = (stats?.departmentStats || []).map((dept) => ({
    name: dept.department,
    count: dept.employeeCount,
    avgSalary: Number(dept.averageSalary) || 0
  }));

  const statusPieData = [
    { name: 'Active', value: stats?.activeEmployees || 0 },
    { name: 'On Leave', value: stats?.onLeaveEmployees || 0 },
    { name: 'Resigned', value: stats?.resignedEmployees || 0 }
  ].filter((item) => item.value > 0);

  return (
    <div className="page-container">
      {/* Top Welcome Bar */}
      <section className="dashboard-topbar" aria-label="Dashboard Overview">
        <div className="dashboard-title-group">
          <h1>Dashboard Overview</h1>
          <p>Welcome back! Here is a summary of staff members, payroll, and department metrics.</p>
        </div>
        <div className="dashboard-quick-actions">
          <Link to="/employees" className="btn-outline-custom">
            <i className="bi bi-people"></i>
            <span>View All Staff</span>
          </Link>
          <Link to="/add-employee" className="btn-primary-custom">
            <i className="bi bi-plus-lg"></i>
            <span>Add New Employee</span>
          </Link>
        </div>
      </section>

      {/* Department Quick Filter Chips */}
      {stats?.departmentStats && stats.departmentStats.length > 0 && (
        <section className="dept-chips-bar" aria-label="Department Quick Filters">
          <span style={{ fontSize: '0.8rem', color: '#64748b', fontWeight: 600, marginRight: '4px' }}>
            Departments:
          </span>
          <Link to="/employees" className="dept-chip">
            All Departments <span className="dept-chip-count">{stats.totalEmployees || 0}</span>
          </Link>
          {stats.departmentStats.map((d) => (
            <Link
              key={d.department}
              to={`/employees?dept=${encodeURIComponent(d.department)}`}
              className="dept-chip"
            >
              {d.department} <span className="dept-chip-count">{d.employeeCount}</span>
            </Link>
          ))}
        </section>
      )}

      {/* 6 Key Stat Cards */}
      <section className="stats-grid" aria-label="Key Performance Indicators">
        <StatCard
          title="Total Workforce"
          value={stats?.totalEmployees || 0}
          subtext="Total registered personnel"
          icon="bi-people-fill"
          variant="primary"
        />
        <StatCard
          title="Active Staff"
          value={stats?.activeEmployees || 0}
          subtext="Currently on duty"
          icon="bi-person-check-fill"
          variant="success"
        />
        <StatCard
          title="On Leave"
          value={stats?.onLeaveEmployees || 0}
          subtext="Temporary absence"
          icon="bi-clock-history"
          variant="warning"
        />
        <StatCard
          title="Monthly Payroll"
          value={formatSalary(stats?.totalPayroll || 0)}
          subtext="Total monthly salaries"
          icon="bi-currency-rupee"
          variant="emerald"
        />
        <StatCard
          title="Average Salary"
          value={formatSalary(stats?.averageSalary || 0)}
          subtext="Per employee / month"
          icon="bi-wallet2"
          variant="purple"
        />
        <StatCard
          title="Avg. Experience"
          value={`${stats?.averageExperience || 0} Yrs`}
          subtext="Industry experience"
          icon="bi-briefcase-fill"
          variant="info"
        />
      </section>

      {/* Analytics Charts */}
      <section className="charts-grid" aria-label="Visual Analytics">
        {/* Department Distribution Bar Chart */}
        <div className="chart-card">
          <div className="chart-header">
            <div>
              <h2 className="chart-title">Staff by Department</h2>
              <span className="chart-subtitle">Headcount distribution across teams</span>
            </div>
            <i className="bi bi-bar-chart-line text-muted"></i>
          </div>

          <div className="chart-body">
            {deptChartData.length > 0 ? (
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={deptChartData} margin={{ top: 10, right: 10, left: -20, bottom: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis
                    dataKey="name"
                    tick={{ fill: '#64748b', fontSize: 11 }}
                    interval={0}
                    angle={-15}
                    textAnchor="end"
                  />
                  <YAxis allowDecimals={false} tick={{ fill: '#64748b', fontSize: 12 }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#ffffff',
                      border: '1px solid #e2e8f0',
                      borderRadius: '8px',
                      boxShadow: '0 4px 6px -1px rgba(0,0,0,0.08)'
                    }}
                    formatter={(val) => [`${val} Members`, 'Staff Count']}
                  />
                  <Bar dataKey="count" fill="#2563eb" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-muted">No department statistics available</p>
            )}
          </div>
        </div>

        {/* Status Breakdown Donut Chart */}
        <div className="chart-card">
          <div className="chart-header">
            <div>
              <h2 className="chart-title">Employment Status</h2>
              <span className="chart-subtitle">Active, on leave, and resigned ratio</span>
            </div>
            <i className="bi bi-pie-chart text-muted"></i>
          </div>

          <div className="chart-body">
            {statusPieData.length > 0 ? (
              <ResponsiveContainer width="100%" height={260}>
                <PieChart>
                  <Pie
                    data={statusPieData}
                    cx="50%"
                    cy="45%"
                    innerRadius={55}
                    outerRadius={88}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {statusPieData.map((entry) => (
                      <Cell
                        key={`cell-${entry.name}`}
                        fill={STATUS_PIE_COLORS[entry.name] || '#94a3b8'}
                      />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#ffffff',
                      border: '1px solid #e2e8f0',
                      borderRadius: '8px'
                    }}
                    formatter={(val, name) => [
                      `${val} (${Math.round((val / (stats?.totalEmployees || 1)) * 100)}%)`,
                      name
                    ]}
                  />
                  <Legend verticalAlign="bottom" height={36} iconType="circle" />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-muted">No status data available</p>
            )}
          </div>
        </div>
      </section>

      {/* 5 Most Recently Added Employees */}
      <section className="recent-card" aria-label="Recent Hires">
        <div className="recent-header">
          <h2>Recently Onboarded Employees</h2>
          <Link to="/employees" className="view-all-link">
            <span>View All Staff</span>
            <i className="bi bi-arrow-right"></i>
          </Link>
        </div>

        <div className="table-responsive-wrapper">
          <table className="custom-data-table">
            <thead>
              <tr>
                <th>Employee</th>
                <th>Employee Code</th>
                <th>Department</th>
                <th>Designation</th>
                <th>Monthly Salary</th>
                <th>Status</th>
                <th>Joining Date</th>
                <th style={{ textAlign: 'center' }}>Details</th>
              </tr>
            </thead>
            <tbody>
              {recentEmployees.length > 0 ? (
                recentEmployees.map((emp) => (
                  <tr key={emp.id}>
                    <td>
                      <div className="employee-cell">
                        <EmployeeAvatar firstName={emp.firstName} lastName={emp.lastName} size="sm" />
                        <div className="employee-name-group">
                          <span className="employee-full-name">
                            {emp.firstName} {emp.lastName}
                          </span>
                          <span className="employee-email-sub">{emp.email}</span>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span className="emp-code-pill">
                        {emp.employeeCode || `EMP${String(emp.id).padStart(3, '0')}`}
                      </span>
                    </td>
                    <td>{emp.department || 'General'}</td>
                    <td>{emp.designation || 'Staff'}</td>
                    <td className="salary-text">{formatSalary(emp.salary)}</td>
                    <td>
                      <StatusBadge status={emp.status} />
                    </td>
                    <td>{formatDate(emp.dateOfJoining)}</td>
                    <td style={{ textAlign: 'center' }}>
                      <Link
                        to={`/employee/${emp.id}`}
                        className="btn-action view"
                        title="View Full Profile"
                        aria-label={`View details for ${emp.firstName} ${emp.lastName}`}
                      >
                        <i className="bi bi-eye"></i>
                      </Link>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="8" style={{ textAlign: 'center', padding: '24px', color: '#64748b' }}>
                    No employees registered yet. Click &quot;Add New Employee&quot; above to create one.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export default Dashboard;
