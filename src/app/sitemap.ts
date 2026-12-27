import type { MetadataRoute } from 'next';
import { origin, pages, projects } from './seo';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...Object.keys(pages).map((id) => ({
      url: origin + (id === 'home' ? '' : '/' + id),
    })),
    ...projects.map((p) => ({
      url: origin + '/projects/' + p.slug,
    })),
  ];
}
