import { SITE_URL, SITEMAP_PATHS } from '#lib/site.js';
import type { RequestHandler } from './$types';

// Written to build/sitemap.xml at build time (not sitemap.xml/index.html)
export const prerender = true;
export const trailingSlash = 'never';

export const GET: RequestHandler = () => {
	const urls = SITEMAP_PATHS.map((path) => `\t<url>\n\t\t<loc>${SITE_URL}${path}</loc>\n\t</url>`).join('\n');
	const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
	return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
