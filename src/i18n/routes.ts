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
	review: { pt: 'normas-revisao', en: 'reviewer-guidelines' },
	publications: { pt: 'publicacoes', en: 'publications' },
	dates: { pt: 'datas', en: 'dates' },
	registration: { pt: 'inscricao', en: 'registration' },
	program: { pt: 'programa', en: 'programme' },
	presentation: { pt: 'normas-apresentacao', en: 'presentation-guidelines' },
	venue: { pt: 'local', en: 'venue' },
	contact: { pt: 'contactos', en: 'contact' },
	faq: { pt: 'perguntas-frequentes', en: 'faq' },
	accessibility: { pt: 'acessibilidade', en: 'accessibility' },
	moments: { pt: 'momentos', en: 'moments' },
	presentations: { pt: 'apresentacoes', en: 'presentations' },
	signup: { pt: 'apresentacoes/inscricao', en: 'presentations/sign-up' },
	checkin: { pt: 'apresentacoes/presenca', en: 'presentations/check-in' },
} as const satisfies Record<string, Record<Lang, string>>;

export type RouteKey = keyof typeof routes;

export function localizePath(key: RouteKey, lang: Lang): string {
	const slug = routes[key][lang];
	const prefix = lang === defaultLang ? '' : `/${lang}`;
	return slug ? `${prefix}/${slug}/` : `${prefix}/`;
}

export type NavGroup = { label: 'conference' | 'submissions' | 'participate'; items: RouteKey[] };
export type NavEntry = RouteKey | NavGroup;

// Páginas ainda sem conteúdo confirmado: continuam a ser geradas (o seletor de língua e links diretos
// funcionam), mas saem do menu e do sitemap e levam noindex. Quando tiverem conteúdo, retirar daqui
// e voltar a pô-las no `nav`. As de apresentações são partilhadas por ligação direta.
export const hiddenRoutes: ReadonlySet<RouteKey> = new Set<RouteKey>([
	'news',
	'signup',
	'checkin',
]);

// Menu principal: três grupos. Grupos abrem com <details>; páginas soltas são links diretos.
export const nav: NavEntry[] = [
	{ label: 'conference', items: ['about', 'topics', 'committees', 'partners'] },
	{ label: 'submissions', items: ['cfp', 'submission', 'review', 'presentation', 'publications', 'dates'] },
	{ label: 'participate', items: ['program', 'presentations', 'registration', 'venue', 'faq', 'contact'] },
	'moments',
];

export const footerGroups: NavGroup[] = nav.filter((e): e is NavGroup => typeof e !== 'string');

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
