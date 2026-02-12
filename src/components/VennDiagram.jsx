import React from 'react';

export default function VennDiagram() {
  return (
    <div className="venn-wrapper">
      
      {/* Circle 1: Top Left */}
      <div className="venn-circle circle-1">
        <div className="venn-label">
          aigs.ca
        </div>
      </div>

      {/* Circle 2: Top Right */}
      <div className="venn-circle circle-2">
        <div className="venn-label">
          code-blossom.com
        </div>
      </div>

      {/* Circle 3: Bottom */}
      <div className="venn-circle circle-3">
        <div className="venn-label">
          hasgeek india
        </div>
      </div>

      {/* Center Intersection Label (Optional - The Result) */}
      <div className="center-intersection">
        <span className="bit-logo">BitSavvy</span>
      </div>

      <style>{`
        .venn-wrapper {
          position: relative;
          width: 380px;
          height: 360px;
          margin: 2rem auto;
          /* Center the content */
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .venn-circle {
          position: absolute;
          width: 200px;
          height: 200px;
          border-radius: 50%;
          display: flex;
          justify-content: center;
          align-items: center;
          text-align: center;
          backdrop-filter: blur(4px);
          transition: all 0.5s ease;
          
          /* Blending for the "overlap" effect */
          mix-blend-mode: screen; 
        }

        .venn-label {
          font-weight: 700;
          font-size: 1rem;
          color: #fff;
          text-shadow: 0 2px 4px rgba(0,0,0,0.8);
          z-index: 10;
          pointer-events: none;
        }

        /* --- Circle 1: IGS (Blue/Cyan) --- */
        .circle-1 {
          top: 0;
          left: 20px;
          background: rgba(59, 130, 246, 0.15); /* Blue tint */
          border: 2px solid #3b82f6;
          box-shadow: 0 0 30px rgba(59, 130, 246, 0.2);
        }

        /* --- Circle 2: CodeBlossom (Pink/Purple) --- */
        .circle-2 {
          top: 0;
          right: 20px;
          background: rgba(236, 72, 153, 0.15); /* Pink tint */
          border: 2px solid #ec4899;
          box-shadow: 0 0 30px rgba(236, 72, 153, 0.2);
        }

        /* --- Circle 3: HasGeek (Green/Teal) --- */
        .circle-3 {
          bottom: 0;
          left: 50%;
          transform: translateX(-50%);
          background: rgba(34, 197, 94, 0.15); /* Green tint */
          border: 2px solid #22c55e;
          box-shadow: 0 0 30px rgba(34, 197, 94, 0.2);
        }

        /* --- Center Label --- */
        .center-intersection {
          position: absolute;
          top: 45%;
          left: 50%;
          transform: translate(-50%, -50%);
          z-index: 20;
          text-align: center;
        }

        .bit-logo {
          font-size: 0.9rem;
          font-weight: 800;
          letter-spacing: 1px;
          color: #fff;
          text-transform: uppercase;
          background: rgba(0,0,0,0.6);
          padding: 4px 8px;
          border-radius: 4px;
          border: 1px solid rgba(255,255,255,0.3);
        }

        /* Hover Effects */
        .venn-wrapper:hover .venn-circle {
          opacity: 0.4;
        }
        .venn-wrapper .venn-circle:hover {
          opacity: 1;
          transform: scale(1.05);
          z-index: 15;
        }
        /* Fix for the bottom circle transform on hover */
        .venn-wrapper .circle-3:hover {
          transform: translateX(-50%) scale(1.05);
        }

        @media (max-width: 600px) {
          .venn-wrapper {
            transform: scale(0.7);
          }
        }
      `}</style>
    </div>
  );
}