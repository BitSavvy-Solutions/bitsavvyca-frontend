import React from 'react';
import { ArrowUpRight, CalendarDays } from 'lucide-react';

const embedUrl = (link) => {
  const url = new URL(link);
  url.searchParams.set('embed_domain', window.location.hostname);
  url.searchParams.set('embed_type', 'Inline');
  return url.href;
};

// Calendly is only contacted once the visitor asks for the calendar, so just viewing a profile shares nothing with it.
export default function MemberBooking({ member, open, onOpen, sectionRef }) {
  return (
    <section className="member-section" ref={sectionRef} aria-labelledby="booking-title">
      <h2 id="booking-title">Book a call</h2>
      <div className="booking-card">
        <div className="booking-intro">
          <div>
            <p>Pick a time that suits you to talk with {member.name}.</p>
            <p className="booking-note">
              {open ? 'Times are shown in your time zone.' : 'Scheduling is handled by Calendly, which loads when you open the calendar.'}
            </p>
          </div>
          {open ? (
            <a href={member.calendly} target="_blank" rel="noopener noreferrer" className="booking-external">
              Open in Calendly <ArrowUpRight size={16} />
            </a>
          ) : (
            <button type="button" className="btn-primary" onClick={onOpen}>
              <CalendarDays size={18} /> View available times
            </button>
          )}
        </div>
        {open && (
          <iframe className="booking-frame" src={embedUrl(member.calendly)} title={`Book a call with ${member.name}`} />
        )}
      </div>
    </section>
  );
}
