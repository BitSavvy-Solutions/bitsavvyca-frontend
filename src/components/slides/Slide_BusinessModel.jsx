import SlideLayout from '../SlideLayout';

export default function Slide_BusinessModel(props) {
  return (
    <SlideLayout title="The Engine" subtitle="Revenue Sources & Distribution" {...props}>
      <div className="funnel-container">
        
        {/* --- LEVEL 1: THE 4 INPUTS (2x2 GRID) --- */}
        <div className="inputs-grid">
          
          {/* 1. Custom Dev (Active) */}
          <div className="input-card active">
            <div className="card-top">
              <span className="card-title">Custom Dev</span>
              <span className="badge green">ACTIVE</span>
            </div>
            <div className="card-metric">AI and Web Solutions</div>
            <div className="card-desc">
              50% Margin flows to funnel.
            </div>
          </div>

          {/* 2. Platform Usage (Beta) */}
          <div className="input-card beta">
            <div className="card-top">
              <span className="card-title">Platform Usage</span>
              <span className="badge yellow">BETA</span>
            </div>
            <div className="card-metric">Cost-Plus</div>
            <div className="card-desc">
              100% Margin flows to funnel.
            </div>
          </div>

          {/* 3. Sub-Licensing (Planned) */}
          <div className="input-card planned">
            <div className="card-top">
              <span className="card-title">Sub-Licensing</span>
              <span className="badge gray">PLANNED</span>
            </div>
            <div className="card-metric">Enterprise</div>
            <div className="card-desc">
              Licensing agentic infra.
            </div>
          </div>

          {/* 4. Asset Sales (Planned) */}
          <div className="input-card planned">
            <div className="card-top">
              <span className="card-title">Asset Sales</span>
              <span className="badge gray">PLANNED</span>
            </div>
            <div className="card-metric">Digital Goods</div>
            <div className="card-desc">
              Avatars & Privacy Masks.
            </div>
          </div>

        </div>

        {/* --- LEVEL 2: THE FUNNEL NECK --- */}
        <div className="funnel-neck">
          <div className="funnel-lines">
            {/* Visual lines connecting grid to center */}
            <div className="line-left"></div>
            <div className="line-center"></div>
            <div className="line-right"></div>
          </div>
          <div className="funnel-label">
            ▼ BitSavvy Treasury ▼
          </div>
        </div>

        {/* --- LEVEL 3: THE PAYOUT (MONEY OUT) --- */}
        <div className="payout-box">
          <div className="payout-header">COMMUNITY PAYOUTS</div>
          <div className="payout-amount">$2,000+</div>
          <div className="payout-sub">
            Paid to contributors worldwide.
          </div>
          <div className="payout-note">
            Revenue buys back <strong>Karma Blocks</strong>.
          </div>
        </div>

      </div>

      <style>{`
        .funnel-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          height: 100%;
          justify-content: center;
          gap: 1rem;
        }

        /* --- GRID LAYOUT FOR INPUTS --- */
        .inputs-grid {
          display: grid;
          grid-template-columns: 1fr 1fr; /* 2 Columns */
          gap: 1rem;
          width: 100%;
          max-width: 700px;
        }

        .input-card {
          background: #161616;
          border: 1px solid #333;
          border-radius: 10px;
          padding: 1rem;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          transition: transform 0.2s;
        }

        .input-card:hover {
          transform: translateY(-2px);
          border-color: #555;
        }

        /* Status Styles */
        .input-card.active { border-color: rgba(34, 197, 94, 0.5); background: rgba(34, 197, 94, 0.05); }
        .input-card.beta { border-color: rgba(234, 179, 8, 0.5); background: rgba(234, 179, 8, 0.05); }
        .input-card.planned { border-color: #333; opacity: 0.8; }

        .card-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 5px;
        }

        .card-title {
          font-size: 0.9rem;
          font-weight: 600;
          color: #fff;
        }

        .badge {
          font-size: 0.6rem;
          padding: 2px 6px;
          border-radius: 4px;
          font-weight: bold;
          letter-spacing: 0.5px;
        }
        .badge.green { background: rgba(34, 197, 94, 0.2); color: #4ade80; }
        .badge.yellow { background: rgba(234, 179, 8, 0.2); color: #facc15; }
        .badge.gray { background: rgba(255, 255, 255, 0.1); color: #aaa; }

        .card-metric {
          font-size: 1.2rem;
          font-weight: 700;
          color: #ededed;
          margin-bottom: 2px;
        }

        .card-desc {
          font-size: 0.75rem;
          color: #888;
          line-height: 1.3;
        }

        /* --- FUNNEL VISUALS --- */
        .funnel-neck {
          display: flex;
          flex-direction: column;
          align-items: center;
          width: 100%;
          position: relative;
        }

        .funnel-lines {
          display: flex;
          justify-content: center;
          width: 60%;
          height: 15px;
          margin-bottom: 5px;
          position: relative;
        }
        
        /* The converging lines effect */
        .line-left {
          flex: 1;
          border-bottom: 2px solid #444;
          border-right: 2px solid #444;
          transform: skewY(10deg);
          margin-right: 5px;
        }
        .line-right {
          flex: 1;
          border-bottom: 2px solid #444;
          border-left: 2px solid #444;
          transform: skewY(-10deg);
          margin-left: 5px;
        }
        .line-center {
          width: 2px;
          background: #444;
          height: 100%;
        }

        .funnel-label {
          background: #222;
          color: #888;
          font-size: 0.7rem;
          padding: 4px 16px;
          border-radius: 12px;
          border: 1px solid #444;
          z-index: 2;
        }

        /* --- PAYOUT BOX --- */
        .payout-box {
          background: linear-gradient(180deg, rgba(59, 130, 246, 0.15) 0%, rgba(13,13,13,1) 100%);
          border: 2px solid #3b82f6;
          border-radius: 16px;
          padding: 1rem 2rem;
          text-align: center;
          box-shadow: 0 0 40px rgba(59, 130, 246, 0.2);
          width: 100%;
          max-width: 400px;
          animation: pulse 3s infinite ease-in-out;
        }

        .payout-header {
          font-size: 0.75rem;
          letter-spacing: 2px;
          color: #3b82f6;
          font-weight: 700;
          margin-bottom: 0.5rem;
        }

        .payout-amount {
          font-size: 3rem;
          font-weight: 800;
          color: #fff;
          line-height: 1;
          margin-bottom: 0.5rem;
          text-shadow: 0 0 15px rgba(59, 130, 246, 0.6);
        }

        .payout-sub {
          font-size: 0.9rem;
          color: #ededed;
          margin-bottom: 0.5rem;
        }

        .payout-note {
          font-size: 0.75rem;
          color: #777;
          border-top: 1px solid rgba(59, 130, 246, 0.3);
          padding-top: 8px;
        }

        @keyframes pulse {
          0% { box-shadow: 0 0 20px rgba(59, 130, 246, 0.1); }
          50% { box-shadow: 0 0 50px rgba(59, 130, 246, 0.3); }
          100% { box-shadow: 0 0 20px rgba(59, 130, 246, 0.1); }
        }

        /* --- MOBILE --- */
        @media (max-width: 600px) {
          .inputs-grid {
            grid-template-columns: 1fr; /* Stack vertically on mobile */
            gap: 0.8rem;
          }
          .funnel-lines { display: none; } /* Hide lines on mobile to save space */
          .payout-amount { font-size: 2.5rem; }
        }
      `}</style>
    </SlideLayout>
  );
}