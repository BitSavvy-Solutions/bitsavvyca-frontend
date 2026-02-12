import SlideLayout from '../SlideLayout';

export default function Slide3_Solution(props) {
  return (
    <SlideLayout title="The Solution" subtitle="The Ledger for Work" {...props}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginTop: '1rem' }}>
        
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
          <div style={{ background: '#333', color: '#fff', width: '30px', height: '30px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>1</div>
          <div>
            <strong style={{ color: '#fff' }}>The Work Ledger</strong>
            <p style={{ margin: '0.2rem 0 0 0', fontSize: '0.95rem' }}>
              We track the cost of every contribution as a block on the ledger.
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
          <div style={{ background: '#333', color: '#fff', width: '30px', height: '30px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>2</div>
          <div>
            <strong style={{ color: '#fff' }}>Revenue Flow</strong>
            <p style={{ margin: '0.2rem 0 0 0', fontSize: '0.95rem' }}>
              Once the ecosystem generates revenue, it flows directly to the contributors.
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
          <div style={{ background: '#333', color: '#fff', width: '30px', height: '30px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>3</div>
          <div>
            <strong style={{ color: '#fff' }}>Data Sovereignty</strong>
            <p style={{ margin: '0.2rem 0 0 0', fontSize: '0.95rem' }}>
              Open source infrastructure ensures users know exactly how their data is used.
            </p>
          </div>
        </div>

      </div>
    </SlideLayout>
  );
}