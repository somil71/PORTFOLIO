'use client';

import { useState } from 'react';

const paths = [
  { name: 'Interfaces', verb: 'Make it usable.', question: 'How does a student find their next competition?', text: 'IGNITE connects event discovery with sign-in and registration. The interesting part is making the whole journey feel like one application.', tools: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Express', 'MongoDB'], project: 'IGNITE Techfest', href: 'ignite', image: 'ignite', next: 'Follow the registration flow', also: ['OrderIt', 'orderit'] },
  { name: 'Backend & cloud', verb: 'Connect the pieces.', question: 'What happens between uploading a document and asking it a question?', text: 'Company Brain brings ingestion, retrieval and workspace access together. Workspace boundaries have to follow the data through every service.', tools: ['Python', 'FastAPI', 'PostgreSQL', 'Redis', 'Docker', 'Kubernetes'], project: 'Company Brain', href: 'company-brain', image: 'backend', next: 'Explore the service boundaries', also: ['Zenith', 'zenith'] },
  { name: 'Google stack', verb: 'Build the connection.', question: 'How do accounts, registrations and live updates stay connected?', text: 'In IGNITE, Firebase sits alongside the web stack. My Google Cloud internship also covered Gemini APIs, embeddings and multimodal retrieval.', tools: ['Firebase Auth', 'Firestore', 'Google Maps', 'Gemini APIs', 'Vertex AI Studio'], project: 'IGNITE Techfest', href: 'ignite', image: 'google', next: 'See the platform behind the festival', also: ['Credentials', '#credentials'] },
  { name: 'AI & systems', verb: 'Ask harder questions.', question: 'What if the image is bigger than the available memory?', text: 'Tessera plans how a vision model can process a large satellite image. GenMol and CancerFusion explore different questions through model replication and research workflows.', tools: ['Rust', 'Python', 'PyTorch', 'ONNX', 'GeoTIFF', 'Model evaluation'], project: 'Tessera', href: 'tessera', image: 'tessera', next: 'Look inside the raster planner', also: ['GenMol', 'genmol'] },
  { name: 'Blockchain', verb: 'Follow the trust.', question: 'How does a payment become a sequence both sides can follow?', text: 'FairPay connects escrow milestones, contract interactions and an application ledger. NIRMAAN approaches blockchain from another angle, following the trail between wallets.', tools: ['Solidity', 'Hardhat', 'Ethereum testnets', 'Smart-contract escrow', 'Transaction graphs'], project: 'FairPay', href: 'fairpay', image: 'blockchain', next: 'Follow an agreement to payment', also: ['NIRMAAN', 'nirmaan'] },
  { name: 'Games & 3D', verb: 'Make a place.', question: 'What makes a collection of walls feel like somewhere you could go?', text: 'For Echoes of the Forgotten, I work from modular architecture to a game environment. An arch has to work as a model and as part of the space around it.', tools: ['Unreal Engine', 'Blender', 'Modular architecture', 'Environment design'], project: 'Echoes of the Forgotten', href: 'echoes', image: 'echoes', next: 'Step into the environment', also: ['Project collection', '#directory'] },
];

export default function SkillExplorer() {
  const [selected, setSelected] = useState(0);
  const path = paths[selected];
  return (
    <div className="skill-explorer">
      <div className="explorer-heading"><p className="eyebrow">Pick a thread. See where it goes.</p><span>0{selected + 1} / 06</span></div>
      <div className="skill-switcher" aria-label="Explore my skills through projects">
        {paths.map((item, index) => <button type="button" key={item.name} aria-pressed={selected === index} aria-controls="skill-evidence" onClick={() => setSelected(index)}>{item.name}<span aria-hidden="true">↗</span></button>)}
      </div>
      <div id="skill-evidence" className={`skill-evidence skill-path-${path.image}`} aria-live="polite" aria-atomic="true">
        <div className="skill-project-art" aria-hidden="true">
          {path.image === 'echoes' || path.image === 'tessera' ? <img src={`/portfolio/${path.image === 'echoes' ? 'echoes' : 'tessera-raster'}.webp`} alt="" width="1000" height="563" loading="lazy" /> : <div className="skill-system-map"><span>{path.image === 'blockchain' ? 'AGREEMENT' : path.image === 'backend' ? 'DOCUMENT' : 'STUDENT'}</span><i /><span>{path.image === 'blockchain' ? 'MILESTONE' : path.image === 'backend' ? 'RETRIEVAL' : 'DISCOVER'}</span><i /><span>{path.image === 'blockchain' ? 'PAYMENT' : path.image === 'backend' ? 'ANSWER' : 'REGISTER'}</span></div>}
          <strong>{path.verb}</strong><span className="skill-art-project">{path.project}</span>
        </div>
        <div className="skill-evidence-copy" key={path.name}><h3>{path.question}</h3><p>{path.text}</p><span className="skill-tools-label">Tools I work with in this area</span><ul className="skill-tool-chips" aria-label="Skills and tools in this area">{path.tools.map(tool => <li key={tool}>{tool}</li>)}</ul><a className="skill-project-link" href={`/projects/${path.href}/`}>{path.next}<span aria-hidden="true">↗</span></a><a className="skill-also-link" href={path.also[1].startsWith('#') ? path.also[1] : `/projects/${path.also[1]}/`}>Also explore {path.also[0]} →</a></div>
      </div>
    </div>
  );
}
