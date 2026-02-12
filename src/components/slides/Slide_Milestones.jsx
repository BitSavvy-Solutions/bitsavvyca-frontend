import SlideLayout from '../SlideLayout';

export default function Slide5_Milestones(props) {
  return (
    <SlideLayout title="Next 6 Months" subtitle="Execution Roadmap" {...props}>
      <ul className="bullet-list">
        <li>
          <strong>Month 1-2: Infrastructure</strong>
          Operationalize the Credit-Based Payment System & Block tracking.
        </li>
        <li>
          <strong>Month 3-4: Commercial Launch</strong>
          Public Beta of flagship apps <span className="highlight">AIDA</span> (Interface) and <span className="highlight">DeepMask</span> (Privacy).
        </li>
        <li>
          <strong>Month 5-6: Validation</strong>
          First revenue cycle. Onboard paying users and execute the first automated contributor payouts.
        </li>
      </ul>
    </SlideLayout>
  );
}