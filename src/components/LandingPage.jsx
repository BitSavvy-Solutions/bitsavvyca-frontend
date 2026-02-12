import { Link } from 'react-router-dom';
import Logo from './Logo'; // Import the component

export default function LandingPage() {
  return (
    <div className="landing-container">
      {/* Use the Logo Component here */}
      <div style={{ marginBottom: '20px' }}>
        <Logo size="large" />
      </div>
      
      <h1 className="hero-title">BitSavvy Solutions</h1>
      <p className="hero-subtitle">The Community Builders.</p>
      
      <div className="button-group" style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
        <a href="https://github.com/bitsavvy" target="_blank" rel="noreferrer">
          <button>Join Community</button>
        </a>
        
        <Link to="/pitch">
          <button className="primary-btn">View Pitch Deck</button>
        </Link>
      </div>
    </div>
  );
}