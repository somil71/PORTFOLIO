import { hostedEvents } from '../lib/community-events';

const stories = [
  {
    title: 'A launch that gave people something to build with.',
    match: 'Git/GitHub',
    goal: 'Introduce the community’s website alongside practical version-control skills.',
    work: 'I organized the website launch and hands-on Git/GitHub workshop. The programme connected the new community website with the basics of version control, contributions and collaboration.',
    detail: 'The public event page invited students to bring laptops for the hands-on session. The organizer record reports 400 registrations and 156 check-ins.',
  },
  {
    title: 'An introduction—and an invitation to join the team.',
    match: 'Welcome to GDSC',
    goal: 'Help students understand the community and find a role in its next chapter.',
    work: 'I organized the opening and recruitment session. It introduced the community and invited students to explore technical, event operations, content/design and outreach roles.',
    detail: 'The organizer record lists 350 registrations. The linked public event page places the session on 16 September 2026 at IILM University.',
  },
];

export default function EventStories() {
  return <section className="event-stories" aria-labelledby="event-stories-title">
    <div className="section-heading"><div><p className="eyebrow">Two sessions, closer up</p><h3 id="event-stories-title">The work behind the event.</h3></div></div>
    <div className="event-story-grid">{stories.map(story => {
      const event = hostedEvents.find(item => item.title.includes(story.match))!;
      return <article className="event-story" key={story.match}>
        <p className="eyebrow">Organizer · <time dateTime={event.date}>{new Intl.DateTimeFormat('en-GB',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'}).format(new Date(event.date+'T12:00:00Z'))}</time></p>
        <h4>{story.title}</h4><p className="event-story-name">{event.title}</p>
        <dl><div><dt>The goal</dt><dd>{story.goal}</dd></div><div><dt>My role</dt><dd>{story.work}</dd></div><div><dt>The record</dt><dd>{story.detail}</dd></div></dl>
        <a className="text-link" href={event.url}>View the official event page</a>
      </article>;
    })}</div>
  </section>;
}
