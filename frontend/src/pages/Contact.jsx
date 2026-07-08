import React, { useState } from 'react';
import { contactService } from '../services/api';
import { Send, User, Mail, MessageSquare } from 'lucide-react';
import Toast from '../components/Toast';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [toastType, setToastType] = useState('success');

  // Real-time Validation logic
  const validateField = (name, value) => {
    let errorMsg = '';
    if (name === 'name') {
      if (!value.trim()) errorMsg = 'Name is required';
      else if (value.length < 2) errorMsg = 'Name must be at least 2 characters';
    }
    if (name === 'email') {
      if (!value.trim()) errorMsg = 'Email is required';
      else if (!/\S+@\S+\.\S+/.test(value)) errorMsg = 'Enter a valid email address';
    }
    if (name === 'message') {
      if (!value.trim()) errorMsg = 'Message is required';
      else if (value.length < 10) errorMsg = 'Message must be at least 10 characters';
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

    // Final validation checks
    const finalErrors = {};
    Object.keys(formData).forEach((key) => {
      const errorMsg = validateField(key, formData[key]);
      if (errorMsg) finalErrors[key] = errorMsg;
    });

    if (Object.keys(finalErrors).length > 0) {
      setErrors(finalErrors);
      setToastType('error');
      setToastMessage('Please resolve form errors before submitting.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await contactService.submitForm(formData);
      if (response.data.success) {
        setToastType('success');
        setToastMessage(response.data.message || 'Message sent successfully!');
        setFormData({ name: '', email: '', message: '' });
        setErrors({});
      }
    } catch (err) {
      const errMsg = err.response?.data?.message || 'Failed to submit contact message. Please try again.';
      setToastType('error');
      setToastMessage(errMsg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container-fluid px-4 py-5">
      <div className="row justify-content-center">
        <div className="col-12 col-md-8 col-lg-6">
          <div className="glass-panel p-5 shadow-lg" style={{ border: '1px solid var(--glass-border)' }}>
            
            {/* Header */}
            <div className="text-center mb-5">
              <h2 className="fw-bold mb-2 text-gradient">Contact Portal Administration</h2>
              <p className="text-muted" style={{ fontSize: '0.92rem' }}>
                Have questions or feedback? Fill out the form below to send a message directly to portal admins.
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} noValidate>
              {/* Name */}
              <div className="mb-4">
                <label htmlFor="contact-name" className="form-label fw-semibold" style={{ fontSize: '0.88rem' }}>Name</label>
                <div className="input-group">
                  <span className="input-group-text bg-transparent border-end-0" style={{ color: 'var(--text-secondary)', borderColor: 'var(--glass-border)' }}>
                    <User size={18} />
                  </span>
                  <input
                    type="text"
                    id="contact-name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`form-control form-glass border-start-0 ps-0 ${errors.name ? 'is-invalid border-danger' : ''}`}
                    placeholder="Enter your name"
                  />
                  {errors.name && <div className="invalid-feedback">{errors.name}</div>}
                </div>
              </div>

              {/* Email */}
              <div className="mb-4">
                <label htmlFor="contact-email" className="form-label fw-semibold" style={{ fontSize: '0.88rem' }}>Email Address</label>
                <div className="input-group">
                  <span className="input-group-text bg-transparent border-end-0" style={{ color: 'var(--text-secondary)', borderColor: 'var(--glass-border)' }}>
                    <Mail size={18} />
                  </span>
                  <input
                    type="email"
                    id="contact-email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`form-control form-glass border-start-0 ps-0 ${errors.email ? 'is-invalid border-danger' : ''}`}
                    placeholder="Enter your email"
                  />
                  {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                </div>
              </div>

              {/* Message */}
              <div className="mb-4">
                <label htmlFor="contact-message" className="form-label fw-semibold" style={{ fontSize: '0.88rem' }}>Message</label>
                <div className="input-group">
                  <span className="input-group-text bg-transparent border-end-0 align-items-start pt-2" style={{ color: 'var(--text-secondary)', borderColor: 'var(--glass-border)' }}>
                    <MessageSquare size={18} />
                  </span>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                    className={`form-control form-glass border-start-0 ps-0 ${errors.message ? 'is-invalid border-danger' : ''}`}
                    placeholder="Describe your inquiry..."
                  ></textarea>
                  {errors.message && <div className="invalid-feedback">{errors.message}</div>}
                </div>
              </div>

              {/* Submit button */}
              <button
                type="submit"
                disabled={submitting}
                className="btn btn-primary-gradient w-100 py-2.5 d-flex align-items-center justify-content-center gap-2"
              >
                {submitting ? (
                  <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                ) : (
                  <>
                    <Send size={18} /> Send Message
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Floating Toast Notification */}
      <Toast message={toastMessage} type={toastType} onClose={() => setToastMessage('')} />
    </div>
  );
};

export default Contact;
