// Ligações ao exterior: variáveis de ambiente, base de dados, email e sessão de administração.
import { getSecret } from 'astro:env/server';
import nodemailer, { type Transporter } from 'nodemailer';
import { presentations } from '../config/presentations';
import { Fail, lisbon, sameHex, sign, type Article, type Store } from './logic';
import list from './articles.json';

// Os valores por omissão só existem em desenvolvimento; em produção, a falta de configuração é um erro
const dev = import.meta.env.DEV;

function required(name: string, devValue: string, minLength: number): string {
	const value = getSecret(name) ?? (dev ? devValue : undefined);
	// Um segredo curto adivinha-se por tentativas: em produção conta como não configurado
	if (!value || (!dev && value.length < minLength)) throw new Fail('not_configured', 503);
	return value;
}

export const schedule = () => ({ ...presentations, date: getSecret('PRESENTATIONS_DATE') ?? presentations.date });
export const siteUrl = (requestOrigin: string) => getSecret('SITE_URL') ?? (dev ? requestOrigin : presentations.siteUrl);

const examples: Article[] = ['A', 'B', 'C'].map((letter) => ({
	id: `exemplo-${letter.toLowerCase()}`,
	title: `Artigo de exemplo ${letter}`,
	authors: `Pessoa ${letter}`,
	abstract: 'Resumo fictício, usado apenas em desenvolvimento enquanto não há artigos carregados.',
	email: `autor-${letter.toLowerCase()}@example.org`,
}));

export function articles(): Article[] {
	const real = list as Article[];
	return real.length || !dev ? real : examples;
}

interface Database extends Store {
	/** Conta um pedido na janela de `seconds` e devolve o total. */
	hit(key: string, seconds: number): Promise<number>;
}

// Uma pré-visualização com a mesma base de dados não pode mexer nos dados do site publicado
const environment = getSecret('VERCEL_ENV');
const KEY = !environment || environment === 'production' ? 'presentations:v2' : `presentations:v2:${environment}`;
const SWAP =
	"local v = redis.call('GET', KEYS[1]) if (v == false and ARGV[1] == '') or v == ARGV[1] then redis.call('SET', KEYS[1], ARGV[2]) return 1 end return 0";

function redis(url: string, token: string): Database {
	const run = async (...command: (string | number)[]) => {
		const response = await fetch(url, {
			method: 'POST',
			headers: { Authorization: `Bearer ${token}` },
			body: JSON.stringify(command),
			signal: AbortSignal.timeout(5000),
		});
		if (!response.ok) throw new Error(`Redis respondeu ${response.status}`);
		return ((await response.json()) as { result: unknown }).result;
	};
	return {
		read: async () => (await run('GET', KEY)) as string | null,
		swap: async (prev, next) => (await run('EVAL', SWAP, 1, KEY, prev ?? '', next)) === 1,
		hit: async (key, seconds) => {
			const name = `${KEY}:limit:${key}`;
			// A validade é criada antes de contar, para um contador nunca ficar sem prazo
			await run('SET', name, 0, 'EX', seconds, 'NX');
			return Number(await run('INCR', name));
		},
	};
}

const shared = globalThis as { presentationsMemory?: Map<string, string> };

// Desenvolvimento sem base de dados: os dados perdem-se quando o servidor reinicia
function memory(): Database {
	const data = (shared.presentationsMemory ??= new Map());
	return {
		read: async () => data.get(KEY) ?? null,
		swap: async (prev, next) => {
			if ((data.get(KEY) ?? null) !== prev) return false;
			data.set(KEY, next);
			return true;
		},
		hit: async (key, seconds) => {
			const [count, until] = (data.get(`limit:${key}`) ?? '0|0').split('|').map(Number);
			const expired = until < Date.now();
			const next = expired ? 1 : count + 1;
			data.set(`limit:${key}`, `${next}|${expired ? Date.now() + seconds * 1000 : until}`);
			return next;
		},
	};
}

export function database(): Database {
	const url = getSecret('KV_REST_API_URL') ?? getSecret('UPSTASH_REDIS_REST_URL');
	const token = getSecret('KV_REST_API_TOKEN') ?? getSecret('UPSTASH_REDIS_REST_TOKEN');
	if (url && token) return redis(url, token);
	if (!dev) throw new Fail('not_configured', 503);
	return memory();
}

export async function limit(key: string, max: number, seconds = 600) {
	if ((await database().hit(key, seconds)) > max) throw new Fail('too_many', 429);
}

let cachedTransporter: Transporter | undefined;

