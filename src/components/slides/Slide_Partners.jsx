import SlideLayout from '../SlideLayout';
import VennDiagram from '../VennDiagram';

export default function Slide_Partners(props) {
  return (
    <SlideLayout title="The Ecosystem" subtitle="Crowdsourcing Our Core" {...props}>
      <div style={{ 
        display: 'flex', 
        flexDirection: 'column', 
        alignItems: 'center', 
        justifyContent: 'flex-start',
        height: '100%',
        gap: '1rem'
      }}>
        
        {/* 1. The Visual Anchor */}
        <VennDiagram />

        {/* 2. The Data Grid */}
        <div className="partners-grid">
          
          {/* AIGS - Now a Link */}
          <a 
            href="https://aigs.ca" 
            target="_blank" 
            rel="noreferrer" 
            className="partner-card blue"
          >
            <div className="card-header">
              <h3>AIGS Canada</h3>
              <span className="metric">1,000+</span>
            </div>
            <div className="card-role">
              Crowdsourcing   
<strong>ETHICS</strong>
            </div>
            <p className="card-desc">
              A non-partisan community ensuring safe AI outcomes.
            </p>
          </a>

          {/* HasGeek - Now a Link */}
          <a 
            href="https://hasgeek.com" 
            target="_blank" 
            rel="noreferrer" 
            className="partner-card green"
          >
            <div className="card-header">
              <h3>HasGeek</h3>
              <span className="metric">1,000+</span>
            </div>
            <div className="card-role">
              Crowdsourcing   
<strong>TECHNOLOGY</strong>
            </div>
            <p className="card-desc">
              Deep technical discussions and open source infrastructure.
            </p>
          </a>

          {/* CodeBlossom - Now a Link */}
          <a 
            href="https://code-blossom.com" 
            target="_blank" 
            rel="noreferrer" 
            className="partner-card pink"
          >
            <div className="card-header">
              <h3>CodeBlossom</h3>
              <span className="metric">100+</span>
            </div>
            <div className="card-role">
              Crowdsourcing   
<strong>HUMANITY</strong>
            </div>
            <p className="card-desc">
              Women techies & mentors.   

              <span className="highlight-stat">50%+ of BitSavvy team are Alumni.</span>
            </p>
          </a>

        </div>

      </div>

      <style>{`
        .partners-grid {
          display: grid;
          grid-template-columns: 1fr 1fr 1fr;
          gap: 1rem;
          width: 100%;
          margin-top: 10px;
        }

        .partner-card {
          background: rgba(255,255,255,0.03);
          border: 1px solid #333;
          border-radius: 12px;
          padding: 1rem;
          text-align: left;
          transition: transform 0.2s, background 0.2s;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          
          /* Link Styles Reset */
          text-decoration: none;
          color: inherit;
          cursor: pointer;
        }

        .partner-card:hover {
          transform: translateY(-5px);
          background: rgba(255,255,255,0.08);
          border-color: #555;
        }

        /* Color Themes */
        .partner-card.blue { border-top: 3px solid #3b82f6; }
        .partner-card.blue .metric { color: #3b82f6; }
        
        .partner-card.green { border-top: 3px solid #22c55e; }
        .partner-card.green .metric { color: #22c55e; }

        .partner-card.pink { border-top: 3px solid #ec4899; }
        .partner-card.pink .metric { color: #ec4899; }

        .card-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 0.5rem;
        }

        .card-header h3 {
          font-size: 0.9rem;
          color: #fff;
          margin: 0;
          text-decoration: underline;
          text-decoration-color: transparent;
          transition: text-decoration-color 0.3s;
        }
        
        /* Underline title on hover to indicate clickability */
        .partner-card:hover .card-header h3 {
          text-decoration-color: inherit; 
        }

        .metric {
          font-size: 1.1rem;
          font-weight: 800;
          font-family: monospace;
        }

        .card-role {
          font-size: 0.8rem;
          color: #888;
          text-transform: uppercase;
          letter-spacing: 1px;
          margin-bottom: 0.5rem;
          line-height: 1.4;
        }

        .card-role strong {
          color: #fff;
          font-size: 1rem;
        }

        .card-desc {
          font-size: 0.8rem;
          color: #999;
          margin: 0;
          line-height: 1.4;
        }

        .highlight-stat {
          display: block;
          margin-top: 6px;
          color: #ededed;
          font-weight: 600;
          border-left: 2px solid #ec4899;
          padding-left: 8px;
        }

        @media (max-width: 768px) {
          .partners-grid {
            grid-template-columns: 1fr; /* Stack on mobile */
          }
          .partner-card {
            flex-direction: row; /* Horizontal cards on mobile */
            align-items: center;
            gap: 1rem;
          }
          .card-header {
            flex-direction: column;
            align-items: flex-start;
            min-width: 80px;
          }
          .card-role {
            display: none; /* Hide role label on very small screens if needed */
          }
        }
      `}</style>
    </SlideLayout>
  );
}