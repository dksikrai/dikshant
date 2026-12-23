import { readFileSync } from 'node:fs';
import path from 'node:path';
import { siteConfig } from '@/config/site.js';

/** /llms.txt: plain-text summary for AI assistants. Prerendered at build time. */
export const dynamic = 'force-static';

export function GET() {
  const template = readFileSync(path.join(process.cwd(), 'src/content/llms.template.txt'), 'utf8');
  const body = template.replace('{{EMAIL}}', siteConfig.email).replace('{{PHONE}}', siteConfig.phoneDisplay);
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
