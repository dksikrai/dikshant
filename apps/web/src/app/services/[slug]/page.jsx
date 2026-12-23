import { notFound } from 'next/navigation';
import ServiceDetailPage from '@/views/ServiceDetailPage.jsx';
import JsonLd from '@/components/JsonLd.jsx';
import { buildMetadata } from '@/lib/metadata.js';
import { jsonLdFor } from '@/lib/jsonld.js';
import { services, getService } from '@/config/offer.js';

// Every service is prerendered at build time; unknown slugs return a real 404.
export const dynamicParams = false;

export const generateStaticParams = () => services.map((s) => ({ slug: s.id }));

export async function generateMetadata({ params }) {
  const { slug } = await params;
  return buildMetadata(`/services/${slug}`);
}

export default async function Page({ params }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();
  return (
    <>
      <JsonLd data={jsonLdFor(`/services/${slug}`)} />
      <ServiceDetailPage service={service} />
    </>
  );
}
