const experience = [
  {
    date: '2026',
    role: 'MERN stack internship',
    organization: 'WebStack Academy',
    detail:
      'Worked on food discovery and ordering, connecting React screens with backend APIs.',
  },
  {
    date: 'Apr–Jun 2026',
    role: 'Generative AI virtual internship',
    organization: 'AICTE EduSkills · Google Cloud',
    detail:
      'Completed hands-on learning with Gemini APIs and Vertex AI Studio, covering language models, embeddings and multimodal retrieval.',
  },
  {
    date: 'Since Aug 2024',
    role: 'GDG on Campus lead',
    organization: 'IILM University',
    detail:
      'Led a 40-member team across technical, media and operations work, coordinating workshops and speaker sessions.',
  },
  {
    date: '2024–2028',
    role: 'B.Tech · Computer Science & Engineering',
    organization: 'IILM University, Greater Noida',
    detail: 'Specializing in Artificial Intelligence and Machine Learning.',
  },
];

export default function ExperienceTimeline() {
  return (
    <section className="experience-history" aria-labelledby="experience-title">
      <div className="experience-heading">
        <h3 id="experience-title">Experience &amp; education</h3>
        <a
          className="resume-download"
          href="/portfolio/Somil-Jha-Resume.pdf"
          download="Somil-Jha-Resume.pdf"
        >
          Download résumé <span>PDF</span>
        </a>
      </div>
      <ol className="experience-timeline">
        {experience.map((item) => (
          <li key={item.role}>
            <time>{item.date}</time>
            <div>
              <h4>{item.role}</h4>
              <span>{item.organization}</span>
              <p>{item.detail}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
