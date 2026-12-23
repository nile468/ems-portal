import { getInitials } from '../utils/formatters';

const AVATAR_PALETTE = [
  '#4f46e5', '#0ea5e9', '#10b981', '#f59e0b',
  '#ec4899', '#8b5cf6', '#06b6d4', '#f97316'
];

/**
 * Deterministic background color generator based on employee name.
 */
function getAvatarColor(name) {
  if (!name) return AVATAR_PALETTE[0];
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  const index = Math.abs(hash) % AVATAR_PALETTE.length;
  return AVATAR_PALETTE[index];
}

/**
 * Avatar component displaying initials with colored circle.
 */
function EmployeeAvatar({ firstName, lastName, size = 'md' }) {
  const fullName = `${firstName || ''} ${lastName || ''}`.trim();
  const initials = getInitials(firstName, lastName);
  const bgColor = getAvatarColor(fullName);

  return (
    <div
      className={`employee-avatar ${size}`}
      style={{ backgroundColor: bgColor }}
      title={fullName}
      aria-label={fullName}
    >
      {initials}
    </div>
  );
}

export default EmployeeAvatar;
