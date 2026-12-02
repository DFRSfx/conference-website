import assert from 'node:assert/strict';
import { test } from 'node:test';
import list from '../src/server/articles.json' with { type: 'json' };
import { presentations } from '../src/config/presentations.ts';
import * as r from '../src/server/logic.ts';

const s = { date: '2026-12-16', start: '19:00', end: '20:00', slotMinutes: 10 };
const articles = ['a', 'b', 'c'].map((id) => ({ id, title: `Artigo ${id}`, abstract: 'x', email: `autor-${id}@example.org` }));
const now = new Date('2026-12-16T19:05:00Z');
const input = (n, article, slot) => ({ name: `Pessoa ${n}`, email: `p${n}@example.org`, article, slot });
const add = (state, data) => r.register(state, data, articles, s, now, r.randomToken());
const code = (expected) => (error) => error.code === expected;

test('intervalos de 10 minutos', () => {
	assert.deepEqual(r.slots(s), ['19:00', '19:10', '19:20', '19:30', '19:40', '19:50']);
});

test('um registo por hora, artigo e email; repetir reenvia', () => {
	const first = add(r.emptyState(), input(1, 'a', '19:00'));
	assert.throws(() => add(first.state, input(2, 'b', '19:00')), code('slot_taken'));
	assert.throws(() => add(first.state, input(2, 'a', '19:10')), code('article_taken'));
	assert.throws(() => add(first.state, input(1, 'b', '19:10')), code('email_taken'));
	const again = add(first.state, { ...input(1, 'a', '19:00'), email: 'P1@EXAMPLE.ORG' });
	assert.equal(again.resent, true);
	assert.equal(again.reg.token, first.reg.token);
});

test('entradas inválidas', () => {
	for (const [change, error] of [
		[{ name: '  ' }, 'invalid_name'],
		[{ email: 'sem-arroba' }, 'invalid_email'],
		[{ email: 'a@b.pt, c@d.pt' }, 'invalid_email'],
		[{ article: 'z' }, 'invalid_article'],
		[{ slot: '18:00' }, 'invalid_slot'],
	]) {
		assert.throws(() => add(r.emptyState(), { ...input(1, 'a', '19:00'), ...change }), code(error));
	}
});

test('presença só no dia e publicação só à hora, sem emails', () => {
	const { state, reg } = add(r.emptyState(), input(1, 'a', '19:30'));
	assert.throws(() => r.checkIn(state, reg.token, s, new Date('2026-12-15T19:00:00Z')), code('not_today'));
	assert.throws(() => r.checkIn(state, 'outro', s, now), code('unknown_token'));
	assert.equal(r.available(state, articles, s, new Date('2026-12-16T23:00:00Z')).length, 0);
	const present = r.checkIn(state, reg.token, s, now).state;
	assert.equal(r.available(present, articles, s, new Date('2026-12-16T19:29:00Z')).length, 0);
	const list = r.available(present, articles, s, new Date('2026-12-16T19:30:00Z'));
	assert.equal(list.length, 1);
	assert.ok(!JSON.stringify(list).includes('@'));
	assert.equal(list[0].lang, null);
	assert.equal(r.available(present, [{ ...articles[0], lang: 'en' }], s, new Date('2026-12-16T19:30:00Z'))[0].lang, 'en');
	assert.equal(r.available(present, articles, s, new Date('2026-12-20T10:00:00Z')).length, 1);
	assert.throws(() => r.ask(present, { article: 'a', name: 'Q', email: 'q@example.org', message: 'Olá' }, articles, s, now), code('not_available'));
	const asked = r.ask(present, { article: 'a', name: 'Q', email: 'q@example.org', message: 'Olá' }, articles, s, new Date('2026-12-16T19:31:00Z'));
	assert.equal(asked.contact, 'autor-a@example.org');
	assert.equal(asked.state, undefined);
});

