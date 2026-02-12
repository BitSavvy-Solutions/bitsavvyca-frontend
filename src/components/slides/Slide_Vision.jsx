import SlideLayout from '../SlideLayout';

export default function Slide6_Vision(props) {
  return (
    <SlideLayout title="The Vision" subtitle="The Open Source Incubator" {...props}>
      <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'center' }}>
        
        <div style={{ marginBottom: '2rem' }}>
          <p style={{ fontSize: '1.3rem', lineHeight: '1.6', marginBottom: '1rem' }}>
            We are building a <span className="highlight">singularity of intelligence</span>.
          </p>
          <p style={{ color: '#ccc' }}>
            By combining AI processing with human creativity, we enable anyone to take an idea, have the community build it, and launch it on our infrastructure.
          </p>
        </div>

        <div style={{ 
          background: 'rgba(59, 130, 246, 0.1)', 
          border: '1px solid #3b82f6', 
          borderRadius: '8px', 
          padding: '1.5rem' 
        }}>
          <strong style={{ color: '#3b82f6', display: 'block', marginBottom: '0.5rem', textTransform: 'uppercase', fontSize: '0.9rem' }}>
            The Ask
          </strong>
          <p style={{ margin: 0 }}>
            We are seeking mentorship to refine our Go-to-Market strategy and bring this fair economy to the mass market.
          </p>
        </div>

        <div style={{ marginTop: '3rem', fontSize: '0.9rem', color: '#666', textAlign: 'center' }}>
          bitsavvy.ca | Community Builders
        </div>

      </div>
    </SlideLayout>
  );
}