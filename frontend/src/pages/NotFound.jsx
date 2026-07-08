import React from 'react';
import { Link } from 'react-router-dom';
import { HelpCircle, Home } from 'lucide-react';

const NotFound = () => {
  return (
    <div className="container-fluid px-4 py-5 d-flex justify-content-center align-items-center" style={{ minHeight: '75vh' }}>
      <div className="glass-panel p-5 text-center shadow-lg" style={{ maxWidth: '500px', width: '100%', border: '1px solid var(--glass-border)' }}>
        
        {/* Graphic */}
        <div className="d-inline-flex p-4 rounded-circle mb-4 text-warning" style={{ background: 'rgba(245, 158, 11, 0.08)' }}>
          <HelpCircle size={48} />
        </div>

        <h1 className="display-4 fw-extrabold text-gradient mb-2">404</h1>
        <h4 className="fw-bold mb-3" style={{ color: 'var(--text-primary)' }}>Page Not Found</h4>
        
        <p className="text-muted mb-4" style={{ fontSize: '0.92rem', lineHeight: '1.6' }}>
          Sorry, the page you are looking for does not exist, has been removed, or is temporarily unavailable.
        </p>

        {/* Back Link */}
        <Link to="/" className="btn btn-primary-gradient px-4 py-2.5 d-inline-flex align-items-center gap-2">
          <Home size={18} /> Back to Home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
