import { defineCollection, reference } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

const localized = z.object({ pt: z.string(), en: z.string() });
const time = z.string().regex(/^\d{2}:\d{2}$/, 'Formato HH:MM');

const speakers = defineCollection({
	loader: glob({ pattern: '*.json', base: './src/content/speakers' }),
	schema: ({ image }) =>
		z.object({
			name: z.string(),
			affiliation: z.string(),
			kind: z.enum(['keynote', 'invited', 'panelist']),
			photo: image().optional(),
			photoAlt: localized.optional(),
			talk: localized.optional(),
			bio: localized,
			links: z
				.object({
					website: z.url().optional(),
					orcid: z.url().optional(),
				})
				.default({}),
			order: z.number().int().default(100),
		}),
});

const program = defineCollection({
	loader: file('src/content/program.json'),
	schema: z.object({
		day: z.coerce.date(),
		start: time,
		end: time,
		type: z.enum(['opening', 'keynote', 'session', 'panel', 'workshop', 'poster', 'break', 'social', 'closing']),
		title: localized,
		abstract: localized.optional(),
		room: z.string().optional(),
		chair: z.string().optional(),
		speakers: z.array(reference('speakers')).default([]),
	}),
});

const dates = defineCollection({
	loader: file('src/content/dates.json'),
	schema: z.object({
		date: z.coerce.date(),
		end: z.coerce.date().optional(),
		label: localized,
		note: localized.optional(),
		highlight: z.boolean().default(false),
		// Data do calendário proposto pela organização, ainda sujeita a confirmação
		tentative: z.boolean().default(false),
	}),
});

const committee = defineCollection({
	loader: file('src/content/committee.json'),
	schema: z.object({
		name: z.string(),
		affiliation: z.string(),
		country: z.string(),
		group: z.enum(['general-chair', 'advisory-board', 'organization-chair', 'publications-chair', 'organization', 'scientific']),
		position: localized.optional(),
	}),
});

// Equipas da comissão organizadora (um estudante pode estar em mais do que uma)
const teams = defineCollection({
	loader: file('src/content/teams.json'),
	schema: z.object({
		name: localized,
		role: localized,
		members: z.array(z.string()).min(1),
		order: z.number().int().default(100),
	}),
});

const news = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/news' }),
	schema: z.object({
		title: z.string(),
		date: z.coerce.date(),
		link: z.string().optional(),
	}),
});

const fees = defineCollection({
	loader: file('src/content/fees.json'),
	schema: z.object({
		category: localized,
		mode: z.enum(['onsite', 'online']),
		early: z.number().nonnegative(),
		late: z.number().nonnegative(),
		note: localized.optional(),
	}),
});

const partners = defineCollection({
	loader: file('src/content/partners.json'),
	schema: z.object({
		name: z.string(),
		url: z.url(),
		kind: z.enum(['supporting', 'publisher', 'co-located']),
		description: localized.optional(),
		// Caminho em public/ (ex.: /logos/isla-gaia.svg); usado com <img> porque é SVG vetorial
		logo: z.string().optional(),
	}),
});

const topics = defineCollection({
	loader: file('src/content/topics.json'),
	schema: z.object({
		dimension: localized,
		order: z.number().int().default(100),
		intro: localized.optional(),
		items: z.array(localized),
	}),
});

// Texto longo por língua: pages/pt/cfp.md → id "pt/cfp"
const pages = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
	schema: z.object({
		lead: z.string().optional(),
	}),
});

export const collections = { speakers, program, dates, committee, teams, news, fees, partners, topics, pages };
