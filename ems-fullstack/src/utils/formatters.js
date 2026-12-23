/**
 * Utility functions for formatting currencies, dates, and names in EMS Pro.
 */

/**
 * Format salary in Indian Rupees with comma separators (e.g. ₹1,25,000 or ₹45,000).
 * Handles numbers, strings, and missing values safely.
 */
export function formatSalary(amount) {
  if (amount === null || amount === undefined || amount === '' || isNaN(Number(amount))) {
    return '₹0';
  }
  const numericAmount = Number(amount);
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(numericAmount);
}

/**
 * Format date string (YYYY-MM-DD or ISO timestamp) to DD MMM YYYY (e.g. 15 Mar 2021).
 */
export function formatDate(dateString) {
  if (!dateString) return '—';
  try {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return dateString;
    return new Intl.DateTimeFormat('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    }).format(date);
  } catch {
    return dateString;
  }
}

/**
 * Get initials from first and last name (e.g. Aarav Sharma -> AS).
 */
export function getInitials(firstName, lastName) {
  const first = (firstName || '').trim().charAt(0).toUpperCase();
  const last = (lastName || '').trim().charAt(0).toUpperCase();
  return (first + last) || 'EM';
}

/**
 * Get color theme for department tags.
 */
export function getDepartmentColor(department) {
  const map = {
    'Engineering': '#3b82f6',
    'HR': '#ec4899',
    'Finance': '#10b981',
    'Marketing': '#f59e0b',
    'Sales': '#8b5cf6',
    'Operations': '#06b6d4',
    'IT Support': '#64748b'
  };
  return map[department] || '#6366f1';
}
