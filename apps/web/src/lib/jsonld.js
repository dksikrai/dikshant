/**
 * schema.org JSON-LD for each route. Rendered on the server (see components/JsonLd.jsx),
 * so search engines and AI crawlers read it in the first HTML response.
 * All content comes from src/config/* (single source of truth).
 */
import { services, getService, faqs } from '@/config/offer.js';
import { skillGroups } from '@/config/resume.js';
import { siteConfig } from '@/config/site.js';
import { SITE, getPageMeta } from '@/config/seo.js';
import { urlFor } from '@/lib/metadata.js';

const U = SITE.url;

const person = () => ({
  '@type': 'Person',
  '@id': `${U}/#person`,
  name: 'Dikshant Goyal',
  givenName: 'Dikshant',
  familyName: 'Goyal',
  jobTitle: 'Full-Stack Developer & Technical Consultant',
  description: getPageMeta('/').description,
  url: `${U}/`,
  image: SITE.image,
  email: siteConfig.email,
  telephone: siteConfig.phone,
  worksFor: { '@type': 'Organization', name: 'iTechPanel LLP' },
  sameAs: [siteConfig.links.linkedin, siteConfig.links.github, siteConfig.links.twitter, siteConfig.links.instagram],
  address: { '@type': 'PostalAddress', addressLocality: 'Jaipur', addressRegion: 'Rajasthan', addressCountry: 'IN' },
  knowsAbout: [...new Set(skillGroups.flatMap((g) => g.items))],
});

const serviceNode = (s) => ({
  '@type': 'Service',
  '@id': `${U}/services/${s.id}#service`,
  name: s.title,
  description: s.metaDescription,
  url: `${U}/services/${s.id}`,
  serviceType: s.title,
  provider: { '@id': `${U}/#person` },
  areaServed: 'Worldwide',
});

const faqNode = (list, id) => ({
  '@type': 'FAQPage',
  ...(id ? { '@id': id } : {}),
  mainEntity: list.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
});

const crumbs = (items) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: it.url })),
});

const professionalService = () => ({
  '@type': 'ProfessionalService',
  '@id': `${U}/#service`,
  name: 'Dikshant Goyal — Software Development & Technical Consulting',
  url: `${U}/services`,
  image: SITE.image,
  description: getPageMeta('/services').description,
  provider: { '@id': `${U}/#person` },
  areaServed: 'Worldwide',
  availableLanguage: ['en', 'hi'],
  address: { '@type': 'PostalAddress', addressLocality: 'Jaipur', addressRegion: 'Rajasthan', addressCountry: 'IN' },
  email: siteConfig.email,
  telephone: siteConfig.phone,
  contactPoint: { '@type': 'ContactPoint', contactType: 'sales', email: siteConfig.email, telephone: siteConfig.phone, availableLanguage: ['en', 'hi'] },
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Services',
    itemListElement: services.map((s) => ({ '@type': 'Offer', itemOffered: serviceNode(s) })),
  },
});

const website = () => ({
  '@type': 'WebSite',
  '@id': `${U}/#website`,
  url: `${U}/`,
  name: SITE.name,
  alternateName: 'Dikshant Goyal',
  description: getPageMeta('/').description,
  inLanguage: 'en',
  publisher: { '@id': `${U}/#person` },
});

/** Page-level WebPage-style node shared by every route. */
const webpage = (path, type, extra = {}) => {
  const page = getPageMeta(path);
  return {
    '@type': type,
    '@id': `${urlFor(page.path)}#webpage`,
    url: urlFor(page.path),
    name: page.title,
    description: page.description,
    isPartOf: { '@id': `${U}/#website` },
    inLanguage: 'en',
    primaryImageOfPage: { '@type': 'ImageObject', url: SITE.image, width: 1200, height: 630 },
    ...extra,
  };
};

const home = { name: 'Home', url: `${U}/` };

/** Returns the @graph for a route path, or null when the route has no structured data. */
export const jsonLdFor = (path) => {
  const clean = path.replace(/\/+$/, '') || '/';
  let graph = null;

  if (clean === '/') {
    graph = [website(), webpage(clean, 'ProfilePage', { about: { '@id': `${U}/#person` } }), person(), professionalService(), faqNode(faqs, `${U}/#faq`)];
  } else if (clean === '/services') {
    graph = [
      website(),
      webpage(clean, 'CollectionPage', { about: { '@id': `${U}/#service` } }),
      person(),
      professionalService(),
      {
        '@type': 'ItemList',
        itemListElement: services.map((s, i) => ({ '@type': 'ListItem', position: i + 1, url: `${U}/services/${s.id}`, name: s.title })),
      },
      crumbs([home, { name: 'Services', url: `${U}/services` }]),
    ];
  } else if (clean === '/resume') {
    graph = [
      website(),
      webpage(clean, 'ProfilePage', { mainEntity: { '@id': `${U}/#person` } }),
      person(),
      crumbs([home, { name: 'Resume', url: `${U}/resume` }]),
    ];
  } else if (clean.startsWith('/services/')) {
    const s = getService(clean.split('/')[2]);
    if (!s) return null;
    graph = [
      website(),
      webpage(clean, 'WebPage', { mainEntity: { '@id': `${U}/services/${s.id}#service` } }),
      person(),
      serviceNode(s),
      faqNode(s.faqs),
      crumbs([home, { name: 'Services', url: `${U}/services` }, { name: s.title, url: `${U}/services/${s.id}` }]),
    ];
  }

  return graph ? { '@context': 'https://schema.org', '@graph': graph } : null;
};
