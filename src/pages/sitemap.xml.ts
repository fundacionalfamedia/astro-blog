import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

const SITE_URL = 'https://fundacionalfamedia.cl';

const staticPages = [
  '/',
  '/nosotros',
  '/programas',
  '/blog',
  '/apoya',
  '/transparencia',
  '/contacto',
];

export const GET: APIRoute = async () => {
  const posts = await getCollection('blog');

  const urls = [
    ...staticPages.map((path) => ({
      loc: `${SITE_URL}${path}`,
      lastmod: undefined as string | undefined,
    })),
    ...posts.map((post) => ({
      loc: `${SITE_URL}/blog/${post.id}`,
      lastmod: post.data.date.toISOString().slice(0, 10),
    })),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>${u.lastmod ? `\n    <lastmod>${u.lastmod}</lastmod>` : ''}
  </url>`
  )
  .join('\n')}
</urlset>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
