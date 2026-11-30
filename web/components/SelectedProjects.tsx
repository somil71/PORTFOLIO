import { projects } from '../lib/portfolio';
import ProjectBanner from './ProjectBanner';

const selections = [
  ['ignite', 'Bringing a campus together.', 'Web & community'],
  ['needle', 'Find your way through any codebase.', 'Developer tools'],
  ['tessera', 'Big images. Small memory budgets.', 'AI infrastructure'],
  ['echoes', 'A world, one stone at a time.', 'Games & environments'],
  ['crucible', 'Make the elusive bug repeatable.', 'Distributed systems'],
  ['cancerfusion', 'Bringing research into a workspace.', 'Major project'],
  ['genmol', 'Learning by rebuilding the research.', 'Academic research'],
];

export default function SelectedProjects() {
  return (
    <section id="work" className="studio-work" aria-labelledby="work-title">
      <div className="section-heading shell">
        <div>
          <p className="eyebrow">From the studio</p>
          <h2 id="work-title">
            Different worlds.
            <br />
            <em>Same curiosity.</em>
          </h2>
        </div>
        <a className="text-link" href="#directory">
          Explore all projects
        </a>
      </div>
      <div className="project-stack shell">
        {selections.map(([slug, headline, area]) => {
          const project = projects.find((p) => p.study === slug)!;
          return (
            <article className={`project-panel panel-${slug}`} key={slug}>
              <div className="panel-visual">
                <ProjectBanner project={project} />
              </div>
              <div className="panel-content">
                <p className="eyebrow">{area}</p>
                <h3>{headline}</h3>
                <p>{project.summary}</p>
                <div className="panel-bottom">
                  <span>{project.title}</span>
                  <a className="button outline" href={`/projects/${slug}/`}>
                    Explore project
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
