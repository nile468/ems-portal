import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './component/Sidebar';
import Navbar from './component/Navbar';
import Dashboard from './pages/Dashboard';
import EmployeeList from './pages/EmployeeList';
import EmployeeForm from './pages/EmployeeForm';
import EmployeeDetails from './pages/EmployeeDetails';
import Login from './pages/Login';

import './style/variables.css';
import './style/layout.css';
import './style/dashboard.css';
import './style/table.css';
import './style/employeeform.css';
import './style/login.css';

const AUTH_KEY = 'ems_admin_logged_in';

/**
 * Main Application Shell.
 * Manages simple admin login state and responsive sidebar state across
 * desktop (expanded/collapsed rail) and mobile (slide-in drawer with backdrop).
 */
function App() {
  // Simple client-side admin authentication state
  const [isAuthenticated, setIsAuthenticated] = useState(
    () => localStorage.getItem(AUTH_KEY) === 'true'
  );

  // Desktop collapse state (true = mini rail, false = full 250px)
  const [isCollapsed, setIsCollapsed] = useState(false);

  // Mobile off-canvas drawer open state
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  // Auto-close mobile drawer on window resize above 992px
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 992) {
        setIsMobileOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleLogin = () => {
    localStorage.setItem(AUTH_KEY, 'true');
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    localStorage.removeItem(AUTH_KEY);
    setIsMobileOpen(false);
    setIsAuthenticated(false);
  };

  const handleToggleSidebar = () => {
    if (window.innerWidth <= 992) {
      // Mobile screen: toggle mobile drawer
      setIsMobileOpen((prev) => !prev);
    } else {
      // Desktop screen: toggle collapsed rail
      setIsCollapsed((prev) => !prev);
    }
  };

  const handleCloseMobile = () => {
    setIsMobileOpen(false);
  };

  const handleToggleCollapse = () => {
    setIsCollapsed((prev) => !prev);
  };

  if (!isAuthenticated) {
    return (
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login onLogin={handleLogin} />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </BrowserRouter>
    );
  }

  return (
    <BrowserRouter>
      <div className="app-layout">
        {/* Responsive Sidebar */}
        <Sidebar
          isCollapsed={isCollapsed}
          isMobileOpen={isMobileOpen}
          onCloseMobile={handleCloseMobile}
          onToggleCollapse={handleToggleCollapse}
          onLogout={handleLogout}
        />

        {/* Main Content Area */}
        <div className={`app-main-content ${isCollapsed ? 'sidebar-collapsed' : ''}`}>
          <Navbar
            onToggleSidebar={handleToggleSidebar}
            isCollapsed={isCollapsed}
            onLogout={handleLogout}
          />

          {/* Route views */}
          <Routes>
            {/* Dashboard / Overview */}
            <Route path="/" element={<Dashboard />} />

            {/* Employees Directory */}
            <Route path="/employees" element={<EmployeeList />} />
            <Route path="/emplist" element={<Navigate to="/employees" replace />} />

            {/* Add Employee Form */}
            <Route path="/add-employee" element={<EmployeeForm />} />

            {/* Edit Employee Form */}
            <Route path="/edit-employee/:id" element={<EmployeeForm />} />
            <Route path="/update-employee/:id" element={<EmployeeForm />} />

            {/* Employee Detailed Profile */}
            <Route path="/employee/:id" element={<EmployeeDetails />} />

            {/* Redirect login to dashboard when already signed in */}
            <Route path="/login" element={<Navigate to="/" replace />} />

            {/* Wildcard Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
