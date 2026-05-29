import React from 'react';

export default function ProductCard({ title, description, icon }) {
  return (
    <div className="product-card">
      {icon && (
        <div style={{ width: '120px', textAlign: 'center', fontWeight: 'bold' }}>
          {icon}
        </div>
      )}
      <div>
        <h3>{title}</h3>
        <p style={{ margin: 0, fontSize: '0.95rem', color: 'var(--text-muted)' }}>
          {description}
        </p>
      </div>
    </div>
  );
}