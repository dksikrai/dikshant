import ServicesPage from '@/views/ServicesPage.jsx';
import JsonLd from '@/components/JsonLd.jsx';
import { buildMetadata } from '@/lib/metadata.js';
import { jsonLdFor } from '@/lib/jsonld.js';

export const metadata = buildMetadata('/services');

export default function Page() {
  return (
    <>
      <JsonLd data={jsonLdFor('/services')} />
      <ServicesPage />
    </>
  );
}
