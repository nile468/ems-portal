import { NavLink, Link } from 'react-router-dom';

/**
 * Sidebar navigation component for EMS Pro.
 * Supports:
 * - Desktop expanded (250px) and collapsed icon-rail (72px) modes
 * - Mobile off-canvas slide-out drawer with backdrop
 */
function Sidebar({ isCollapsed, isMobileOpen, onCloseMobile, onToggleCollapse, onLogout }) {
  return (
    <>
      {/* Mobile Drawer Backdrop */}
      <div
        className={`sidebar-backdrop ${isMobileOpen ? 'show' : ''}`}
        onClick={onCloseMobile}
        aria-hidden="true"
      />

      <aside
        className={`app-sidebar ${isCollapsed ? 'collapsed' : ''} ${isMobileOpen ? 'mobile-open' : ''}`}
        aria-label="Application Sidebar"
      >
        {/* Sidebar Brand Header */}
        <div className="sidebar-header">
          <Link
            to="/"
            className="brand-container"
            onClick={onCloseMobile}
            title="EMS Portal — Home"
          >
            <div className="brand-icon">
              <i className="bi bi-person-badge-fill"></i>
            </div>
            <span className="brand-text">EMS Portal</span>
          </Link>

          {/* Close button on mobile */}
          <button
            type="button"
            className="sidebar-close-btn"
            onClick={onCloseMobile}
            aria-label="Close sidebar navigation"
          >
            <i className="bi bi-x-lg"></i>
          </button>
        </div>

        {/* Navigation Items */}
        <nav className="sidebar-nav">
          <div className="nav-section-title">Navigation</div>

          <NavLink
            to="/"
            end
            className={({ isActive }) => `nav-link-item ${isActive ? 'active' : ''}`}
            onClick={onCloseMobile}
            title="Dashboard Overview"
          >
            <i className="bi bi-grid-1x2"></i>
            <span className="nav-text">Dashboard</span>
          </NavLink>

          <NavLink
            to="/employees"
            className={({ isActive }) => `nav-link-item ${isActive ? 'active' : ''}`}
            onClick={onCloseMobile}
            title="Employee Directory"
          >
            <i className="bi bi-people"></i>
            <span className="nav-text">Employees</span>
          </NavLink>

          <NavLink
            to="/add-employee"
            className={({ isActive }) => `nav-link-item ${isActive ? 'active' : ''}`}
            onClick={onCloseMobile}
            title="Register New Employee"
          >
            <i className="bi bi-person-plus"></i>
            <span className="nav-text">Add Employee</span>
          </NavLink>
        </nav>

        {/* Sidebar Footer with Logout & Collapse Toggle */}
        <div className="sidebar-footer">
          {onLogout && (
            <button
              type="button"
              className="sidebar-logout-btn"
              onClick={onLogout}
              aria-label="Logout"
              title="Sign out of Admin Portal"
            >
              <i className="bi bi-box-arrow-right"></i>
              <span>Logout</span>
            </button>
          )}
          <button
            type="button"
            className="sidebar-collapse-btn"
            onClick={onToggleCollapse}
            aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            <i className={`bi ${isCollapsed ? 'bi-chevron-right' : 'bi-chevron-left'}`}></i>
            <span>Collapse Menu</span>
          </button>
          <div className="sidebar-footer-text">
            EMS • College Project
          </div>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
