import SlideLayout from '../SlideLayout';

export default function Slide4_Competition(props) {
  return (
    <SlideLayout title="Competitive Advantage" subtitle="Unifying Intelligence, Infrastructure, & Talent" {...props}>
      <table className="comp-table">
        <thead>
          <tr>
            <th>Competitor Bucket</th>
            <th>Who They Are</th>
            <th>The BitSavvy Edge</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Walled Gardens</td>
            <td>ChatGPT, Claude</td>
            <td><span className="highlight">Data Sovereignty.</span> No vendor lock-in.</td>
          </tr>
          <tr>
            <td>Dev Routers</td>
            <td>OpenRouter, v0.dev</td>
            <td><span className="highlight">Full App Layer.</span> We build apps, not just APIs.</td>
          </tr>
          <tr>
            <td>Talent Markets</td>
            <td>Rentahuman.ai</td>
            <td><span className="highlight">Proof-of-Contribution.</span> We verify talent via code blocks, not resumes.</td>
          </tr>
        </tbody>
      </table>
    </SlideLayout>
  );
}