'use client';

import { useState } from 'react';
import type { Project } from '../lib/portfolio';
import ProjectBanner from './ProjectBanner';
import ZenithBanner, { deploymentStages } from './ZenithBanner';

const snippets = [
  { terms: 'theme dark light toggle storage', name: 'toggle()', file: 'components/ThemeToggle.tsx', code: "localStorage.setItem('portfolio-theme', next ? 'dark' : 'light');" },
  { terms: 'search filter projects directory', name: 'ProjectDirectory()', file: 'components/ProjectDirectory.tsx', code: 'const matches = ordered.filter(' },
  { terms: 'routes pages slug static generate projects', name: 'generateStaticParams()', file: 'app/projects/[slug]/page.tsx', code: 'return projects.map((project) => ({ slug: projectSlug(project) }));' },
];
const replay = [
  ['Start with a seed', 'The same starting point gives an investigation somewhere concrete to begin.'],
  ['Delay a message', 'Message delivery becomes part of the controlled event schedule.'],
  ['Keep the sequence', 'Retain the order of events alongside the failure being investigated.'],
  ['Run it back', 'Replay the recorded seed and schedule to revisit the same conditions.'],
];
const registration = [
  ['Discover', 'Find a competition and check its rules before committing to it.'],
  ['Sign in', 'Connect a student identity through Firebase authentication.'],
  ['Register', 'Connect the selected event with the student’s registration record.'],
];

