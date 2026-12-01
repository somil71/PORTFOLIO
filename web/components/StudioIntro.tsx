'use client';

import { useState } from 'react';

const explorations = [
  { area: 'Developer tools', title: 'Needle', question: 'Where do you start in unfamiliar code?', detail: 'A local search engine for finding a function and following its connections.', image: 'needle-search.webp', source: 'Actual local search / 52 indexed files', href: 'needle', alt: 'Needle local search returning a matching Rust function', label: 'Look inside Needle', position: '50% 0%' },
  { area: 'Game worlds', title: 'Echoes of the Forgotten', question: 'What makes a place feel real?', detail: 'From modular stonework to a sunlit library you could step into.', image: 'echoes.webp', source: 'Blender environment study / work in progress', href: 'echoes', alt: 'Sunlit stone arches and timber detailing in the Echoes library environment', label: 'Explore the world', position: '50% 50%' },
  { area: 'Web & full stack', title: 'Momentum', question: 'How do you give a festival a front door?', detail: 'An event guide connecting the programme, people and places of a campus festival.', image: 'momentum-interface.webp', source: 'Runnable local frontend', href: 'momentum', alt: 'Momentum festival website with its event identity and navigation', label: 'Explore the website', position: '50% 0%' },
  { area: 'AI & systems', title: 'Tessera', question: 'What if the image is bigger than memory?', detail: 'Planning how a vision model can work through a large satellite image.', image: 'tessera-raster.webp', source: 'Sentinel-2 input raster / project evidence', href: 'tessera', alt: 'Coastline and fields in a Sentinel-2 raster used in Tessera', label: 'Explore the planner', position: '50% 50%' },
];

export default function StudioIntro() {
  const [selected, setSelected] = useState(0);
  const project = explorations[selected];
  return (
    <section className="curiosity-intro" aria-labelledby="intro-name">
      <div className="shell curiosity-layout">
        <div className="curiosity-copy">
          <p className="intro-person">Somil Jha <span>Full-stack developer / systems & AI</span></p>
          <h1 id="intro-name">One question.<br />Another<br /><em>rabbit hole.</em></h1>
          <p className="curiosity-description">I’m Somil Jha, a Computer Science & AI/ML student at IILM University. I independently build full-stack applications, systems tools and research prototypes—and explore game worlds along the way.</p>
          <div className="curiosity-actions"><a className="intro-work-link" href="#work">Explore my work<span className="scroll-line" aria-hidden="true" /></a><a href="/portfolio/Somil-Jha-Resume.pdf" download="Somil-Jha-Resume.pdf">Résumé (PDF)</a><a href="#about">About me</a></div>
          <div className="intro-personal-note"><div className="intro-small-portrait"><img className="portrait-person" src="/portfolio/somil.avif" alt="Somil Jha" width="1024" height="1280" /></div><p>Computer Science + AI/ML<br /><span>IILM University / Class of 2028</span></p><a href="/portfolio/Somil-Jha-Resume.pdf" download="Somil-Jha-Resume.pdf">Résumé</a></div>
        </div>
        <div className="curiosity-work">
          <div className="preview-invitation"><span>A few places curiosity took me</span><span className="preview-dial" aria-hidden="true">✦</span></div>
          <div id="intro-project" className={`curiosity-preview preview-${project.href}`}>
            <a href={`/projects/${project.href}/`} className="curiosity-scene" aria-label={`${project.label} / ${project.title}`}>
              <img key={project.image} src={`/portfolio/${project.image}`} alt={project.alt} width="1000" height="700" style={{objectPosition: project.position}} fetchPriority={selected === 0 ? 'high' : 'auto'} />
              <span className="scene-origin">{project.source}</span>
              <span className="scene-project" key={project.href}><span>{project.area}</span><strong>{project.title}</strong><span className="scene-open">{project.label}</span></span>
            </a>
            <div className="curiosity-question" aria-live="polite" aria-atomic="true"><h2>{project.question}</h2><p>{project.detail}</p></div>
          </div>
          <div className="curiosity-switcher" aria-label="Choose a project to explore">{explorations.map((item, index) => <button type="button" aria-pressed={selected === index} aria-controls="intro-project" key={item.href} onClick={() => setSelected(index)}><span className="switcher-image"><img src={`/portfolio/${item.image}`} alt="" width="80" height="60" loading="lazy" /></span><span>{item.area}</span><i aria-hidden="true" /></button>)}</div>
        </div>
      </div>
      <div className="curiosity-bottom shell"><a href="#work"><span className="scroll-line" aria-hidden="true" /> Keep exploring</a><p>Built with code. Shaped by curiosity.</p><a href="#events">And sometimes, with a whole community.</a></div>
    </section>
  );
}
