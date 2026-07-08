import React from 'react';

const Spinner = ({ fullPage = false }) => {
  if (fullPage) {
    return (
      <div className="page-loader">
        <div className="text-center">
          <div className="spinner-glow mb-3"></div>
          <p className="text-muted fw-medium animate-pulse">Loading Portal...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="d-flex justify-content-center align-items-center py-5">
      <div className="spinner-glow"></div>
    </div>
  );
};

export default Spinner;
