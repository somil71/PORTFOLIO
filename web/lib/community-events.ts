export interface HostedEvent {
  title: string;
  date: string;
  role: 'Organizer' | 'Collaborator';
  location: string;
  registrations?: number | string;
  teams?: string;
  checkIns?: number;
  note: string;
  url?: string;
}

// Public, completed entries from Somil's organizer event list.
// Hidden events and the untitled draft are intentionally excluded.
export const hostedEvents: HostedEvent[] = [
  { title: 'Welcome to GDSC: Opening Session & Team Recruitment', date: '2026-09-16', role: 'Organizer', location: 'GDSC IILM community', registrations: 350, url: 'https://gdg.community.dev/events/details/google-gdg-on-campus-iilm-university-greater-noida-india-presents-welcome-to-gdsc-opening-session-amp-team-recruitment/', note: 'Opening session and recruitment for the student developer community.' },
  { title: 'AI for Everyone: Offline Edition', date: '2026-02-27', role: 'Organizer', location: 'GDSC IILM community', registrations: 60, note: 'An in-person session introducing AI to the campus community.' },
  { title: "HackO'Clock 2.0", date: '2026-02-23', role: 'Organizer', location: 'GDSC IILM community', registrations: '400+', teams: '100+', note: 'An in-person hackathon bringing together 100+ teams from across India.' },
  { title: 'Google Cloud - Builder Day: Delhi 2026', date: '2026-02-17', role: 'Collaborator', location: 'Delhi · with GDG New Delhi', note: 'A collaboration with GDG New Delhi, using external registration.' },
  { title: 'GDSC IILM Website Launch & Git/GitHub Workshop', date: '2026-01-27', role: 'Organizer', location: 'GDSC IILM community', registrations: 400, checkIns: 156, url: 'https://gdg.community.dev/events/details/google-gdg-on-campus-iilm-university-greater-noida-india-presents-gdsc-iilm-website-launch-amp-gitgithub-workshop/', note: 'Community website launch paired with a Git and GitHub workshop.' },
  { title: 'ROBOVERSE', date: '2025-09-22', role: 'Organizer', location: 'GDSC IILM community', note: 'An in-person event in the community programme.' },
  { title: 'CAREER CATALYST (Session-2)', date: '2025-09-03', role: 'Organizer', location: 'GDSC IILM community', registrations: 113, checkIns: 23, note: 'The second session of the Career Catalyst programme.' },
  { title: 'CAREER CATALYST (Session-1)', date: '2025-09-03', role: 'Organizer', location: 'GDSC IILM community', registrations: 314, checkIns: 154, note: 'The opening session of the Career Catalyst programme.' },
];

export const otherCommunityWork = [
  { role: 'Participant', title: 'Smart India Hackathon', place: 'IILM internal rounds', text: 'I was part of teams that won two campus internal rounds. I independently built Innoveda, a multilingual healthcare prototype for rural communities.' },
  { role: 'Delegate', title: 'AI Summit', place: 'Bharat Mandapam, New Delhi', text: 'I represented IILM’s B.Tech department at the summit and joined conversations with researchers and industry practitioners about emerging AI technology.' },
  { role: 'Builder', title: 'HackFest Ghaziabad', place: 'Ghaziabad · 2026', text: 'I worked on VoiceDoc for the ElevenLabs and Render tracks, exploring how someone could interact with a healthcare prototype by speaking Hindi or English.' },
];
