import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

/**
 * Simple Admin Login page for EMS Portal.
 * Note: Client-side demo authentication intended for a beginner/college project.
 */
function Login({ onLogin }) {
  const navigate = useNavigate();
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    const trimmedUser = username.trim().toLowerCase();
    if (!trimmedUser || !password) {
      setError('Please enter both username and password.');
      return;
    }

    if (trimmedUser === 'admin' && password === '12345') {
      setError('');
      onLogin();
      navigate('/', { replace: true });
    } else {
      setError('Invalid username or password. Please try again.');
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-brand">
          <div className="login-brand-icon">
            <i className="bi bi-person-badge-fill"></i>
          </div>
          <h1>EMS Portal</h1>
          <p>Admin Login — Employee Management System</p>
        </div>

        <form className="login-form" onSubmit={handleSubmit} noValidate>
          {error && (
            <div className="login-error" role="alert">
              <i className="bi bi-exclamation-circle-fill"></i>
              <span>{error}</span>
            </div>
          )}

          <div className="login-field">
            <label htmlFor="admin-username">Username</label>
            <div className="login-input-wrapper">
              <i className="bi bi-person login-input-icon"></i>
              <input
                id="admin-username"
                type="text"
                className="login-input"
                placeholder="Enter admin username"
                value={username}
                onChange={(e) => {
                  setUsername(e.target.value);
                  if (error) setError('');
                }}
                autoComplete="username"
              />
            </div>
          </div>

          <div className="login-field">
            <label htmlFor="admin-password">Password</label>
            <div className="login-input-wrapper">
              <i className="bi bi-lock login-input-icon"></i>
              <input
                id="admin-password"
                type={showPassword ? 'text' : 'password'}
                className="login-input has-toggle"
                placeholder="Enter password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (error) setError('');
                }}
                autoComplete="current-password"
                autoFocus
              />
              <button
                type="button"
                className="login-toggle-btn"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                title={showPassword ? 'Hide password' : 'Show password'}
              >
                <i className={`bi ${showPassword ? 'bi-eye-slash' : 'bi-eye'}`}></i>
              </button>
            </div>
          </div>

          <button type="submit" className="login-submit-btn">
            <i className="bi bi-box-arrow-in-right"></i>
            <span>Sign In as Admin</span>
          </button>
        </form>

        <div className="login-demo-box">
          <i className="bi bi-info-circle"></i>
          <div>
            <strong>Demo Credentials</strong>
            <span>Username: <code>admin</code> &nbsp;|&nbsp; Password: <code>12345</code></span>
          </div>
        </div>
      </div>

      <p className="login-footer-note">
        EMS Portal &bull; Simple College Full-Stack Project (React + Spring Boot + MySQL)
      </p>
    </div>
  );
}

export default Login;
