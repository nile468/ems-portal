import { useEffect } from 'react';

/**
 * Custom Toast component for notifying user of create, update, and delete outcomes.
 * Pure React implementation without third-party toast libraries.
 */
function Toast({ toasts, onDismiss }) {
  useEffect(() => {
    if (!toasts || toasts.length === 0) return;

    const timer = setTimeout(() => {
      // Dismiss oldest toast
      onDismiss(toasts[0].id);
    }, 4500);

    return () => clearTimeout(timer);
  }, [toasts, onDismiss]);

  if (!toasts || toasts.length === 0) return null;

  return (
    <div className="toast-container" aria-live="polite">
      {toasts.map((toast) => {
        let icon = 'bi-check-circle-fill';
        if (toast.type === 'error') icon = 'bi-x-circle-fill';
        if (toast.type === 'info') icon = 'bi-info-circle-fill';

        return (
          <div key={toast.id} className={`toast-item ${toast.type || 'info'}`} role="alert">
            <i className={`bi ${icon} toast-icon`}></i>
            <div className="toast-content">
              {toast.title && <div className="toast-title">{toast.title}</div>}
              <div className="toast-message">{toast.message}</div>
            </div>
            <button
              type="button"
              className="toast-close-btn"
              onClick={() => onDismiss(toast.id)}
              aria-label="Close notification"
            >
              <i className="bi bi-x"></i>
            </button>
          </div>
        );
      })}
    </div>
  );
}

export default Toast;
