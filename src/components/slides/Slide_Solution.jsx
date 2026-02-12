import SlideLayout from '../SlideLayout';
import WorkLedgerGraphic from '../LedgerInfographic.jsx';

export default function Slide3_Solution(props) {
  return (
    <SlideLayout title="The Solution" subtitle="The Ledger for Work" {...props}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem', marginTop: '1rem' }}>
        
        {/* TOP: The Graphic */}
        <div style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <WorkLedgerGraphic />
          <p style={{ fontSize: '0.8rem', color: '#666', marginTop: '1rem', fontStyle: 'italic' }}>
            *Ownership transfers automatically upon payment
          </p>
        </div>

        {/* BOTTOM: The Points (Horizontal Grid) */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(3, 1fr)', 
          gap: '2rem',
          textAlign: 'left'
        }}>
          
          {/* Point 1 */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
              <div style={{ 
                background: '#333', color: '#fff', width: '32px', height: '32px', 
                borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', 
                fontWeight: 'bold', flexShrink: 0 
              }}>1</div>
              <h3 style={{ margin: 0, fontSize: '1.1rem', color: 'white' }}>The Work Ledger</h3>
            </div>
            <p style={{ margin: 0, color: '#ccc', fontSize: '0.95rem', lineHeight: '1.5' }}>
              We track the cost of every contribution as a block on the ledger.
            </p>
          </div>

          {/* Point 2 */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
              <div style={{ 
                background: '#333', color: '#fff', width: '32px', height: '32px', 
                borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', 
                fontWeight: 'bold', flexShrink: 0 
              }}>2</div>
              <h3 style={{ margin: 0, fontSize: '1.1rem', color: 'white' }}>Revenue Flow</h3>
            </div>
            <p style={{ margin: 0, color: '#ccc', fontSize: '0.95rem', lineHeight: '1.5' }}>
              Once the ecosystem generates revenue, it flows directly to the contributors.
            </p>
          </div>

          {/* Point 3 */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
              <div style={{ 
                background: '#333', color: '#fff', width: '32px', height: '32px', 
                borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', 
                fontWeight: 'bold', flexShrink: 0 
              }}>3</div>
              <h3 style={{ margin: 0, fontSize: '1.1rem', color: 'white' }}>Data Sovereignty</h3>
            </div>
            <p style={{ margin: 0, color: '#ccc', fontSize: '0.95rem', lineHeight: '1.5' }}>
              Open source infrastructure ensures users know exactly how their data is used.
            </p>
          </div>

        </div>

      </div>
    </SlideLayout>
  );
}