'use client';

import { useEffect, useState } from 'react';

export default function StudioMotion() {
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('motion-paused', paused);
    return () => root.classList.remove('motion-paused');
  }, [paused]);
  useEffect(() => {
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    let observer: IntersectionObserver | undefined;
    function configure() {
      observer?.disconnect();
      document
        .querySelectorAll('.reveal-pending')
        .forEach((el) => el.classList.remove('reveal-pending'));
      if (preference.matches) return;
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.remove('reveal-pending');
              observer?.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.06 },
      );
      document
        .querySelectorAll(
          '.section-heading, .about-grid > div, .events li, .credential, .case-section',
        )
        .forEach((el) => {
          if (el.getBoundingClientRect().top > innerHeight) {
            el.classList.add('reveal-pending');
            observer?.observe(el);
          }
        });
    }
    configure();
    preference.addEventListener('change', configure);
    return () => {
      preference.removeEventListener('change', configure);
      observer?.disconnect();
      document
        .querySelectorAll('.reveal-pending')
        .forEach((el) => el.classList.remove('reveal-pending'));
    };
  }, []);
  return (
    <button
      className="motion-toggle"
      type="button"
      aria-pressed={paused}
      onClick={() => setPaused((value) => !value)}
    >
      {paused ? 'Resume motion' : 'Pause motion'}
    </button>
  );
}
