import { projectSlug, type Project } from '../lib/portfolio';
import ProjectCover from './ProjectCover';
import { projectMedia } from '../lib/project-media';
import ProjectArtwork, { artworkTheme } from './ProjectArtwork';
import ZenithBanner from './ZenithBanner';

const illustrated = [
  'ignite',
  'needle',
  'echoes',
  'tessera',
  'crucible',
  'genmol',
];

export default function ProjectBanner({ project }: { project: Project }) {
  const slug = projectSlug(project);
  if (slug === 'zenith') return <ZenithBanner />;
  const media = projectMedia[slug]?.[0];
  if (media)
    return (
      <div className={`cover evidence-cover evidence-${slug}`}>
        <img
          src={media.src}
          alt={media.alt}
          width="1365"
          height="900"
          loading="lazy"
        />
      </div>
    );
  if (illustrated.includes(slug)) return <ProjectCover slug={slug} />;
  if (slug === 'cancerfusion') {
    return (
      <div className="cover cancer-banner" aria-hidden="true">
        <div className="cancer-grid" />
        <div className="modality-map">
          {['Clinical', 'RNA', 'Pathology', 'Radiology'].map((name, i) => (
            <span key={name} className={`modality modality-${i}`}>
              <i />
              {name}
            </span>
          ))}
          <span className="fusion-core">
            <i />
            <i />
            <i />
            <i />
          </span>
        </div>
        <div className="cancer-banner-label">
          <span>Multimodal research</span>
          <strong>
            CancerFusion <em>AI</em>
          </strong>
        </div>
      </div>
    );
  }
  const theme = artworkTheme(project);
  return (
    <div className={`cover designed-banner theme-${theme}`} aria-hidden="true">
      <ProjectArtwork theme={theme} />
      <div className="artwork-signature">
        <strong>{project.title}</strong>
        <span>{project.categories[0]}</span>
      </div>
    </div>
  );
}
