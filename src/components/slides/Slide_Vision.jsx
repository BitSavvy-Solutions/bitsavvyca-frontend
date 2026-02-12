import SlideLayout from '../SlideLayout';

export default function Slide8_Vision(props) {
  return (
    <SlideLayout title="The Vision" subtitle="The Open Source Intelligence Exchange Network" {...props}>
      <div style={{ 
        display: 'flex', 
        flexDirection: 'column', 
        height: '100%', 
        justifyContent: 'center', 
        alignItems: 'center',
        textAlign: 'center' 
      }}>
        
        {/* Main Headline Section */}
        <div style={{ marginBottom: '2rem' }}>
          
          <h1 style={{ fontSize: '3rem', lineHeight: '1.3', color: '#fff', fontWeight: '700' }}>
            We want to become the   

            billion 
            
            {/* Strikethrough Dollar - Added margin for spacing */}
            <span style={{ 
              textDecoration: 'line-through', 
              textDecorationThickness: '3px',
              color: '#555', 
              margin: '0 15px' 
            }}>
              dollar
            </span>

            {/* Highlighted People - Added margin for spacing */}
            <span className="highlight" style={{ fontSize: '3.5rem', margin: '0 15px 0 5px' }}>
              people
            </span>
            
            company.
          </h1>
        </div>

        {/* Supporting Text */}
        <p style={{ color: '#ccc', maxWidth: '600px', marginBottom: '3rem', lineHeight: '1.6', fontSize: '1.2rem' }}>
          We want your intelligence and your community.
        </p>

        {/* Plug-in Button */}
        <a href="https://github.com/orgs/BitSavvy-Solutions" target="_blank" rel="noreferrer">
          <button style={{ 
            fontSize: '1.1rem', 
            padding: '1rem 2.5rem',
            border: '1px solid #3b82f6',
            boxShadow: '0 0 20px rgba(59, 130, 246, 0.2)',
            fontWeight: '600'
          }}>
            Plug-in to the Movement
          </button>
        </a>

        <div style={{ marginTop: 'auto', fontSize: '0.9rem', color: '#444' }}>
          bitsavvy.ca
        </div>

      </div>
    </SlideLayout>
  );
}