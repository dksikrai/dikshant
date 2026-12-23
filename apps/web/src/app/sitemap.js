import { allPages, SITE } from '@/config/seo.js';
import { urlFor } from '@/lib/metadata.js';

/** /sitemap.xml, generated from the same page list as the metadata. */
export default function sitemap() {
  const lastModified = new Date();
  return allPages().map((p) => ({
    url: urlFor(p.path),
    lastModified,
    changeFrequency: p.path === '/' ? 'weekly' : 'monthly',
    priority: p.path === '/' ? 1 : p.path === '/services' ? 0.9 : p.path.startsWith('/services/') ? 0.8 : 0.6,
  }));
}
