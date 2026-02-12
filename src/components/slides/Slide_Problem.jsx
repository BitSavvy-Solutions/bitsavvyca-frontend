import SlideLayout from '../SlideLayout';

export default function Slide2_Problem(props) {
  return (
    <SlideLayout title="The Problem" subtitle="The Digital Economy is Broken" {...props}>
      <ul className="bullet-list">
        <li>
          <strong>For Builders: The Repository Graveyard.</strong>  
          AI exploded app creation, but most sit unused. They lack business models and discovery.
        </li>
        <li>
          <strong>For Users: Fragmented Value.</strong>  
          Subscription fatigue across isolated apps and zero data sovereignty.
        </li>
        <li className="highlight-box">
          <strong>The Gap:</strong>  
          No infrastructure connects open-source intelligence with scalable distribution and fair pay.
        </li>
      </ul>
    </SlideLayout>
  );
}