import React from 'react';

export default function DigitalGlobe() {
  return (
    <div className="globe-wrapper">
      <div className="globe">
        {/* The Shadow Overlay creates the 3D sphere depth */}
        <div className="globe-shadow"></div>
      </div>
      
      <div className="globe-content">
        <div className="number">40+</div>
        <div className="label">Earthlings Plugged In</div>
      </div>

      <style>{`
        .globe-wrapper {
          position: relative;
          width: 220px;
          height: 220px;
          margin: 2rem auto;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .globe {
          width: 100%;
          height: 100%;
          border-radius: 50%;
          position: relative;
          overflow: hidden;
          
          /* 1. The Map Texture */
          /* We use a standard equirectangular projection map */
          background-image: url('https://upload.wikimedia.org/wikipedia/commons/thumb/2/23/Blue_Marble_2002.png/1024px-Blue_Marble_2002.png');
          background-size: auto 100%; /* Fit height, repeat width */
          background-repeat: repeat-x;
          
          /* 2. The Animation */
          animation: rotateEarth 25s linear infinite;
          
          /* 3. The "Digital" Look Filters */
          /* Grayscale to remove color, High contrast for tech look, Blue tint via opacity */
          filter: grayscale(100%) contrast(1.2) brightness(0.8);
          
          /* Optional: Blue border glow */
          box-shadow: 0 0 25px rgba(59, 130, 246, 0.15);
          border: 1px solid rgba(59, 130, 246, 0.3);
        }

        .globe-shadow {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          border-radius: 50%;
          /* This inset shadow creates the spherical 3D illusion */
          box-shadow: inset 20px 0 60px 10px rgba(0,0,0,0.9);
          z-index: 2;
        }

        .globe-content {
          position: absolute;
          z-index: 10;
          text-align: center;
          /* Slight background to ensure text readability over continents */
          background: radial-gradient(closest-side, rgba(0,0,0,0.6), transparent);
          padding: 20px;
        }

        .number {
          font-size: 2.2rem;
          font-weight: 700;
          color: #fff;
          line-height: 1;
          text-shadow: 0 2px 4px rgba(0,0,0,0.5);
        }

        .label {
          font-size: 0.8rem;
          color: #ccc;
          text-transform: uppercase;
          letter-spacing: 1.5px;
          margin-top: 5px;
          font-weight: 500;
        }

        @keyframes rotateEarth {
          0% { background-position-x: 0; }
          100% { background-position-x: -440px; } /* Adjust based on aspect ratio (2:1) */
        }
      `}</style>
    </div>
  );
}