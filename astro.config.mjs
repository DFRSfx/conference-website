// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	// TODO: substituir pelo domínio final (usado em canonical, Open Graph e sitemap)
	site: 'https://conferencia-mi.example',
	trailingSlash: 'always',
	i18n: {
		defaultLocale: 'pt',
		locales: ['pt', 'en'],
		routing: { prefixDefaultLocale: false },
	},
	build: {
		// CSS pequeno vai inline: menos um pedido bloqueante
		inlineStylesheets: 'auto',
	},
	image: {
		layout: 'constrained',
	},
});
