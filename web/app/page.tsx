import PortfolioHeader from '../components/PortfolioHeader';
import Credentials from '../components/Credentials';
import StudioIntro from '../components/StudioIntro';
import StudioMotion from '../components/StudioMotion';
import SelectedProjects from '../components/SelectedProjects';
import ProjectDirectory from '../components/ProjectDirectory';
import ContactFooter from '../components/ContactFooter';
import AboutWorkbench from '../components/AboutWorkbench';
import CommunityGallery from '../components/CommunityGallery';
import CommunityEvents from '../components/CommunityEvents';

export default function HomePage() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <div className="poster-header">
        <PortfolioHeader />
      </div>
      <StudioMotion />
      <main id="main">
        <StudioIntro />
        <SelectedProjects />
        <ProjectDirectory />
        <AboutWorkbench />
        <Credentials />
        <section className="section shell events" id="events">
          <div className="section-heading">
            <h2>
              Events &amp; community<span>.</span>
            </h2>
          </div>
          <CommunityGallery />
          <CommunityEvents />
        </section>
      </main>
      <ContactFooter />
    </>
  );
}
