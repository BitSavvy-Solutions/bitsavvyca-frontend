import SlideLayout from '../SlideLayout';

export default function Slide_BusinessModel(props) {
  return (
    <SlideLayout title="Business Model" subtitle="Revenue Streams & Roadmap" {...props}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', height: '100%', justifyContent: 'center' }}>
        
        {/* 1. CUSTOM DEVELOPMENT (The Hero / Active Revenue) */}
        <div style={{ 
          background: 'linear-gradient(90deg, rgba(22,22,22,1) 0%, rgba(30,30,30,1) 100%)', 
          border: '1px solid #3b82f6', 
          borderRadius: '12px', 
          padding: '1.5rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          boxShadow: '0 4px 20px rgba(59, 130, 246, 0.15)'
        }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.5rem' }}>
              <h3 style={{ margin: 0, fontSize: '1.4rem', color: 'white' }}>Custom Development</h3>
              <span style={{ 
                backgroundColor: 'rgba(34, 197, 94, 0.2)', 
                color: '#4ade80', 
                border: '1px solid #22c55e',
                padding: '4px 10px', 
                borderRadius: '20px', 
                fontSize: '0.75rem', 
                fontWeight: 'bold',
                letterSpacing: '1px'
              }}>
                ACTIVE
              </span>
            </div>
            <p style={{ margin: 0, color: '#ccc', fontSize: '0.95rem', maxWidth: '450px' }}>
              Providing advanced AI infrastructure and custom implementations for social enterprises.
            </p>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '2.2rem', fontWeight: '700', color: '#fff' }}>$13,280</div>
            <div style={{ fontSize: '0.85rem', color: '#4ade80', fontWeight: '500' }}>Current Revenue</div>
          </div>
        </div>

        {/* Container for the secondary streams */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>

          {/* 2. PLATFORM USAGE (Beta) */}
          <div style={{ 
            background: '#161616', 
            border: '1px solid #333', 
            borderRadius: '12px', 
            padding: '1.5rem' 
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <h4 style={{ margin: 0, fontSize: '1.1rem' }}>Platform Usage</h4>
              <span style={{ 
                backgroundColor: 'rgba(234, 179, 8, 0.2)', 
                color: '#facc15', 
                border: '1px solid #eab308',
                padding: '2px 8px', 
                borderRadius: '4px', 
                fontSize: '0.7rem', 
                fontWeight: 'bold'
              }}>
                BETA
              </span>
            </div>
            <div style={{ fontSize: '1.2rem', fontWeight: '600', color: '#fff', marginBottom: '0.5rem' }}>
              Cost-Plus Model
            </div>
            <p style={{ fontSize: '0.9rem', color: '#888', margin: 0 }}>
              Charging a markup on compute/tokens. Margin covers operations & royalties.
            </p>
          </div>

          {/* 3. SUB-LICENSING (Planned) */}
          <div style={{ 
            background: '#161616', 
            border: '1px solid #333', 
            borderRadius: '12px', 
            padding: '1.5rem',
            opacity: 0.8 
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <h4 style={{ margin: 0, fontSize: '1.1rem' }}>Sub-Licensing</h4>
              <span style={{ 
                backgroundColor: 'rgba(255, 255, 255, 0.1)', 
                color: '#aaa', 
                border: '1px solid #666',
                padding: '2px 8px', 
                borderRadius: '4px', 
                fontSize: '0.7rem', 
                fontWeight: 'bold'
              }}>
                PLANNED
              </span>
            </div>
            <div style={{ fontSize: '1.2rem', fontWeight: '600', color: '#fff', marginBottom: '0.5rem' }}>
              Enterprise Scale
            </div>
            <p style={{ fontSize: '0.9rem', color: '#888', margin: 0 }}>
              Licensing our agentic infrastructure (GPL v3) to large enterprise clients.
            </p>
          </div>

        </div>

      </div>
    </SlideLayout>
  );
}