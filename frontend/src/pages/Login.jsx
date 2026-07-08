import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Mail, Lock, Eye, EyeOff, LogIn } from 'lucide-react';
import Toast from '../components/Toast';

const Login = () => {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [toastType, setToastType] = useState('error');

  // Redirect if user already logged in
  useEffect(() => {
    if (user) {
      const from = location.state?.from?.pathname || '/dashboard';
      navigate(from, { replace: true });
    }
  }, [user, navigate, location]);

  const validateField = (name, value) => {
    let errorMsg = '';
    if (name === 'email') {
      if (!value.trim()) errorMsg = 'Email is required';
      else if (!/\S+@\S+\.\S+/.test(value)) errorMsg = 'Enter a valid email address';
    }
    if (name === 'password') {
      if (!value) errorMsg = 'Password is required';
    }
    return errorMsg;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    const errorMsg = validateField(name, value);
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
      setToastMessage('Please resolve the form errors first.');
      return;
    }

    setSubmitting(true);
    const result = await login(formData.email, formData.password);
    setSubmitting(false);

    if (result.success) {
      // Toast notification is managed by landing page or dashboard
    } else {
      setToastType('error');
      setToastMessage(result.message);
    }
  };

  return (
    <div className="container-fluid px-4 py-5">
      <div className="row justify-content-center">
        <div className="col-12 col-md-6 col-lg-4">
          <div className="glass-panel p-5 shadow-lg" style={{ border: '1px solid var(--glass-border)' }}>
            
            {/* Title */}
            <div className="text-center mb-5">
              <h2 className="fw-bold mb-2 text-gradient">Welcome Back</h2>
              <p className="text-muted" style={{ fontSize: '0.88rem' }}>Sign in to manage student portal data.</p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} noValidate>
              {/* Email */}
              <div className="mb-4">
                <label htmlFor="login-email" className="form-label fw-semibold" style={{ fontSize: '0.85rem' }}>Email Address</label>
                <div className="input-group">
                  <span className="input-group-text bg-transparent border-end-0" style={{ color: 'var(--text-secondary)', borderColor: 'var(--glass-border)' }}>
                    <Mail size={18} />
                  </span>
                  <input
                    type="email"
                    id="login-email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`form-control form-glass border-start-0 ps-0 ${errors.email ? 'is-invalid border-danger' : ''}`}
                    placeholder="name@example.com"
                  />
                  {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                </div>
              </div>

              {/* Password */}
              <div className="mb-4">
                <label htmlFor="login-password" className="form-label fw-semibold" style={{ fontSize: '0.85rem' }}>Password</label>
                <div className="input-group">
                  <span className="input-group-text bg-transparent border-end-0" style={{ color: 'var(--text-secondary)', borderColor: 'var(--glass-border)' }}>
                    <Lock size={18} />
                  </span>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    id="login-password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    className={`form-control form-glass border-start-0 border-end-0 ps-0 ${errors.password ? 'is-invalid border-danger' : ''}`}
                    placeholder="Enter password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="input-group-text bg-transparent border-start-0"
                    style={{ color: 'var(--text-secondary)', borderColor: 'var(--glass-border)' }}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                  {errors.password && <div className="invalid-feedback">{errors.password}</div>}
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={submitting}
                className="btn btn-primary-gradient w-100 py-2.5 d-flex align-items-center justify-content-center gap-2 mt-4"
              >
                {submitting ? (
                  <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                ) : (
                  <>
                    <LogIn size={18} /> Login
                  </>
                )}
              </button>
            </form>

            <div className="text-center mt-4">
              <span className="text-muted" style={{ fontSize: '0.88rem' }}>Don't have an account? </span>
              <Link to="/register" className="text-decoration-none fw-semibold" style={{ color: 'var(--accent)', fontSize: '0.88rem' }}>
                Register
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Toast Warning */}
      <Toast message={toastMessage} type={toastType} onClose={() => setToastMessage('')} />
    </div>
  );
};

export default Login;
