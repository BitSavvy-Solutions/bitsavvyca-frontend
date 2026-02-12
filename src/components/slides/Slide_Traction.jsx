import SlideLayout from '../SlideLayout';

export default function Slide_Traction(props) {
  return (
    <SlideLayout title="Traction" subtitle="Validating the Economy" {...props}>
      <div style={{ 
        display: 'flex', 
        flexDirection: 'column', 
        justifyContent: 'center', 
        height: '100%', 
        gap: '2rem' 
      }}>
        
        {/* Key Metrics Container */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: '1fr 1fr 1fr', 
          gap: '1.5rem',
          textAlign: 'center',
          marginTop: '-2rem' // Visual optical alignment
        }}>
          
          {/* Metric 1 */}
          <div style={{ 
            background: 'rgba(255,255,255,0.05)', 
            padding: '2rem 1rem', 
            borderRadius: '12px',
            border: '1px solid #333'
          }}>
            <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#3b82f6', marginBottom: '0.5rem' }}>
              $13,280
            </div>
            <div style={{ fontSize: '1rem', color: '#ccc', fontWeight: '600' }}>Revenue Generated</div>
            <div style={{ fontSize: '0.8rem', color: '#666', marginTop: '5px' }}>(Custom Dev Projects)</div>
          </div>

          {/* Metric 2 */}
          <div style={{ 
            background: 'rgba(255,255,255,0.05)', 
            padding: '2rem 1rem', 
            borderRadius: '12px',
            border: '1px solid #333'
          }}>
            <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#3b82f6', marginBottom: '0.5rem' }}>
              195M+
            </div>
            <div style={{ fontSize: '1rem', color: '#ccc', fontWeight: '600' }}>Tokens Processed</div>
            <div style={{ fontSize: '0.8rem', color: '#666', marginTop: '5px' }}>(OpenRouter & Replicate)</div>
          </div>

          {/* Metric 3 */}
          <div style={{ 
            background: 'rgba(255,255,255,0.05)', 
            padding: '2rem 1rem', 
            borderRadius: '12px',
            border: '1px solid #333'
          }}>
            <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#3b82f6', marginBottom: '0.5rem' }}>
              47
            </div>
            <div style={{ fontSize: '1rem', color: '#ccc', fontWeight: '600' }}>Active Builders</div>
            <div style={{ fontSize: '0.8rem', color: '#666', marginTop: '5px' }}>(Community Members)</div>
          </div>

        </div>
      </div>
    </SlideLayout>
  );
}