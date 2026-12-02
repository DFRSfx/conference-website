// Regras das apresentações, sem acesso a rede nem a segredos. Importado também pelos testes em Node.

export interface Article {
	id: string;
	title: string;
	authors?: string;
	abstract: string;
	/** Língua do título e do resumo ("en", "pt"), marcada na página para os leitores de ecrã. */
	lang?: string;
	/** Só quando o título está noutra língua que o resumo. */
	titleLang?: string;
	/** Sem email o artigo é publicado, mas não recebe perguntas. */
	email?: string;
	pdf?: string;
	/** Hora já distribuída: permite inscrever a pessoa pelo painel. */
	slot?: string;
}
export interface Registration {
	id: string;
	article: string;
	slot: string;
	name: string;
	email: string;
	token: string;
	presentAt: string | null;
	createdAt: string;
}
export interface State {
	regs: Registration[];
}
export interface Schedule {
	date: string;
	start: string;
	end: string;
	slotMinutes: number;
}
export interface Store {
	read(): Promise<string | null>;
	/** Grava só se o valor atual ainda for `prev`. */
	swap(prev: string | null, next: string): Promise<boolean>;
}
type Input = Record<string, unknown>;

export class Fail extends Error {
	code: string;
	status: number;
	constructor(code: string, status = 400) {
		super(code);
		this.code = code;
		this.status = status;
	}
}

export const emptyState = (): State => ({ regs: [] });

export async function update<T extends { state: State }>(store: Store, change: (state: State) => T): Promise<T> {
	for (let attempt = 0; attempt < 40; attempt++) {
		const raw = await store.read();
		const result = change(raw ? JSON.parse(raw) : emptyState());
		if (await store.swap(raw, JSON.stringify(result.state))) return result;
		await new Promise((r) => setTimeout(r, Math.random() * 20 * Math.min(attempt + 1, 10)));
	}
	throw new Fail('busy', 503);
}

const minutes = (time: string) => Number(time.slice(0, 2)) * 60 + Number(time.slice(3));
const clock = (total: number) => `${String(Math.floor(total / 60)).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`;

export function slots(s: Schedule): string[] {
	const list = [];
	for (let t = minutes(s.start); t + s.slotMinutes <= minutes(s.end); t += s.slotMinutes) list.push(clock(t));
	return list;
}

/** "2026-12-16 19:10" na hora de Lisboa; compara-se como texto. */
export const lisbon = (when: Date) =>
	new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Lisbon', dateStyle: 'short', timeStyle: 'short' }).format(when);

function line(value: unknown, field: string, max: number): string {
	const text = typeof value === 'string' ? value.replace(/\s+/g, ' ').trim() : '';
	if (!text || text.length > max) throw new Fail(`invalid_${field}`);
	return text;
}

export function address(value: unknown): string {
	const email = line(value, 'email', 254).toLowerCase();
	if (!/^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/.test(email)) throw new Fail('invalid_email');
	return email;
}

function person(input: Input, articles: Article[], s: Schedule) {
	const name = line(input.name, 'name', 100);
	const email = address(input.email);
	const article = articles.find((a) => a.id === input.article);
	if (!article) throw new Fail('invalid_article');
	const slot = String(input.slot);
	if (!slots(s).includes(slot)) throw new Fail('invalid_slot');
	return { name, email, article: article.id, slot };
}

function assertFree(regs: Registration[], data: { email: string; article: string; slot: string }) {
	if (regs.some((r) => r.email === data.email)) throw new Fail('email_taken', 409);
	if (regs.some((r) => r.article === data.article)) throw new Fail('article_taken', 409);
	if (regs.some((r) => r.slot === data.slot)) throw new Fail('slot_taken', 409);
}

export function register(state: State, input: Input, articles: Article[], s: Schedule, now: Date, token: string) {
	// Repetir o pedido com o mesmo email e artigo reenvia a ligação em vez de falhar
	const email = address(input.email);
	const existing = state.regs.find((r) => r.email === email && r.article === input.article);
	if (existing) return { state, reg: existing, resent: true };
	const data = person(input, articles, s);
	assertFree(state.regs, data);
	const reg: Registration = { id: crypto.randomUUID(), ...data, token, presentAt: null, createdAt: now.toISOString() };
	return { state: { ...state, regs: [...state.regs, reg] }, reg, resent: false };
}

/** Inscreve de uma vez quem já tem autor, email e hora na lista. Não altera inscrições existentes. */
export function importList(state: State, articles: Article[], s: Schedule, now: Date, newToken: () => string) {
	const regs = [...state.regs];
	for (const a of articles) {
		if (!a.authors || !a.email || !a.slot) continue;
		const data = person({ name: a.authors, email: a.email, article: a.id, slot: a.slot }, articles, s);
		if (regs.some((r) => r.email === data.email || r.article === data.article || r.slot === data.slot)) continue;
		regs.push({ id: crypto.randomUUID(), ...data, token: newToken(), presentAt: null, createdAt: now.toISOString() });
	}
	return { state: { ...state, regs }, added: regs.length - state.regs.length };
}

