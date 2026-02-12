import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom'; // Import hook

import Slide1 from './slides/Slide_Intro';
import Slide2 from './slides/Slide_Problem';
import Slide3 from './slides/Slide_Solution'; // Create this file
import Slide4 from './slides/Slide_Competition';
import Slide5 from './slides/Slide_Milestones'; // Create this file
import Slide6 from './slides/Slide_Vision'; // Create this file

const SLIDES = [
  Slide1,
  Slide2,
  Slide3,
  Slide4,
  Slide5,
  Slide6
];

export default function PitchDeck({ onExit }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const navigate = useNavigate(); 

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex]);

  const nextSlide = () => {
    if (currentIndex < SLIDES.length - 1) setCurrentIndex(curr => curr + 1);
  };

  const prevSlide = () => {
    if (currentIndex > 0) setCurrentIndex(curr => curr - 1);
  };

  // Render the specific component for the current slide
  const CurrentSlideComponent = SLIDES[currentIndex];

  return (
    <div className="deck-wrapper">
      {/* Render the Slide */}
      <CurrentSlideComponent 
        slideNum={currentIndex + 1} 
        totalSlides={SLIDES.length} 
      />

      {/* Navigation Controls */}
      <div className="deck-controls">
        <button onClick={prevSlide} disabled={currentIndex === 0}>
          ← Prev
        </button>
        
        <div className="dots">
          {SLIDES.map((_, idx) => (
            <span 
              key={idx} 
              className={`dot ${idx === currentIndex ? 'active' : ''}`}
              onClick={() => setCurrentIndex(idx)}
            />
          ))}
        </div>

        {currentIndex === SLIDES.length - 1 ? (
          <button onClick={() => navigate('/')} className="finish-btn">
            Finish
          </button>
        ) : (
          <button onClick={nextSlide}>Next →</button>
        )}
      </div>
    </div>
  );
}