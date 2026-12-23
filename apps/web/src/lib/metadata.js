import { SITE, getPageMeta } from '@/config/seo.js';

/** Absolute canonical URL for a route path ("/" has no trailing slash, matching the sitemap). */
export const urlFor = (path) => (path === '/' ? SITE.url : `${SITE.url}${path}`);

/**
 * Next.js Metadata object for a route. Used by layout/page `metadata` and `generateMetadata`,
 * so titles, canonicals, Open Graph, Twitter and robots are rendered on the server.
 */
export const buildMetadata = (path) => {
  const page = getPageMeta(path);
  const url = urlFor(page.path);
  const ogTitle = page.ogTitle || page.title;
  const indexable = !page.noindex;

  return {
    title: { absolute: page.title },
    description: page.description,
    keywords: page.keywords,
    robots: indexable
      ? {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            'max-snippet': -1,
            'max-image-preview': 'large',
            'max-video-preview': -1,
          },
        }
      : { index: false, follow: true },
    alternates: indexable
      ? { canonical: url, types: { 'text/plain': `${SITE.url}/llms.txt` } }
      : undefined,
    openGraph: {
      type: page.path === '/resume' ? 'profile' : 'website',
      siteName: SITE.name,
      locale: SITE.locale,
      url,
      title: ogTitle,
      description: page.description,
      images: [{ url: SITE.image, width: 1200, height: 630, alt: SITE.imageAlt }],
    },
    twitter: {
      card: 'summary_large_image',
      site: SITE.twitter,
      creator: SITE.twitter,
      title: ogTitle,
      description: page.description,
      images: [{ url: SITE.image, alt: SITE.imageAlt }],
    },
  };
};
