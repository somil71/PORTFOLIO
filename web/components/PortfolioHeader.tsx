import ThemeToggle from './ThemeToggle';

export default function PortfolioHeader() {
  return (
    <header className="site-header shell">
      <a className="brand" href="/" aria-label="Somil Jha, home">
        <svg className="signature-mark" viewBox="0 0 48 48" fill="none" aria-hidden="true"><path d="M29 9H14L6 17l17 14-8 8H3M45 9v20L33 41H21" stroke="currentColor" strokeWidth="4" strokeLinejoin="miter"/><path d="m32 7 8 8M29 15l8 8" stroke="currentColor" strokeWidth="2"/></svg>
        <span className="brand-wordmark">Somil Jha<span>Developer. Explorer.</span></span>
      </a>
      <nav className="main-nav" aria-label="Main navigation">
        <a href="/#work">Projects</a>
        <a href="/#about">About &amp; skills</a>
        <a href="/#events">Events</a>
      </nav>
      <div className="header-actions">
        <ThemeToggle />
        <a className="contact-link" href="/#contact">Get in touch</a>
      </div>
    </header>
  );
}
