import credentials from '../lib/credentials.json';

const featuredTitles = [
  'Inspect Rich Documents with Gemini Multimodality and Multimodal RAG Skill Badge',
  'Develop GenAI Apps with Gemini and Streamlit Skill Badge',
  'AWS Academy Graduate - Cloud Foundations - Training Badge',
  'Python Programming with Red Hat (AD141 - RHA) - Ver. 9.0',
  'Network Addressing and Basic Troubleshooting',
  'AWS SBG Core Team Member Badge',
];

function Badge({ badge }: { badge: (typeof credentials)[number] }) {
  return (
    <li className="credential">
      <img
        src={badge.image}
        alt=""
        width="72"
        height="72"
        loading="lazy"
        referrerPolicy="no-referrer"
      />
      <div>
        <p className="credential-issuer">{badge.issuer}</p>
        <h3>
          <a href={badge.awards[0].url}>{badge.title}</a>
        </h3>
        <p className="credential-date">
          Issued{' '}
          <time dateTime={badge.awards[0].date}>
            {new Intl.DateTimeFormat('en-GB', {
              month: 'short',
              year: 'numeric',
              timeZone: 'UTC',
            }).format(new Date(badge.awards[0].date))}
          </time>
        </p>
        {badge.awards.length > 1 && (
          <p className="earlier-awards">
            {badge.awards.slice(1).map((award) => (
              <a key={award.url} href={award.url}>
                Also earned in {award.date.slice(0, 4)}
              </a>
            ))}
          </p>
        )}
      </div>
    </li>
  );
}

export default function Credentials() {
  const featured = featuredTitles.map(
    (title) => credentials.find((badge) => badge.title === title)!,
  );
  const remaining = credentials.filter(
    (badge) => !featuredTitles.includes(badge.title),
  );
  return (
    <section
      id="credentials"
      className="section shell credentials"
      aria-labelledby="credentials-title"
    >
      <div className="section-heading">
        <h2 id="credentials-title">
          Learning &amp; credentials<span>.</span>
        </h2>
      </div>
      <p className="credentials-intro">
        Hands-on learning across cloud infrastructure, generative AI, Python and
        networking. These 21 badges represent 25 awards across my two Credly
        profiles.
      </p>
      <ul className="credential-grid">
        {featured.map((badge) => (
          <Badge key={badge.title} badge={badge} />
        ))}
      </ul>
      <details className="more-credentials">
        <summary>Explore all 21 badges</summary>
        <ul className="credential-grid">
          {remaining.map((badge) => (
            <Badge key={badge.title} badge={badge} />
          ))}
        </ul>
      </details>
      <div className="credential-profiles">
        <a className="text-link" href="https://www.credly.com/users/somil-work">
          Credly · somil-work
        </a>
        <a className="text-link" href="https://www.credly.com/users/somil-jha">
          Credly · somil-jha
        </a>
      </div>
    </section>
  );
}
