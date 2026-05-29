import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

export default function Header({ theme }) {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [hoveredNav, setHoveredNav] = useState(null);
  const [isMobileScreen, setIsMobileScreen] = useState(false);
  
  // Mobile Accordion States
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const [mobileResourcesOpen, setMobileResourcesOpen] = useState(false);

  // Determine which logo to use based on the theme
  const logoSrc = theme === 'dark' ? '/bitsavvy_logo_white.svg' : '/bitsavvy_logo.svg';

  return (
    <header className="header">
      {/* Clickable Logo routing to Home */}
      <Link to="/" className="logo">
        <img 
          src={logoSrc} 
          alt="BitSavvy Logo" 
          style={{ height: '32px', marginRight: '8px' }} 
        />
      </Link>

      {/* Desktop Nav */}
      <nav className="nav-links">
        <div 
          className="dropdown"
          onMouseEnter={() => setHoveredNav('products')}
          onMouseLeave={() => setHoveredNav(null)}
        >
          <span className="nav-item">
            Products {hoveredNav === 'products' ? '-' : '+'}
          </span>
          <div className="dropdown-content">
            <Link to="https://aida.iverse.space/" target="_blank" rel="noopener noreferrer" className="dropdown-item">
              <h3>AIDA</h3>
              <p>Open-source, multi-model AI agent</p>
            </Link>
            <Link to="https://beta-aitut.iverse.space/" target="_blank" rel="noopener noreferrer" className="dropdown-item">
              <h3>AI Tutor</h3>
              <p>Lightweight tech infrastructure, powered by AI</p>
            </Link>
            <Link to="http://deepmask.ai/" target="_blank" rel="noopener noreferrer" className="dropdown-item">
              <h3>Deepmask</h3>
              <p>AI-generated virtual personas</p>
            </Link>
          </div>
        </div>

        <div 
          className="dropdown"
          onMouseEnter={() => setHoveredNav('resources')}
          onMouseLeave={() => setHoveredNav(null)}
        >
          <span className="nav-item">
            Resources {hoveredNav === 'resources' ? '-' : '+'}
          </span>
          <div className="dropdown-content">
            <Link to="#docs" target="_blank" rel="noopener noreferrer" className="dropdown-item">
              <h3>Docs</h3>
              <p>BitSavvy documentation</p>
            </Link>
            {/* <Link to="#roadmap" target="_blank" rel="noopener noreferrer" className="dropdown-item">
              <h3>Roadmap</h3>
              <p>Upcoming & future plans</p>
            </Link> */}
          </div>
        </div>

        {/* <Link to="#contributors" className="nav-item">Contributors</Link> */}
        <a href="mailto:office@bitsavvy.space" className="nav-item">Contact</a>
      </nav>

      {/* Mobile Burger Button */}
      <button className="mobile-menu-btn" onClick={() => setIsMobileOpen(!isMobileOpen)}>
        {isMobileOpen ? <X size={28} /> : <Menu size={28} />}
      </button>

      {/* Mobile Dropdown with Accordions */}
      <div className={`mobile-nav ${isMobileOpen ? 'open' : ''}`}>
        
        {/* Mobile Products Accordion */}
        <div>
          <div className="mobile-nav-item" onClick={() => setMobileProductsOpen(!mobileProductsOpen)}>
            Products <span>{mobileProductsOpen ? '-' : '+'}</span>
          </div>
          {mobileProductsOpen && (
            <div className="mobile-accordion-content">
              <Link to="https://aida.iverse.space/" target="_blank" rel="noopener noreferrer" className="dropdown-item" onClick={() => setIsMobileOpen(false)}>
                <h3>AIDA</h3>
                <p>Open-source, multi-model AI agent</p>
              </Link>
              <Link to="https://beta-aitut.iverse.space/" target="_blank" rel="noopener noreferrer" className="dropdown-item" onClick={() => setIsMobileOpen(false)}>
                <h3>AI Tutor</h3>
                <p>Lightweight tech infrastructure</p>
              </Link>
              <Link to="http://deepmask.ai/" target="_blank" rel="noopener noreferrer" className="dropdown-item" onClick={() => setIsMobileOpen(false)}>
                <h3>Deepmask</h3>
                <p>AI-generated virtual personas</p>
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Resources Accordion */}
        <div>
          <div className="mobile-nav-item" onClick={() => setMobileResourcesOpen(!mobileResourcesOpen)}>
            Resources <span>{mobileResourcesOpen ? '-' : '+'}</span>
          </div>
          {mobileResourcesOpen && (
            <div className="mobile-accordion-content">
              <Link to="#docs" target="_blank" rel="noopener noreferrer" className="dropdown-item" onClick={() => setIsMobileOpen(false)}>
                <h3>Docs</h3>
                <p>BitSavvy documentation</p>
              </Link>
              {/* <Link to="#roadmap" target="_blank" rel="noopener noreferrer" className="dropdown-item" onClick={() => setIsMobileOpen(false)}>
                <h3>Roadmap</h3>
                <p>Upcoming & future plans</p>
              </Link> */}
            </div>
          )}
        </div>

        {/* <Link to="#contributors" className="mobile-nav-item" onClick={() => setIsMobileOpen(false)}>Contributors</Link> */}
        <Link to="#contact" className="mobile-nav-item" onClick={() => setIsMobileOpen(false)}>Contact</Link>
      </div>
    </header>
  );
}