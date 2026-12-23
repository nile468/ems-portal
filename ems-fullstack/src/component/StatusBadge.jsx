
/**
 * StatusBadge component for rendering colored pills for employee status.
 * Supports ACTIVE, ON_LEAVE, and RESIGNED with fallback.
 */
function StatusBadge({ status }) {
  const normStatus = (status || 'ACTIVE').toUpperCase();

  let variant = 'active';
  let label = 'Active';

  if (normStatus === 'ON_LEAVE' || normStatus === 'ON LEAVE') {
    variant = 'on_leave';
    label = 'On Leave';
  } else if (normStatus === 'RESIGNED') {
    variant = 'resigned';
    label = 'Resigned';
  }

  return (
    <span className={`status-badge ${variant}`}>
      <span className="status-badge-dot"></span>
      {label}
    </span>
  );
}

export default StatusBadge;
