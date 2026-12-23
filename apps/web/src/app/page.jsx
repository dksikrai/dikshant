import HomePage from '@/views/HomePage.jsx';
import JsonLd from '@/components/JsonLd.jsx';
import { buildMetadata } from '@/lib/metadata.js';
import { jsonLdFor } from '@/lib/jsonld.js';

export const metadata = buildMetadata('/');

export default function Page() {
  return (
    <>
      <JsonLd data={jsonLdFor('/')} />
      <HomePage />
    </>
  );
}
