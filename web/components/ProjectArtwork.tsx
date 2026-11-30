import type { Project } from '../lib/portfolio';

export type ArtTheme =
  | 'fashion'
  | 'food'
  | 'gallery'
  | 'map'
  | 'knowledge'
  | 'festival'
  | 'finance'
  | 'trace'
  | 'care'
  | 'security'
  | 'cloud'
  | 'code'
  | 'audio'
  | 'research'
  | 'practice';

export function artworkTheme(project: Project): ArtTheme {
  const title = project.title.toLowerCase();
  if (title === 'nirmaan') return 'trace';
  if (/orderit/.test(title)) return 'food';
  if (/shoe|amazon/.test(title)) return 'fashion';
  if (/ride|gridwatch|listing/.test(title)) return 'map';
  if (/company brain|faraday|knowledge|feedback|job search/.test(title))
    return 'knowledge';
  if (/mosaic|momentum|welfare|appointment|build space|ayush/.test(title))
    return 'festival';
  if (/fairpay|trading|algotrader|currency/.test(title)) return 'finance';
  if (/innoveda|acuity|neurosense|burnout|moksh/.test(title)) return 'care';
  if (/vault|phish|proof|certificate|auditor/.test(title)) return 'security';
  if (/voicedoc|watt/.test(title)) return 'audio';
  if (/cloud|zenith|visitor/.test(title)) return 'cloud';
  if (/portfolio|youtube|client|institute/.test(title)) return 'gallery';
  if (project.categories.includes('Blockchain')) return 'finance';
  if (project.categories.includes('AI & research')) return 'research';
  if (/practice|programming|task|rock paper|devpath/.test(title))
    return 'practice';
  return 'code';
}

export default function ProjectArtwork({ theme }: { theme: ArtTheme }) {
  return (
    <div className={`project-artwork artwork-${theme}`}>
      {theme === 'trace' && (
        <div className="transaction-trace">
          <span className="trace-grid" />
          <span className="trace-edge edge-root" />
          <span className="trace-edge edge-exchange" />
          <span className="trace-edge edge-branch-top" />
          <span className="trace-edge edge-branch-bottom" />
          <span className="trace-node trace-root">
            <i />
            Reported wallet
          </span>
          <span className="trace-node trace-hop">
            <i />
            Transfers
          </span>
          <span className="trace-node trace-exchange">
            <i />
            Exchange
          </span>
          <span className="trace-satellite satellite-top">
            <i />
            Wallet
          </span>
          <span className="trace-satellite satellite-bottom">
            <i />
            Wallet
          </span>
        </div>
      )}
      {theme === 'food' && (
        <>
          <div className="food-plate">
            <span />
            <span />
            <span />
            <span />
            <span />
          </div>
          <div className="food-word">
            Good food.
            <br />
            <em>Good mood.</em>
          </div>
        </>
      )}
      {theme === 'gallery' && (
        <>
          <span className="gallery-word">
            Selected
            <br />
            <em>works.</em>
          </span>
          <div className="gallery-layout">
            <i />
            <i />
            <i />
            <i />
          </div>
        </>
      )}
      {theme === 'fashion' && (
        <>
          <div className="fashion-word">
            THE
            <br />
            <em>EDIT.</em>
          </div>
          <div className="fashion-tile tile-shirt">
            <span className="garment-shirt" />
            <i>Everyday essentials</i>
          </div>
          <div className="fashion-tile tile-pants">
            <span className="garment-pants" />
            <i>Made to mix</i>
          </div>
          <span className="fashion-pin pin-one">+</span>
          <span className="fashion-pin pin-two">+</span>
        </>
      )}
      {theme === 'map' && (
        <>
          <div className="map-blocks">
            {Array.from({ length: 12 }, (_, i) => (
              <i key={i} />
            ))}
          </div>
          <div className="route-line" />
          <div className="map-location location-start">
            <i />
            Pickup
          </div>
          <div className="map-location location-end">
            <i />
            Destination
          </div>
          <span className="map-compass">
            N<br />│
          </span>
        </>
      )}
      {theme === 'knowledge' && (
        <>
          <div className="knowledge-search">
            <span>⌕</span> Find an answer in your workspace
          </div>
          <div className="knowledge-result">
            <i />
            <strong>Documents, connected.</strong>
            <span />
            <span />
            <span />
          </div>
          <div className="knowledge-orbit">
            <i />
            <i />
            <i />
          </div>
        </>
      )}
      {theme === 'festival' && (
        <>
          <div className="festival-type">
            GOOD
            <br />
            <em>THINGS</em>
            <br />
            HAPPEN.
          </div>
          <span className="festival-flower">✳</span>
          <div className="festival-ticket">
            <span>COME TOGETHER</span>
            <i />
            <small>Discover · Join · Connect</small>
          </div>
        </>
      )}
      {theme === 'finance' && (
        <>
          <div className="finance-coin coin-one">
            <i className="coin-emblem" />
          </div>
          <div className="finance-coin coin-two">
            <i className="coin-emblem" />
          </div>
          <div className="finance-path">
            <span>
              Agreed
              <i />
            </span>
            <span>
              Delivered
              <i />
            </span>
            <span>
              Released
              <i />
            </span>
          </div>
        </>
      )}
      {theme === 'care' && (
        <>
          <div className="care-cross" />
          <div className="care-line">
            <i />
            <i />
            <i />
            <i />
            <i />
          </div>
          <span className="care-word">
            Human
            <br />
            <em>first.</em>
          </span>
        </>
      )}
      {theme === 'security' && (
        <>
          <div className="security-shield">
            <span>✓</span>
          </div>
          <div className="security-lines">
            <i />
            <i />
            <i />
            <i />
          </div>
          <span className="security-word">
            Trust,
            <br />
            <em>by design.</em>
          </span>
        </>
      )}
      {theme === 'cloud' && (
        <>
          <div className="cloud-shape" />
          <div className="cloud-connectors">
            <i />
            <i />
            <i />
          </div>
          <div className="cloud-servers">
            <span />
            <span />
            <span />
          </div>
        </>
      )}
      {theme === 'code' && (
        <>
          <div className="code-glyph">{'{ }'}</div>
          <div className="code-branch">
            <i />
            <i />
            <i />
          </div>
          <div className="code-lines">
            <span />
            <span />
            <span />
            <span />
          </div>
        </>
      )}
      {theme === 'audio' && (
        <>
          <div className="audio-bars">
            {Array.from({ length: 24 }, (_, i) => (
              <i key={i} style={{ height: `${15 + ((i * 37) % 80)}%` }} />
            ))}
          </div>
          <span className="audio-word">
            A little more
            <br />
            <em>human.</em>
          </span>
        </>
      )}
      {theme === 'research' && (
        <>
          <div className="research-lens">
            <i />
            <i />
            <i />
          </div>
          <div className="research-dots">
            {Array.from({ length: 16 }, (_, i) => (
              <i key={i} />
            ))}
          </div>
        </>
      )}
      {theme === 'practice' && (
        <>
          <div className="practice-glyph">
            a<span>→</span>b
          </div>
          <div className="practice-grid">
            {Array.from({ length: 9 }, (_, i) => (
              <i key={i} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
