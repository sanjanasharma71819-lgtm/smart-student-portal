import React from 'react';
import { X, AlertCircle } from 'lucide-react';

const Modal = ({ show, title, message, onConfirm, onCancel, confirmText = 'Confirm', cancelText = 'Cancel', isDangerous = false }) => {
  if (!show) return null;

  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.65)',
        backdropFilter: 'blur(4px)',
        zIndex: 1050,
      }}
    >
      <div className="glass-panel p-4 m-3 shadow-lg" style={{ maxWidth: '450px', width: '100%', border: '1px solid var(--glass-border)' }}>
        {/* Header */}
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h5 className="mb-0 d-flex align-items-center gap-2" style={{ color: 'var(--text-primary)' }}>
            {isDangerous && <AlertCircle size={20} className="text-danger" />}
            {title}
          </h5>
          <button onClick={onCancel} className="btn p-1 border-0 bg-transparent" style={{ color: 'var(--text-secondary)' }}>
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        <div className="mb-4">
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.5' }}>
            {message}
          </p>
        </div>

        {/* Footer */}
        <div className="d-flex justify-content-end gap-2">
          <button onClick={onCancel} className="btn btn-glass px-4 py-2">
            {cancelText}
          </button>
          <button
            onClick={onConfirm}
            className={`btn ${isDangerous ? 'btn-danger' : 'btn-primary-gradient'} px-4 py-2`}
            style={isDangerous ? { borderRadius: '12px' } : undefined}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Modal;
