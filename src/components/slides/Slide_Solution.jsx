import SlideLayout from '../SlideLayout';
import WorkLedgerGraphic from '../LedgerInfographic.jsx';

export default function Slide3_Solution(props) {
  return (
    <SlideLayout title="The Solution" subtitle="The Ledger for Work" {...props}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', marginTop: '1rem' }}>
        
        {/* TOP: The Graphic */}
        <div style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <WorkLedgerGraphic />
          <p style={{ fontSize: '0.8rem', color: '#666', marginTop: '1rem', fontStyle: 'italic' }}>
            *Visualizing the ecosystem: Work is tracked, Usage pays for it.
          </p>
        </div>

        {/* BOTTOM: The 3 Core Pillars */}
        {/* ADDED className="responsive-grid" */}
        <div className="responsive-grid" style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(3, 1fr)', 
          gap: '2rem',
          textAlign: 'left'
        }}>
          
          {/* Point 1: The Context (Platform) */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
              <div style={{ 
                background: '#333', color: '#fff', width: '28px', height: '28px', 
                borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', 
                fontWeight: 'bold', fontSize: '0.8rem', flexShrink: 0 
              }}>1</div>
              <h3 style={{ margin: 0, fontSize: '1.1rem', color: 'white' }}>Open Platform</h3>
            </div>
            <p style={{ margin: 0, color: '#ccc', fontSize: '0.9rem', lineHeight: '1.5' }}>
              We provide the <strong>open source infrastructure</strong> and community to incubate, host, and discover intelligent applications.
            </p>
          </div>

          {/* Point 2: The Mechanism (Ledger) */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
              <div style={{ 
                background: '#333', color: '#fff', width: '28px', height: '28px', 
                borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', 
                fontWeight: 'bold', fontSize: '0.8rem', flexShrink: 0 
              }}>2</div>
              <h3 style={{ margin: 0, fontSize: '1.1rem', color: 'white' }}>The Work Ledger</h3>
            </div>
            <p style={{ margin: 0, color: '#ccc', fontSize: '0.9rem', lineHeight: '1.5' }}>
              We track the cost of every contribution (code, design, ops) as a <strong>block on the ledger</strong>, creating a transparent history of value.
            </p>
          </div>

          {/* Point 3: The Result (Revenue) */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
              <div style={{ 
                background: '#333', color: '#fff', width: '28px', height: '28px', 
                borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', 
                fontWeight: 'bold', fontSize: '0.8rem', flexShrink: 0 
              }}>3</div>
              <h3 style={{ margin: 0, fontSize: '1.1rem', color: 'white' }}>Revenue Flow</h3>
            </div>
            <p style={{ margin: 0, color: '#ccc', fontSize: '0.9rem', lineHeight: '1.5' }}>
              App usage is charged on a <strong>cost-plus basis</strong>. That revenue is automatically redirected to the contributors defined in the ledger.
            </p>
          </div>

        </div>

      </div>
    </SlideLayout>
  );
}