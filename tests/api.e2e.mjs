// Fluxo completo contra um servidor próprio, com dados em memória e sem envio de email.
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { after, before, test } from 'node:test';

const PORT = 4399;
const base = `http://localhost:${PORT}`;
const today = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Lisbon', dateStyle: 'short' }).format(new Date());
let server;
let output = '';
let session = '';

async function call(method, path, body, headers = {}) {
	const response = await fetch(`${base}/api/${path}/`, {
		method,
		headers: { 'Content-Type': 'application/json', cookie: session, ...headers },
		body: body ? JSON.stringify(body) : undefined,
	});
	const text = await response.text();
	const cookie = response.headers.get('set-cookie');
	let data;
	try {
		data = JSON.parse(text);
	} catch {
		data = text;
	}
	return { status: response.status, body: data, cookie };
}

before(async () => {
	// Valores vazios sobrepõem-se a um eventual ficheiro local: o teste nunca usa contas reais
	const empty = Object.fromEntries(
		['SMTP_USER', 'SMTP_PASS', 'EMAIL_TEST_TO', 'KV_REST_API_URL', 'KV_REST_API_TOKEN', 'UPSTASH_REDIS_REST_URL', 'UPSTASH_REDIS_REST_TOKEN'].map((name) => [name, '']),
	);
	server = spawn(process.execPath, ['node_modules/astro/bin/astro.mjs', 'dev', '--port', String(PORT), '--ignore-lock'], {
		env: { ...process.env, ...empty, ADMIN_PASSWORD: 'admin', CHECKIN_SECRET: 'desenvolvimento', PRESENTATIONS_DATE: today, SITE_URL: base },
	});
	for (const stream of [server.stdout, server.stderr]) stream.on('data', (chunk) => (output += chunk));
	for (let attempt = 0; attempt < 120; attempt++) {
		try {
			if ((await call('GET', 'admin')).status === 401) return;
		} catch {}
		await new Promise((r) => setTimeout(r, 500));
	}
	throw new Error(`O servidor não arrancou:\n${output.slice(-2000)}`);
});

after(() => server?.kill());

test('sem sessão nem inscrição não há acesso', async () => {
	for (const [method, path, status] of [
		['GET', 'admin', 401],
		['GET', 'admin/csv', 401],
		['GET', 'admin/health', 401],
		['GET', 'screen', 401],
		['GET', 'nada', 404],
	]) assert.equal((await call(method, path)).status, status, path);
	assert.equal((await call('POST', 'admin', { action: 'delete', id: 'x' })).status, 401);
	assert.equal((await call('POST', 'presentations', {})).body.error, 'need_signup');
	assert.equal((await call('POST', 'presentations', {}, { cookie: 'presentations_admin=9999999999999.falso' })).status, 403);
	assert.equal((await call('POST', 'admin/session', { password: 'errada' })).status, 401);
});

test('pedidos que não são JSON ou são grandes demais são recusados', async () => {
	assert.equal((await call('POST', 'register', { name: 'x' }, { 'Content-Type': 'text/plain' })).status, 415);
	assert.equal((await call('POST', 'register', { name: 'x'.repeat(20_000) })).status, 413);
	assert.equal((await call('POST', 'register', [1])).status, 400);
});

test('da inscrição à falta, com o email escrito no terminal', async () => {
	const person = { name: 'Teste', email: 'teste@example.org', going: 'yes' };
	const first = await call('POST', 'register', person);
	assert.equal(first.status, 200);
	// O email seguiu, por isso a ligação não aparece no ecrã
	assert.equal(first.body.link, undefined);
	const token = output.match(/\?t=([0-9a-f]{48})/)?.[1];
	assert.ok(token, 'ligação no email');
	assert.equal((await call('POST', 'register', person)).body.link, undefined);

	const login = await call('POST', 'admin/session', { password: 'admin' });
	assert.match(login.cookie, /HttpOnly/i);
	assert.match(login.cookie, /SameSite=Strict/i);
	session = login.cookie.split(';')[0];

	const panel = (await call('GET', 'admin')).body;
	assert.equal(panel.attendees.length, 1);
	assert.ok(panel.attendees[0].link.endsWith(token));
	const health = (await call('GET', 'admin/health')).body.checks;
	assert.equal(health.find((c) => c.label === 'Email').ok, false);
	assert.ok(!JSON.stringify(health).includes('desenvolvimento'));

	const { code } = (await call('GET', 'screen')).body;
	assert.equal((await call('POST', 'checkin', { code, token })).body.name, 'Teste');
	assert.equal((await call('POST', 'checkin', { code: 'abc', token })).body.error, 'bad_code');
	const taken = (await call('POST', 'checkin', { code, name: 'Outro', email: person.email })).body;
	assert.deepEqual(taken, { ok: true, known: true });

	session = '';
	const list = await call('POST', 'presentations', { token });
	assert.equal(list.status, 200);
	assert.ok(!JSON.stringify(list.body).includes('@'), 'nenhum email de autor');
	assert.equal((await call('POST', 'question', { token: 'falso', article: 'x', message: 'Olá' })).status, 403);

	// A hora do ensaio decide se já há artigos publicados
	const talk = list.body.items[0];
	if (talk) {
		const asked = await call('POST', 'question', { token, article: talk.id, message: 'Pergunta de teste' });
		assert.equal(asked.status, 200);
		session = login.cookie.split(';')[0];
		assert.equal((await call('POST', 'admin', { action: 'absent', article: talk.id, absent: true })).status, 200);
		session = '';
		const after = (await call('POST', 'presentations', { token })).body.items;
		assert.ok(!after.some((a) => a.id === talk.id));
	}
});

test('tentativas repetidas de palavra-passe são travadas', async () => {
	let last;
	for (let i = 0; i < 12; i++) last = await call('POST', 'admin/session', { password: 'errada' });
	assert.equal(last.status, 429);
});
