import React from 'react';
import { Link } from 'react-router-dom';
import MemberAvatar from './MemberAvatar';

export default function MemberCard({ member }) {
  return (
    <Link to={`/team/${member.slug}`} className="product-card member-card">
      <MemberAvatar member={member} size={72} />
      <div>
        <h3>{member.name}</h3>
        <p className="member-role">{member.role}</p>
      </div>
    </Link>
  );
}
