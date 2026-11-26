// @ts-check
import vercel from '@astrojs/vercel';
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	site: 'https://iscct.islagaia.net',
	trailingSlash: 'always',
	// As páginas continuam estáticas; só /api corre no servidor
	adapter: vercel(),
	i18n: {
		defaultLocale: 'pt',
		locales: ['pt', 'en'],
		routing: { prefixDefaultLocale: false },
	},
	build: {
		// CSS sempre inline: ~11 kB por página, evita 2 pedidos bloqueantes (Lighthouse: -380 ms no LCP em telemóvel)
		inlineStylesheets: 'always',
	},
	image: {
		layout: 'constrained',
	},
});
