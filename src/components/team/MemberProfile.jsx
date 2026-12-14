import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, CalendarDays } from 'lucide-react';
import MemberAvatar from './MemberAvatar';
import MemberBooking from './MemberBooking';
import { MemberBio } from './MemberAbout';
import { memberLinks } from '../../data/team';

// The profile page: who someone is, how to reach them, and how to book a call.
export default function MemberProfile({ member }) {
  const links = memberLinks(member);
  const [bookingOpen, setBookingOpen] = useState(false);
  const bookingRef = useRef(null);

  // Runs after the calendar is on the page, so there is enough height to scroll to it.
  useEffect(() => {
    if (bookingOpen) bookingRef.current?.scrollIntoView({ block: 'start' });
  }, [bookingOpen]);

  const openBooking = () => {
    if (bookingOpen) bookingRef.current?.scrollIntoView({ block: 'start' });
    else setBookingOpen(true);
  };

  return (
    <main className="team-page">
      <Link to="/team" className="member-back">
        <ArrowLeft size={16} /> Back to the network
      </Link>

      <header className="member-header">
        <div className="member-profile">
          <MemberAvatar member={member} size={140} />
          <div>
            <p className="c-eyebrow">// {member.type === 'core' ? 'core builder' : 'community builder'}</p>
            <h1 className="member-name">{member.name}</h1>
            <p className="member-role">{member.role}</p>
            {(member.calendly || links.length > 0) && (
              <div className="member-links">
                {member.calendly && (
                  <button type="button" className="btn-primary" onClick={openBooking}>
                    <CalendarDays size={18} /> Book a call
                  </button>
                )}
                {links.map((link) => (
                  <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer" className="btn-secondary">
                    {link.label} <ArrowUpRight size={18} />
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </header>

      {(member.bio || member.quote) && (
        <section className="member-section" aria-labelledby="about-title">
          <h2 id="about-title">About</h2>
          <MemberBio member={member} />
          {member.quote && <blockquote className="n-quote">“{member.quote}”</blockquote>}
        </section>
      )}

      {member.calendly && (
        <MemberBooking
          member={member}
          open={bookingOpen}
          onOpen={openBooking}
          sectionRef={bookingRef}
        />
      )}
    </main>
  );
}
