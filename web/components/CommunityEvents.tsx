import { hostedEvents, otherCommunityWork, type HostedEvent } from '../lib/community-events';
import EventStories from './EventStories';

function EventRow({ event }: { event: HostedEvent }) {
  const date = new Date(`${event.date}T12:00:00+05:30`);
  return (
    <article className="hosted-event">
      <time dateTime={event.date}><strong>{new Intl.DateTimeFormat('en-GB', { day: '2-digit', month: 'short', timeZone: 'Asia/Kolkata' }).format(date)}</strong><span>{event.date.slice(0, 4)}</span></time>
      <div className="hosted-event-copy"><span className="hosted-event-role">{event.role}</span><h4>{event.title}</h4><p>{event.note}</p><span className="hosted-event-place">{event.location} · In person</span>{event.url && <a className="event-public-link" href={event.url}>Official event page</a>}</div>
      <dl className="hosted-event-metrics">{event.registrations !== undefined && <div><dt>Registrations</dt><dd>{event.registrations}</dd></div>}{event.teams !== undefined && <div><dt>Teams</dt><dd>{event.teams}</dd></div>}{event.checkIns !== undefined && <div><dt>Check-ins</dt><dd>{event.checkIns}</dd></div>}</dl>
    </article>
  );
}

export default function CommunityEvents() {
  return (
    <div className="community-events">
      <div className="community-record-heading"><div><p className="eyebrow">Hosted &amp; co-hosted</p><h3>Getting people in the same room.</h3></div><p>As a GDG on Campus lead at IILM, I worked with a 40-member student team on workshops, campus sessions and developer events. Here are some of the completed events I organized or collaborated on.</p></div>
      <div className="community-highlights"><div><strong>400+</strong><span>registrations</span><p>HackO’Clock 2.0 · across India</p></div><div><strong>100+</strong><span>teams</span><p>HackO’Clock 2.0</p></div><div><strong>350</strong><span>registrations</span><p>Opening session &amp; team recruitment</p></div></div>
      <div className="hosted-event-list">{hostedEvents.filter(event => event.date.startsWith('2026')).map(event => <EventRow key={event.title} event={event} />)}</div>
      <details className="earlier-events"><summary>Earlier sessions · 2025</summary><div className="hosted-event-list">{hostedEvents.filter(event => event.date.startsWith('2025')).map(event => <EventRow key={event.title} event={event} />)}</div></details>
      <p className="event-count-note">Registration figures count sign-ups. Recorded check-ins are shown separately.</p>
      <EventStories />
      <div className="other-community-heading"><p className="eyebrow">Participating, learning &amp; building</p><h3>Beyond the events I hosted.</h3></div>
      <ul className="other-community-work">{otherCommunityWork.map(event => <li key={event.title}><span className="event-role">{event.role}</span><div><h3>{event.title}</h3><span className="row-meta">{event.place}</span></div><p>{event.text}</p></li>)}</ul>
    </div>
  );
}
