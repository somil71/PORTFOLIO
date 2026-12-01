import { notFound } from 'next/navigation';
import PortfolioHeader from '../../../components/PortfolioHeader';
import StudioMotion from '../../../components/StudioMotion';
import { projectMedia, liveProjects } from '../../../lib/project-media';
import ProjectBanner from '../../../components/ProjectBanner';
import {
  email,
  github,
  projects,
  projectSlug,
  studies,
} from '../../../lib/portfolio';
import { projectDetails } from '../../../lib/project-details';
import ProjectEvidence from '../../../components/ProjectEvidence';
import { projectEvidence } from '../../../lib/project-evidence';

export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map((project) => ({ slug: projectSlug(project) }));
}

type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((item) => projectSlug(item) === slug);
  return project
    ? { title: `${project.title} — Somil Jha`, description: project.summary,
        alternates: { canonical: `/projects/${slug}/` },
        openGraph: { title: `${project.title} — Somil Jha`, description: project.summary, images: ['/portfolio/social-card.png'] } }
    : {};
}

export default async function StudyPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((item) => projectSlug(item) === slug);
  if (!project) notFound();
  const detail = projectDetails[slug];
  const note = studies[slug];
  const media = projectMedia[slug] ?? [];
  const liveUrl = liveProjects[slug];
  const related = projects
    .filter((item) => item !== project)
    .sort((left, right) =>
      Number(right.categories.some((category) => project.categories.includes(category))) -
      Number(left.categories.some((category) => project.categories.includes(category))),
    )
    .slice(0, 3);
  const tools = project.stack.split(',').map((tool) => tool.trim());
  return (
    <>
      <a className="skip" href="#case-main">
        Skip to content
      </a>
      <PortfolioHeader />
      <StudioMotion />
      <main id="case-main" className="case-page">
        <div className="case-breadcrumb shell">
          <a className="text-link" href="/#directory">
            All projects
          </a>
          <span aria-hidden="true">/</span>
          <span>{project.title}</span>
        </div>
        <header className="case-heading shell">
          <p className="eyebrow">
            <span className="short-rule" />
            {project.academic ?? project.categories.join(' / ')}
          </p>
          <h1>
            {project.title}
            <span>.</span>
          </h1>
          <div className="case-heading-bottom">
            <p>{project.summary}</p>
            {project.repo && (
              <a className="button primary" href={`${github}/${project.repo}`}>
                View source on GitHub
              </a>
            )}
          </div>
        </header>
        <ProjectEvidence slug={slug} />
        <figure className="case-banner shell">
          <ProjectBanner project={project} />
          <figcaption>
            <span>{media[0]?.caption ?? 'Project artwork'}</span>
            {media[0] ? (
              <a href={media[0].source}>View source</a>
            ) : (
              <span>{project.academic ?? project.categories[0]}</span>
            )}
          </figcaption>
        </figure>
        <div className="case-layout shell">
          <aside className="case-sidebar">
            <h2>Project at a glance</h2>
            <dl>
              <div><dt>Implementation</dt><dd>Built independently by Somil Jha</dd></div>
              <div>
                <dt>Area</dt>
                <dd>{project.categories.join(' / ')}</dd>
              </div>
              {project.academic && (
                <div>
                  <dt>Academic work</dt>
                  <dd>
                    {project.academic}
                    {slug === 'cancerfusion' ? ' · IILM University' : ''}
                  </dd>
                </div>
              )}
              <div>
                <dt>Built with</dt>
                <dd className="case-tools">
                  {tools.map((tool) => (
                    <span key={tool}>{tool}</span>
                  ))}
                </dd>
              </div>
            </dl>
            {liveUrl && (
              <a className="button outline live-project" href={liveUrl}>
                Open live project
              </a>
            )}
            <nav aria-label="On this project">
              <a href="#overview">Overview</a>
              {projectEvidence[slug] && <a href="#evidence">Build evidence</a>}
              {detail && (
                <>
                  <a href="#workflow">How it works</a>
                  <a href="#engineering">Engineering decisions</a>
                  <a href="#scope">Current scope</a>
                </>
              )}
              {project.repo && (
                <a href="#sources">Source &amp; documentation</a>
              )}
            </nav>
          </aside>
          <div className="case-narrative">
            <section id="overview" className="case-section">
              <p className="eyebrow">The problem</p>
              <h2>{detail?.introduction ?? project.title}</h2>
              {note && <p className="case-question">{note.question}</p>}
              {detail?.contribution && (
                <dl className="case-contribution">
                  <div>
                    <dt>Contribution</dt>
                    <dd>{detail.contribution}</dd>
                  </div>
                  <div>
                    <dt>Deliverable</dt>
                    <dd>{detail.outcome}</dd>
                  </div>
                </dl>
              )}

              <p>{detail?.context ?? project.summary}</p>
              {projectEvidence[slug] && <div className="owned-work"><h3>What I built</h3><ul>{projectEvidence[slug].built.map(item => <li key={item}>{item}</li>)}</ul></div>}
            </section>
            {media.length > 1 && (
              <section className="case-section case-gallery">
                <h2>From the project.</h2>
                {media.slice(1).map((item) => (
                  <figure key={item.src}>
                    <img
                      src={item.src}
                      alt={item.alt}
                      width="1200"
                      height="800"
                      loading="lazy"
                    />
                    <figcaption>{item.caption}</figcaption>
                  </figure>
                ))}
              </section>
            )}
            {detail && (
              <>
                <section id="workflow" className="case-section">
                  <p className="eyebrow">From input to outcome</p>
                  <h2>How it works.</h2>
                  <ol className="workflow-cards">
                    {detail.flow.map(([title, text]) => (
                      <li key={title}>
                        <span className="workflow-node" aria-hidden="true" />
                        <h3>{title}</h3>
                        <p>{text}</p>
                      </li>
                    ))}
                  </ol>
                </section>
                <section id="engineering" className="case-section">
                  <p className="eyebrow">Inside the build</p>
                  <h2>The engineering choices.</h2>
                  {projectEvidence[slug] && <div className="engineering-tradeoff"><h3>{projectEvidence[slug].decision}</h3><p>{projectEvidence[slug].tradeoff}</p></div>}
                  <div className="decision-list">
                    {detail.decisions.map(([title, text]) => (
                      <article key={title}>
                        <h3>{title}</h3>
                        <p>{text}</p>
                      </article>
                    ))}
                  </div>
                </section>
                <section id="scope" className="case-section case-scope">
                  <p className="eyebrow">Where the project stands</p>
                  <h2>
                    {slug === 'cancerfusion'
                      ? 'Research & evidence.'
                      : 'Current scope.'}
                  </h2>
                  <p>{detail.scope}</p>
                  {note && <p>{note.artifact}</p>}
                </section>
              </>
            )}
            {project.repo && (
              <section id="sources" className="case-section">
                <p className="eyebrow">Explore the work</p>
                <h2>Source &amp; documentation.</h2>
                <a className="source-link" href={`${github}/${project.repo}`}>
                  <span>Project repository</span>
                  <small>github.com/somil71/{project.repo}</small>
                </a>
                {detail?.resources.map(([title, path]) => (
                  <a
                    className="source-link"
                    key={path}
                    href={`${github}/${project.repo}/${path.includes('.') ? 'blob' : 'tree'}/main/${path}`}
                  >
                    <span>{title}</span>
                    <small>{path}</small>
                  </a>
                ))}
              </section>
            )}
          </div>
        </div>
        <section className="case-related">
          <div className="shell">
            <div className="section-heading">
              <h2>
                Keep exploring<span>.</span>
              </h2>
              <a className="text-link" href="/#directory">
                Full project directory
              </a>
            </div>
            <div className="related-grid">
              {related.map((item) => (
                <a
                  key={item.title}
                  className="related-card"
                  href={`/projects/${projectSlug(item)}/`}
                >
                  <ProjectBanner project={item} />
                  <span className="row-meta">
                    {item.academic ?? item.categories[0]}
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.summary}</p>
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>
      <footer className="case-footer shell">
        <a href="/#about">More about Somil</a>
        <a className="text-link" href={`mailto:${email}`}>
          Let’s talk about a project
        </a>
      </footer>
    </>
  );
}
