import { Routes, Route } from 'react-router-dom';
import LandingPage from './components/LandingPage';
import PitchDeck from './components/PitchDeck';
import './App.css';

function App() {
  return (
    <Routes>
      {/* The Home Page */}
      <Route path="/" element={<LandingPage />} />
      
      {/* The Pitch Deck */}
      <Route path="/pitch" element={<PitchDeck />} />
      
      {/* Future pages can go here easily:
      <Route path="/about" element={<About />} /> 
      */}
    </Routes>
  );
}

export default App;