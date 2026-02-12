import SlideLayout from '../SlideLayout';

export default function Slide_Traction(props) {
  return (
    <SlideLayout title="Current State & Traction" subtitle="Validating the Economy" {...props}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        
        {/* Top Row: Key Metrics */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: '1fr 1fr 1fr', 
          gap: '1rem',
          textAlign: 'center' 
        }}>
          <div style={{ background: 'rgba(255,255,255,0.05)', padding: '1rem', borderRadius: '8px' }}>
            <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#3b82f6' }}>$13,280</div>
            <div style={{ fontSize: '0.9rem', color: '#888' }}>Revenue Generated  
(Custom Dev Projects)</div>
          </div>
          <div style={{ background: 'rgba(255,255,255,0.05)', padding: '1rem', borderRadius: '8px' }}>
            <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#3b82f6' }}>195M+</div>
            <div style={{ fontSize: '0.9rem', color: '#888' }}>Tokens Processed  
(OpenRouter & Replicate)</div>
          </div>
          <div style={{ background: 'rgba(255,255,255,0.05)', padding: '1rem', borderRadius: '8px' }}>
            <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#3b82f6' }}>47</div>
            <div style={{ fontSize: '0.9rem', color: '#888' }}>Active Builders  
(Community Members)</div>
          </div>
        </div>

        {/* Bottom Row: Revenue Model & Status */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
          
          {/* Left: Revenue Streams */}
          <div>
            <h4 style={{ borderBottom: '1px solid #333', paddingBottom: '0.5rem', marginBottom: '1rem' }}>Revenue Sources</h4>
            <ul className="bullet-list" style={{ fontSize: '0.95rem' }}>
              <li>
                <strong>1. Custom Development (Active):</strong>
                Providing advanced AI infrastructure to social enterprises.
              </li>
              <li>
                <strong>2. Platform Usage (Beta):</strong>
                <span style={{ color: '#ccc' }}>Cost-Plus Model.</span> We charge a markup on compute/tokens. This margin covers operations and developer royalties.
              </li>
              <li>
                <strong>3. Sub-Licensing (Planned):</strong>
                Licensing our agentic infrastructure (GPL v3) to enterprise clients.
              </li>
            </ul>
          </div>

          {/* Right: Usage Details */}
          <div>
            <h4 style={{ borderBottom: '1px solid #333', paddingBottom: '0.5rem', marginBottom: '1rem' }}>Platform Activity</h4>
            <div style={{ fontSize: '0.95rem', color: '#ccc', lineHeight: '1.6' }}>
              <p>
                We are currently in <span className="highlight">Open Beta</span>. 
              </p>
              <p style={{ marginTop: '10px' }}>
                Our infrastructure is already processing heavy loads, handling over <strong>8,000+ complex requests</strong> across multiple models (Gemini, Claude, Llama) without vendor lock-in.
              </p>
            </div>
          </div>

        </div>
      </div>
    </SlideLayout>
  );
}