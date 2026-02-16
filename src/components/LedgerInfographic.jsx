import React from 'react';

export default function WorkLedgerGraphic() {
  return (
    <div className="ledger-wrapper">
      
      {/* The Revenue Flow Indicator */}
      <div className="revenue-stream">
        <div className="revenue-label">
          <span className="plus">+</span> Revenue Inflow
        </div>
        <div className="revenue-arrow"></div>
      </div>

      {/* The Block Chain Container */}
      <div className="block-chain">
        
        {/* BLOCK 3: FUTURE */}
        <div className="block unpaid future">
          <div className="block-header">
            <span className="task-id">#1042</span>
            <span className="badge">PENDING</span>
          </div>
          <div className="block-body">
            <div className="task-name">Marketing Strategy</div>
            <div className="math">4h @ $50/h</div>
            <div className="total">$200.00</div>
          </div>
          <div className="block-footer user-owned">
            Owner: <strong>Builder Bar</strong>
          </div>
        </div>

        {/* BLOCK 2: CURRENT */}
        <div className="block unpaid current">
          <div className="glow-effect"></div>
          <div className="block-header">
            <span className="task-id">#1041</span>
            <span className="badge active">OPEN</span>
          </div>
          <div className="block-body">
            <div className="task-name">API Integration</div>
            <div className="math">2h @ $100/h</div>
            <div className="total highlight-text">$200.00</div>
          </div>
          <div className="block-footer user-owned">
            Owner: <strong>Builder Foo</strong>
          </div>
        </div>

        {/* BLOCK 1: PAST */}
        <div className="block paid">
          <div className="block-header">
            <span className="task-id">#1040</span>
            <span className="badge paid-badge">PAID</span>
          </div>
          <div className="block-body">
            <div className="task-name">DB Schema</div>
            <div className="math">3h @ $80/h</div>
            <div className="total">$240.00</div>
          </div>
          <div className="block-footer protocol-owned">
            Owner: <strong>BitSavvy IP</strong>
          </div>
        </div>

      </div>

      <style>{`
        .ledger-wrapper {
          margin-top: 1rem;
          padding: 1.5rem;
          background: rgba(0,0,0,0.3);
          border: 1px solid #333;
          border-radius: 12px;
          position: relative;
          overflow: hidden;
          width: 100%;
          box-sizing: border-box;
        }

        .revenue-stream {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          margin-bottom: 1rem;
          color: #4ade80;
          font-family: monospace;
          font-size: 0.9rem;
        }
        
        .revenue-arrow {
          height: 2px;
          width: 100px;
          background: linear-gradient(90deg, transparent, #4ade80);
          margin-left: 10px;
          position: relative;
        }
        .revenue-arrow::after {
          content: '►';
          position: absolute;
          right: -6px;
          top: -7px;
          font-size: 12px;
        }

        .block-chain {
          display: flex;
          gap: 1rem;
          justify-content: center;
          align-items: center;
        }

        .block {
          width: 140px;
          background: #1a1a1a;
          border-radius: 8px;
          padding: 10px;
          font-family: monospace;
          display: flex;
          flex-direction: column;
          gap: 8px;
          position: relative;
          transition: all 0.3s ease;
        }

        .block-header {
          display: flex;
          justify-content: space-between;
          font-size: 0.7rem;
          color: #666;
          border-bottom: 1px solid rgba(255,255,255,0.1);
          padding-bottom: 5px;
        }

        .block-body {
          text-align: center;
          padding: 5px 0;
        }

        .task-name {
          font-size: 0.8rem;
          color: #fff;
          margin-bottom: 4px;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .math {
          font-size: 0.7rem;
          color: #888;
        }

        .total {
          font-size: 1rem;
          font-weight: bold;
          margin-top: 4px;
        }

        .block-footer {
          font-size: 0.65rem;
          text-align: center;
          padding-top: 5px;
          border-top: 1px solid rgba(255,255,255,0.1);
        }

        /* --- STATE STYLES --- */
        .block.unpaid {
          border: 1px solid #3b82f6;
          box-shadow: 0 0 15px rgba(59, 130, 246, 0.1);
        }
        .block.unpaid .total { color: #3b82f6; }

        .block.unpaid.current {
          transform: scale(1.1);
          border-color: #a855f7;
          z-index: 2;
          background: #222;
        }
        .block.unpaid.current .total { color: #a855f7; }

        .user-owned { color: #ccc; }
        .user-owned strong { color: #fff; }

        .block.paid {
          border: 1px solid #444;
          background: #111;
          opacity: 0.8;
          filter: grayscale(100%);
        }
        .block.paid .total {
          color: #666;
          text-decoration: line-through;
        }
        .protocol-owned { color: #666; }
        
        .paid-badge {
          background: #333;
          color: #888;
          padding: 1px 4px;
          border-radius: 3px;
        }
        .badge.active {
          background: rgba(168, 85, 247, 0.2);
          color: #a855f7;
          padding: 1px 4px;
          border-radius: 3px;
        }

        /* --- MOBILE FIX --- */
        @media (max-width: 600px) {
          .block-chain {
            flex-direction: column; /* Stack vertically */
            width: 100%;
          }
          .block {
            width: 100%; /* Full width */
            margin-bottom: 10px;
          }
          .block.unpaid.current {
            transform: scale(1); /* Remove scale effect on mobile to fit */
            border-width: 2px;
          }
          .revenue-stream {
            justify-content: center;
          }
        }

      `}</style>
    </div>
  );
}