test('artigo sem email não recebe perguntas', () => {
	const silent = [{ ...articles[0], email: undefined }];
	const added = r.register(r.emptyState(), input(1, 'a', '19:00'), silent, s, now, 'chave');
	const state = r.checkIn(added.state, 'chave', s, now).state;
	assert.throws(() => r.ask(state, { article: 'a', name: 'Q', email: 'q@example.org', message: 'Olá' }, silent, s, now), code('no_contact'));
});

test('lista de artigos: identificadores únicos, título, resumo e emails válidos', () => {
	assert.equal(new Set(list.map((a) => a.id)).size, list.length);
	for (const a of list) {
		assert.ok(a.title && a.abstract, a.id);
		// Sem a língua, um resumo em inglês é lido com pronúncia portuguesa (WCAG 3.1.2)
		assert.match(a.lang ?? '', /^(pt|en)$/, a.id);
		if (a.email) assert.equal(r.address(a.email), a.email.toLowerCase(), a.id);
	}
});

test('título e resumo podem ter línguas diferentes', () => {
	const mixed = [{ ...articles[0], lang: 'en', titleLang: 'pt' }];
	assert.equal(r.free(r.emptyState(), mixed, s).articles[0].lang, 'pt');
});

test('as opções de inscrição levam a língua do artigo', () => {
	assert.equal(r.free(r.emptyState(), [{ ...articles[0], lang: 'en' }], s).articles[0].lang, 'en');
});

test('a lista com horas inscreve toda a gente uma só vez', () => {
	const listed = list.filter((a) => a.slot);
	const first = r.importList(r.emptyState(), list, presentations, now, r.randomToken);
	// Cada pessoa com hora fica inscrita: não há horas, emails ou artigos repetidos nem fora do horário
	assert.equal(first.added, listed.length);
	assert.equal(r.importList(first.state, list, presentations, now, r.randomToken).added, 0);
	assert.equal(new Set(first.state.regs.map((x) => x.token)).size, listed.length);
});

test('administração', () => {
	let { state, reg } = add(r.emptyState(), input(1, 'a', '19:00'));
	state = add(state, input(2, 'b', '19:10')).state;
	const act = (change) => r.admin(state, { id: reg.id, ...change }, articles, s, now).state;
	assert.throws(() => act({ action: 'move', slot: '19:10' }), code('slot_taken'));
	assert.equal(act({ action: 'move', slot: '19:40' }).regs[0].slot, '19:40');
	assert.equal(act({ action: 'edit', name: 'Novo', email: 'p1@example.org', article: 'c' }).regs[0].article, 'c');
	state = act({ action: 'present', present: true });
	assert.ok(state.regs[0].presentAt);
	assert.equal(act({ action: 'present', present: false }).regs[0].presentAt, null);
	assert.equal(act({ action: 'delete' }).regs.length, 1);
});

test('código muda a cada minuto e aceita o anterior', async () => {
	const at = Date.parse('2026-12-16T19:00:30Z');
	const current = await r.presenceCode('segredo', at);
	assert.match(current, /^\d{6}$/);
	assert.ok(await r.validCode('segredo', current, at + 60_000));
	assert.ok(!(await r.validCode('segredo', current, at + 120_000)));
	assert.ok(!(await r.validCode('outro', current, at)));
});

test('CSV neutraliza fórmulas', () => {
	const { state } = add(r.emptyState(), { ...input(1, 'a', '19:00'), name: '=1+1 "x"' });
	assert.ok(r.csv(state, articles).includes(`"'=1+1 ""x"""`));
});

test('inscrições simultâneas não repetem horas', async () => {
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
	const many = articles.concat(Array.from({ length: 17 }, (_, i) => ({ ...articles[0], id: `x${i}` })));
	const results = await Promise.allSettled(
		many.map((a, i) => r.update(store, (state) => r.register(state, input(i, a.id, r.slots(s)[i % 6]), many, s, now, r.randomToken()))),
	);
	assert.equal(results.filter((x) => x.status === 'fulfilled').length, 6);
	assert.ok(results.every((x) => x.status === 'fulfilled' || x.reason.code === 'slot_taken'));
	assert.equal(new Set(JSON.parse(value).regs.map((x) => x.slot)).size, 6);
});
