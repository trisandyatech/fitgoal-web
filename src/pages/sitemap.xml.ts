import { getCollection } from 'astro:content';
import { SITE } from '../data/site';

// Generated from the guides collection, so new guides appear automatically.
// Pages that should not be indexed (join, links, delete-account, 404) are left out.
export async function GET() {
  const guides = (await getCollection('guides')).sort((a, b) => a.data.order - b.data.order);
  const paths = [
    '/',
    '/privacy/',
    '/terms/',
    '/tools/steps-to-km-calories/',
    '/guides/',
    ...guides.map((g) => `/guides/${g.id}/`),
  ];
  const xml =
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    paths.map((p) => `  <url><loc>${SITE}${p}</loc></url>`).join('\n') +
    '\n</urlset>\n';
  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
}
