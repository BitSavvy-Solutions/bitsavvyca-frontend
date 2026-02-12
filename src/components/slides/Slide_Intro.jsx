import SlideLayout from '../SlideLayout';

export default function Slide1_Intro(props) {
  return (
    <SlideLayout title="BitSavvy Solutions" subtitle="The Open-Source Incubator" {...props}>
      <div style={{ marginTop: '3rem', textAlign: 'center' }}>
        <p className="hero-text">
          Building the <span className="highlight">"YouTube"</span> for AI Applications.
        </p>
        <p style={{ color: '#888', marginTop: '2rem', maxWidth: '600px', marginInline: 'auto' }}>
          Connecting Builders, Infrastructure, and Users in a Fair Economy.
        </p>
      </div>
    </SlideLayout>
  );
}