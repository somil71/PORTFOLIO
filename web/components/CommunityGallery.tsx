export default function CommunityGallery() {
  return (
    <div className="community-gallery">
      <figure className="community-main">
        <img
          src="/portfolio/gdg-team.webp"
          width="1000"
          height="750"
          alt="GDG IILM team and participants gathered in a classroom"
          loading="lazy"
        />
        <figcaption>
          People behind the programme · GDG IILM community archive
        </figcaption>
      </figure>
      <figure>
        <img
          src="/portfolio/gdg-workshop.webp"
          width="1000"
          height="750"
          alt="A GDG IILM session with students seated in a classroom"
          loading="lazy"
        />
        <figcaption>Learning together · GDG IILM community archive</figcaption>
      </figure>
      <figure className="community-poster">
        <img
          src="/portfolio/gdg-web-workshop.webp"
          width="1000"
          height="570"
          alt="Web Development Workshop poster dated 27 December 2024 at 6 pm"
          loading="lazy"
        />
        <figcaption>
          Web Development Workshop ·{' '}
          <time dateTime="2024-12-27">27 Dec 2024</time>
        </figcaption>
      </figure>
      <p className="community-source">
        Photos and event poster from the{' '}
        <a href="https://github.com/somil71/gdgiilm">GDG IILM community site</a>
        .
      </p>
    </div>
  );
}
