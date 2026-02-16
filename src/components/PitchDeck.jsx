import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Slide1 from './slides/Slide_Intro';
import Slide2 from './slides/Slide_Problem';
import Slide3 from './slides/Slide_Solution';
import Slide4 from './slides/Slide_Competition';
import Slide5 from './slides/Slide_Traction'; 
import Slide6 from './slides/Slide_BusinessModel';
import Slide7 from './slides/Slide_Milestones';
import Slide8 from './slides/Slide_Vision';
import SlidePartners from './slides/Slide_Partners'; 

const SLIDES = [
    { Component: Slide1, title: "Intro" },
    { Component: SlidePartners, title: "Ecosystem" },
    { Component: Slide2, title: "The Problem" },
    { Component: Slide3, title: "The Solution" },
    { Component: Slide6, title: "Business Model" },
    { Component: Slide4, title: "Competition" },
    { Component: Slide5, title: "Current State" },
    { Component: Slide7, title: "Roadmap" },
    { Component: Slide8, title: "The Vision" }
  ];

export default function PitchDeck() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);
  const navigate = useNavigate(); 

  // --- Navigation Logic ---
  const nextSlide = () => {
    if (currentIndex < SLIDES.length - 1) {
      setCurrentIndex(curr => curr + 1);
      window.scrollTo(0, 0); 
    } else {
      navigate('/'); 
    }
  };

  const prevSlide = () => {
    if (currentIndex > 0) {
      setCurrentIndex(curr => curr - 1);
      window.scrollTo(0, 0);
    }
  };

  // --- Keyboard Navigation ---
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex]);

  // --- Swipe Logic (Mobile) ---
  const minSwipeDistance = 50;

  const onTouchStart = (e) => {
    setTouchEnd(null); 
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe) nextSlide();
    if (isRightSwipe) prevSlide();
  };

  // --- Render Helpers ---
  const CurrentSlideObj = SLIDES[currentIndex];
  const CurrentComponent = CurrentSlideObj.Component;

  // Get titles for buttons
  const prevTitle = currentIndex > 0 ? SLIDES[currentIndex - 1].title : null;
  const nextTitle = currentIndex < SLIDES.length - 1 ? SLIDES[currentIndex + 1].title : "Finish";

  return (
    <div 
      className="pitch-layout"
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
    >
      
      {/* DESKTOP LEFT NAV (Hidden on Mobile via CSS) */}
      <div className="nav-area left">
        {currentIndex > 0 && (
          <button className="nav-btn" onClick={prevSlide}>
            <span className="nav-arrow">‹</span>
            <span className="nav-label">
              <span className="nav-sub">Previous</span>
              {prevTitle}
            </span>
          </button>
        )}
      </div>

      {/* MAIN CONTENT AREA */}
      <div className="deck-wrapper">
        <CurrentComponent 
          slideNum={currentIndex + 1} 
          totalSlides={SLIDES.length} 
        />

        {/* DESKTOP TIMELINE (Hidden on Mobile via CSS) */}
        <div className="deck-footer">
          <div className="timeline-container">
            <div className="timeline-line"></div>
            {SLIDES.map((slide, idx) => {
              let status = 'future';
              if (idx === currentIndex) status = 'active';
              else if (idx < currentIndex) status = 'past';

              return (
                <div 
                  key={idx} 
                  className={`timeline-step ${status}`}
                  onClick={() => setCurrentIndex(idx)}
                >
                  <div className="step-dot"></div>
                  <span className="step-label">{slide.title}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* DESKTOP RIGHT NAV (Hidden on Mobile via CSS) */}
      <div className="nav-area right">
        {currentIndex < SLIDES.length - 1 ? (
          <button className="nav-btn" onClick={nextSlide}>
            <span className="nav-label">
              <span className="nav-sub">Next</span>
              {nextTitle}
            </span>
            <span className="nav-arrow">›</span>
          </button>
        ) : (
          <button className="nav-btn finish" onClick={() => navigate('/')}>
            <span className="nav-label">Back to Home</span>
            <span className="nav-arrow">»</span>
          </button>
        )}
      </div>

      {/* --- MOBILE BOTTOM NAVIGATION BAR --- */}
      <div className="mobile-nav-area">
        
        {/* PREVIOUS BUTTON */}
        <button 
          className="mobile-btn" 
          onClick={prevSlide} 
          disabled={currentIndex === 0}
        >
          {currentIndex > 0 ? (
            <>
              <span className="mobile-nav-sub">Prev</span>
              <span className="mobile-nav-title">{prevTitle}</span>
            </>
          ) : (
            <span className="mobile-nav-title">Start</span>
          )}
        </button>
        
        {/* NEXT BUTTON */}
        <button 
          className="mobile-btn primary" 
          onClick={nextSlide}
        >
          {currentIndex === SLIDES.length - 1 ? (
            <span className="mobile-nav-title">Finish</span>
          ) : (
            <>
              <span className="mobile-nav-sub">Next</span>
              <span className="mobile-nav-title">{nextTitle}</span>
            </>
          )}
        </button>
      </div>

    </div>
  );
}