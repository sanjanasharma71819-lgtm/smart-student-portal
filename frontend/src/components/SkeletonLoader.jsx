import React from 'react';

const SkeletonLoader = ({ type = 'card', count = 1 }) => {
  const items = Array.from({ length: count });

  const renderSkeleton = (key) => {
    switch (type) {
      case 'table':
        return (
          <tr key={key}>
            <td><div className="skeleton" style={{ height: '20px', width: '80px' }}></div></td>
            <td><div className="skeleton" style={{ height: '20px', width: '150px' }}></div></td>
            <td><div className="skeleton" style={{ height: '20px', width: '100px' }}></div></td>
            <td><div className="skeleton" style={{ height: '20px', width: '120px' }}></div></td>
            <td><div className="skeleton" style={{ height: '20px', width: '40px' }}></div></td>
            <td><div className="skeleton" style={{ height: '20px', width: '60px' }}></div></td>
          </tr>
        );
      case 'card':
      default:
        return (
          <div key={key} className="glass-panel p-4 mb-3 hover-up">
            <div className="skeleton skeleton-title"></div>
            <div className="skeleton skeleton-text" style={{ width: '90%' }}></div>
            <div className="skeleton skeleton-text" style={{ width: '80%' }}></div>
            <div className="skeleton skeleton-text" style={{ width: '40%' }}></div>
          </div>
        );
    }
  };

  if (type === 'table') {
    return <>{items.map((_, i) => renderSkeleton(i))}</>;
  }

  return (
    <div className="row">
      {items.map((_, i) => (
        <div key={i} className="col-12 col-md-6 col-lg-4">
          {renderSkeleton(i)}
        </div>
      ))}
    </div>
  );
};

export default SkeletonLoader;
