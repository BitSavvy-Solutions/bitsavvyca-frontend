import React from 'react';

export default function VennDiagram() {
  return (
    <div className="venn-wrapper">
      
      {/* Circle 2: Top - CodeBlossom */}
      <div className="venn-circle circle-2">
        <div className="venn-label">
          Code  
Blossom
        </div>
      </div>

      {/* Circle 3: Bottom - HasGeek */}
      <div className="venn-circle circle-3">
        <div className="venn-label">
          HasGeek  
India
        </div>
      </div>

      {/* Center Intersection Label */}
      <div className="center-intersection">
        <span className="bit-logo">BitSavvy</span>
      </div>

      <style>{`
        .venn-wrapper {
          position: relative;
          width: 240px;  /* Narrower */
          height: 340px; /* Taller for vertical stacking */
          margin: 1rem auto;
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
          mix-blend-mode: screen; 
        }

        .venn-label {
          font-weight: 700;
          font-size: 1.1rem;
          line-height: 1.1;
          color: #fff;
          text-shadow: 0 2px 4px rgba(0,0,0,0.8);
          z-index: 10;
          pointer-events: none;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        /* --- Circle 2: CodeBlossom (Pink) - TOP --- */
        .circle-2 {
          top: 0;
          left: 50%;
          transform: translateX(-50%);
          background: rgba(236, 72, 153, 0.15);
          border: 2px solid #ec4899;
          box-shadow: 0 0 30px rgba(236, 72, 153, 0.2);
        }

        /* --- Circle 3: HasGeek (Green) - BOTTOM --- */
        .circle-3 {
          bottom: 0;
          left: 50%;
          transform: translateX(-50%);
          background: rgba(34, 197, 94, 0.15);
          border: 2px solid #22c55e;
          box-shadow: 0 0 30px rgba(34, 197, 94, 0.2);
        }

        /* --- Center Label --- */
        .center-intersection {
          position: absolute;
          top: 50%;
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
          background: rgba(0,0,0,0.8);
          padding: 6px 10px;
          border-radius: 4px;
          border: 1px solid rgba(255,255,255,0.3);
          box-shadow: 0 4px 10px rgba(0,0,0,0.5);
        }

        /* Hover Effects */
        .venn-wrapper:hover .venn-circle {
          opacity: 0.3;
        }
        .venn-wrapper .venn-circle:hover {
          opacity: 1;
          /* Maintain centering while scaling */
          transform: translateX(-50%) scale(1.05);
          z-index: 15;
        }

        @media (max-width: 600px) {
          .venn-wrapper {
            transform: scale(0.75);
            margin: 0 auto;
          }
        }
      `}</style>
    </div>
  );
}