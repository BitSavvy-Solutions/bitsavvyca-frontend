import React, { useState } from 'react';

// Shows the member's initials straight away, then fades in their photo once it has loaded.
// Tries their own photo first, then their GitHub picture. If neither works, the initials stay.
// Decorative: the member's name is always written next to it, so screen readers skip it.
export default function MemberAvatar({ member, size = 96 }) {
  const sources = [
    member.photo,
    member.github && `https://github.com/${member.github}.png?size=${size * 2}`,
  ].filter(Boolean);

  const [index, setIndex] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const src = sources[index];

  const initials = member.name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="member-avatar" style={{ width: size, height: size, fontSize: size * 0.36 }} aria-hidden="true">
      {initials}
      {src && (
        <img
          className={loaded ? 'loaded' : ''}
          src={src}
          alt=""
          loading="lazy"
          onLoad={() => setLoaded(true)}
          onError={() => setIndex((i) => i + 1)}
        />
      )}
    </div>
  );
}
