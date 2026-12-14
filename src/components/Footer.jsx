import React from 'react';
import { Link } from 'react-router-dom';
import { Sun, Moon } from 'lucide-react';

export default function Footer({ theme, toggleTheme }) {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-links">
          <div className="footer-col">
            <h3>Start Here</h3>
            <a href="#" target="_blank" rel="noopener noreferrer" >Docs</a>
            {/* <a href="#" target="_blank" rel="noopener noreferrer" >Roadmap</a>
            <a href="#" target="_blank" rel="noopener noreferrer" >Changelog</a> */}
          </div>
          <div className="footer-col">
            <h3>Build</h3>
            <a href="https://aida.iverse.space/" target="_blank" rel="noopener noreferrer" >AIDA</a>
            <a href="https://staging-aitut.iverse.space/" target="_blank" rel="noopener noreferrer" >AI Tutor</a>
            <a href="http://deepmask.ai/" target="_blank" rel="noopener noreferrer" >Deepmask</a>
          </div>
          <div className="footer-col">
            <h3>Join the Community</h3>
            <Link to="/team">Team</Link>
            <a href="https://github.com/BitSavvy-Solutions" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href="https://www.linkedin.com/company/bitsavvysolutions" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href="https://www.instagram.com/bitsavvy_solutions/" target="_blank" rel="noopener noreferrer">Instagram</a>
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
        <div>© BitSavvy Solutions Ltd · All rights reserved {new Date().getFullYear()}</div>
        <div className="footer-bottom-links">
          <a href="#">Terms</a>
          <a href="#">Privacy</a>
        </div>
      </div>
    </footer>
  );
}