function getTransporter(): Transporter | undefined {
	const user = getSecret('SMTP_USER');
	const pass = getSecret('SMTP_PASS');
	if (!user || !pass) return undefined;
	if (!cachedTransporter) {
		const host = getSecret('SMTP_HOST') || 'smtp.gmail.com';
		const port = Number(getSecret('SMTP_PORT') || 465);
		cachedTransporter = nodemailer.createTransport({
			host,
			port,
			secure: port === 465,
			auth: { user, pass },
			connectionTimeout: 8000,
			greetingTimeout: 8000,
			socketTimeout: 10_000,
		});
	}
	return cachedTransporter;
}

export async function sendMail(mail: { to: string; subject: string; text: string; replyTo?: string }) {
	// Para ensaios: nenhum email sai para autores nem inscritos
	const testTo = getSecret('EMAIL_TEST_TO');
	if (testTo) mail = { ...mail, to: testTo, subject: `[teste, para ${mail.to}] ${mail.subject}` };
	const user = getSecret('SMTP_USER');
	const from = getSecret('EMAIL_FROM') ?? (user ? `ISCCT2026 <${user}>` : undefined);
	const transporter = getTransporter();
	if (!transporter || !from) {
		if (!dev) throw new Fail('email_failed', 503);
		console.log(`\n[email para ${mail.to}] ${mail.subject}\n${mail.text}\n`);
		return;
	}
	try {
		await transporter.sendMail({
			from,
			to: mail.to,
			subject: mail.subject,
			text: mail.text,
			replyTo: mail.replyTo,
		});
	} catch (err) {
		console.error('Email recusado', err instanceof Error ? err.message : err);
		throw new Fail('email_failed', 502);
	}
}

const adminPassword = () => required('ADMIN_PASSWORD', 'admin', 12);
export const presenceSecret = () => required('CHECKIN_SECRET', 'desenvolvimento', 32);

export const SESSION = 'presentations_admin';
export const SESSION_SECONDS = 12 * 3600;
const sessionKey = () => `${presenceSecret()}:${adminPassword()}`;

export async function newSession() {
	const until = String(Date.now() + SESSION_SECONDS * 1000);
	return `${until}.${await sign(sessionKey(), until)}`;
}

export async function validSession(value = '') {
	const [until, mac] = value.split('.');
	return Number(until) > Date.now() && sameHex(mac, await sign(sessionKey(), until));
}

// Compara assinaturas em tempo constante, para o tempo de resposta não revelar a palavra-passe
export const samePassword = async (given: unknown) =>
	typeof given === 'string' && sameHex(await sign(presenceSecret(), given), await sign(presenceSecret(), adminPassword()));

export interface Check {
	label: string;
	ok: boolean;
	detail: string;
}

/** Diagnóstico para o painel: diz o que falta configurar sem revelar segredos. */
export async function checks(signupUrl: string, now: Date): Promise<Check[]> {
	const check = async (label: string, run: () => Promise<string>): Promise<Check> => {
		try {
			return { label, ok: true, detail: await run() };
		} catch (error) {
			console.error(error);
			return { label, ok: false, detail: error instanceof Error ? error.message : 'falhou' };
		}
	};
	const all = articles();
	const count = (missing: (a: Article) => boolean) => all.filter(missing).length;
	const date = schedule().date;
	const testTo = getSecret('EMAIL_TEST_TO');
	const shared = !!(getSecret('KV_REST_API_URL') ?? getSecret('UPSTASH_REDIS_REST_URL'));
	return [
		{
			...(await check('Base de dados', async () => {
				await database().read();
				await database().hit('health', 60);
				return shared ? `ligada (${KEY})` : 'em memória: os dados perdem-se ao reiniciar';
			})),
			...(shared ? {} : { ok: false }),
		},
		await check('Email', async () => {
			const transporter = getTransporter();
			if (!transporter) throw new Error('SMTP_USER ou SMTP_PASS em falta');
			await transporter.verify();
			return 'o servidor aceitou a conta';
		}),
		{ label: 'Destino dos emails', ok: !testTo, detail: testTo ? `todos vão para ${testTo} (EMAIL_TEST_TO)` : 'os destinatários reais' },
		{
			label: 'Data',
			ok: date === presentations.date,
			detail: `${date}${date === presentations.date ? '' : ' (PRESENTATIONS_DATE: apagar depois do ensaio)'}; hoje ${lisbon(now)}`,
		},
		{ label: 'Ligação de inscrição', ok: signupUrl.startsWith('https://'), detail: signupUrl },
		{
			label: 'Artigos',
			ok: !count((a) => !!a.slot && (!a.email || !a.authors)),
			detail: `${all.length} no total, ${count((a) => !a.slot)} sem hora, ${count((a) => !a.email)} sem email, ${count((a) => !a.pdf)} sem PDF`,
		},
	];
}
