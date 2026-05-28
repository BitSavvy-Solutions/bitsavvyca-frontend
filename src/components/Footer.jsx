import React from 'react';
import { Sun, Moon } from 'lucide-react';

export default function Footer({ theme, toggleTheme }) {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-links">
          <div className="footer-col">
            <h3>Start Here</h3>
            <a href="#">Docs</a>
            <a href="#">Roadmap</a>
            <a href="#">Changelog</a>
          </div>
          <div className="footer-col">
            <h3>Build</h3>
            <a href="#">AIDA</a>
            <a href="#">AI Tutor</a>
            <a href="#">Deepmask</a>
          </div>
          <div className="footer-col">
            <h3>Join the Community</h3>
            <a href="#">GitHub</a>
            <a href="#">LinkedIn</a>
            <a href="#">Community</a>
          </div>
        </div>
        
        <div className="footer-col" style={{ alignItems: 'flex-end' }}>
          <h3>Switch Mode</h3>
          <button 
            onClick={toggleTheme}
            style={{ background: 'transparent', border: 'none', color: 'var(--text-color)', display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', padding: 0 }}
          >
            {theme === 'dark' ? <><Sun size={18}/> Light</> : <><Moon size={18}/> Dark</>}
          </button>
        </div>
      </div>

      {/* The Missing Bottom Row */}
      <div className="footer-bottom">
        <div>© BitSavvy Solutions · All rights reserved {new Date().getFullYear()}</div>
        <div className="footer-bottom-links">
          <a href="#">Terms</a>
          <a href="#">Privacy</a>
        </div>
      </div>
    </footer>
  );
}