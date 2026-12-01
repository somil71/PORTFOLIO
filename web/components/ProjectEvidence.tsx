import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { projectEvidence } from '../lib/project-evidence';

export default function ProjectEvidence({ slug }: { slug: string }) {
  const evidence = projectEvidence[slug];
  if (!evidence) return null;
  const capture = readFileSync(join(process.cwd(), 'public', 'portfolio', 'evidence', evidence.file), 'utf8');
  const lines = capture.split('\n');
  const preview = lines.length > 25 ? [...lines.slice(0, 17), '… excerpt …', ...lines.slice(-6)].join('\n') : capture;
  return (
    <section id="evidence" className="project-proof shell" aria-labelledby="evidence-title">
      <div className="proof-explanation"><p className="eyebrow">From the build · {evidence.kind}</p><h2 id="evidence-title">{evidence.title}</h2><p>{evidence.summary}</p><div className="proof-links"><a className="text-link" href={`/portfolio/evidence/${evidence.file}`}>Open the full artifact</a><a className="text-link" href={evidence.source}>Inspect the source</a></div><p className="proof-scope">{evidence.scope}</p></div>
      <div className="proof-capture"><div><span>{evidence.file}</span><span>Evidence snapshot</span></div><pre tabIndex={0} aria-label={`${evidence.kind} excerpt`}>{preview}</pre></div>
    </section>
  );
}
