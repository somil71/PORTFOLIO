import type { MetadataRoute } from 'next';
import { projects, projectSlug } from '../lib/portfolio';
import { siteUrl } from '../lib/site';

export const dynamic = 'force-static';
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${siteUrl}/`, priority: 1 }, ...projects.map(project => ({ url: `${siteUrl}/projects/${projectSlug(project)}/`, priority: .7 }))];
}
