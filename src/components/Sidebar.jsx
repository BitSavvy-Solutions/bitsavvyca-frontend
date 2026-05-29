import React from 'react';

export default function Sidebar({ activeSection, onNavClick }) {
  const navItems = [
    { id: 'principles', label: 'Principles' },
    { id: 'pow', label: 'Proof of Work' },
    // { id: 'architecture', label: 'Architecture' },
  ];

  return (
    <aside className="home-sidebar">
      {navItems.map((item) => (
        <div
          key={item.id}
          className={`home-sidebar-link ${activeSection === item.id ? 'active' : ''}`}
          onClick={() => onNavClick(item.id)}
        >
          {item.label}
        </div>
      ))}
    </aside>
  );
}