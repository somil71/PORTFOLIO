import ExperienceTimeline from './ExperienceTimeline';
import SkillExplorer from './SkillExplorer';

export default function AboutWorkbench() {
  return (
    <section id="about" className="about-workbench">
      <div className="shell section">
        <div className="about-introduction">
          <div><p className="eyebrow"><span className="short-rule" /> The person behind the projects</p><h2>Different tools.<br /><em>One curious mind.</em></h2></div>
          <div className="about-person-note"><div className="about-portrait"><div className="portrait-art"><img className="portrait-person" src="/portfolio/somil.avif" width="1024" height="1280" alt="Somil Jha" loading="lazy" /></div></div><div><strong>Somil, away from the editor.</strong><p>A B.Tech Computer Science student at IILM University, Greater Noida. AI &amp; machine learning, class of 2028. I also lead a campus developer community and build game environments.</p><a className="text-link" href="#events">Meet the community side ↗</a></div></div>
        </div>
        <SkillExplorer />
        <div className="about-footnote"><span>Skills make more sense when you see what they helped build.</span><a className="text-link" href="#credentials">Explore my credentials ↗</a></div>
        <ExperienceTimeline />
      </div>
    </section>
  );
}
