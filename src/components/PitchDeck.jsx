import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import Slide1 from './slides/Slide_Intro';
import Slide2 from './slides/Slide_Problem';
import Slide3 from './slides/Slide_Solution';
import Slide4 from './slides/Slide_Competition';
import Slide5 from './slides/Slide_Traction'; 
import Slide6 from './slides/Slide_Milestones';
import Slide7 from './slides/Slide_Vision';

// Update the array order
const SLIDES = [
  Slide1,
  Slide2,
  Slide3,
  Slide4,
  Slide5, 
  Slide6,
  Slide7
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

  const CurrentSlideComponent = SLIDES[currentIndex];

  return (
    <div className="deck-wrapper">
      <CurrentSlideComponent 
        slideNum={currentIndex + 1} 
        totalSlides={SLIDES.length} 
      />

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