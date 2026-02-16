import { Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './components/LandingPage';
import PitchDeck from './components/PitchDeck';
import './App.css';

function App() {
  return (
    <Routes>
      {/* The Home Page */}
      <Route path="/" element={<LandingPage />} />
      
      {/* 
         The Pitch Deck 
         We use "/*" so it matches /pitch, /pitch/intro, /pitch/vision, etc.
      */}
      <Route path="/pitch/*" element={<PitchDeck />} />
    </Routes>
  );
}

export default App;