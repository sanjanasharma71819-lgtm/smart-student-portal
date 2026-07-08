import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { studentService } from '../services/api';
import { User, Mail, Phone, BookOpen, Calendar, MapPin, Save, ArrowLeft } from 'lucide-react';
import Toast from '../components/Toast';
import Spinner from '../components/Spinner';

const AddEditStudent = () => {
  const { id } = useParams();
  const isEditMode = !!id;
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    course: '',
    age: '',
    address: '',
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [toastType, setToastType] = useState('success');

  // Load student details if in edit mode
  useEffect(() => {
    if (isEditMode) {
      const getStudent = async () => {
        setLoading(true);
        try {
          const response = await studentService.getStudentById(id);
          if (response.data.success) {
            const s = response.data.student;
            setFormData({
              name: s.name,
              email: s.email,
              phone: s.phone,
              course: s.course,
              age: String(s.age),
              address: s.address,
            });
          }
        } catch (err) {
          console.error('Failed to load student details:', err.message);
          setToastType('error');
          setToastMessage('Could not retrieve student details.');
        } finally {
          setLoading(false);
        }
      };
      getStudent();
    }
  }, [id, isEditMode]);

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
    if (name === 'phone') {
      if (!value.trim()) errorMsg = 'Phone number is required';
      else if (!/^\+?[1-9]\d{1,14}$|^\d{10}$/.test(value)) errorMsg = 'Enter a valid phone number (10-15 digits)';
    }
    if (name === 'course') {
      if (!value) errorMsg = 'Course selection is required';
    }
    if (name === 'age') {
      if (!value) errorMsg = 'Age is required';
      else {
        const num = Number(value);
        if (isNaN(num) || num <= 0 || !Number.isInteger(num)) {
          errorMsg = 'Age must be a positive integer';
        } else if (num > 120) {
          errorMsg = 'Please enter a realistic age';
        }
      }
    }
    if (name === 'address') {
      if (!value.trim()) errorMsg = 'Address is required';
      else if (value.length < 5) errorMsg = 'Address must be at least 5 characters';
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
      setToastMessage('Please resolve the validation errors first.');
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        ...formData,
        age: Number(formData.age),
      };

      let response;
      if (isEditMode) {
        response = await studentService.updateStudent(id, payload);
      } else {
        response = await studentService.createStudent(payload);
      }

      if (response.data.success) {
        setToastType('success');
        setToastMessage(response.data.message || 'Record saved successfully.');
        setTimeout(() => {
          navigate('/students');
        }, 1500);
      }
    } catch (err) {
      const errMsg = err.response?.data?.message || err.response?.data?.errors
        ? Object.values(err.response.data.errors).join(', ')
        : 'Failed to save student record.';
      setToastType('error');
      setToastMessage(errMsg);
      if (err.response?.data?.errors) {
        setErrors(err.response.data.errors);
      }
    } finally {
      setSubmitting(false);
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

  if (loading) {
    return <Spinner fullPage />;
  }

  return (
    <div className="container-fluid px-4 py-4">
      {/* Back Button */}
      <Link to="/students" className="btn btn-glass d-inline-flex align-items-center gap-2 mb-4 text-decoration-none">
        <ArrowLeft size={16} /> Back to Registry
      </Link>

      <div className="row g-4 justify-content-center">
        {/* Form panel */}
        <div className="col-12 col-md-8 col-lg-6">
          <div className="glass-panel p-5 shadow-lg" style={{ border: '1px solid var(--glass-border)' }}>
            <h3 className="fw-bold mb-4 text-gradient">
              {isEditMode ? 'Modify Student Profile' : 'Register Student Profile'}
            </h3>

            <form onSubmit={handleSubmit} noValidate>
              {/* Name */}
              <div className="mb-3">
                <label htmlFor="student-name" className="form-label fw-semibold" style={{ fontSize: '0.82rem' }}>Full Name</label>
                <div className="input-group">
                  <span className="input-group-text bg-transparent border-end-0" style={{ color: 'var(--text-secondary)', borderColor: 'var(--glass-border)' }}>
                    <User size={16} />
                  </span>
                  <input
                    type="text"
                    id="student-name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`form-control form-glass border-start-0 ps-0 ${errors.name ? 'is-invalid border-danger' : ''}`}
                    placeholder="Student full name"
                  />
                  {errors.name && <div className="invalid-feedback">{errors.name}</div>}
                </div>
              </div>

              {/* Email */}
              <div className="mb-3">
                <label htmlFor="student-email" className="form-label fw-semibold" style={{ fontSize: '0.82rem' }}>Email Address</label>
                <div className="input-group">
                  <span className="input-group-text bg-transparent border-end-0" style={{ color: 'var(--text-secondary)', borderColor: 'var(--glass-border)' }}>
                    <Mail size={16} />
                  </span>
                  <input
                    type="email"
                    id="student-email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`form-control form-glass border-start-0 ps-0 ${errors.email ? 'is-invalid border-danger' : ''}`}
                    placeholder="email@example.com"
                  />
                  {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                </div>
              </div>

              {/* Phone */}
              <div className="mb-3">
                <label htmlFor="student-phone" className="form-label fw-semibold" style={{ fontSize: '0.82rem' }}>Phone Number</label>
                <div className="input-group">
                  <span className="input-group-text bg-transparent border-end-0" style={{ color: 'var(--text-secondary)', borderColor: 'var(--glass-border)' }}>
                    <Phone size={16} />
                  </span>
                  <input
                    type="tel"
                    id="student-phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className={`form-control form-glass border-start-0 ps-0 ${errors.phone ? 'is-invalid border-danger' : ''}`}
                    placeholder="10-15 digit number"
                  />
                  {errors.phone && <div className="invalid-feedback">{errors.phone}</div>}
                </div>
              </div>

              {/* Course */}
              <div className="mb-3">
                <label htmlFor="student-course" className="form-label fw-semibold" style={{ fontSize: '0.82rem' }}>Department Course</label>
                <div className="input-group">
                  <span className="input-group-text bg-transparent border-end-0" style={{ color: 'var(--text-secondary)', borderColor: 'var(--glass-border)' }}>
                    <BookOpen size={16} />
                  </span>
                  <select
                    id="student-course"
                    name="course"
                    value={formData.course}
                    onChange={handleChange}
                    className={`form-select form-glass border-start-0 ps-0 ${errors.course ? 'is-invalid border-danger' : ''}`}
                  >
                    <option value="">Select Course</option>
                    {coursesList.map((c, i) => (
                      <option key={i} value={c}>{c}</option>
                    ))}
                  </select>
                  {errors.course && <div className="invalid-feedback">{errors.course}</div>}
                </div>
              </div>

              {/* Age */}
              <div className="mb-3">
                <label htmlFor="student-age" className="form-label fw-semibold" style={{ fontSize: '0.82rem' }}>Age</label>
                <div className="input-group">
                  <span className="input-group-text bg-transparent border-end-0" style={{ color: 'var(--text-secondary)', borderColor: 'var(--glass-border)' }}>
                    <Calendar size={16} />
                  </span>
                  <input
                    type="number"
                    id="student-age"
                    name="age"
                    value={formData.age}
                    onChange={handleChange}
                    className={`form-control form-glass border-start-0 ps-0 ${errors.age ? 'is-invalid border-danger' : ''}`}
                    placeholder="Student age"
                    min="1"
                  />
                  {errors.age && <div className="invalid-feedback">{errors.age}</div>}
                </div>
              </div>

              {/* Address */}
              <div className="mb-4">
                <label htmlFor="student-address" className="form-label fw-semibold" style={{ fontSize: '0.82rem' }}>Residential Address</label>
                <div className="input-group">
                  <span className="input-group-text bg-transparent border-end-0 align-items-start pt-2" style={{ color: 'var(--text-secondary)', borderColor: 'var(--glass-border)' }}>
                    <MapPin size={16} />
                  </span>
                  <textarea
                    id="student-address"
                    name="address"
                    rows="3"
                    value={formData.address}
                    onChange={handleChange}
                    className={`form-control form-glass border-start-0 ps-0 ${errors.address ? 'is-invalid border-danger' : ''}`}
                    placeholder="Enter street, city, state address..."
                  ></textarea>
                  {errors.address && <div className="invalid-feedback">{errors.address}</div>}
                </div>
              </div>

              {/* Save */}
              <button
                type="submit"
                disabled={submitting}
                className="btn btn-primary-gradient w-100 py-2.5 d-flex align-items-center justify-content-center gap-2"
              >
                {submitting ? (
                  <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                ) : (
                  <>
                    <Save size={18} /> Save Record
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Toast Warning */}
      <Toast message={toastMessage} type={toastType} onClose={() => setToastMessage('')} />
    </div>
  );
};

export default AddEditStudent;
