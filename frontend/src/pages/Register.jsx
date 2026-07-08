import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { User, Mail, Phone, Lock, Eye, EyeOff, BookOpen, ShieldCheck, ClipboardCheck } from 'lucide-react';
import Toast from '../components/Toast';

const Register = () => {
  const { user, register } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    course: '',
    role: 'student',
  });

  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState({ score: 0, label: 'Very Weak', color: 'bg-danger' });
  const [submitting, setSubmitting] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [toastType, setToastType] = useState('error');
  const [showPreview, setShowPreview] = useState(false);

  // Redirect if user already logged in
  useEffect(() => {
    if (user) {
      navigate('/dashboard');
    }
  }, [user, navigate]);

  // Calculate Password Strength in real time
  const checkPasswordStrength = (pass) => {
    if (!pass) return { score: 0, label: 'Empty', color: 'bg-secondary' };
    
    let score = 0;
    if (pass.length >= 6) score += 1;
    if (/[A-Z]/.test(pass)) score += 1;
    if (/[a-z]/.test(pass)) score += 1;
    if (/\d/.test(pass)) score += 1;
    if (/[@$!%*?&]/.test(pass)) score += 1;

    let label = 'Very Weak';
    let color = 'bg-danger';

    if (score === 2) {
      label = 'Weak';
      color = 'bg-warning';
    } else if (score === 3) {
      label = 'Fair';
      color = 'bg-info';
    } else if (score === 4) {
      label = 'Good';
      color = 'bg-primary';
    } else if (score === 5) {
      label = 'Strong';
      color = 'bg-success';
    }

    return { score, label, color };
  };

  const validateField = (name, value, allValues = formData) => {
    let errorMsg = '';
    if (name === 'name') {
      if (!value.trim()) errorMsg = 'Name is required';
      else if (value.length < 2) errorMsg = 'Name must be at least 2 characters';
    }
    if (name === 'email') {
      if (!value.trim()) errorMsg = 'Email is required';
      else if (!/\S+@\S+\.\S+/.test(value)) errorMsg = 'Enter a valid email address';
    }
    if (name === 'phone') {
      if (!value.trim()) errorMsg = 'Phone number is required';
      else if (!/^\+?[1-9]\d{1,14}$|^\d{10}$/.test(value)) errorMsg = 'Enter a valid phone number (10-15 digits)';
    }
    if (name === 'password') {
      if (!value) errorMsg = 'Password is required';
      else {
        const { score } = checkPasswordStrength(value);
        if (score < 4) errorMsg = 'Password must meet complexity guidelines';
      }
    }
    if (name === 'confirmPassword') {
      if (!value) errorMsg = 'Confirm password is required';
      else if (value !== allValues.password) errorMsg = 'Passwords do not match';
    }
    if (name === 'course') {
      if (!value) errorMsg = 'Please select a course';
    }
    return errorMsg;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    const updatedForm = { ...formData, [name]: value };
    setFormData(updatedForm);

    // Dynamic strength check
    if (name === 'password') {
      setPasswordStrength(checkPasswordStrength(value));
    }

    // Dynamic fields validation
    const errorMsg = validateField(name, value, updatedForm);
    setErrors((prev) => ({ ...prev, [name]: errorMsg }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const finalErrors = {};
    Object.keys(formData).forEach((key) => {
      const errorMsg = validateField(key, formData[key]);
      if (errorMsg) finalErrors[key] = errorMsg;
    });

    if (Object.keys(finalErrors).length > 0) {
      setErrors(finalErrors);
      setToastType('error');
      setToastMessage('Please correct all validation errors first.');
      return;
    }

    setSubmitting(true);
    const result = await register(
      formData.name,
      formData.email,
      formData.phone,
      formData.password,
      formData.confirmPassword,
      formData.course
    );
    setSubmitting(false);

    if (result.success) {
      setToastType('success');
      setToastMessage('Account created successfully!');
    } else {
      setToastType('error');
      setToastMessage(result.message);
      if (result.errors) {
        setErrors(result.errors);
      }
    }
  };

  const coursesList = [
    'Computer Science & Engineering',
    'Information Technology',
    'Electrical & Electronics',
    'Mechanical Engineering',
    'Business Administration',
    'Data Science & Analytics',
  ];

  return (
    <div className="container-fluid px-4 py-5">
      <div className="row justify-content-center g-4">
        {/* Registration Form */}
        <div className={showPreview ? 'col-lg-6' : 'col-md-8 col-lg-5'}>
          <div className="glass-panel p-4 p-md-5 shadow-lg h-100" style={{ border: '1px solid var(--glass-border)' }}>
            
            <div className="d-flex justify-content-between align-items-center mb-4">
              <div>
                <h2 className="fw-bold mb-1 text-gradient">Create Account</h2>
                <p className="text-muted mb-0" style={{ fontSize: '0.85rem' }}>Join the Smart Student Portal network.</p>
              </div>
              <button
                type="button"
                onClick={() => setShowPreview(!showPreview)}
                className="btn btn-glass d-flex align-items-center gap-1 py-1.5 px-3"
                style={{ fontSize: '0.82rem' }}
              >
                <ClipboardCheck size={16} />
                {showPreview ? 'Hide Preview' : 'Show Preview'}
              </button>
            </div>

            <form onSubmit={handleSubmit} noValidate>
              {/* Name */}
              <div className="mb-3">
                <label htmlFor="reg-name" className="form-label fw-semibold" style={{ fontSize: '0.82rem' }}>Full Name</label>
                <div className="input-group">
                  <span className="input-group-text bg-transparent border-end-0" style={{ color: 'var(--text-secondary)', borderColor: 'var(--glass-border)' }}>
                    <User size={16} />
                  </span>
                  <input
                    type="text"
                    id="reg-name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`form-control form-glass border-start-0 ps-0 ${errors.name ? 'is-invalid border-danger' : ''}`}
                    placeholder="John Doe"
                  />
                  {errors.name && <div className="invalid-feedback">{errors.name}</div>}
                </div>
              </div>

              {/* Email */}
              <div className="mb-3">
                <label htmlFor="reg-email" className="form-label fw-semibold" style={{ fontSize: '0.82rem' }}>Email Address</label>
                <div className="input-group">
                  <span className="input-group-text bg-transparent border-end-0" style={{ color: 'var(--text-secondary)', borderColor: 'var(--glass-border)' }}>
                    <Mail size={16} />
                  </span>
                  <input
                    type="email"
                    id="reg-email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`form-control form-glass border-start-0 ps-0 ${errors.email ? 'is-invalid border-danger' : ''}`}
                    placeholder="john@example.com"
                  />
                  {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                </div>
              </div>

              {/* Phone */}
              <div className="mb-3">
                <label htmlFor="reg-phone" className="form-label fw-semibold" style={{ fontSize: '0.82rem' }}>Phone Number</label>
                <div className="input-group">
                  <span className="input-group-text bg-transparent border-end-0" style={{ color: 'var(--text-secondary)', borderColor: 'var(--glass-border)' }}>
                    <Phone size={16} />
                  </span>
                  <input
                    type="tel"
                    id="reg-phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className={`form-control form-glass border-start-0 ps-0 ${errors.phone ? 'is-invalid border-danger' : ''}`}
                    placeholder="1234567890"
                  />
                  {errors.phone && <div className="invalid-feedback">{errors.phone}</div>}
                </div>
              </div>

              {/* Course */}
              <div className="mb-3">
                <label htmlFor="reg-course" className="form-label fw-semibold" style={{ fontSize: '0.82rem' }}>Select Course</label>
                <div className="input-group">
                  <span className="input-group-text bg-transparent border-end-0" style={{ color: 'var(--text-secondary)', borderColor: 'var(--glass-border)' }}>
                    <BookOpen size={16} />
                  </span>
                  <select
                    id="reg-course"
                    name="course"
                    value={formData.course}
                    onChange={handleChange}
                    className={`form-select form-glass border-start-0 ps-0 ${errors.course ? 'is-invalid border-danger' : ''}`}
                  >
                    <option value="">Choose Course</option>
                    {coursesList.map((courseOption, idx) => (
                      <option key={idx} value={courseOption}>{courseOption}</option>
                    ))}
                  </select>
                  {errors.course && <div className="invalid-feedback">{errors.course}</div>}
                </div>
              </div>

              {/* Password */}
              <div className="mb-3">
                <label htmlFor="reg-password" className="form-label fw-semibold" style={{ fontSize: '0.82rem' }}>Password</label>
                <div className="input-group">
                  <span className="input-group-text bg-transparent border-end-0" style={{ color: 'var(--text-secondary)', borderColor: 'var(--glass-border)' }}>
                    <Lock size={16} />
                  </span>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    id="reg-password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    className={`form-control form-glass border-start-0 border-end-0 ps-0 ${errors.password ? 'is-invalid border-danger' : ''}`}
                    placeholder="Complex password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="input-group-text bg-transparent border-start-0"
                    style={{ color: 'var(--text-secondary)', borderColor: 'var(--glass-border)' }}
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                  {errors.password && <div className="invalid-feedback">{errors.password}</div>}
                </div>

                {/* Password Strength Meter */}
                {formData.password && (
                  <div className="mt-2">
                    <div className="progress" style={{ height: '6px' }}>
                      <div
                        className={`progress-bar ${passwordStrength.color}`}
                        role="progressbar"
                        style={{ width: `${(passwordStrength.score / 5) * 100}%`, transition: 'width 0.3s ease' }}
                        aria-valuenow={passwordStrength.score}
                        aria-valuemin="0"
                        aria-valuemax="5"
                      ></div>
                    </div>
                    <div className="d-flex justify-content-between align-items-center mt-1" style={{ fontSize: '0.78rem' }}>
                      <span className="text-muted">Password Strength:</span>
                      <span className={`fw-semibold text-gradient`}>{passwordStrength.label}</span>
                    </div>
                    <ul className="text-muted ps-3 mb-0 mt-1" style={{ fontSize: '0.74rem' }}>
                      <li style={{ color: formData.password.length >= 6 ? 'var(--success)' : 'inherit' }}>Min 6 characters</li>
                      <li style={{ color: /[A-Z]/.test(formData.password) ? 'var(--success)' : 'inherit' }}>At least one uppercase letter</li>
                      <li style={{ color: /\d/.test(formData.password) ? 'var(--success)' : 'inherit' }}>At least one digit</li>
                      <li style={{ color: /[@$!%*?&]/.test(formData.password) ? 'var(--success)' : 'inherit' }}>At least one special character (@$!%*?&)</li>
                    </ul>
                  </div>
                )}
              </div>

              {/* Confirm Password */}
              <div className="mb-4">
                <label htmlFor="reg-confirmPassword" className="form-label fw-semibold" style={{ fontSize: '0.82rem' }}>Confirm Password</label>
                <div className="input-group">
                  <span className="input-group-text bg-transparent border-end-0" style={{ color: 'var(--text-secondary)', borderColor: 'var(--glass-border)' }}>
                    <Lock size={16} />
                  </span>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    id="reg-confirmPassword"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    className={`form-control form-glass border-start-0 ps-0 ${errors.confirmPassword ? 'is-invalid border-danger' : ''}`}
                    placeholder="Re-enter password"
                  />
                  {errors.confirmPassword && <div className="invalid-feedback">{errors.confirmPassword}</div>}
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={submitting}
                className="btn btn-primary-gradient w-100 py-2.5 d-flex align-items-center justify-content-center gap-2"
              >
                {submitting ? (
                  <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                ) : (
                  <>
                    <ShieldCheck size={18} /> Register
                  </>
                )}
              </button>
            </form>

            <div className="text-center mt-3">
              <span className="text-muted" style={{ fontSize: '0.88rem' }}>Already have an account? </span>
              <Link to="/login" className="text-decoration-none fw-semibold" style={{ color: 'var(--accent)', fontSize: '0.88rem' }}>
                Login
              </Link>
            </div>
          </div>
        </div>

        {/* Live Form Preview Section */}
        {showPreview && (
          <div className="col-lg-5">
            <div className="glass-panel p-4 p-md-5 d-flex flex-column justify-content-center align-items-center h-100" style={{ border: '1px solid var(--glass-border)' }}>
              <h4 className="fw-bold mb-4 text-gradient align-self-start">Live Registry Preview</h4>
              
              {/* Graphic Mock ID Card */}
              <div
                className="glass-panel p-4 shadow-lg position-relative overflow-hidden w-100"
                style={{
                  maxWidth: '380px',
                  borderRadius: '20px',
                  border: '1.5px solid var(--glass-border)',
                  background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.08) 0%, rgba(6, 182, 212, 0.08) 100%)',
                }}
              >
                {/* Accent lines */}
                <div style={{ position: 'absolute', top: 0, right: 0, width: '90px', height: '10px', background: 'var(--accent-gradient)' }}></div>

                <div className="d-flex align-items-center gap-3 border-bottom pb-3 mb-3" style={{ borderColor: 'var(--border-color)' }}>
                  <div
                    className="rounded-circle bg-secondary d-flex align-items-center justify-content-center text-white"
                    style={{ width: '60px', height: '60px', background: 'var(--accent-gradient)' }}
                  >
                    <User size={30} />
                  </div>
                  <div>
                    <h5 className="mb-0 fw-bold" style={{ color: 'var(--text-primary)' }}>{formData.name || 'Your Full Name'}</h5>
                    <span className="badge bg-primary-subtle text-primary" style={{ fontSize: '0.75rem' }}>STUDENT</span>
                  </div>
                </div>

                <div className="space-y-2 text-muted" style={{ fontSize: '0.85rem' }}>
                  <div className="mb-2">
                    <span className="fw-semibold text-secondary d-block">Primary Email:</span>
                    <span>{formData.email || 'not specified'}</span>
                  </div>
                  <div className="mb-2">
                    <span className="fw-semibold text-secondary d-block">Phone Contact:</span>
                    <span>{formData.phone || 'not specified'}</span>
                  </div>
                  <div className="mb-2">
                    <span className="fw-semibold text-secondary d-block">Enrolled Department:</span>
                    <span className="fw-medium text-gradient">{formData.course || 'not selected'}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Floating Notifications */}
      <Toast message={toastMessage} type={toastType} onClose={() => setToastMessage('')} />
    </div>
  );
};

export default Register;
