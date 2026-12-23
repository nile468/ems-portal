import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getEmployeeById } from '../service/EmployeeService';
import EmployeeAvatar from '../component/EmployeeAvatar';
import StatusBadge from '../component/StatusBadge';
import Loader from '../component/Loader';
import { formatSalary, formatDate } from '../utils/formatters';

/**
 * Employee Details Profile View page.
 * Displays comprehensive employee profile with print, edit, and navigation actions.
 */
function EmployeeDetails() {
  const { id } = useParams();
  const [employee, setEmployee] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadEmployee = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await getEmployeeById(id);
        setEmployee(response.data);
      } catch (err) {
        console.error('Failed to load employee details:', err);
        setError('Employee record not found or server is temporarily unreachable.');
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      loadEmployee();
    }
  }, [id]);

  if (loading) {
    return <Loader message="Loading employee profile..." />;
  }

  if (error || !employee) {
    return (
      <div className="page-container">
        <div className="server-error-banner">
          <i className="bi bi-person-x"></i>
          <h3>Profile Not Found</h3>
          <p>{error || 'The requested employee record could not be loaded.'}</p>
          <Link to="/employees" className="btn-primary-custom">
            <i className="bi bi-arrow-left"></i> Back to Directory
          </Link>
        </div>
      </div>
    );
  }

  const skillsList = (employee.skills || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);

  return (
    <div className="page-container">
      <div className="details-page-card">
        {/* Profile Hero Header */}
        <section className="details-hero" aria-label="Employee Profile Banner">
          <div className="details-hero-left">
            <EmployeeAvatar
              firstName={employee.firstName}
              lastName={employee.lastName}
              size="lg"
            />
            <div className="details-hero-info">
              <h1>
                {employee.firstName} {employee.lastName}
              </h1>
              <p>
                <span>{employee.designation || 'Staff Member'}</span>
                <span>•</span>
                <span>{employee.department || 'General Department'}</span>
              </p>
              <div style={{ marginTop: '8px', display: 'flex', gap: '8px', alignItems: 'center' }}>
                <span className="emp-code-pill" style={{ backgroundColor: '#ffffff', color: '#1e293b' }}>
                  {employee.employeeCode || `EMP${String(employee.id).padStart(3, '0')}`}
                </span>
                <StatusBadge status={employee.status} />
              </div>
            </div>
          </div>

          <div className="details-hero-actions">
            <button
              type="button"
              className="btn-outline-custom"
              onClick={() => window.print()}
              title="Print Profile Dossier"
            >
              <i className="bi bi-printer"></i>
              <span>Print</span>
            </button>
            <Link to="/employees" className="btn-outline-custom">
              <i className="bi bi-arrow-left"></i>
              <span>Directory</span>
            </Link>
            <Link to={`/edit-employee/${employee.id}`} className="btn-primary-custom">
              <i className="bi bi-pencil-square"></i>
              <span>Edit Profile</span>
            </Link>
          </div>
        </section>

        {/* Grouped Information Sections */}
        <main className="details-sections-container">
          {/* Section: Personal Details */}
          <section className="details-section-box" aria-labelledby="heading-personal">
            <h2 id="heading-personal" className="details-section-heading">
              <i className="bi bi-person-badge"></i> Personal Details
            </h2>
            <div className="details-list">
              <div className="details-item">
                <span className="details-label">Full Name:</span>
                <span className="details-value">{employee.firstName} {employee.lastName}</span>
              </div>
              <div className="details-item">
                <span className="details-label">Gender:</span>
                <span className="details-value">{employee.gender || 'Not specified'}</span>
              </div>
              <div className="details-item">
                <span className="details-label">Date of Birth:</span>
                <span className="details-value">{formatDate(employee.dateOfBirth)}</span>
              </div>
              <div className="details-item">
                <span className="details-label">City:</span>
                <span className="details-value">{employee.city || '—'}</span>
              </div>
              <div className="details-item">
                <span className="details-label">State:</span>
                <span className="details-value">{employee.state || '—'}</span>
              </div>
              <div className="details-item">
                <span className="details-label">Street Address:</span>
                <span className="details-value">{employee.address || '—'}</span>
              </div>
            </div>
          </section>

          {/* Section: Contact Details */}
          <section className="details-section-box" aria-labelledby="heading-contact">
            <h2 id="heading-contact" className="details-section-heading">
              <i className="bi bi-telephone-fill"></i> Contact Information
            </h2>
            <div className="details-list">
              <div className="details-item">
                <span className="details-label">Email:</span>
                <span className="details-value" style={{ wordBreak: 'break-all' }}>
                  <a href={`mailto:${employee.email}`} style={{ color: 'var(--primary)' }}>
                    {employee.email}
                  </a>
                </span>
              </div>
              <div className="details-item">
                <span className="details-label">Phone:</span>
                <span className="details-value">
                  {employee.phone ? (
                    <a href={`tel:${employee.phone}`} style={{ color: 'inherit' }}>
                      {employee.phone}
                    </a>
                  ) : (
                    '—'
                  )}
                </span>
              </div>
              <div className="details-item">
                <span className="details-label">Emergency Contact:</span>
                <span className="details-value">{employee.emergencyContactName || '—'}</span>
              </div>
              <div className="details-item">
                <span className="details-label">Emergency Phone:</span>
                <span className="details-value">{employee.emergencyContactPhone || '—'}</span>
              </div>
            </div>
          </section>

          {/* Section: Job & Employment */}
          <section className="details-section-box" aria-labelledby="heading-employment">
            <h2 id="heading-employment" className="details-section-heading">
              <i className="bi bi-briefcase-fill"></i> Job & Role
            </h2>
            <div className="details-list">
              <div className="details-item">
                <span className="details-label">Employee Code:</span>
                <span className="details-value">{employee.employeeCode || `EMP${employee.id}`}</span>
              </div>
              <div className="details-item">
                <span className="details-label">Department:</span>
                <span className="details-value">{employee.department || 'General'}</span>
              </div>
              <div className="details-item">
                <span className="details-label">Designation:</span>
                <span className="details-value">{employee.designation || 'Staff'}</span>
              </div>
              <div className="details-item">
                <span className="details-label">Employment Type:</span>
                <span className="details-value">{employee.employmentType || 'Full-time'}</span>
              </div>
              <div className="details-item">
                <span className="details-label">Joining Date:</span>
                <span className="details-value">{formatDate(employee.dateOfJoining)}</span>
              </div>
              <div className="details-item">
                <span className="details-label">Reporting Manager:</span>
                <span className="details-value">{employee.reportingManager || '—'}</span>
              </div>
              <div className="details-item">
                <span className="details-label">Current Status:</span>
                <span className="details-value">
                  <StatusBadge status={employee.status} />
                </span>
              </div>
            </div>
          </section>

          {/* Section: Compensation & Past Experience */}
          <section className="details-section-box" aria-labelledby="heading-compensation">
            <h2 id="heading-compensation" className="details-section-heading">
              <i className="bi bi-currency-rupee"></i> Compensation & History
            </h2>
            <div className="details-list">
              <div className="details-item">
                <span className="details-label">Monthly Salary:</span>
                <span className="details-value salary-text">{formatSalary(employee.salary)}</span>
              </div>
              <div className="details-item">
                <span className="details-label">Annual Bonus:</span>
                <span className="details-value">{formatSalary(employee.bonus)}</span>
              </div>
              <div className="details-item">
                <span className="details-label">Total Experience:</span>
                <span className="details-value">
                  {employee.workExperienceYears ? `${employee.workExperienceYears} Years` : '—'}
                </span>
              </div>
              <div className="details-item">
                <span className="details-label">Previous Company:</span>
                <span className="details-value">{employee.previousCompany || '—'}</span>
              </div>
              <div className="details-item">
                <span className="details-label">Previous Designation:</span>
                <span className="details-value">{employee.previousDesignation || '—'}</span>
              </div>
            </div>
          </section>

          {/* Section: Education & Technical Skills */}
          <section className="details-section-box" style={{ gridColumn: '1 / -1' }} aria-labelledby="heading-skills">
            <h2 id="heading-skills" className="details-section-heading">
              <i className="bi bi-mortarboard-fill"></i> Education & Core Skills
            </h2>
            <div className="details-list">
              <div className="details-item">
                <span className="details-label" style={{ width: '22%' }}>Highest Qualification:</span>
                <span className="details-value" style={{ width: '78%', textAlign: 'left' }}>
                  {employee.qualification || 'Not provided'}
                </span>
              </div>
              <div className="details-item" style={{ flexDirection: 'column', alignItems: 'flex-start', borderBottom: 'none' }}>
                <span className="details-label" style={{ width: '100%', marginBottom: '8px' }}>
                  Technical Skills & Competencies:
                </span>
                <div className="skills-tags-wrapper">
                  {skillsList.length > 0 ? (
                    skillsList.map((skill, idx) => (
                      <span key={idx} className="skill-tag">
                        {skill}
                      </span>
                    ))
                  ) : (
                    <span style={{ fontSize: '0.84rem', color: '#94a3b8' }}>No specific skills registered.</span>
                  )}
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}

export default EmployeeDetails;
