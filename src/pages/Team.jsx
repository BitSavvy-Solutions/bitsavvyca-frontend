import React from 'react';
import { team } from '../data/team';
import TeamNetwork from '../components/team/TeamNetwork';
import '../components/team/team.css';

export default function Team() {
  return (
    <>
      <title>Team · BitSavvy</title>
      <TeamNetwork members={team} />
    </>
  );
}
