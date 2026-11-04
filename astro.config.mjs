// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	site: 'https://iscct.islagaia.pt',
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
