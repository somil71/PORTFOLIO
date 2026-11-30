'use client';

import { useState } from 'react';
import { email, github, linkedin } from '../lib/portfolio';

export default function ContactFooter() {
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'failed'>(
    'idle',
  );

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setCopyState('copied');
    } catch {
      setCopyState('failed');
    }
  }

  return (
    <footer
      id="contact"
      className="contact-finale"
      aria-labelledby="contact-title"
    >
      <div className="shell">
        <div className="contact-prelude">
          <span>Let&apos;s connect</span>
          <span>Projects, questions &amp; conversations.</span>
        </div>
        <div className="contact-composition">
          <div className="contact-greeting">
            <h2 id="contact-title">
              Say
              <br />
              <em>hello.</em>
            </h2>
            <p>
              Have a project in mind?
              <br />
              I&apos;d like to hear about it.
            </p>
          </div>
          <div className="contact-letter">
            <div className="letter-recipient">
              <span>To</span>
              <strong>Somil Jha</strong>
              <span>Software developer</span>
            </div>
            <span className="letter-stamp" aria-hidden="true">
              <i>sj.</i>
            </span>
            <a className="letter-email" href={`mailto:${email}`}>
              {email}
            </a>
            <div className="letter-actions">
              <a href={`mailto:${email}`}>Write an email</a>
              <button type="button" onClick={copyEmail}>
                {copyState === 'copied' ? 'Email copied' : 'Copy address'}
              </button>
            </div>
            <p className="copy-feedback" role="status">
              {copyState === 'copied'
                ? 'Email address copied to your clipboard.'
                : copyState === 'failed'
                  ? 'Select the address above to copy it, or choose Write an email.'
                  : ''}
            </p>
          </div>
        </div>
        <div className="contact-socials">
          <a href={github}>
            <span>Explore the code</span>
            <strong>GitHub</strong>
            <small>somil71</small>
          </a>
          <a href={linkedin}>
            <span>Connect professionally</span>
            <strong>LinkedIn</strong>
            <small>Somil Jha</small>
          </a>
        </div>
        <div className="contact-colophon">
          <span>Somil Jha · Developer portfolio</span>
          <a href="#main">Back to top</a>
        </div>
      </div>
    </footer>
  );
}
