import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { studentService } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { Search, Filter, ArrowUpDown, Plus, Edit2, Trash2, FileSpreadsheet, FileText, ChevronLeft, ChevronRight } from 'lucide-react';
import Spinner from '../components/Spinner';
import Toast from '../components/Toast';
import Modal from '../components/Modal';
import SkeletonLoader from '../components/SkeletonLoader';

const Students = () => {
  const { user } = useAuth();
  const isAdmin = user?.role === 'admin';

  // State parameters
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [course, setCourse] = useState('');
  const [minAge, setMinAge] = useState('');
  const [maxAge, setMaxAge] = useState('');
  const [sortBy, setSortBy] = useState('createdAt');
  const [sortOrder, setSortOrder] = useState('desc');
  
  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalRecords, setTotalRecords] = useState(0);
  const [limit] = useState(10);

  // UI state
  const [toastMessage, setToastMessage] = useState('');
  const [toastType, setToastType] = useState('success');
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteTargetId, setDeleteTargetId] = useState(null);
  const [seeding, setSeeding] = useState(false);

  // Load students based on queries
  const fetchStudents = async () => {
    setLoading(true);
    try {
      const params = {
        search,
        course,
        minAge,
        maxAge,
        sortBy,
        sortOrder,
        page: currentPage,
        limit,
      };
      
      const response = await studentService.getStudents(params);
      if (response.data.success) {
        setStudents(response.data.students);
        setTotalPages(response.data.pages);
        setTotalRecords(response.data.total);
      }
    } catch (err) {
      console.error('Failed to load students:', err.message);
      setToastType('error');
      setToastMessage('Could not retrieve student list.');
    } finally {
      setLoading(false);
    }
  };

  // Debounced/Triggered search on filter change
  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      setCurrentPage(1); // Reset page on filter changes
      fetchStudents();
    }, 400);

    return () => clearTimeout(delayDebounce);
  }, [search, course, minAge, maxAge, sortBy, sortOrder]);

  // Fetch when page changes
  useEffect(() => {
    fetchStudents();
  }, [currentPage]);

  // Handle Sort Change
  const handleSort = (field) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortOrder('asc');
    }
  };

  // Trigger Deletion Modal
  const confirmDelete = (id) => {
    setDeleteTargetId(id);
    setShowDeleteModal(true);
  };

  // Execute Deletion
  const handleDelete = async () => {
    setShowDeleteModal(false);
    try {
      const response = await studentService.deleteStudent(deleteTargetId);
      if (response.data.success) {
        setToastType('success');
        setToastMessage(response.data.message || 'Student record deleted successfully.');
        fetchStudents();
      }
    } catch (err) {
      const errMsg = err.response?.data?.message || 'Failed to delete student record.';
      setToastType('error');
      setToastMessage(errMsg);
    } finally {
      setDeleteTargetId(null);
    }
  };

  // Export CSV handler
  const handleExportCsv = () => {
    const csvUrl = studentService.exportCsvUrl({ search, course, minAge, maxAge, sortBy, sortOrder });
    window.open(csvUrl, '_blank');
  };

  // Print PDF handler
  const handleExportPdf = () => {
    window.print();
  };

  // Seeding API call handler
  const handleSeedData = async () => {
    setSeeding(true);
    try {
      const response = await studentService.seedStudents();
      if (response.data.success) {
        setToastType('success');
        setToastMessage(response.data.message || 'Database seeded successfully!');
        fetchStudents();
      }
    } catch (err) {
      const errMsg = err.response?.data?.message || 'Failed to seed database.';
      setToastType('error');
      setToastMessage(errMsg);
    } finally {
      setSeeding(false);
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
    <div className="container-fluid px-4 py-4">
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3 no-print">
        <div>
          <h2 className="fw-bold mb-1" style={{ color: 'var(--text-primary)' }}>Student Registry</h2>
          <p className="text-muted mb-0" style={{ fontSize: '0.88rem' }}>Displaying {totalRecords} student record{totalRecords === 1 ? '' : 's'} registered in the system.</p>
        </div>
        
        {/* Actions */}
        <div className="d-flex align-items-center gap-2">
          <button onClick={handleExportCsv} className="btn btn-glass d-flex align-items-center gap-2 py-2 px-3">
            <FileSpreadsheet size={18} className="text-success" />
            <span>Export CSV</span>
          </button>
          <button onClick={handleExportPdf} className="btn btn-glass d-flex align-items-center gap-2 py-2 px-3">
            <FileText size={18} className="text-info" />
            <span>Print PDF</span>
          </button>
          {isAdmin && (
            <Link to="/students/add" className="btn btn-primary-gradient d-flex align-items-center gap-2 py-2 px-3">
              <Plus size={18} />
              <span>Add Student</span>
            </Link>
          )}
        </div>
      </div>

      {/* Query Filters - hide during print */}
      <div className="glass-panel p-4 mb-4 no-print" style={{ border: '1px solid var(--glass-border)' }}>
        <div className="row g-3">
          {/* Live Search */}
          <div className="col-12 col-md-4">
            <label className="form-label fw-semibold" style={{ fontSize: '0.8rem' }}>Search Students</label>
            <div className="input-group">
              <span className="input-group-text bg-transparent border-end-0" style={{ color: 'var(--text-secondary)', borderColor: 'var(--glass-border)' }}>
                <Search size={16} />
              </span>
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="form-control form-glass border-start-0 ps-0"
                placeholder="Search name, email, course..."
              />
            </div>
          </div>

          {/* Course filter */}
          <div className="col-12 col-sm-6 col-md-3">
            <label className="form-label fw-semibold" style={{ fontSize: '0.8rem' }}>Course Department</label>
            <div className="input-group">
              <span className="input-group-text bg-transparent border-end-0" style={{ color: 'var(--text-secondary)', borderColor: 'var(--glass-border)' }}>
                <Filter size={16} />
              </span>
              <select
                value={course}
                onChange={(e) => setCourse(e.target.value)}
                className="form-select form-glass border-start-0 ps-0"
              >
                <option value="">All Departments</option>
                {coursesList.map((c, i) => (
                  <option key={i} value={c}>{c}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Age range min */}
          <div className="col-6 col-sm-3 col-md-2">
            <label className="form-label fw-semibold" style={{ fontSize: '0.8rem' }}>Min Age</label>
            <input
              type="number"
              value={minAge}
              onChange={(e) => setMinAge(e.target.value)}
              className="form-control form-glass"
              placeholder="e.g. 18"
              min="1"
            />
          </div>

          {/* Age range max */}
          <div className="col-6 col-sm-3 col-md-2">
            <label className="form-label fw-semibold" style={{ fontSize: '0.8rem' }}>Max Age</label>
            <input
              type="number"
              value={maxAge}
              onChange={(e) => setMaxAge(e.target.value)}
              className="form-control form-glass"
              placeholder="e.g. 25"
              min="1"
            />
          </div>
        </div>
      </div>

      {/* Roster Table */}
      <div className="glass-panel p-3 mb-4 overflow-hidden" style={{ border: '1px solid var(--glass-border)' }}>
        <div className="table-responsive">
          <table className="table-glass">
            <thead>
              <tr>
                <th onClick={() => handleSort('name')} style={{ cursor: 'pointer' }}>
                  Name <ArrowUpDown size={12} className="ms-1" />
                </th>
                <th onClick={() => handleSort('email')} style={{ cursor: 'pointer' }}>
                  Email <ArrowUpDown size={12} className="ms-1" />
                </th>
                <th>Phone</th>
                <th onClick={() => handleSort('course')} style={{ cursor: 'pointer' }}>
                  Course <ArrowUpDown size={12} className="ms-1" />
                </th>
                <th onClick={() => handleSort('age')} style={{ cursor: 'pointer' }}>
                  Age <ArrowUpDown size={12} className="ms-1" />
                </th>
                <th className="no-print">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <SkeletonLoader type="table" count={5} />
              ) : students.length > 0 ? (
                students.map((student) => (
                  <tr key={student._id}>
                    <td className="fw-semibold" style={{ color: 'var(--text-primary)' }}>{student.name}</td>
                    <td style={{ color: 'var(--text-secondary)' }}>{student.email}</td>
                    <td style={{ color: 'var(--text-secondary)' }}>{student.phone}</td>
                    <td>
                      <span className="badge bg-primary-subtle text-primary py-1 px-2.5 rounded">
                        {student.course}
                      </span>
                    </td>
                    <td style={{ color: 'var(--text-primary)' }}>{student.age}</td>
                    <td className="no-print">
                      <div className="d-flex gap-2">
                        {isAdmin ? (
                          <>
                            <Link to={`/students/edit/${student._id}`} className="btn btn-link p-1 text-primary hover-up" title="Edit Student">
                              <Edit2 size={16} />
                            </Link>
                            <button onClick={() => confirmDelete(student._id)} className="btn btn-link p-1 text-danger hover-up" title="Delete Student">
                              <Trash2 size={16} />
                            </button>
                          </>
                        ) : (
                          <span className="text-muted" style={{ fontSize: '0.8rem' }}>View Only</span>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="text-center py-5 text-muted">
                    <div className="d-flex flex-column align-items-center gap-3">
                      <span>No student records found matching the query.</span>
                      {isAdmin && !search && !course && !minAge && !maxAge && (
                        <button
                          onClick={handleSeedData}
                          disabled={seeding}
                          className="btn btn-primary-gradient px-4 py-2"
                        >
                          {seeding ? 'Seeding Database...' : 'Seed Demo Profiles'}
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination - hide during print */}
      {totalPages > 1 && !loading && (
        <div className="d-flex justify-content-between align-items-center px-2 flex-wrap gap-2 no-print">
          <span className="text-muted" style={{ fontSize: '0.85rem' }}>
            Showing page {currentPage} of {totalPages}
          </span>
          <div className="d-flex gap-2">
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="btn btn-glass py-1 px-3 d-flex align-items-center gap-1"
            >
              <ChevronLeft size={16} /> Prev
            </button>
            <button
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="btn btn-glass py-1 px-3 d-flex align-items-center gap-1"
            >
              Next <ChevronRight size={16} />
            </button>
          </div>
        </div>
      )}

      {/* Custom Styles for Printing */}
      <style>{`
        @media print {
          body {
            background-color: #fff !important;
            color: #000 !important;
          }
          .no-print {
            display: none !important;
          }
          .glass-panel {
            background: transparent !important;
            border: none !important;
            box-shadow: none !important;
            backdrop-filter: none !important;
            padding: 0 !important;
          }
          .table-glass td {
            background: transparent !important;
            border: 1px solid #dee2e6 !important;
            color: #000 !important;
          }
          .table-glass th {
            color: #000 !important;
            border-bottom: 2px solid #000 !important;
          }
        }
      `}</style>

      {/* Toast Alert */}
      <Toast message={toastMessage} type={toastType} onClose={() => setToastMessage('')} />

      {/* Deletion Dialog */}
      <Modal
        show={showDeleteModal}
        title="Confirm Record Deletion"
        message="Are you sure you want to permanently delete this student record from the database? This action cannot be undone."
        confirmText="Delete Record"
        isDangerous
        onConfirm={handleDelete}
        onCancel={() => setShowDeleteModal(false)}
      />
    </div>
  );
};

export default Students;
