import NotFoundPage from '@/views/NotFoundPage.jsx';
import { buildMetadata } from '@/lib/metadata.js';

export const metadata = buildMetadata('/404');

export default function NotFound() {
  return <NotFoundPage />;
}
