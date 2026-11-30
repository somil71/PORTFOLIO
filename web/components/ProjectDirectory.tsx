'use client';

import { useState } from 'react';
import ProjectBanner from './ProjectBanner';
import { projectHooks } from '../lib/project-hooks';
import {
  github,
  categories,
  projects,
  projectSlug,
  selectedProjectTitles,
  type Category,
} from '../lib/portfolio';

export default function ProjectDirectory() {
  const [category, setCategory] = useState<Category | 'All'>('All');
  const [query, setQuery] = useState('');
  const [expanded, setExpanded] = useState(false);
  const term = query.trim().toLowerCase();
  const selected = selectedProjectTitles.map(
    (title) => projects.find((project) => project.title === title)!,
  );
  const ordered = [
    ...selected,
    ...projects.filter(
      (project) => !selectedProjectTitles.includes(project.title),
    ),
  ];
  const matches = ordered.filter(
    (p) =>
      (category === 'All' || p.categories.includes(category)) &&
      [p.title, p.summary, p.stack, p.academic, ...p.categories]
        .join(' ')
        .toLowerCase()
        .includes(term),
  );
  const limited = !expanded && category === 'All' && !term;
  const visible = limited ? selected : matches;

  return (
    <section id="directory" className="section directory shell">
      <div className="section-heading">
        <h2>
          Project collection<span>.</span>
        </h2>
        <label className="search-field">
          <span aria-hidden="true" className="search-icon" />
          <input
            type="search"
            aria-label="Search projects by name, topic or technology"
            placeholder="Search projects or skills"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
      </div>
      <div
        className="filters"
        role="group"
        aria-label="Filter projects by area"
      >
        {(['All', ...categories] as const).map((c) => (
          <button
            type="button"
            key={c}
            aria-pressed={category === c}
            onClick={() => {
              setCategory(c);
              setExpanded(false);
            }}
          >
            {c}
          </button>
        ))}
      </div>
      <p className="results-count" role="status">
        {limited
          ? `${selected.length} selected projects`
          : `${matches.length} ${matches.length === 1 ? 'project' : 'projects'}`}
      </p>
      <ul className="directory-cards" id="project-collection">
        {visible.map((p) => (
          <li key={p.title} className="directory-card">
            <a
              className="directory-banner-link"
              href={`/projects/${projectSlug(p)}/`}
              aria-label={`Explore ${p.title}`}
            >
              <ProjectBanner project={p} />
            </a>
            <div className="directory-card-body">
              <span className="row-meta">
                {p.academic ?? p.categories.join(' / ')}
              </span>
              <h3>
                <a href={`/projects/${projectSlug(p)}/`}>{p.title}</a>
              </h3>
              <p>{p.summary}</p>
              {projectHooks[projectSlug(p)] && (
                <details className="directory-insight">
                  <summary>{projectHooks[projectSlug(p)][0]}</summary>
                  <p>{projectHooks[projectSlug(p)][1]}</p>
                </details>
              )}
              <div className="directory-card-footer">
                <small>{p.stack}</small>
                <a className="text-link" href={`/projects/${projectSlug(p)}/`}>
                  Explore project
                </a>
              </div>
            </div>
          </li>
        ))}
      </ul>
      {!matches.length && (
        <div className="empty-results">
          <p>No projects match this search.</p>
          <button
            className="text-link"
            type="button"
            onClick={() => {
              setCategory('All');
              setQuery('');
            }}
          >
            Clear filters
          </button>
        </div>
      )}
      <div className="directory-footer">
        {category === 'All' && !term && projects.length > selected.length && (
          <button
            className="button outline"
            aria-controls="project-collection"
            type="button"
            aria-expanded={expanded}
            onClick={() => {
              setExpanded((value) => !value);
              if (expanded)
                document.getElementById('directory')?.scrollIntoView();
            }}
          >
            {expanded
              ? 'Close archive'
              : `Explore the archive (${projects.length - selected.length} more projects)`}
          </button>
        )}
        <a className="text-link" href={`${github}?tab=repositories`}>
          Full repository index on GitHub
        </a>
      </div>
    </section>
  );
}
