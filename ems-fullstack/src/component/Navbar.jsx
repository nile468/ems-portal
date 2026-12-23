import { Link } from 'react-router-dom';

/**
 * Top Navbar component.
 * Features:
 * - Sidebar collapse / drawer trigger with tooltip
 * - Human-readable current date display
 * - Quick "+ New Employee" primary button
 * - Clean user profile avatar
 */
function Navbar({ onToggleSidebar, isCollapsed, onLogout }) {
  // Format current date naturally
  const today = new Intl.DateTimeFormat('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short'
  }).format(new Date());

  return (
    <header className="app-navbar">
      <div className="navbar-left">
        <button
          type="button"
          className="sidebar-toggle-btn"
          onClick={onToggleSidebar}
          aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          title="Toggle Navigation Menu"
        >
          <i className="bi bi-list"></i>
        </button>

        <div className="navbar-brand-pill">
          <span className="navbar-page-title">Employee Management System</span>
        </div>
      </div>

      <div className="navbar-right">
        {/* Today's date */}
        <div className="navbar-date-display" title="Today's Date">
          <i className="bi bi-calendar3"></i>
          <span>{today}</span>
        </div>

        {/* Quick Add Button */}
        <Link to="/add-employee" className="btn-navbar-add" title="Register New Employee">
          <i className="bi bi-plus-lg"></i>
          <span>Add Employee</span>
        </Link>

        {/* User profile */}
        <div className="user-profile-badge">
          <div className="user-avatar-circle" title="Admin User">
            AD
          </div>
          <div className="user-info-text">
            <span className="user-name">Admin User</span>
            <span className="user-role">HR Portal</span>
          </div>
        </div>

        {/* Logout Button */}
        {onLogout && (
          <button
            type="button"
            className="btn-navbar-logout"
            onClick={onLogout}
            title="Sign out"
            aria-label="Sign out"
          >
            <i className="bi bi-box-arrow-right"></i>
            <span>Logout</span>
          </button>
        )}
      </div>
    </header>
  );
}

export default Navbar;
