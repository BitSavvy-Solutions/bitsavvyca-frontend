import { Link } from 'react-router-dom';
import Logo from './Logo'; 
import DigitalGlobe from './DigitalGlobe'; // Import the new component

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

      {/* The Rotating Digital Globe */}
      <DigitalGlobe />
      {/* Updated Subtitle */}
      <p className="hero-subtitle" style={{ maxWidth: '600px', marginInline: 'auto', lineHeight: '1.6' }}>
        A global network of individuals building a human-centric digital ecosystem.
      </p>


      
      <div className="button-group" style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>


        <a href="https://github.com/orgs/BitSavvy-Solutions" target="_blank" rel="noreferrer">
          <button>Plug In</button>
        </a>

        <Link to="/pitch">
          <button className="primary-btn">Our Pitch to Global Community</button>
        </Link>
      </div>
    </div>
  );
}
