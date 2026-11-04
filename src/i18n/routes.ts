export const languages = { pt: 'Português', en: 'English' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'pt';

// Slug de cada página por língua. A chave liga as versões PT/EN (hreflang, seletor de língua).
export const routes = {
	home: { pt: '', en: '' },
	about: { pt: 'sobre', en: 'about' },
	topics: { pt: 'temas', en: 'topics' },
	committees: { pt: 'comissoes', en: 'committees' },
	partners: { pt: 'parceiros', en: 'partners' },
	news: { pt: 'noticias', en: 'news' },
	cfp: { pt: 'call-for-papers', en: 'call-for-papers' },
	submission: { pt: 'normas-submissao', en: 'submission-guidelines' },
	publications: { pt: 'publicacoes', en: 'publications' },
	dates: { pt: 'datas', en: 'dates' },
	registration: { pt: 'inscricao', en: 'registration' },
	program: { pt: 'programa', en: 'programme' },
	presentation: { pt: 'normas-apresentacao', en: 'presentation-guidelines' },
	venue: { pt: 'local', en: 'venue' },
	contact: { pt: 'contactos', en: 'contact' },
} as const satisfies Record<string, Record<Lang, string>>;

export type RouteKey = keyof typeof routes;

export function localizePath(key: RouteKey, lang: Lang): string {
	const slug = routes[key][lang];
	const prefix = lang === defaultLang ? '' : `/${lang}`;
	return slug ? `${prefix}/${slug}/` : `${prefix}/`;
}

export type NavGroup = { label: 'conference' | 'submissions' | 'participate'; items: RouteKey[] };
export type NavEntry = RouteKey | NavGroup;

// Menu principal: quatro entradas de topo. Grupos abrem com <details>; páginas soltas são links diretos.
// Publicações, Normas de apresentação e Notícias ficam fora do menu até terem conteúdo
// (as páginas existem e estão no sitemap; basta voltar a pô-las aqui).
export const nav: NavEntry[] = [
	{ label: 'conference', items: ['about', 'topics', 'committees', 'partners'] },
	{ label: 'submissions', items: ['cfp', 'submission', 'dates'] },
	'program',
	{ label: 'participate', items: ['registration', 'venue', 'contact'] },
];

// Ordem para navegação anterior/seguinte dentro do mesmo grupo
export function siblings(key: RouteKey): RouteKey[] {
	for (const entry of nav) {
		if (typeof entry !== 'string' && entry.items.includes(key)) return entry.items;
	}
	return [];
}

export function groupOf(key: RouteKey): NavGroup | undefined {
	return nav.find((e): e is NavGroup => typeof e !== 'string' && e.items.includes(key));
}
