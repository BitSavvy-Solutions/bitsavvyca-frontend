import SlideLayout from '../SlideLayout';

export default function Slide8_Vision(props) {
  return (
    <SlideLayout title="Our Vision" subtitle="The Open Source, Intelligence Exchange Network" {...props}>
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
          
          {/* Replaced inline styles with classes */}
          <h1 className="vision-headline">
            We want to become the   

            billion 
            
            <span className="vision-strike">
              dollar
            </span>

            <span className="vision-highlight">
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

        <style>{`
          .vision-headline {
            font-size: 3rem;
            line-height: 1.3;
            color: #fff;
            font-weight: 700;
          }
          .vision-strike {
            text-decoration: line-through;
            text-decoration-thickness: 3px;
            color: #555;
            margin: 0 15px;
          }
          .vision-highlight {
            font-size: 3.5rem;
            margin: 0 15px 0 5px;
            color: #3b82f6; /* Accent color */
          }

          /* Mobile Adjustments */
          @media (max-width: 768px) {
            .vision-headline {
              font-size: 1.8rem; /* Much smaller */
            }
            .vision-highlight {
              font-size: 2.2rem; /* Much smaller */
              display: block;    /* Put on its own line for emphasis */
              margin: 10px 0;
            }
            .vision-strike {
              margin: 0 5px;
            }
          }
        `}</style>

      </div>
    </SlideLayout>
  );
}