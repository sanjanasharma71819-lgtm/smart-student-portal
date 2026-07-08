import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { User, Mail, Phone, Lock, Camera, Save, ShieldCheck } from 'lucide-react';
import Toast from '../components/Toast';

const Profile = () => {
  const { user, updateProfile } = useAuth();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });

  const [avatarFile, setAvatarFile] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState('');
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [toastType, setToastType] = useState('success');

  // Load user data on mount / change
  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || '',
        email: user.email || '',
        phone: user.phone || '',
        password: '',
        confirmPassword: '',
      });

      if (user.profilePicture) {
        setAvatarPreview(user.profilePicture.startsWith('/uploads') ? `http://localhost:5000${user.profilePicture}` : user.profilePicture);
      }
    }
  }, [user]);

  const validateField = (name, value, allValues = formData) => {
    let errorMsg = '';
    if (name === 'name') {
      if (!value.trim()) errorMsg = 'Name is required';
    }
    if (name === 'email') {
      if (!value.trim()) errorMsg = 'Email is required';
      else if (!/\S+@\S+\.\S+/.test(value)) errorMsg = 'Enter a valid email address';
    }
    if (name === 'phone') {
      if (!value.trim()) errorMsg = 'Phone number is required';
    }
    if (name === 'password' && value) {
      if (value.length < 6) errorMsg = 'New password must be at least 6 characters';
    }
    if (name === 'confirmPassword' && allValues.password) {
      if (!value) errorMsg = 'Please confirm your new password';
      else if (value !== allValues.password) errorMsg = 'Passwords do not match';
    }
    return errorMsg;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    const updatedForm = { ...formData, [name]: value };
    setFormData(updatedForm);

    const errorMsg = validateField(name, value, updatedForm);
    setErrors((prev) => ({ ...prev, [name]: errorMsg }));
  };

  // Image Upload handler
  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Check size limit (2MB)
    if (file.size > 2 * 1024 * 1024) {
      setToastType('error');
      setToastMessage('Profile picture cannot exceed 2MB.');
      return;
    }

    setAvatarFile(file);

    // Create dynamic preview URL
    const reader = new FileReader();
    reader.onloadend = () => {
      setAvatarPreview(reader.result);
    };
    reader.readAsDataURL(file);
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
      setToastMessage('Please resolve the profile verification errors.');
      return;
    }

    setSubmitting(true);
    
    // Construct Multi-part FormData for Multer uploads pipeline
    const updateData = new FormData();
    updateData.append('name', formData.name);
    updateData.append('email', formData.email);
    updateData.append('phone', formData.phone);
    if (formData.password) {
      updateData.append('password', formData.password);
    }
    if (avatarFile) {
      updateData.append('profilePicture', avatarFile);
    }

    const result = await updateProfile(updateData);
    setSubmitting(false);

    if (result.success) {
      setToastType('success');
      setToastMessage('Profile updated successfully!');
      // Clear password fields
      setFormData((prev) => ({ ...prev, password: '', confirmPassword: '' }));
    } else {
      setToastType('error');
      setToastMessage(result.message);
      if (result.errors) {
        setErrors(result.errors);
      }
    }
  };

  return (
    <div className="container-fluid px-4 py-5">
      <div className="row justify-content-center">
        <div className="col-12 col-md-8 col-lg-6">
          <div className="glass-panel p-5 shadow-lg" style={{ border: '1px solid var(--glass-border)' }}>
            
            {/* Title */}
            <div className="text-center mb-5">
              <h2 className="fw-bold mb-2 text-gradient">Your Profile</h2>
              <p className="text-muted" style={{ fontSize: '0.88rem' }}>Manage your account settings and credentials.</p>
            </div>

            {/* Profile Avatar Upload Card */}
            <div className="text-center mb-5">
              <div className="avatar-preview-container">
                {avatarPreview ? (
                  <img src={avatarPreview} alt="User profile avatar" className="avatar-preview" />
                ) : (
                  <div className="w-100 h-100 bg-secondary d-flex align-items-center justify-content-center text-white" style={{ background: 'var(--accent-gradient)' }}>
                    <User size={60} />
                  </div>
                )}
                <label htmlFor="avatar-file-input" className="avatar-upload-overlay">
                  <Camera size={16} />
                </label>
              </div>
              <input
                type="file"
                id="avatar-file-input"
                accept="image/*"
                onChange={handleAvatarChange}
                style={{ display: 'none' }}
              />
              <span className="text-muted d-block mt-2" style={{ fontSize: '0.78rem' }}>Click to upload profile photo (Max 2MB)</span>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} noValidate>
              {/* Account role */}
              <div className="mb-4">
                <span className="form-label d-block fw-semibold mb-2" style={{ fontSize: '0.82rem' }}>Account Role</span>
                <span className="badge bg-primary-subtle text-primary py-2 px-3.5 rounded d-inline-flex align-items-center gap-1">
                  <ShieldCheck size={16} /> {user?.role.toUpperCase()}
                </span>
              </div>

              {/* Name */}
              <div className="mb-3">
                <label htmlFor="prof-name" className="form-label fw-semibold" style={{ fontSize: '0.82rem' }}>Full Name</label>
                <div className="input-group">
                  <span className="input-group-text bg-transparent border-end-0" style={{ color: 'var(--text-secondary)', borderColor: 'var(--glass-border)' }}>
                    <User size={16} />
                  </span>
                  <input
                    type="text"
                    id="prof-name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`form-control form-glass border-start-0 ps-0 ${errors.name ? 'is-invalid border-danger' : ''}`}
                    placeholder="Enter name"
                  />
                  {errors.name && <div className="invalid-feedback">{errors.name}</div>}
                </div>
              </div>

              {/* Email */}
              <div className="mb-3">
                <label htmlFor="prof-email" className="form-label fw-semibold" style={{ fontSize: '0.82rem' }}>Email Address</label>
                <div className="input-group">
                  <span className="input-group-text bg-transparent border-end-0" style={{ color: 'var(--text-secondary)', borderColor: 'var(--glass-border)' }}>
                    <Mail size={16} />
                  </span>
                  <input
                    type="email"
                    id="prof-email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`form-control form-glass border-start-0 ps-0 ${errors.email ? 'is-invalid border-danger' : ''}`}
                    placeholder="Enter email"
                  />
                  {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                </div>
              </div>

              {/* Phone */}
              <div className="mb-3">
                <label htmlFor="prof-phone" className="form-label fw-semibold" style={{ fontSize: '0.82rem' }}>Phone Number</label>
                <div className="input-group">
                  <span className="input-group-text bg-transparent border-end-0" style={{ color: 'var(--text-secondary)', borderColor: 'var(--glass-border)' }}>
                    <Phone size={16} />
                  </span>
                  <input
                    type="tel"
                    id="prof-phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className={`form-control form-glass border-start-0 ps-0 ${errors.phone ? 'is-invalid border-danger' : ''}`}
                    placeholder="Enter phone number"
                  />
                  {errors.phone && <div className="invalid-feedback">{errors.phone}</div>}
                </div>
              </div>

              <hr className="my-4" style={{ borderColor: 'var(--border-color)' }} />
              
              <h5 className="mb-3 fw-bold text-gradient" style={{ fontSize: '1rem' }}>Change Password</h5>

              {/* Password */}
              <div className="mb-3">
                <label htmlFor="prof-password" className="form-label fw-semibold" style={{ fontSize: '0.82rem' }}>New Password</label>
                <div className="input-group">
                  <span className="input-group-text bg-transparent border-end-0" style={{ color: 'var(--text-secondary)', borderColor: 'var(--glass-border)' }}>
                    <Lock size={16} />
                  </span>
                  <input
                    type="password"
                    id="prof-password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    className={`form-control form-glass border-start-0 ps-0 ${errors.password ? 'is-invalid border-danger' : ''}`}
                    placeholder="Leave empty to keep current"
                  />
                  {errors.password && <div className="invalid-feedback">{errors.password}</div>}
                </div>
              </div>

              {/* Confirm Password */}
              <div className="mb-4">
                <label htmlFor="prof-confirmPassword" className="form-label fw-semibold" style={{ fontSize: '0.82rem' }}>Confirm New Password</label>
                <div className="input-group">
                  <span className="input-group-text bg-transparent border-end-0" style={{ color: 'var(--text-secondary)', borderColor: 'var(--glass-border)' }}>
                    <Lock size={16} />
                  </span>
                  <input
                    type="password"
                    id="prof-confirmPassword"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    className={`form-control form-glass border-start-0 ps-0 ${errors.confirmPassword ? 'is-invalid border-danger' : ''}`}
                    placeholder="Verify new password"
                  />
                  {errors.confirmPassword && <div className="invalid-feedback">{errors.confirmPassword}</div>}
                </div>
              </div>

              {/* Save profile */}
              <button
                type="submit"
                disabled={submitting}
                className="btn btn-primary-gradient w-100 py-2.5 d-flex align-items-center justify-content-center gap-2"
              >
                {submitting ? (
                  <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                ) : (
                  <>
                    <Save size={18} /> Update Profile
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Floating alert */}
      <Toast message={toastMessage} type={toastType} onClose={() => setToastMessage('')} />
    </div>
  );
};

export default Profile;
