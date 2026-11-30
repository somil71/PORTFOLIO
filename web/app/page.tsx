import PortfolioHeader from '../components/PortfolioHeader';
import Credentials from '../components/Credentials';
import StudioIntro from '../components/StudioIntro';
import StudioMotion from '../components/StudioMotion';
import SelectedProjects from '../components/SelectedProjects';
import ProjectDirectory from '../components/ProjectDirectory';
import ContactFooter from '../components/ContactFooter';
import AboutWorkbench from '../components/AboutWorkbench';
import CommunityGallery from '../components/CommunityGallery';

const events = [
  {
    role: 'Organizer',
    title: 'GDG on Campus workshops',
    place: 'IILM University',
    text: 'I led a 40-member student team and helped run six or more workshops and speaker sessions on AI and web development. My work included inviting speakers, managing registrations and coordinating the team on the day.',
  },
  {
    role: 'Participant',
    title: 'Smart India Hackathon',
    place: 'IILM internal rounds',
    text: 'I was part of teams that won two campus internal rounds. On Innoveda, I worked with four teammates to prototype a multilingual healthcare platform for rural communities.',
  },
  {
    role: 'Delegate',
    title: 'AI Summit',
    place: 'Bharat Mandapam, New Delhi',
    text: 'I represented IILM’s B.Tech department at the summit and joined conversations with researchers and industry practitioners about emerging AI technology.',
  },
  {
    role: 'Builder',
    title: 'HackFest Ghaziabad',
    place: 'Ghaziabad · 2026',
    text: 'I worked on VoiceDoc for the ElevenLabs and Render tracks, exploring how someone could interact with a healthcare prototype by speaking Hindi or English.',
  },
];

export default function HomePage() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <div className="poster-header">
        <PortfolioHeader />
      </div>
      <StudioMotion />
      <main id="main">
        <StudioIntro />
        <SelectedProjects />
        <ProjectDirectory />
        <AboutWorkbench />
        <Credentials />
        <section className="section shell events" id="events">
          <div className="section-heading">
            <h2>
              Events &amp; community<span>.</span>
            </h2>
          </div>
          <CommunityGallery />
          <ul>
            {events.map((e) => (
              <li key={e.title}>
                <span className="event-role">{e.role}</span>
                <div>
                  <h3>{e.title}</h3>
                  <span className="row-meta">{e.place}</span>
                </div>
                <p>{e.text}</p>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <ContactFooter />
    </>
  );
}
