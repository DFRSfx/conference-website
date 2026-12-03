import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { test } from 'node:test';
import list from '../src/server/articles.json' with { type: 'json' };
import { presentations } from '../src/config/presentations.ts';
import * as r from '../src/server/logic.ts';

const s = { date: '2026-12-16', start: '19:00', end: '20:00', slotMinutes: 10 };
const articles = [
	{ id: 'a', title: 'Artigo a', authors: 'Autor A', abstract: 'x', email: 'autor-a@example.org', slot: '19:00' },
	{ id: 'b', title: 'Artigo b', authors: 'Autor B', abstract: 'x', email: 'autor-b@example.org', slot: '19:10' },
	{ id: 'c', title: 'Artigo c', authors: 'Autor C', abstract: 'x', slot: '19:50' },
];
const at = (time) => new Date(`2026-12-16T${time}:00Z`);
const now = at('19:15');
const code = (expected) => (error) => error.code === expected;
const person = (n, going = 'yes') => ({ name: `Pessoa ${n}`, email: `p${n}@example.org`, going });
const act = (state, input) => r.admin(state, input, articles, s).state;
const ids = (state, time = '19:59') => r.available(state, articles, s, at(time)).map((a) => a.id);

test('intervalos de 10 minutos', () => {
	assert.deepEqual(r.slots(s), ['19:00', '19:10', '19:20', '19:30', '19:40', '19:50']);
});

test('inscrição: um registo por email, repetir muda a resposta', () => {
	const first = r.register(r.emptyState(), person(1), now, 'chave-1');
	const again = r.register(first.state, { ...person(1, 'no'), name: 'Outro nome', email: 'P1@EXAMPLE.ORG' }, now, 'chave-2');
	assert.equal(again.resent, true);
	assert.equal(again.attendee.token, 'chave-1');
	assert.equal(again.attendee.going, false);
	assert.equal(again.attendee.name, 'Pessoa 1');
	assert.equal(again.state.attendees.length, 1);
	assert.throws(() => r.register(r.emptyState(), person(1, 'talvez'), now, 'x'), code('invalid_going'));
	assert.throws(() => r.register(r.emptyState(), { ...person(1), email: 'sem-arroba' }, now, 'x'), code('invalid_email'));
});

test('entrada na sala: marca quem tem ligação, inscreve quem não tem e não entrega a ligação de outrem', () => {
	const { state } = r.register(r.emptyState(), person(1), now, 'chave-1');
	assert.ok(r.arrive(state, { token: 'chave-1' }, s, now, 'n').attendee.arrivedAt);
	const walkIn = r.arrive(state, person(2), s, now, 'chave-2');
	assert.equal(walkIn.state.attendees.length, 2);
	assert.equal(walkIn.known, false);
	const taken = r.arrive(state, person(1), s, now, 'chave-3');
	assert.equal(taken.known, true);
	assert.equal(taken.state, state);
	assert.throws(() => r.arrive(state, { token: 'chave-1' }, s, new Date('2026-12-15T19:00:00Z'), 'n'), code('not_today'));
});

test('artigos aparecem à hora, sem presença de quem apresenta e sem emails', () => {
	const empty = r.emptyState();
	assert.deepEqual(ids(empty, '18:59'), []);
	assert.deepEqual(ids(empty, '19:00'), ['a']);
	assert.deepEqual(ids(empty), ['a', 'b', 'c']);
	assert.ok(!JSON.stringify(r.available(empty, articles, s, now)).includes('@'));
});

test('quem falta sai e outro artigo sobrepõe-se na sua hora', () => {
	let state = act(r.emptyState(), { action: 'absent', article: 'a', absent: true });
	assert.deepEqual(ids(state), ['b', 'c']);
	state = act(state, { action: 'move', article: 'c', slot: '19:00' });
	assert.deepEqual(ids(state, '19:05'), ['c']);
	assert.throws(() => act(state, { action: 'absent', article: 'a', absent: false }), code('slot_taken'));
});

test('mudar para uma hora ocupada troca os dois; sem hora retira do programa', () => {
	let state = act(r.emptyState(), { action: 'move', article: 'a', slot: '19:10' });
	assert.deepEqual(ids(state, '19:05'), ['b']);
	state = act(state, { action: 'move', article: 'a', slot: '' });
	assert.deepEqual(ids(state), ['b', 'c']);
	assert.throws(() => act(state, { action: 'move', article: 'a', slot: '18:00' }), code('invalid_slot'));
});

test('perguntas só de quem se inscreveu e a artigos já publicados', () => {
	const { state } = r.register(r.emptyState(), person(1), now, 'chave-1');
	const question = { token: 'chave-1', article: 'a', message: 'Olá' };
	assert.throws(() => r.ask(state, { ...question, token: 'outra' }, articles, s, now), code('need_signup'));
	assert.throws(() => r.ask(state, { ...question, article: 'c' }, articles, s, now), code('not_available'));
	assert.throws(() => r.ask(state, { ...question, article: 'c' }, articles, s, at('19:55')), code('no_contact'));
	const asked = r.ask(state, question, articles, s, now);
	assert.equal(asked.contact, 'autor-a@example.org');
	assert.equal(asked.question.email, 'p1@example.org');
});

