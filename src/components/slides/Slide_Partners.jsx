import SlideLayout from '../SlideLayout';
import VennDiagram from '../VennDiagram';

export default function Slide_Partners(props) {
  return (
    <SlideLayout title="The Ecosystem" subtitle="Strategic Partnerships & Origins" {...props}>
      <div style={{ 
        display: 'flex', 
        flexDirection: 'column', 
        alignItems: 'center', 
        justifyContent: 'center',
        height: '100%' 
      }}>
        
        <VennDiagram />

        <p style={{ 
          textAlign: 'center', 
          maxWidth: '600px', 
          color: '#888', 
          fontSize: '0.9rem',
          marginTop: '1rem' 
        }}>
          BitSavvy sits at the intersection of established innovation networks, 
          leveraging community intelligence from <span style={{color:'#3b82f6'}}>Canada</span>, 
          <span style={{color:'#ec4899'}}> Global Women in Tech</span>, and 
          <span style={{color:'#22c55e'}}> India's Tech Scene</span>.
        </p>

      </div>
    </SlideLayout>
  );
}