export default function ProjectShowcase({ project, headline, area }: {
  project: Project; headline: string; area: string;
}) {
  const slug = project.study!;
  const [step, setStep] = useState(0);
  const [tile, setTile] = useState(0);
  const [query, setQuery] = useState('theme');
  const [castle, setCastle] = useState(false);
  const [architecture, setArchitecture] = useState(false);
  const result = snippets.find(item => [item.terms, item.name, item.file, item.code].join(' ').toLowerCase().includes(query.trim().toLowerCase()));

  function experiment() {
    if (slug === 'zenith') return <>
      <div className="experiment-heading"><strong>Follow a deployment from source to URL.</strong><span>{deploymentStages[step][0]}</span></div>
      <div className="deployment-progress" aria-hidden="true">{deploymentStages.map(([name], index) => <i className={index <= step ? 'deployment-stage-reached' : ''} key={name} />)}</div>
      <p aria-live="polite">{deploymentStages[step][1]}</p>
      <button type="button" onClick={() => setStep(value => (value + 1) % deploymentStages.length)}>{step === deploymentStages.length - 1 ? 'Follow another deployment' : 'Next deployment stage'}</button>
      <small>Pipeline walkthrough · Rust orchestration, Docker runtime, Caddy routing.</small>
    </>;
    if (slug === 'needle') return <>
      <label className="experiment-search">Search a few portfolio source snippets<input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Try theme, filter or routes" /></label>
      <div className="snippet-result" aria-live="polite">{result ? <><strong>{result.name}</strong><span>{result.file}</span><code>{result.code}</code></> : <p>No snippet found. Try “theme”, “filter” or “routes”.</p>}</div>
      <small>Browser illustration using this portfolio’s source snippets.</small>
    </>;
    if (slug === 'tessera') return <>
      <div className="experiment-heading"><strong>One image. Smaller windows.</strong><span className="tile-count">Window {tile + 1} / 16</span></div>
      <div className="window-navigation"><div className="tile-miniature" aria-hidden="true">{Array.from({length: 16}, (_, index) => <i key={index} className={tile === index ? 'miniature-active' : ''} />)}</div><p>Move a window across the image. The planner’s job is to arrange the work within a memory budget.</p></div>
      <button type="button" onClick={() => setTile(value => (value + 1) % 16)}>Move the window</button><small aria-live="polite">Illustrated traversal · row {Math.floor(tile / 4) + 1}, column {tile % 4 + 1}</small>
    </>;
    if (slug === 'echoes') return <>
      <strong>Choose somewhere to wander.</strong><div className="environment-choices">{[['Library', 'echoes.webp'], ['Castle exterior', 'echoes-castle.webp']].map(([label, image], index) => <button type="button" key={label} aria-pressed={castle === Boolean(index)} onClick={() => setCastle(Boolean(index))}><img src={`/portfolio/${image}`} alt="" width="150" height="85" loading="lazy" /><span>{label}</span></button>)}</div>
      <small aria-live="polite">{castle ? 'Castle exterior · modular architecture study.' : 'Sunlit library · interior environment study.'} Both are works in progress.</small>
    </>;
    if (slug === 'genmol') return <>
      <div className="experiment-heading"><strong>Fill in the molecular alphabet.</strong><span>SMILES</span></div>
      <div className="demask-sequence" aria-label={`${step} of 3 example tokens revealed`}>{['C', 'C', 'O'].map((token, index) => <span key={index} className={index < step ? 'token-visible' : ''}>{index < step ? token : '?'}</span>)}<span className="molecule-name">{step === 3 ? 'CCO / ethanol' : 'A tiny example'}</span></div>
      <button type="button" onClick={() => setStep(value => (value + 1) % 4)}>{step === 3 ? 'Mask it again' : 'Reveal a token'}</button><small aria-live="polite">{step === 3 ? 'A parseable structure is the first check. GenMol also studies uniqueness and novelty.' : 'Illustrative sequence · a fixed example of unmasking, separate from model inference.'}</small>
    </>;
    if (slug === 'crucible') return <>
      <div className="experiment-heading"><strong>A failure you can revisit.</strong><span>Seed 1337</span></div>
      <div className="event-sequence" aria-hidden="true">{Array.from({length: 12}, (_, index) => <i key={index} className={index === (step === 3 ? 1 : step * 4 + 1) ? 'event-current' : ''} />)}</div>
      <div className="replay-explanation" aria-live="polite"><strong>{replay[step][0]}</strong><p>{replay[step][1]}</p></div>
      <button type="button" onClick={() => setStep(value => (value + 1) % replay.length)}>{step === 3 ? 'Replay the sequence' : 'Next event'}</button><small>Concept walkthrough · deterministic scheduling.</small>
    </>;
    if (slug === 'cancerfusion') return <>
      <strong>Architecture and evidence, side by side.</strong><div className="experiment-tabs">{['Evaluated studies', 'Prototype architecture'].map((label, index) => <button type="button" key={label} aria-pressed={architecture === Boolean(index)} onClick={() => setArchitecture(Boolean(index))}>{label}</button>)}</div>
      <div className="evidence-inputs" aria-hidden="true">{['Clinical', 'RNA', 'Pathology', 'Radiology'].map((name, index) => <span key={name} className={architecture || index < 2 ? 'input-active' : ''}>{name}</span>)}</div>
      <p aria-live="polite">{architecture ? 'The interface accepts four types of input. Evaluation of the full four-input model remains pending.' : 'Completed survival studies cover clinical and RNA inputs. The other modalities remain part of the prototype architecture.'}</p>
    </>;
    return <>
      <strong>Follow a student through the platform.</strong><div className="registration-path">{registration.map(([label], index) => <button type="button" key={label} aria-pressed={step === index} onClick={() => setStep(index)}>{label}</button>)}</div>
      <p aria-live="polite">{registration[step][1]}</p><small>A walkthrough of the event workflow.</small>
    </>;
  }

  return (
    <article className={`project-panel panel-${slug}`}>
      <a className="panel-visual" href={`/projects/${slug}/`} aria-label={`Explore ${project.title}`}>
        {slug === 'zenith' ? <ZenithBanner stage={step} /> : slug === 'echoes' && castle ? <div className="cover evidence-cover evidence-echoes"><img src="/portfolio/echoes-castle.webp" alt="Exterior architecture of the modular castle environment" width="1000" height="563" loading="lazy" /></div> : <ProjectBanner project={project} />}
        {slug === 'tessera' && <div className="raster-window-grid" aria-hidden="true">{Array.from({length: 16}, (_, index) => <span key={index} className={tile === index ? 'window-active' : ''} />)}</div>}
        <span className="visual-project-label">{project.title}</span>
      </a>
      <div className="panel-content">
        <p className="eyebrow">{area}</p><h3>{headline}</h3><p>{project.summary}</p>
        <div className={`project-experiment experiment-${slug}`} aria-label={`Explore an idea from ${project.title}`}>{experiment()}</div>
        <div className="panel-bottom"><span>{project.title}</span><a className="text-link" href={`/projects/${slug}/`}>Explore project</a></div>
      </div>
    </article>
  );
}
