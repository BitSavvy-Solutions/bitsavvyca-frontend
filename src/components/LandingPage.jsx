import { Link } from 'react-router-dom';
import Logo from './Logo'; 

export default function LandingPage() {
  return (
    <div className="landing-container">
      <div style={{ marginBottom: '20px' }}>
        <Logo size="large" />
      </div>
      
      {/* Smaller introductory text */}
      <span style={{ fontSize: '1.5rem', color: '#888', fontWeight: '300', display: 'block' }}>
        Welcome to
      </span>

      {/* Main Title */}
      <h1 className="hero-title" style={{ marginTop: '0.2rem', lineHeight: '1.1' }}>
        BitSavvy Community Space
      </h1>

      {/* Updated Subtitle: Swapped "Community" for "Global Network" to avoid repetition */}
      <p className="hero-subtitle" style={{ maxWidth: '600px', marginInline: 'auto', lineHeight: '1.6' }}>
        A global network of individuals building human-centric digital ecosystem.
      </p>
      
      <div className="button-group" style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
        <Link to="/pitch">
          <button className="primary-btn">View Our Pitch</button>
        </Link>

        <a href="https://github.com/bitsavvy" target="_blank" rel="noreferrer">
          <button>Join Us</button>
        </a>
      </div>
    </div>
  );
}