export function checkIn(state: State, token: unknown, s: Schedule, now: Date) {
	if (lisbon(now).slice(0, 10) !== s.date) throw new Fail('not_today', 403);
	const found = state.regs.find((r) => r.token === token);
	if (!found) throw new Fail('unknown_token', 404);
	const reg = { ...found, presentAt: found.presentAt ?? now.toISOString() };
	return { state: { ...state, regs: state.regs.map((r) => (r.id === reg.id ? reg : r)) }, reg };
}

/** Artigos com presença cuja hora já chegou. Nunca inclui emails. */
export function available(state: State, articles: Article[], s: Schedule, now: Date) {
	const current = lisbon(now);
	return state.regs
		.filter((r) => r.presentAt && current >= `${s.date} ${r.slot}`)
		.sort((a, b) => a.slot.localeCompare(b.slot))
		.flatMap((r) => {
			const a = articles.find((x) => x.id === r.article);
			if (!a) return [];
			return [{ id: a.id, slot: r.slot, name: a.authors ?? r.name, title: a.title, abstract: a.abstract, lang: a.lang ?? null, titleLang: a.titleLang ?? a.lang ?? null, pdf: a.pdf ? `/apresentacoes/${a.pdf}` : null }];
		});
}

export function free(state: State, articles: Article[], s: Schedule) {
	return {
		articles: articles.filter((a) => !state.regs.some((r) => r.article === a.id)).map(({ id, title, lang, titleLang }) => ({ id, title, lang: titleLang ?? lang })),
		slots: slots(s).filter((slot) => !state.regs.some((r) => r.slot === slot)),
	};
}

export function ask(state: State, input: Input, articles: Article[], s: Schedule, now: Date) {
	const name = line(input.name, 'name', 100);
	const email = address(input.email);
	const message = typeof input.message === 'string' ? input.message.trim() : '';
	if (!message || message.length > 2000) throw new Fail('invalid_message');
	const article = articles.find((a) => a.id === input.article);
	if (!article || !available(state, articles, s, now).some((a) => a.id === article.id)) throw new Fail('not_available', 404);
	if (!article.email) throw new Fail('no_contact', 409);
	return { article, contact: article.email, question: { name, email, message } };
}

export function admin(state: State, input: Input, articles: Article[], s: Schedule, now: Date) {
	const found = state.regs.find((r) => r.id === input.id);
	if (!found) throw new Fail('unknown_registration', 404);
	const others = state.regs.filter((r) => r !== found);
	if (input.action === 'delete') return { state: { ...state, regs: others } };
	let reg: Registration;
	if (input.action === 'present') {
		reg = { ...found, presentAt: input.present ? (found.presentAt ?? now.toISOString()) : null };
	} else if (input.action === 'move' || input.action === 'edit') {
		const data = person(input.action === 'move' ? { ...found, slot: input.slot } : { ...input, slot: found.slot }, articles, s);
		assertFree(others, data);
		reg = { ...found, ...data };
	} else {
		throw new Fail('invalid_action');
	}
	return { state: { ...state, regs: state.regs.map((r) => (r === found ? reg : r)) } };
}

const hex = (bytes: ArrayBuffer | Uint8Array) => [...new Uint8Array(bytes)].map((b) => b.toString(16).padStart(2, '0')).join('');

export const randomToken = () => hex(crypto.getRandomValues(new Uint8Array(24)));

export async function sign(secret: string, value: string): Promise<string> {
	const encoder = new TextEncoder();
	const key = await crypto.subtle.importKey('raw', encoder.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
	return hex(await crypto.subtle.sign('HMAC', key, encoder.encode(value)));
}

/** Código de presença de 6 dígitos, diferente a cada minuto. */
export async function presenceCode(secret: string, now: number): Promise<string> {
	const digest = await sign(secret, `presence:${Math.floor(now / 60_000)}`);
	return String(parseInt(digest.slice(0, 8), 16) % 1_000_000).padStart(6, '0');
}

export const validCode = async (secret: string, code: unknown, now: number) =>
	code === (await presenceCode(secret, now)) || code === (await presenceCode(secret, now - 60_000));

export function csv(state: State, articles: Article[]): string {
	// Um valor começado por = + - @ seria executado como fórmula ao abrir no Excel
	const cell = (v: string) => `"${(/^[=+\-@\t\r]/.test(v) ? `'${v}` : v).replaceAll('"', '""')}"`;
	const rows = [...state.regs]
		.sort((a, b) => a.slot.localeCompare(b.slot))
		.map((r) => [
			r.slot,
			r.name,
			r.email,
			articles.find((a) => a.id === r.article)?.title ?? r.article,
			r.presentAt ? 'sim' : 'não',
			r.presentAt ? lisbon(new Date(r.presentAt)) : '',
		]);
	const header = ['Hora', 'Nome', 'Email', 'Artigo', 'Presente', 'Presença registada em'];
	return '﻿' + [header, ...rows].map((row) => row.map(cell).join(';')).join('\r\n') + '\r\n';
}
