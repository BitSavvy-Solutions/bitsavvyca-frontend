import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { team } from '../data/team';
import MemberProfile from '../components/team/MemberProfile';
import '../components/team/team.css';

export default function Member() {
  const { slug } = useParams();
  const member = team.find((m) => m.slug === slug);

  if (!member) {
    return (
      <main className="team-page">
        <title>Member not found · BitSavvy</title>
        <h1 className="section-title">Member not found</h1>
        <p className="team-intro">We couldn't find anyone at this address.</p>
        <Link to="/team" className="btn-secondary">
          <ArrowLeft size={18} /> Back to the team
        </Link>
      </main>
    );
  }

  return (
    <>
      <title>{`${member.name} · BitSavvy`}</title>
      <MemberProfile key={member.slug} member={member} />
    </>
  );
}
