import React, { useRef } from 'react';

// Terminal-window hero with a spotlight that follows the mouse.
export default function TeamHero({ title, children }) {
  const heroRef = useRef(null);

  const handleMouseMove = (e) => {
    const rect = heroRef.current.getBoundingClientRect();
    heroRef.current.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    heroRef.current.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  return (
    <section className="repo-hero" ref={heroRef} onMouseMove={handleMouseMove}>
      <div className="repo-window">
        <div className="repo-window-bar">
          <span /><span /><span />
          <code>~/bitsavvy/team</code>
        </div>
        <div className="repo-window-body">
          <p className="repo-prompt">$ git shortlog --humans</p>
          <h1 className="repo-title">
            {title}<span className="repo-cursor">_</span>
          </h1>
          {children}
        </div>
      </div>
    </section>
  );
}
