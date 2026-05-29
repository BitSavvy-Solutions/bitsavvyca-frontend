import React from 'react';

export default function Section({ id, title, children }) {
  return (
    <section id={id} className="section">
      <h1 className="section-title">{title}</h1>
      <div className="section-content">
        {children}
      </div>
    </section>
  );
}