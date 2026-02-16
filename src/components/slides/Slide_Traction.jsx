import SlideLayout from '../SlideLayout';

export default function Slide_Traction(props) {
  
    const linkStyle = {
        textDecoration: 'underline',
        textDecorationColor: '#3b82f6',
        textUnderlineOffset: '4px',
        color: 'inherit',
        cursor: 'pointer'
      };
    
      return (
        <SlideLayout title="Current State" subtitle="AI-Accelerated Building" {...props}>
          <div style={{ 
            display: 'flex', 
            flexDirection: 'column', 
            height: '100%', 
            gap: '1rem',
            marginTop: '0.5rem'
          }}>
            
            {/* VELOCITY STATEMENT */}
            <div style={{ fontSize: '0.9rem', color: '#888', fontStyle: 'italic', marginBottom: '0.5rem' }}>
              "We are AI-native. We move from concept to deployment at exponential speeds."
            </div>
    
        {/* TOP SECTION: LIVE BETAS */}
        <div style={{ flex: 1 }}>
          <h3 style={{ fontSize: '1rem', color: '#4ade80', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
            ● Live / Open Beta
          </h3>
          
          {/* ADDED className="responsive-grid" */}
          <div className="responsive-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
            
            {/* AIDA */}
            <div style={{ 
              background: 'rgba(22, 22, 22, 0.8)', 
              border: '1px solid #333', 
              borderLeft: '4px solid #3b82f6',
              borderRadius: '8px', 
              padding: '1.2rem' 
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <a href="https://aida.iverse.space" target="_blank" rel="noreferrer" style={linkStyle}>
                    <strong style={{ fontSize: '1.2rem', color: '#fff' }}>AIDA</strong>
                  </a>
                  <div style={{ fontSize: '0.8rem', color: '#666', fontFamily: 'monospace', marginTop: '5px' }}>aida.iverse.space</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '1.4rem', fontWeight: 'bold', color: '#3b82f6' }}>195M+</div>
                  <div style={{ fontSize: '0.7rem', color: '#888' }}>Tokens Processed</div>
                </div>
              </div>
              <div style={{ marginTop: '1rem', fontSize: '0.9rem', color: '#ccc' }}>
                <span style={{ color: '#4ade80' }}>$500+</span> worth of credits consumed in open beta testing.
              </div>
            </div>

            {/* AI TUTOR */}
            <div style={{ 
              background: 'rgba(22, 22, 22, 0.8)', 
              border: '1px solid #333', 
              borderLeft: '4px solid #3b82f6',
              borderRadius: '8px', 
              padding: '1.2rem' 
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <a href="https://beta-aitut.iverse.space" target="_blank" rel="noreferrer" style={linkStyle}>
                    <strong style={{ fontSize: '1.2rem', color: '#fff' }}>AI Tutor</strong>
                  </a>
                  <div style={{ fontSize: '0.8rem', color: '#666', fontFamily: 'monospace', marginTop: '5px' }}>beta-aitut.iverse.space</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '1.4rem', fontWeight: 'bold', color: '#3b82f6' }}>30</div>
                  <div style={{ fontSize: '0.7rem', color: '#888' }}>Active Students</div>
                </div>
              </div>
              <div style={{ marginTop: '1rem', fontSize: '0.9rem', color: '#ccc' }}>
                Providing AI-enabled mentor support to students in <span style={{ color: '#fff', fontWeight: 'bold' }}>Namibia</span>.
              </div>
            </div>

          </div>
        </div>

        {/* BOTTOM SECTION: PIPELINE */}
        <div style={{ flex: 1 }}>
          <h3 style={{ fontSize: '1rem', color: '#facc15', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
            ● Under Development
          </h3>

          {/* ADDED className="responsive-grid" */}
          <div className="responsive-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
            
            {/* DeepMask */}
            <div style={{ background: 'rgba(255,255,255,0.03)', padding: '1rem', borderRadius: '8px', border: '1px solid #222' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                <a href="https://deepmask.ai" target="_blank" rel="noreferrer" style={linkStyle}>
                  <strong style={{ color: '#ededed' }}>DeepMask.ai</strong>
                </a>
                <span style={{ fontSize: '0.6rem', background: '#333', padding: '2px 6px', borderRadius: '4px', color: '#aaa' }}>DEMO READY</span>
              </div>
              <p style={{ fontSize: '0.8rem', color: '#888', margin: 0, lineHeight: '1.4' }}>
                Affordable ownership of virtual avatars and privacy masking.
              </p>
            </div>

            {/* AI Risk */}
            <div style={{ background: 'rgba(255,255,255,0.03)', padding: '1rem', borderRadius: '8px', border: '1px solid #222' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                <a href="https://airisk.iverse.space" target="_blank" rel="noreferrer" style={linkStyle}>
                  <strong style={{ color: '#ededed' }}>AI Risk</strong>
                </a>
                <span style={{ fontSize: '0.6rem', background: '#333', padding: '2px 6px', borderRadius: '4px', color: '#aaa' }}>IN DEV</span>
              </div>
              <p style={{ fontSize: '0.8rem', color: '#888', margin: 0, lineHeight: '1.4' }}>
                Community intelligence to identify and safeguard against AI risks.
              </p>
            </div>

            {/* Polanyze */}
            <div style={{ background: 'rgba(255,255,255,0.03)', padding: '1rem', borderRadius: '8px', border: '1px solid #222' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                <a href="https://polanyze.iverse.space" target="_blank" rel="noreferrer" style={linkStyle}>
                  <strong style={{ color: '#ededed' }}>Polanyze</strong>
                </a>
                <span style={{ fontSize: '0.6rem', background: '#333', padding: '2px 6px', borderRadius: '4px', color: '#aaa' }}>IN DEV</span>
              </div>
              <p style={{ fontSize: '0.8rem', color: '#888', margin: 0, lineHeight: '1.4' }}>
                AI analysis for Regulations and Laws compliance.
              </p>
            </div>

          </div>
        </div>

      </div>
    </SlideLayout>
  );
}