test('código da sala: fixo no dia, diferente noutro dia ou com outro segredo', async () => {
	const code = await r.presenceCode('segredo', s.date);
	assert.match(code, /^\d{6}$/);
	assert.equal(await r.presenceCode('segredo', s.date), code);
	assert.ok(await r.validCode('segredo', code, s.date));
	assert.ok(!(await r.validCode('segredo', code, '2027-12-15')));
	assert.ok(!(await r.validCode('outro', code, s.date)));
	assert.ok(!(await r.validCode('segredo', undefined, s.date)));
});

test('CSV: faltas, assistentes e fórmulas neutralizadas', () => {
	const state = act(r.register(r.emptyState(), { ...person(1), name: '=1+1' }, now, 't').state, { action: 'absent', article: 'a', absent: true });
	const file = r.csv(state, articles);
	assert.ok(file.includes('"19:00";"Autor A";"Artigo a";"sim"'));
	assert.ok(file.includes(`"'=1+1"`));
});

test('lista de artigos: dados completos, horas válidas e sem repetições', () => {
	assert.equal(new Set(list.map((a) => a.id)).size, list.length);
	const taken = list.filter((a) => a.slot).map((a) => a.slot);
	assert.equal(new Set(taken).size, taken.length);
	for (const slot of taken) assert.ok(r.slots(presentations).includes(slot), slot);
	for (const a of list) {
		assert.ok(a.title && a.abstract, a.id);
		assert.match(a.lang ?? '', /^(pt|en)$/, a.id);
		if (a.email) assert.equal(r.address(a.email), a.email.toLowerCase(), a.id);
		// Quem tem hora vai apresentar: sem autor ou email não há a quem perguntar
		if (a.slot) assert.ok(a.authors && a.email, a.id);
		if (a.titleLang) assert.match(a.titleLang, /^(pt|en)$/, a.id);
		if (a.pdf) assert.ok(existsSync(new URL(`../public/apresentacoes/${a.pdf}`, import.meta.url)), a.pdf);
	}
});

test('inscrições simultâneas não se perdem', async () => {
	let value = null;
	const pause = () => new Promise((done) => setTimeout(done, Math.random() * 5));
	const store = {
		read: async () => (await pause(), value),
		swap: async (prev, next) => {
			await pause();
			if (value !== prev) return false;
			value = next;
			return true;
		},
	};
	await Promise.all(Array.from({ length: 30 }, (_, i) => r.update(store, (state) => r.register(state, person(i), now, `t${i}`))));
	assert.equal(JSON.parse(value).attendees.length, 30);
});

test('teto de inscrições: cheio recusa novos e mantém os que já estão', () => {
	let { state } = r.register(r.emptyState(), person(1), now, 'chave-1');
	state = { ...state, attendees: [...state.attendees, ...Array(r.MAX_ATTENDEES - 1).fill({ email: 'x', token: 'y' })] };
	assert.throws(() => r.register(state, person(2), now, 'x'), code('full'));
	assert.throws(() => r.arrive(state, person(2), s, now, 'x'), code('full'));
	assert.equal(r.register(state, person(1, 'no'), now, 'x').attendee.going, false);
});

test('entradas inválidas são recusadas', () => {
	const empty = r.emptyState();
	for (const [input, error] of [
		[{ ...person(1), name: '   ' }, 'invalid_name'],
		[{ ...person(1), name: 'x'.repeat(101) }, 'invalid_name'],
		[{ ...person(1), name: ['a'] }, 'invalid_name'],
		[{ ...person(1), email: 'a@b.pt, c@d.pt' }, 'invalid_email'],
		[{ ...person(1), email: 'A <a@b.pt>' }, 'invalid_email'],
	]) assert.throws(() => r.register(empty, input, now, 't'), code(error), JSON.stringify(input));
	assert.equal(r.register(empty, { ...person(1), name: 'Ana\r\nBcc: x@y.pt' }, now, 't').attendee.name, 'Ana Bcc: x@y.pt');
	const { state } = r.register(empty, person(1), now, 'chave-1');
	for (const message of ['', '  ', 'x'.repeat(2001), 5])
		assert.throws(() => r.ask(state, { token: 'chave-1', article: 'a', message }, articles, s, now), code('invalid_message'));
	assert.throws(() => act(empty, { action: 'apagar-tudo', article: 'a' }), code('invalid_action'));
	assert.throws(() => act(empty, { action: 'move', article: 'z', slot: '19:00' }), code('invalid_article'));
});

test('hora de Lisboa no inverno e no verão', () => {
	assert.equal(r.lisbon(new Date('2026-12-16T17:30:00Z')), '2026-12-16 17:30');
	assert.equal(r.lisbon(new Date('2026-07-16T17:30:00Z')), '2026-07-16 18:30');
});

