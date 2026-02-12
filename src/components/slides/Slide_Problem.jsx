import SlideLayout from '../SlideLayout';

export default function Slide2_Problem(props) {
  return (
    <SlideLayout title="The Problem" subtitle="The Digital Economy is Broken" {...props}>
      <ul className="bullet-list">
        <li>
          <strong>For Developers: The "Use-and-Throw" Cycle.</strong>  

          Open-source creators power the internet but are rarely compensated.
        </li>
        <li>
          <strong>For Users: Data Exploitation.</strong>  

          Big Tech extracts data to train proprietary models without consent.
        </li>
        <li className="highlight-box">
          <strong>The Gap:</strong>  

          No infrastructure exists to connect open-source talent with scalable distribution and fair pay.
        </li>
      </ul>
    </SlideLayout>
  );
}