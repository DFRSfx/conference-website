import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { site } from '../config/site';

// Calendário (.ics) com todas as datas importantes, gerado no build. Eventos de dia inteiro.
const ymd = (d: Date) => d.toISOString().slice(0, 10).replaceAll('-', '');
const nextDay = (d: Date) => new Date(d.getTime() + 86_400_000);
const escape = (s: string) => s.replace(/[\\;,]/g, (c) => `\\${c}`).replace(/\n/g, '\\n');

export const GET: APIRoute = async ({ site: siteUrl }) => {
	const host = new URL(siteUrl ?? 'https://localhost').host;
	const stamp = new Date().toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z';
	const dates = await getCollection('dates');

	// Datas propostas vão como TENTATIVE e com "(proposta)" no título: o ficheiro é descarregado,
	// não subscrito, por isso não se atualiza sozinho se a data mudar.
	const events = dates.map((d) => {
		const tentative = d.data.tentative;
		const summary = `${site.name}: ${d.data.label.pt} / ${d.data.label.en}${tentative ? ' (proposta / proposed)' : ''}`;
		const description = [
			d.data.note?.pt,
			tentative ? 'Data proposta pela organização, ainda sujeita a confirmação. Proposed date, not yet confirmed.' : undefined,
			site.links.submit ?? undefined,
		]
			.filter(Boolean)
			.join('\n');
		return [
			'BEGIN:VEVENT',
			`UID:${d.id}@${host}`,
			`DTSTAMP:${stamp}`,
			`LAST-MODIFIED:${stamp}`,
			`DTSTART;VALUE=DATE:${ymd(d.data.date)}`,
			`DTEND;VALUE=DATE:${ymd(nextDay(d.data.end ?? d.data.date))}`,
			`STATUS:${tentative ? 'TENTATIVE' : 'CONFIRMED'}`,
			`SUMMARY:${escape(summary)}`,
			...(description ? [`DESCRIPTION:${escape(description)}`] : []),
			'END:VEVENT',
		].join('\r\n');
	});

	const body = [
		'BEGIN:VCALENDAR',
		'VERSION:2.0',
		`PRODID:-//${site.name}//PT`,
		'CALSCALE:GREGORIAN',
		`X-WR-CALNAME:${site.name}`,
		...events,
		'END:VCALENDAR',
		'',
	].join('\r\n');

	return new Response(body, { headers: { 'Content-Type': 'text/calendar; charset=utf-8' } });
};
