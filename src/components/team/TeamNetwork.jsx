import React, { useCallback, useRef } from 'react';
import { ArrowUpRight, Code2 } from 'lucide-react';
import NetworkGraph from './NetworkGraph';
import TeamHero from './TeamHero';
import TeamGroups from './TeamGroups';
import { projectsOf } from '../../data/team';

const GITHUB_ORG = 'https://github.com/BitSavvy-Solutions';

export default function TeamNetwork({ members }) {
  const projects = projectsOf(members);
  const joinRef = useRef(null);
  const scrollToJoin = useCallback(() => joinRef.current?.scrollIntoView({ behavior: 'smooth' }), []);

  return (
    <main className="team-page network-page">
      <TeamHero title="The humans behind the network">
        <p className="repo-stats">
          <strong>{members.length}</strong> builders · <strong>{projects.length}</strong>{' '}
          {projects.length === 1 ? 'project' : 'projects'} · <strong>0</strong> black boxes
        </p>
      </TeamHero>

      <NetworkGraph members={members} onJoin={scrollToJoin} />

      <div className="n-section">
        <TeamGroups members={members} />
      </div>

      <section className="n-section n-join" ref={joinRef} id="join">
        <h2 className="team-group-title">Add your node</h2>
        <p className="team-intro">We're a small, independent community and everything is built in the open.</p>
        <a href={GITHUB_ORG} target="_blank" rel="noopener noreferrer" className="n-door">
          <Code2 size={22} />
          <h3>Build with us</h3>
          <p>Explore our repositories, open a pull request, and you're on this map.</p>
          <span className="n-door-cta">Visit our GitHub <ArrowUpRight size={16} /></span>
        </a>
      </section>
    </main>
  );
}
