import { SITE } from '@/config/seo.js';

/** /robots.txt: everything crawlable, with the sitemap declared. */
export default function robots() {
  return {
    rules: [{ userAgent: '*', allow: '/' }],
    sitemap: `${SITE.url}/sitemap.xml`,
    host: SITE.url,
  };
}
