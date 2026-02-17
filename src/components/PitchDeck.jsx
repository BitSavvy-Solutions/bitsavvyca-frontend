import { useEffect, useState } from 'react';
import { useNavigate, useLocation, Navigate } from 'react-router-dom';
import Slide1 from './slides/Slide_Intro';
import Slide2 from './slides/Slide_Problem';
import Slide3 from './slides/Slide_Solution';
import Slide4 from './slides/Slide_Competition';
import Slide5 from './slides/Slide_Traction'; 
import Slide6 from './slides/Slide_BusinessModel';
import Slide7 from './slides/Slide_Milestones';
import Slide8 from './slides/Slide_Vision';
// import SlidePartners from './slides/Slide_Partners'; 

const SLIDES = [
    { id: 'intro',          Component: Slide1,          title: "Intro" },
    // { id: 'ecosystem',      Component: SlidePartners,   title: "Ecosystem" },
    { id: 'problem',        Component: Slide2,          title: "The Problem" },
    { id: 'solution',       Component: Slide3,          title: "The Solution" },
    { id: 'business-model', Component: Slide6,          title: "Business Model" },
    { id: 'competition',    Component: Slide4,          title: "Competition" },
    { id: 'traction',       Component: Slide5,          title: "Current State" },
    { id: 'roadmap',        Component: Slide7,          title: "Roadmap" },
    { id: 'vision',         Component: Slide8,          title: "The Vision" }
];

export default function PitchDeck() {
  // --- 1. ALL HOOKS MUST BE DECLARED AT THE TOP ---
  const navigate = useNavigate();
  const location = useLocation();
  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);

  // --- 2. CALCULATE STATE ---
  // Strip '/pitch/' to get the slug
  const currentSlug = location.pathname.replace('/pitch/', '').replace('/pitch', '');
  
  // Find index. If slug is empty or not found, default to -1
  const currentIndex = SLIDES.findIndex(s => s.id === currentSlug);

  // --- 3. DEFINE FUNCTIONS & EFFECTS (Still before any returns) ---
  
  const nextSlide = () => {
    if (currentIndex < SLIDES.length - 1) {
      const nextSlug = SLIDES[currentIndex + 1].id;
      navigate(`/pitch/${nextSlug}`);
      window.scrollTo(0, 0); 
    } else {
      navigate('/'); 
    }
  };

  const prevSlide = () => {
    if (currentIndex > 0) {
      const prevSlug = SLIDES[currentIndex - 1].id;
      navigate(`/pitch/${prevSlug}`);
      window.scrollTo(0, 0);
    }
  };

  const goToSlide = (index) => {
    const slug = SLIDES[index].id;
    navigate(`/pitch/${slug}`);
    window.scrollTo(0, 0);
  };

  // Keyboard Navigation Effect
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex, navigate]); // Added dependencies

  // Swipe Logic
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

  // --- 4. CONDITIONAL RETURNS (Must be AFTER all Hooks) ---

  // If we are at exactly "/pitch" or "/pitch/", redirect to first slide
  if (location.pathname === '/pitch' || location.pathname === '/pitch/') {
    return <Navigate to={`/pitch/${SLIDES[0].id}`} replace />;
  }
  
  // If slug doesn't exist (e.g. /pitch/banana), redirect to start
  if (currentIndex === -1 && currentSlug !== '') {
    return <Navigate to={`/pitch/${SLIDES[0].id}`} replace />;
  }

  // --- 5. RENDER ---
  
  // Safe fallback if currentIndex is -1 (though the redirect above handles it, this prevents crashes during the split second before redirect)
  const CurrentSlideObj = SLIDES[currentIndex] || SLIDES[0];
  const CurrentComponent = CurrentSlideObj.Component;

  const prevTitle = currentIndex > 0 ? SLIDES[currentIndex - 1].title : null;
  const nextTitle = currentIndex < SLIDES.length - 1 ? SLIDES[currentIndex + 1].title : "Finish";

  return (
    <div 
      className="pitch-layout"
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
    >
      
      {/* DESKTOP LEFT NAV */}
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

        {/* DESKTOP TIMELINE */}
        <div className="deck-footer">
          <div className="timeline-container">
            <div className="timeline-line"></div>
            {SLIDES.map((slide, idx) => {
              let status = 'future';
              if (idx === currentIndex) status = 'active';
              else if (idx < currentIndex) status = 'past';

              return (
                <div 
                  key={slide.id} 
                  className={`timeline-step ${status}`}
                  onClick={() => goToSlide(idx)}
                >
                  <div className="step-dot"></div>
                  <span className="step-label">{slide.title}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* DESKTOP RIGHT NAV */}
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

      {/* MOBILE BOTTOM NAV */}
      <div className="mobile-nav-area">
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