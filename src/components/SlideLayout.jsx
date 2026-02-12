import React from 'react';
import Logo from './Logo';

const SlideLayout = ({ title, subtitle, children, slideNum, totalSlides }) => {
  return (
    <div className="slide-container">
      {/* Header */}
      <div className="slide-header">
        <Logo size="small" />
        
        <div className="slide-meta">
          <span style={{ color: '#666', fontFamily: 'monospace' }}>
            {slideNum} / {totalSlides}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="slide-body">
        <h2 className="slide-title">{title}</h2>
        {subtitle && <h3 className="slide-subtitle">{subtitle}</h3>}
        
        <div className="slide-content-wrapper">
          {children}
        </div>
      </div>
    </div>
  );
};

export default SlideLayout;