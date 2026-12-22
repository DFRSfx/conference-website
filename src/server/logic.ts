// Regras das apresentações, sem acesso a rede nem a segredos. Importado também pelos testes em Node.
import { timingSafeEqual } from 'node:crypto';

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
	/** Hora prevista da apresentação; o painel pode alterá-la. */
	slot?: string;
}
/** Quem se inscreve para assistir. Quem apresenta vem da lista de artigos. */
export interface Attendee {
	id: string;
	name: string;
	email: string;
	going: boolean;
	token: string;
	arrivedAt: string | null;
	createdAt: string;
}
export interface State {
	attendees: Attendee[];
	/** Só o que o painel alterou em relação à lista de artigos. */
	program: Record<string, { slot?: string | null; absent?: boolean }>;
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

export const emptyState = (): State => ({ attendees: [], program: {} });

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

const slotOf = (state: State, a: Article) => (state.program[a.id]?.slot !== undefined ? state.program[a.id].slot! : (a.slot ?? null));

/** Programa em vigor: hora e falta de cada artigo. */
export const programme = (state: State, articles: Article[]) =>
	articles.map((article) => ({ article, slot: slotOf(state, article), absent: !!state.program[article.id]?.absent }));

// A inscrição é pública e o estado é um só documento: sem teto, inscrições falsas enchiam a base de dados
export const MAX_ATTENDEES = 1000;

function newAttendee(state: State, name: string, email: string, going: boolean, token: string, now: Date): Attendee {
	if (state.attendees.length >= MAX_ATTENDEES) throw new Fail('full', 409);
	return { id: crypto.randomUUID(), name, email, going, token, arrivedAt: null, createdAt: now.toISOString() };
}

const replace = (state: State, attendee: Attendee): State => ({
	...state,
	attendees: state.attendees.map((a) => (a.id === attendee.id ? attendee : a)),
});

export function register(state: State, input: Input, now: Date, token: string) {
	const name = line(input.name, 'name', 100);
	const email = address(input.email);
	if (input.going !== 'yes' && input.going !== 'no') throw new Fail('invalid_going');
	const going = input.going === 'yes';
	const existing = state.attendees.find((a) => a.email === email);
	// Repetir com o mesmo email muda só a resposta: quem escrever um email alheio não troca o nome
	if (existing) {
		const attendee = { ...existing, going };
		return { state: replace(state, attendee), attendee, resent: true };
	}
	const attendee = newAttendee(state, name, email, going, token, now);
	return { state: { ...state, attendees: [...state.attendees, attendee] }, attendee, resent: false };
}

export function attendee(state: State, token: unknown): Attendee {
	const found = state.attendees.find((a) => a.token === token);
	if (!found) throw new Fail('need_signup', 403);
	return found;
}

/**
 * Entrada na sala (o código já foi validado). Com ligação pessoal marca a chegada; sem ela, inscreve na hora.
 * Um email já inscrito não devolve a sua ligação a quem o escrever: `known` manda-a por email.
 */
export function arrive(state: State, input: Input, s: Schedule, now: Date, token: string) {
	if (lisbon(now).slice(0, 10) !== s.date) throw new Fail('not_today', 403);
	const mine = state.attendees.find((a) => a.token === input.token);
	if (mine) {
		const attendee = { ...mine, going: true, arrivedAt: mine.arrivedAt ?? now.toISOString() };
		return { state: replace(state, attendee), attendee, known: false };
	}
	const name = line(input.name, 'name', 100);
	const email = address(input.email);
	const existing = state.attendees.find((a) => a.email === email);
	if (existing) return { state, attendee: existing, known: true };
	const attendee = { ...newAttendee(state, name, email, true, token, now), arrivedAt: now.toISOString() };
	return { state: { ...state, attendees: [...state.attendees, attendee] }, attendee, known: false };
}

/** Artigos cuja hora já chegou, sem os de quem faltou. Nunca inclui emails. */
export function available(state: State, articles: Article[], s: Schedule, now: Date) {
	const current = lisbon(now);
	return programme(state, articles)
		.filter((p) => p.slot && !p.absent && current >= `${s.date} ${p.slot}`)
		.sort((a, b) => a.slot!.localeCompare(b.slot!))
		.map(({ article: a, slot }) => ({
			id: a.id,
			slot: slot!,
			name: a.authors ?? '',
			title: a.title,
			abstract: a.abstract,
			lang: a.lang ?? null,
			titleLang: a.titleLang ?? a.lang ?? null,
			pdf: a.pdf ? `/apresentacoes/${a.pdf}` : null,
			contact: !!a.email,
		}));
}

export function ask(state: State, input: Input, articles: Article[], s: Schedule, now: Date) {
	const from = attendee(state, input.token);
	const message = typeof input.message === 'string' ? input.message.trim() : '';
	if (!message || message.length > 2000) throw new Fail('invalid_message');
	const article = articles.find((a) => a.id === input.article);
	if (!article || !available(state, articles, s, now).some((a) => a.id === article.id)) throw new Fail('not_available', 404);
	if (!article.email) throw new Fail('no_contact', 409);
	return { article, contact: article.email, question: { name: from.name, email: from.email, message } };
}

export function admin(state: State, input: Input, articles: Article[], s: Schedule) {
	if (input.action === 'delete') {
		return { state: { ...state, attendees: state.attendees.filter((a) => a.id !== input.id) } };
	}
	const current = programme(state, articles);
	const target = current.find((p) => p.article.id === input.article);
	if (!target) throw new Fail('invalid_article');
	const occupant = (slot: string) => current.find((p) => p.slot === slot && !p.absent && p !== target);
	const program = { ...state.program };
	const set = (id: string, change: { slot?: string | null; absent?: boolean }) => (program[id] = { ...program[id], ...change });

	if (input.action === 'absent') {
		// Quem volta a estar presente não pode ficar em cima de quem entrou no seu lugar
		if (!input.absent && target.slot && occupant(target.slot)) throw new Fail('slot_taken', 409);
		set(target.article.id, { absent: !!input.absent });
	} else if (input.action === 'move') {
		const slot = input.slot ? String(input.slot) : null;
		if (slot && !slots(s).includes(slot)) throw new Fail('invalid_slot');
		const other = slot ? occupant(slot) : undefined;
		// Hora ocupada por quem está presente: trocam. Ocupada por quem faltou: sobrepõe-se
		if (other) set(other.article.id, { slot: target.slot });
		set(target.article.id, { slot, absent: false });
	} else {
		throw new Fail('invalid_action');
	}
	return { state: { ...state, program } };
}

const hex = (bytes: ArrayBuffer | Uint8Array) => [...new Uint8Array(bytes)].map((b) => b.toString(16).padStart(2, '0')).join('');

export const randomToken = () => hex(crypto.getRandomValues(new Uint8Array(24)));

export async function sign(secret: string, value: string): Promise<string> {
	const encoder = new TextEncoder();
	const key = await crypto.subtle.importKey('raw', encoder.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
	return hex(await crypto.subtle.sign('HMAC', key, encoder.encode(value)));
}

/** Código de 6 dígitos da sala, o mesmo durante todo o dia da conferência. */
export async function presenceCode(secret: string, day: string): Promise<string> {
	const digest = await sign(secret, `presence:${day}`);
	return String(parseInt(digest.slice(0, 8), 16) % 1_000_000).padStart(6, '0');
}

export function sameHex(a: unknown, b: string): boolean {
	if (typeof a !== 'string' || a.length !== b.length) return false;
	return timingSafeEqual(Buffer.from(a), Buffer.from(b));
}

export const validCode = async (secret: string, code: unknown, day: string) => sameHex(code, await presenceCode(secret, day));

export function csv(state: State, articles: Article[]): string {
	// Um valor começado por = + - @ seria executado como fórmula ao abrir no Excel
	const cell = (v: string) => `"${(/^[=+\-@\t\r]/.test(v) ? `'${v}` : v).replaceAll('"', '""')}"`;
	const yes = (v: unknown) => (v ? 'sim' : 'não');
	const presenters = programme(state, articles)
		.filter((p) => p.slot)
		.sort((a, b) => a.slot!.localeCompare(b.slot!))
		.map((p) => [p.slot!, p.article.authors ?? '', p.article.title, yes(p.absent)]);
	const audience = state.attendees.map((a) => [a.name, a.email, yes(a.going), a.arrivedAt ? lisbon(new Date(a.arrivedAt)) : '']);
	const rows = [
		['Apresentações'],
		['Hora', 'Autor', 'Artigo', 'Faltou'],
		...presenters,
		[],
		['Assistentes'],
		['Nome', 'Email', 'Disse que vai', 'Entrou na sala'],
		...audience,
	];
	return '\uFEFF' + rows.map((row) => row.map(cell).join(';')).join('\r\n') + '\r\n';
}
