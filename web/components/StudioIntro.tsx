'use client';

import { useRef, type PointerEvent } from 'react';

export default function StudioIntro() {
  const stage = useRef<HTMLDivElement>(null);
  function move(event: PointerEvent<HTMLDivElement>) {
    if (
      event.pointerType !== 'mouse' ||
      matchMedia('(prefers-reduced-motion: reduce)').matches ||
      document.documentElement.classList.contains('motion-paused')
    )
      return;
    const box = event.currentTarget.getBoundingClientRect();
    stage.current?.style.setProperty(
      '--portrait-shift',
      `${((event.clientX - box.left) / box.width - 0.5) * 12}px`,
    );
  }
  return (
    <section className="personal-poster" aria-labelledby="intro-name">
      <div className="poster-meta shell">
        <span>Software, systems & a sense of curiosity.</span>
        <span>India / IILM University</span>
      </div>
      <div
        className="poster-composition shell"
        ref={stage}
        onPointerMove={move}
        onPointerLeave={() =>
          stage.current?.style.setProperty('--portrait-shift', '0px')
        }
      >
        <h1 className="poster-name" id="intro-name">
          <span>Somil</span>
          <em>Jha.</em>
        </h1>
        <div className="poster-portrait">
          <div className="portrait-halo" aria-hidden="true" />
          <img
            className="portrait-person"
            src="/portfolio/somil.avif"
            width="1024"
            height="1280"
            alt="Somil Jha"
            fetchPriority="high"
          />
        </div>
        <span className="poster-handnote">
          CS + AI/ML
          <br />
          <em>Class of 2028.</em>
        </span>
        <div className="poster-bio">
          <p>
            I write code, build worlds,
            <br />
            and bring people together.
          </p>
          <div className="poster-bio-links">
            <a href="#about">A little about me</a>
            <a
              href="/portfolio/Somil-Jha-Resume.pdf"
              download="Somil-Jha-Resume.pdf"
            >
              Résumé (PDF)
            </a>
          </div>
        </div>
        <a className="poster-project-tag" href="/projects/echoes/">
          <span className="tag-crop">
            <img
              src="/portfolio/echoes.webp"
              width="1000"
              height="563"
              alt="A sunlit library in the game world I’m building"
            />
          </span>
          <span>
            Currently building worlds
            <br />
            <strong>Echoes of the Forgotten</strong>
          </span>
        </a>
      </div>
      <div className="poster-index shell">
        <span>Explore my work</span>
        <a href="#directory">Web & full stack</a>
        <a href="/projects/needle/">Developer tools</a>
        <a href="/projects/tessera/">AI & research</a>
        <a href="/projects/echoes/">Games & 3D</a>
      </div>
      <div className="poster-ticker" aria-hidden="true">
        <div>
          <span>WEB APPS / DEVELOPER TOOLS / AI RESEARCH / GAME WORLDS</span>
          <i>✳</i>
          <span>WEB APPS / DEVELOPER TOOLS / AI RESEARCH / GAME WORLDS</span>
          <i>✳</i>
        </div>
      </div>
    </section>
  );
}
