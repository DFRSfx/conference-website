// Ligações ao exterior: variáveis de ambiente, base de dados, email e sessão de administração.
import { getSecret } from 'astro:env/server';
import nodemailer from 'nodemailer';
import { presentations } from '../config/presentations';
import { Fail, sign, type Article, type Store } from './logic';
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

const KEY = 'presentations:state';
const SWAP =
	"local v = redis.call('GET', KEYS[1]) if (v == false and ARGV[1] == '') or v == ARGV[1] then redis.call('SET', KEYS[1], ARGV[2]) return 1 end return 0";

function redis(url: string, token: string): Database {
	const run = async (...command: (string | number)[]) => {
		const response = await fetch(url, { method: 'POST', headers: { Authorization: `Bearer ${token}` }, body: JSON.stringify(command) });
		if (!response.ok) throw new Error(`Redis respondeu ${response.status}`);
		return ((await response.json()) as { result: unknown }).result;
	};
	return {
		read: async () => (await run('GET', KEY)) as string | null,
		swap: async (prev, next) => (await run('EVAL', SWAP, 1, KEY, prev ?? '', next)) === 1,
		hit: async (key, seconds) => {
			const name = `presentations:limit:${key}`;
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

let cachedTransporter: nodemailer.Transporter | undefined;

function getTransporter(): nodemailer.Transporter | undefined {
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
		});
	}
	return cachedTransporter;
}

export async function sendMail(mail: { to: string; subject: string; text: string; replyTo?: string }) {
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

/** Vai na ligação de inscrição. Obrigatória em produção; em desenvolvimento só se estiver definida. */
export function registrationKey(): string {
	return dev ? (getSecret('REGISTRATION_KEY') ?? '') : required('REGISTRATION_KEY', '', 8);
}

export async function requireRegistrationKey(given: unknown) {
	const key = registrationKey();
	if (!key) return;
	const secret = presenceSecret();
	if (typeof given !== 'string' || (await sign(secret, given)) !== (await sign(secret, key))) throw new Fail('bad_key', 403);
}

export const SESSION = 'presentations_admin';
export const SESSION_SECONDS = 12 * 3600;
const sessionKey = () => `${presenceSecret()}:${adminPassword()}`;

export async function newSession() {
	const until = String(Date.now() + SESSION_SECONDS * 1000);
	return `${until}.${await sign(sessionKey(), until)}`;
}

export async function validSession(value = '') {
	const [until, mac] = value.split('.');
	return Number(until) > Date.now() && mac === (await sign(sessionKey(), until));
}

// Compara assinaturas e não os textos, para o tempo de resposta não revelar a palavra-passe
export const samePassword = async (given: unknown) =>
	typeof given === 'string' && (await sign(presenceSecret(), given)) === (await sign(presenceSecret(), adminPassword()));
