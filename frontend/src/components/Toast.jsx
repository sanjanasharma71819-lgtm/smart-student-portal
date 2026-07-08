import React, { useEffect } from 'react';
import { X, CheckCircle, AlertTriangle, Info, AlertOctagon } from 'lucide-react';

const Toast = ({ message, type = 'success', onClose, duration = 4000 }) => {
  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => {
        onClose();
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [message, duration, onClose]);

  if (!message) return null;

  const getThemeDetails = () => {
    switch (type) {
      case 'error':
        return {
          color: 'var(--danger)',
          icon: <AlertOctagon size={20} />,
          title: 'Error',
        };
      case 'warning':
        return {
          color: 'var(--warning)',
          icon: <AlertTriangle size={20} />,
          title: 'Warning',
        };
      case 'info':
        return {
          color: 'var(--info)',
          icon: <Info size={20} />,
          title: 'Info',
        };
      case 'success':
      default:
        return {
          color: 'var(--success)',
          icon: <CheckCircle size={20} />,
          title: 'Success',
        };
    }
  };

  const { color, icon, title } = getThemeDetails();

  return (
    <div
      className="glass-panel p-3 shadow-lg d-flex align-items-center gap-3"
      style={{
        position: 'fixed',
        bottom: '24px',
        right: '24px',
        zIndex: 1060,
        maxWidth: '350px',
        minWidth: '280px',
        borderLeft: `5px solid ${color}`,
        animation: 'slideUp 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards',
      }}
    >
      <div style={{ color }}>{icon}</div>
      <div className="flex-grow-1">
        <h6 className="mb-0 fw-semibold" style={{ color: 'var(--text-primary)', fontSize: '0.9rem' }}>{title}</h6>
        <p className="mb-0 text-muted" style={{ fontSize: '0.85rem' }}>{message}</p>
      </div>
      <button
        onClick={onClose}
        className="btn p-1 border-0 bg-transparent"
        style={{ color: 'var(--text-secondary)' }}
      >
        <X size={16} />
      </button>

      <style>{`
        @keyframes slideUp {
          from {
            transform: translateY(100%) scale(0.9);
            opacity: 0;
          }
          to {
            transform: translateY(0) scale(1);
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
};

export default Toast;
