
/**
 * Animated Loading spinner with custom message.
 */
function Loader({ message = 'Loading records...' }) {
  return (
    <div className="loader-wrapper" role="status" aria-label={message}>
      <div className="spinner"></div>
      <p>{message}</p>
    </div>
  );
}

export default Loader;
