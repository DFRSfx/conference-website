// Única rota que corre no servidor: todos os pedidos das páginas de apresentações.
import type { APIRoute } from 'astro';
import QRCode from 'qrcode';
import { fill, presentationCopy } from '../../i18n/presentations';
import { localizePath, type Lang } from '../../i18n/routes';
import { formatDate } from '../../i18n/ui';
import * as backend from '../../server/backend';
import * as rules from '../../server/logic';

export const prerender = false;

const noStore = { 'Cache-Control': 'no-store' };
const json = (data: unknown, status = 200) =>
	new Response(JSON.stringify(data), { status, headers: { ...noStore, 'Content-Type': 'application/json' } });

async function body(request: Request): Promise<Record<string, unknown>> {
	// Exigir JSON impede que um formulário de outro site faça pedidos com a sessão do administrador
	if (!request.headers.get('content-type')?.startsWith('application/json')) throw new rules.Fail('invalid_request', 415);
	const text = await request.text();
	if (text.length > 10_000) throw new rules.Fail('invalid_request', 413);
	try {
		const data = JSON.parse(text);
		if (data && typeof data === 'object' && !Array.isArray(data)) return data;
	} catch {}
	throw new rules.Fail('invalid_request');
}

export const ALL: APIRoute = async ({ params, request, cookies, clientAddress, url }) => {
	try {
		const route = `${request.method} ${params.path?.replace(/\/$/, '')}`;
		const input = request.method === 'POST' ? await body(request) : {};
		const lang: Lang = input.lang === 'en' ? 'en' : 'pt';
		const mail = presentationCopy[lang].mail;
		const now = new Date();
		const schedule = backend.schedule();
		const articles = backend.articles();

		const load = async (): Promise<rules.State> => {
			const raw = await backend.database().read();
			return raw ? JSON.parse(raw) : rules.emptyState();
		};
		const change = <T extends { state: rules.State }>(apply: (state: rules.State) => T) => rules.update(backend.database(), apply);
		const checkInUrl = (query: string, language: Lang = lang) =>
			`${backend.siteUrl(url.origin)}${localizePath('checkin', language)}?${query}`;
		const requireAdmin = async () => {
			if (!(await backend.validSession(cookies.get(backend.SESSION)?.value))) throw new rules.Fail('unauthorized', 401);
		};

		switch (route) {
			case 'GET presentations':
				return json({ items: rules.available(await load(), articles, schedule, now) });

			case 'POST slots':
				await backend.limit(`slots:${clientAddress}`, 200);
				await backend.requireRegistrationKey(input.key);
				return json(rules.free(await load(), articles, schedule));

			case 'POST register': {
				if (input.website) return json({ ok: true });
				// Limite por IP folgado: na escola muitas pessoas partilham o mesmo endereço
				await backend.limit(`register:${clientAddress}`, 60);
				await backend.requireRegistrationKey(input.key);
				await backend.limit(`register:${rules.address(input.email)}`, 5);
				const { reg, resent } = await change((state) => rules.register(state, input, articles, schedule, now, rules.randomToken()));
				const link = checkInUrl(`t=${reg.token}`);
				// O nome não entra no email: senão alguém podia enviar texto seu a qualquer endereço
				const values = { slot: reg.slot, date: formatDate(new Date(schedule.date), lang), link };
				let mailed = true;
				try {
					await backend.sendMail({ to: reg.email, subject: mail.signupSubject, text: fill(mail.signupBody, values) });
				} catch (error) {
					console.error(error);
					mailed = false;
				}
				// A ligação só aparece a quem acabou de se inscrever, nunca num reenvio
				return json({ ok: true, resent, mailed, slot: reg.slot, link: resent ? undefined : link });
			}

			case 'POST checkin': {
				await backend.limit(`checkin:${clientAddress}`, 300);
				await backend.limit(`checkin:${String(input.token).slice(0, 64)}`, 10);
				if (!(await rules.validCode(backend.presenceSecret(), input.code, now.getTime()))) throw new rules.Fail('bad_code', 403);
				const { reg } = await change((state) => rules.checkIn(state, input.token, schedule, now));
				return json({ ok: true, name: reg.name, slot: reg.slot });
			}

			case 'POST question': {
				if (input.website) return json({ ok: true });
				await backend.limit(`question:${clientAddress}`, 60);
				await backend.limit(`question:${rules.address(input.email)}`, 5);
				const { article, contact, question } = rules.ask(await load(), input, articles, schedule, now);
				await backend.limit(`question:to:${article.id}`, 15);
				const values = { ...question, title: article.title };
				await backend.sendMail({
					to: contact,
					replyTo: question.email,
					subject: fill(mail.questionSubject, values),
					text: fill(mail.questionBody, values),
				});
				return json({ ok: true });
			}

			case 'GET screen': {
				await requireAdmin();
				const code = await rules.presenceCode(backend.presenceSecret(), now.getTime());
				const svg = await QRCode.toString(checkInUrl(`c=${code}`, 'pt'), { type: 'svg', margin: 2 });
				return json({ code, svg, seconds: 60 - now.getUTCSeconds() });
			}

			case 'POST admin/session': {
				await backend.limit(`login:${clientAddress}`, 10);
				if (!(await backend.samePassword(input.password))) throw new rules.Fail('bad_password', 401);
				cookies.set(backend.SESSION, await backend.newSession(), {
					httpOnly: true,
					secure: !import.meta.env.DEV,
					sameSite: 'strict',
					path: '/',
					maxAge: backend.SESSION_SECONDS,
				});
				return json({ ok: true });
			}

			case 'DELETE admin/session':
				cookies.delete(backend.SESSION, { path: '/' });
				return json({ ok: true });

			case 'GET admin': {
				await requireAdmin();
				const state = await load();
				const key = backend.registrationKey();
				const signUp = `${backend.siteUrl(url.origin)}${localizePath('signup', 'pt')}`;
				return json({
					signup: key ? `${signUp}?k=${encodeURIComponent(key)}` : signUp,
					regs: state.regs.map(({ token, ...reg }) => ({ ...reg, link: checkInUrl(`t=${token}`) })),
					articles: articles.map(({ id, title }) => ({ id, title })),
					slots: rules.slots(schedule),
				});
			}

			case 'POST admin': {
				await requireAdmin();
				if (input.action === 'import') {
					const { added } = await change((state) => rules.importList(state, articles, schedule, now, rules.randomToken));
					return json({ ok: true, added });
				}
				// Um email por pedido: enviar todos de uma vez excederia o tempo da função
				if (input.action === 'send') {
					const reg = (await load()).regs.find((r) => r.id === input.id);
					if (!reg) throw new rules.Fail('unknown_registration', 404);
					// Nas duas línguas, porque não se sabe a de quem foi inscrito pela lista
					const text = (['pt', 'en'] as const).map((language) =>
						fill(presentationCopy[language].mail.signupBody, {
							slot: reg.slot,
							date: formatDate(new Date(schedule.date), language),
							link: checkInUrl(`t=${reg.token}`, language),
						}),
					);
					await backend.sendMail({ to: reg.email, subject: presentationCopy.pt.mail.signupSubject, text: text.join('\n\n---\n\n') });
					return json({ ok: true });
				}
				await change((state) => rules.admin(state, input, articles, schedule, now));
				return json({ ok: true });
			}

			case 'GET admin/csv':
				await requireAdmin();
				return new Response(rules.csv(await load(), articles), {
					headers: {
						...noStore,
						'Content-Type': 'text/csv; charset=utf-8',
						'Content-Disposition': 'attachment; filename="presencas.csv"',
					},
				});

			default:
				return json({ error: 'not_found' }, 404);
		}
	} catch (error) {
		if (error instanceof rules.Fail) return json({ error: error.code }, error.status);
		console.error(error);
		return json({ error: 'server' }, 500);
	}
};
