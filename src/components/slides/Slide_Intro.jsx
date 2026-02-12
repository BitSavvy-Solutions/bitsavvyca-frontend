import SlideLayout from '../SlideLayout';

export default function Slide1_Intro(props) {
  return (
    <SlideLayout title="BitSavvy Solutions" subtitle="The Community Internet" {...props}>
      <div style={{ marginTop: '3rem', textAlign: 'center' }}>
        <p className="hero-text">
          The <span className="highlight">"YouTube"</span> for Intelligent Applications.
        </p>
        <p style={{ color: '#888', marginTop: '2rem', maxWidth: '600px', marginInline: 'auto' }}>
          A open source ecosystem connecting Builders, Infrastructure, and Users.
        </p>
      </div>
    </SlideLayout>
  );
}