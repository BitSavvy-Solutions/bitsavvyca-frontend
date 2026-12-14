import React from 'react';
import Markdown from 'react-markdown';

// The person's own "About" text, written as markdown below the --- lines in their file.
export function MemberBio({ member }) {
  if (!member.bio) return null;
  return (
    <div className="member-bio">
      <Markdown>{member.bio}</Markdown>
    </div>
  );
}
