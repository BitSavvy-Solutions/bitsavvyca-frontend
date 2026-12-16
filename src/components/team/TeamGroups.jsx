import React from 'react';
import MemberCard from './MemberCard';

// One titled grid of cards. Shows nothing when the group is empty.
function MemberGroup({ title, members }) {
  if (members.length === 0) return null;
  return (
    <section className="team-group">
      <h2 className="team-group-title">{title}</h2>
      <div className="team-grid">
        {members.map((member) => (
          <MemberCard key={member.slug} member={member} />
        ))}
      </div>
    </section>
  );
}

// Card grids on the team page: the core team first, then community contributors.
export default function TeamGroups({ members }) {
  return (
    <>
      <MemberGroup title="Core Team" members={members.filter((m) => m.type === 'core')} />
      <MemberGroup title="Contributors" members={members.filter((m) => m.type === 'contributor')} />
    </>
  );
}
