import { getCollection, getEntry, render } from 'astro:content';
import type { Lang, RouteKey } from '../i18n/routes';

export async function getPage(key: RouteKey, lang: Lang) {
	const entry = await getEntry('pages', `${lang}/${key}`);
	if (!entry) throw new Error(`Falta src/content/pages/${lang}/${key}.md`);
	const { Content } = await render(entry);
	return { lead: entry.data.lead, Content };
}

export type DateStatus = 'done' | 'next' | 'upcoming';

// Estado calculado no build: é preciso fazer rebuild depois de cada prazo.
export async function getDates(now = new Date()) {
	const dates = (await getCollection('dates')).sort((a, b) => a.data.date.getTime() - b.data.date.getTime());
	const today = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
	const nextIndex = dates.findIndex((d) => (d.data.end ?? d.data.date).getTime() >= today);
	return dates.map((d, i) => ({
		...d,
		status: (i === nextIndex ? 'next' : nextIndex === -1 || i < nextIndex ? 'done' : 'upcoming') as DateStatus,
	}));
}

export async function getNews(lang: Lang) {
	const news = await getCollection('news', (n) => n.id.startsWith(`${lang}/`));
	return Promise.all(
		news
			.sort((a, b) => b.data.date.getTime() - a.data.date.getTime())
			.map(async (n) => ({ ...n, Content: (await render(n)).Content })),
	);
}

export function initials(name: string) {
	const parts = name.split(/\s+/);
	return (parts[0][0] + (parts.at(-1)?.[0] ?? '')).toUpperCase();
}
