import SlideLayout from '../SlideLayout';

export default function Slide1_Intro(props) {
  return (
    <SlideLayout title="Who We Are" subtitle="BitSavvy" {...props}>
      <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'center', gap: '2rem' }}>
        
        {/* Main Mission Statement */}
        <div style={{ textAlign: 'center' }}>
          <h1 style={{ 
            fontSize: '2rem', 
            lineHeight: '1.3', 
            fontWeight: '600',
            background: 'linear-gradient(to right, #fff, #ccc)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            marginBottom: '1rem'
          }}>
            We are a global community of builders collaborating to <span style={{ color: '#3b82f6', WebkitTextFillColor: '#3b82f6' }}>claim our digital spaces back.</span>
          </h1>
          <p style={{ color: '#888', fontSize: '1.1rem', maxWidth: '700px', margin: '0 auto' }}>
            Building the next generation of the internet, fueled by radical inclusion and lived experience.
          </p>
        </div>

        {/* The 3 Pillars of Identity - ADDED CLASS 'responsive-grid' */}
        <div 
          className="responsive-grid"
          style={{ 
            display: 'grid', 
            gridTemplateColumns: '1fr 1fr 1fr', 
            gap: '1.5rem',
            marginTop: '1rem'
          }}
        >
          
          {/* 1. Global Reach */}
          <div style={{ 
            background: 'rgba(255,255,255,0.03)', 
            border: '1px solid #333', 
            borderRadius: '12px', 
            padding: '1.2rem',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🌍</div>
            <h3 style={{ color: '#fff', fontSize: '1rem', marginBottom: '0.5rem' }}>Global Team</h3>
            <p style={{ fontSize: '0.85rem', color: '#999', lineHeight: '1.4' }}>
              Our team spans <span style={{ color: '#ededed' }}>Canada, Switzerland, Pakistan, Africa, & The Philippines</span>.
            </p>
          </div>

          {/* 2. Diversity Stat */}
          <div style={{ 
            background: 'rgba(255,255,255,0.03)', 
            border: '1px solid #333', 
            borderRadius: '12px', 
            padding: '1.2rem',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '2rem', marginBottom: '0.5rem', fontWeight: '800', color: '#3b82f6' }}>80%</div>
            <h3 style={{ color: '#fff', fontSize: '1rem', marginBottom: '0.5rem' }}>Underrepresented Voices</h3>
            <p style={{ fontSize: '0.85rem', color: '#999', lineHeight: '1.4' }}>
              More than 80% of our work is contributed by <span style={{ color: '#ededed' }}>women and queer individuals</span>.
            </p>
          </div>

          {/* 3. Human Identity */}
          <div style={{ 
            background: 'rgba(255,255,255,0.03)', 
            border: '1px solid #333', 
            borderRadius: '12px', 
            padding: '1.2rem',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>❤️</div>
            <h3 style={{ color: '#fff', fontSize: '1rem', marginBottom: '0.5rem' }}>Socially Driven</h3>
            <p style={{ fontSize: '0.85rem', color: '#999', lineHeight: '1.4' }}>
              We are <span style={{ color: '#ededed' }}>mothers, war victims, and activists</span> passionate about social cause.
            </p>
          </div>

        </div>

      </div>
    </SlideLayout>
  );
}