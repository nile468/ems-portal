import { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import {
  getEmployeeById,
  createEmployee,
  updateEmployee
} from '../service/EmployeeService';
import Toast from '../component/Toast';
import Loader from '../component/Loader';

const GENDER_OPTIONS = ['Select Gender', 'Male', 'Female', 'Other'];
const DEPARTMENT_OPTIONS = [
  'Select Department',
  'Engineering',
  'HR',
  'Finance',
  'Marketing',
  'Sales',
  'Operations',
  'IT Support'
];
const EMPLOYMENT_TYPE_OPTIONS = ['Full-time', 'Part-time', 'Contract', 'Intern'];
const STATUS_OPTIONS = [
  { value: 'ACTIVE', label: 'Active' },
  { value: 'ON_LEAVE', label: 'On Leave' },
  { value: 'RESIGNED', label: 'Resigned' }
];

/**
 * Reusable Add and Edit Employee Form Component.
 * Supports complete profile sections, client validation, backend validation error mapping,
 * and toast alerts.
 */
function EmployeeForm() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditMode = Boolean(id);

  // Form Fields State
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    employeeCode: '',
    phone: '',
    gender: 'Select Gender',
    dateOfBirth: '',
    address: '',
    city: '',
    state: '',
    department: 'Select Department',
    designation: '',
    employmentType: 'Full-time',
    dateOfJoining: '',
    salary: '',
    bonus: '',
    workExperienceYears: '',
    previousCompany: '',
    previousDesignation: '',
    qualification: '',
    skills: '',
    reportingManager: '',
    emergencyContactName: '',
    emergencyContactPhone: '',
    status: 'ACTIVE'
  });

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [loading, setLoading] = useState(false);
  const [toasts, setToasts] = useState([]);

  const addToast = (type, title, message) => {
    setToasts((prev) => [...prev, { id: Date.now() + Math.random(), type, title, message }]);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Load existing employee data if in Edit Mode
  useEffect(() => {
    if (isEditMode && id) {
      const fetchEmployee = async () => {
        setLoading(true);
        try {
          const response = await getEmployeeById(id);
          const data = response.data;
          setFormData({
            firstName: data.firstName || '',
            lastName: data.lastName || '',
            email: data.email || '',
            employeeCode: data.employeeCode || '',
            phone: data.phone || '',
            gender: data.gender || 'Select Gender',
            dateOfBirth: data.dateOfBirth || '',
            address: data.address || '',
            city: data.city || '',
            state: data.state || '',
            department: data.department || 'Select Department',
            designation: data.designation || '',
            employmentType: data.employmentType || 'Full-time',
            dateOfJoining: data.dateOfJoining || '',
            salary: data.salary !== null && data.salary !== undefined ? String(data.salary) : '',
            bonus: data.bonus !== null && data.bonus !== undefined ? String(data.bonus) : '',
            workExperienceYears:
              data.workExperienceYears !== null && data.workExperienceYears !== undefined
                ? String(data.workExperienceYears)
                : '',
            previousCompany: data.previousCompany || '',
            previousDesignation: data.previousDesignation || '',
            qualification: data.qualification || '',
            skills: data.skills || '',
            reportingManager: data.reportingManager || '',
            emergencyContactName: data.emergencyContactName || '',
            emergencyContactPhone: data.emergencyContactPhone || '',
            status: data.status || 'ACTIVE'
          });
        } catch (err) {
          console.error('Failed to load employee details:', err);
          addToast('error', 'Fetch Error', 'Failed to load employee record from server.');
        } finally {
          setLoading(false);
        }
      };
      fetchEmployee();
    }
  }, [id, isEditMode]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Clear inline error on change
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  // Client-Side Validation
  const validateForm = () => {
    const newErrors = {};

    if (!formData.firstName.trim()) {
      newErrors.firstName = 'First name is required.';
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = 'Last name is required.';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = 'Please provide a valid email format (e.g. user@example.com).';
    }

    if (formData.phone && !/^\d{10}$/.test(formData.phone.trim())) {
      newErrors.phone = 'Phone number must be exactly 10 digits.';
    }

    if (
      formData.emergencyContactPhone &&
      !/^\d{10}$/.test(formData.emergencyContactPhone.trim())
    ) {
      newErrors.emergencyContactPhone = 'Emergency phone must be exactly 10 digits.';
    }

    if (formData.salary !== '' && Number(formData.salary) < 0) {
      newErrors.salary = 'Monthly salary cannot be negative.';
    }

    if (formData.bonus !== '' && Number(formData.bonus) < 0) {
      newErrors.bonus = 'Bonus cannot be negative.';
    }

    if (formData.workExperienceYears !== '' && Number(formData.workExperienceYears) < 0) {
      newErrors.workExperienceYears = 'Work experience cannot be negative.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      addToast('error', 'Validation Notice', 'Please correct the highlighted errors before submitting.');
      return;
    }

    setSubmitting(true);

    // Prepare payload
    const payload = {
      ...formData,
      gender: formData.gender === 'Select Gender' ? null : formData.gender,
      department: formData.department === 'Select Department' ? null : formData.department,
      salary: formData.salary ? Number(formData.salary) : null,
      bonus: formData.bonus ? Number(formData.bonus) : null,
      workExperienceYears: formData.workExperienceYears ? Number(formData.workExperienceYears) : null,
      dateOfBirth: formData.dateOfBirth || null,
      dateOfJoining: formData.dateOfJoining || null
    };

    try {
      if (isEditMode) {
        await updateEmployee(id, payload);
        addToast('success', 'Profile Updated', 'Employee details updated successfully!');
      } else {
        await createEmployee(payload);
        addToast('success', 'Employee Registered', 'New employee was registered successfully!');
      }

      // Redirect after brief delay so user sees success
      setTimeout(() => {
        navigate('/employees');
      }, 700);
    } catch (err) {
      console.error('Submission failed:', err);
      const res = err.response;

      if (res && res.status === 400 && res.data?.errors) {
        // Backend validation errors mapping
        setErrors(res.data.errors);
        addToast('error', 'Validation Error', 'The server rejected input fields. Check the inline messages.');
      } else if (res && res.status === 409) {
        // Duplicate Email
        setErrors((prev) => ({ ...prev, email: res.data.message || 'Email already exists.' }));
        addToast('error', 'Email Conflict', res.data.message || 'This email is already in use.');
      } else {
        addToast('error', 'Operation Failed', 'Could not save employee. Check server connection.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <Loader message="Retrieving employee profile..." />;
  }

  return (
    <div className="page-container">
      {/* Toast Notifications */}
      <Toast toasts={toasts} onDismiss={removeToast} />

      <main className="form-page-card" aria-labelledby="form-heading">
        {/* Intro */}
        <div className="form-intro">
          <div>
            <h1 id="form-heading">{isEditMode ? 'Edit Employee Profile' : 'Register New Employee'}</h1>
            <p>
              {isEditMode
                ? 'Update employee details and job assignment.'
                : 'Fill in the details below to register a new employee.'}
            </p>
          </div>
          <Link to="/employees" className="btn-outline-custom">
            <i className="bi bi-arrow-left"></i> Back to Directory
          </Link>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          {/* SECTION 1: Personal Info */}
          <section className="form-section-block" aria-labelledby="sec-personal">
            <h2 id="sec-personal" className="form-section-title">
              <i className="bi bi-person-circle"></i> Personal Information
            </h2>
            <div className="form-grid-3">
              <div className="form-group-custom">
                <label className="form-label-custom" htmlFor="firstName">
                  First Name <span className="req-star">*</span>
                </label>
                <input
                  id="firstName"
                  name="firstName"
                  type="text"
                  className={`form-control-custom ${errors.firstName ? 'is-invalid' : ''}`}
                  placeholder="e.g. Aarav"
                  value={formData.firstName}
                  onChange={handleChange}
                  required
                />
                {errors.firstName && <span className="field-error-msg">{errors.firstName}</span>}
              </div>

              <div className="form-group-custom">
                <label className="form-label-custom" htmlFor="lastName">
                  Last Name <span className="req-star">*</span>
                </label>
                <input
                  id="lastName"
                  name="lastName"
                  type="text"
                  className={`form-control-custom ${errors.lastName ? 'is-invalid' : ''}`}
                  placeholder="e.g. Sharma"
                  value={formData.lastName}
                  onChange={handleChange}
                  required
                />
                {errors.lastName && <span className="field-error-msg">{errors.lastName}</span>}
              </div>

              <div className="form-group-custom">
                <label className="form-label-custom" htmlFor="gender">
                  Gender
                </label>
                <select
                  id="gender"
                  name="gender"
                  className="form-select-custom"
                  value={formData.gender}
                  onChange={handleChange}
                >
                  {GENDER_OPTIONS.map((g) => (
                    <option key={g} value={g}>
                      {g}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group-custom">
                <label className="form-label-custom" htmlFor="dateOfBirth">
                  Date of Birth
                </label>
                <input
                  id="dateOfBirth"
                  name="dateOfBirth"
                  type="date"
                  className="form-control-custom"
                  value={formData.dateOfBirth}
                  onChange={handleChange}
                />
              </div>
            </div>
          </section>

          {/* SECTION 2: Contact Info */}
          <section className="form-section-block" aria-labelledby="sec-contact">
            <h2 id="sec-contact" className="form-section-title">
              <i className="bi bi-telephone-fill"></i> Contact Information
            </h2>
            <div className="form-grid-3">
              <div className="form-group-custom">
                <label className="form-label-custom" htmlFor="email">
                  Email Address <span className="req-star">*</span>
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  className={`form-control-custom ${errors.email ? 'is-invalid' : ''}`}
                  placeholder="e.g. employee@company.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
                {errors.email && <span className="field-error-msg">{errors.email}</span>}
              </div>

              <div className="form-group-custom">
                <label className="form-label-custom" htmlFor="phone">
                  Phone (10 Digits)
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  maxLength={10}
                  className={`form-control-custom ${errors.phone ? 'is-invalid' : ''}`}
                  placeholder="e.g. 9876543210"
                  value={formData.phone}
                  onChange={handleChange}
                />
                {errors.phone && <span className="field-error-msg">{errors.phone}</span>}
              </div>

              <div className="form-group-custom">
                <label className="form-label-custom" htmlFor="city">
                  City
                </label>
                <input
                  id="city"
                  name="city"
                  type="text"
                  className="form-control-custom"
                  placeholder="e.g. Bengaluru"
                  value={formData.city}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group-custom">
                <label className="form-label-custom" htmlFor="state">
                  State / Region
                </label>
                <input
                  id="state"
                  name="state"
                  type="text"
                  className="form-control-custom"
                  placeholder="e.g. Karnataka"
                  value={formData.state}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group-custom span-2">
                <label className="form-label-custom" htmlFor="address">
                  Street Address
                </label>
                <input
                  id="address"
                  name="address"
                  type="text"
                  className="form-control-custom"
                  placeholder="e.g. 402 Palm Meadows, Whitefield"
                  value={formData.address}
                  onChange={handleChange}
                />
              </div>
            </div>
          </section>

          {/* SECTION 3: Job Info */}
          <section className="form-section-block" aria-labelledby="sec-job">
            <h2 id="sec-job" className="form-section-title">
              <i className="bi bi-briefcase-fill"></i> Job & Role Information
            </h2>
            <div className="form-grid-3">
              <div className="form-group-custom">
                <label className="form-label-custom" htmlFor="employeeCode">
                  Employee Code
                </label>
                <input
                  id="employeeCode"
                  name="employeeCode"
                  type="text"
                  className="form-control-custom"
                  placeholder="Auto-generated if blank (e.g. EMP001)"
                  value={formData.employeeCode}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group-custom">
                <label className="form-label-custom" htmlFor="department">
                  Department
                </label>
                <select
                  id="department"
                  name="department"
                  className="form-select-custom"
                  value={formData.department}
                  onChange={handleChange}
                >
                  {DEPARTMENT_OPTIONS.map((dept) => (
                    <option key={dept} value={dept}>
                      {dept}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group-custom">
                <label className="form-label-custom" htmlFor="designation">
                  Designation / Role
                </label>
                <input
                  id="designation"
                  name="designation"
                  type="text"
                  className="form-control-custom"
                  placeholder="e.g. Senior Software Engineer"
                  value={formData.designation}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group-custom">
                <label className="form-label-custom" htmlFor="employmentType">
                  Employment Type
                </label>
                <select
                  id="employmentType"
                  name="employmentType"
                  className="form-select-custom"
                  value={formData.employmentType}
                  onChange={handleChange}
                >
                  {EMPLOYMENT_TYPE_OPTIONS.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group-custom">
                <label className="form-label-custom" htmlFor="status">
                  Status
                </label>
                <select
                  id="status"
                  name="status"
                  className="form-select-custom"
                  value={formData.status}
                  onChange={handleChange}
                >
                  {STATUS_OPTIONS.map((s) => (
                    <option key={s.value} value={s.value}>
                      {s.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group-custom">
                <label className="form-label-custom" htmlFor="dateOfJoining">
                  Date of Joining
                </label>
                <input
                  id="dateOfJoining"
                  name="dateOfJoining"
                  type="date"
                  className="form-control-custom"
                  value={formData.dateOfJoining}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group-custom span-3">
                <label className="form-label-custom" htmlFor="reportingManager">
                  Reporting Manager
                </label>
                <input
                  id="reportingManager"
                  name="reportingManager"
                  type="text"
                  className="form-control-custom"
                  placeholder="e.g. Rajesh Khanna"
                  value={formData.reportingManager}
                  onChange={handleChange}
                />
              </div>
            </div>
          </section>

          {/* SECTION 4: Salary & Experience */}
          <section className="form-section-block" aria-labelledby="sec-salary">
            <h2 id="sec-salary" className="form-section-title">
              <i className="bi bi-cash-coin"></i> Salary & Experience
            </h2>
            <div className="form-grid-3">
              <div className="form-group-custom">
                <label className="form-label-custom" htmlFor="salary">
                  Monthly Salary (₹)
                </label>
                <input
                  id="salary"
                  name="salary"
                  type="number"
                  min="0"
                  step="1000"
                  className={`form-control-custom ${errors.salary ? 'is-invalid' : ''}`}
                  placeholder="e.g. 85000"
                  value={formData.salary}
                  onChange={handleChange}
                />
                {errors.salary && <span className="field-error-msg">{errors.salary}</span>}
              </div>

              <div className="form-group-custom">
                <label className="form-label-custom" htmlFor="bonus">
                  Annual Bonus (₹)
                </label>
                <input
                  id="bonus"
                  name="bonus"
                  type="number"
                  min="0"
                  step="1000"
                  className={`form-control-custom ${errors.bonus ? 'is-invalid' : ''}`}
                  placeholder="e.g. 10000"
                  value={formData.bonus}
                  onChange={handleChange}
                />
                {errors.bonus && <span className="field-error-msg">{errors.bonus}</span>}
              </div>

              <div className="form-group-custom">
                <label className="form-label-custom" htmlFor="workExperienceYears">
                  Experience (Years)
                </label>
                <input
                  id="workExperienceYears"
                  name="workExperienceYears"
                  type="number"
                  min="0"
                  step="0.1"
                  className={`form-control-custom ${errors.workExperienceYears ? 'is-invalid' : ''}`}
                  placeholder="e.g. 4.5"
                  value={formData.workExperienceYears}
                  onChange={handleChange}
                />
                {errors.workExperienceYears && (
                  <span className="field-error-msg">{errors.workExperienceYears}</span>
                )}
              </div>

              <div className="form-group-custom">
                <label className="form-label-custom" htmlFor="previousCompany">
                  Previous Company
                </label>
                <input
                  id="previousCompany"
                  name="previousCompany"
                  type="text"
                  className="form-control-custom"
                  placeholder="e.g. Infosys / Wipro"
                  value={formData.previousCompany}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group-custom span-2">
                <label className="form-label-custom" htmlFor="previousDesignation">
                  Previous Designation
                </label>
                <input
                  id="previousDesignation"
                  name="previousDesignation"
                  type="text"
                  className="form-control-custom"
                  placeholder="e.g. Systems Engineer"
                  value={formData.previousDesignation}
                  onChange={handleChange}
                />
              </div>
            </div>
          </section>

          {/* SECTION 5: Education & Skills */}
          <section className="form-section-block" aria-labelledby="sec-edu">
            <h2 id="sec-edu" className="form-section-title">
              <i className="bi bi-mortarboard-fill"></i> Education & Technical Skills
            </h2>
            <div className="form-grid-2">
              <div className="form-group-custom">
                <label className="form-label-custom" htmlFor="qualification">
                  Highest Qualification
                </label>
                <input
                  id="qualification"
                  name="qualification"
                  type="text"
                  className="form-control-custom"
                  placeholder="e.g. B.Tech Computer Science, MBA"
                  value={formData.qualification}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group-custom">
                <label className="form-label-custom" htmlFor="skills">
                  Technical & Core Skills (Comma-separated)
                </label>
                <input
                  id="skills"
                  name="skills"
                  type="text"
                  className="form-control-custom"
                  placeholder="e.g. Java, Spring Boot, React, MySQL, AWS"
                  value={formData.skills}
                  onChange={handleChange}
                />
              </div>
            </div>
          </section>

          {/* SECTION 6: Emergency Contact */}
          <section className="form-section-block" aria-labelledby="sec-emergency">
            <h2 id="sec-emergency" className="form-section-title">
              <i className="bi bi-shield-shaded"></i> Emergency Contact
            </h2>
            <div className="form-grid-2">
              <div className="form-group-custom">
                <label className="form-label-custom" htmlFor="emergencyContactName">
                  Emergency Contact Name
                </label>
                <input
                  id="emergencyContactName"
                  name="emergencyContactName"
                  type="text"
                  className="form-control-custom"
                  placeholder="e.g. Sunita Sharma"
                  value={formData.emergencyContactName}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group-custom">
                <label className="form-label-custom" htmlFor="emergencyContactPhone">
                  Emergency Contact Phone (10 Digits)
                </label>
                <input
                  id="emergencyContactPhone"
                  name="emergencyContactPhone"
                  type="tel"
                  maxLength={10}
                  className={`form-control-custom ${errors.emergencyContactPhone ? 'is-invalid' : ''}`}
                  placeholder="e.g. 9876543211"
                  value={formData.emergencyContactPhone}
                  onChange={handleChange}
                />
                {errors.emergencyContactPhone && (
                  <span className="field-error-msg">{errors.emergencyContactPhone}</span>
                )}
              </div>
            </div>
          </section>

          {/* Action Buttons */}
          <div className="form-actions-bar">
            <Link to="/employees" className="btn-outline-custom">
              Cancel
            </Link>
            <button
              type="submit"
              className="btn-primary-custom"
              disabled={submitting}
            >
              <i className="bi bi-save2-fill"></i>
              <span>{submitting ? 'Saving...' : isEditMode ? 'Update Profile' : 'Save Employee'}</span>
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}

export default EmployeeForm;
