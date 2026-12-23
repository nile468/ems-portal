
/**
 * StatCard component for KPI and metric overview on Dashboard.
 */
function StatCard({ title, value, subtext, icon, variant = 'primary' }) {
  return (
    <div className="stat-card">
      <div className={`stat-icon-wrapper stat-icon-${variant}`}>
        <i className={`bi ${icon}`}></i>
      </div>
      <div className="stat-content">
        <span className="stat-title">{title}</span>
        <span className="stat-value">{value}</span>
        {subtext && <span className="stat-subtext">{subtext}</span>}
      </div>
    </div>
  );
}

export default StatCard;
