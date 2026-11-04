import type { APIRoute } from 'astro';
import { hiddenRoutes, languages, localizePath, routes, type Lang, type RouteKey } from '../i18n/routes';
import { htmlLang } from '../i18n/ui';

// Sitemap sem dependências, com alternativas hreflang por página
export const GET: APIRoute = ({ site }) => {
	const langs = Object.keys(languages) as Lang[];
	const abs = (path: string) => new URL(path, site).href;

	// Páginas ainda sem conteúdo ficam fora do sitemap (e levam noindex)
	const urls = (Object.keys(routes) as RouteKey[]).filter((key) => !hiddenRoutes.has(key)).flatMap((key) =>
		langs.map((lang) => {
			const alternates = langs
				.map((l) => `<xhtml:link rel="alternate" hreflang="${htmlLang[l]}" href="${abs(localizePath(key, l))}"/>`)
				.join('');
			return `<url><loc>${abs(localizePath(key, lang))}</loc>${alternates}</url>`;
		}),
	);

	const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`;
	return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
