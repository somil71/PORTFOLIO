export default function PortfolioHeader() {
  return (
    <header className="site-header shell">
      <a className="brand" href="/" aria-label="Somil Jha, home">
        <span className="monogram" aria-hidden="true">
          sj<span>.</span>
        </span>
        Somil Jha
      </a>
      <nav className="main-nav" aria-label="Main navigation">
        <a href="/#work">Projects</a>
        <a href="/#about">About &amp; skills</a>
        <a href="/#events">Events</a>
      </nav>
      <a className="contact-link" href="/#contact">
        Get in touch
      </a>
    </header>
  );
}
