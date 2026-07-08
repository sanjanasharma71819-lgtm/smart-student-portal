import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="glass-panel m-3 p-4 border-top mt-auto" style={{ border: '1px solid var(--glass-border)' }}>
      <div className="container-fluid">
        <div className="row justify-content-between align-items-center py-2">
          <div className="col-md-6 text-center text-md-start mb-3 mb-md-0">
            <span className="text-gradient fw-bold fs-5 me-2">Smart Student Portal</span>
            <span style={{ color: 'var(--text-secondary)' }}>&copy; {new Date().getFullYear()} - All Rights Reserved.</span>
          </div>
          <div className="col-md-6">
            <ul className="nav justify-content-center justify-content-md-end gap-3">
              <li>
                <Link to="/" className="text-decoration-none" style={{ color: 'var(--text-secondary)' }}>Home</Link>
              </li>
              <li>
                <Link to="/about" className="text-decoration-none" style={{ color: 'var(--text-secondary)' }}>About</Link>
              </li>
              <li>
                <Link to="/contact" className="text-decoration-none" style={{ color: 'var(--text-secondary)' }}>Contact</Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
