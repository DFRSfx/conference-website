// Única rota que corre no servidor: todos os pedidos das páginas de apresentações.
import type { APIRoute } from 'astro';
import QRCode from 'qrcode';
import { fill, presentationCopy } from '../../i18n/presentations';
import { localizePath, type Lang, type RouteKey } from '../../i18n/routes';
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
			return raw ? { ...rules.emptyState(), ...JSON.parse(raw) } : rules.emptyState();
		};
		const change = <T extends { state: rules.State }>(apply: (state: rules.State) => T) => rules.update(backend.database(), apply);
		const pageUrl = (key: RouteKey, query: string, language: Lang = lang) =>
			`${backend.siteUrl(url.origin)}${localizePath(key, language)}${query}`;
		const isAdmin = () => backend.validSession(cookies.get(backend.SESSION)?.value);
		const requireAdmin = async () => {
			if (!(await isAdmin())) throw new rules.Fail('unauthorized', 401);
		};
		// Teto diário: a inscrição é pública e a conta de email tem um limite de envios
		const sendLink = async (to: string, key: RouteKey, token: string) => {
			await backend.limit('mail:day', 400, 86_400);
			const values = { date: formatDate(new Date(schedule.date), lang), link: pageUrl(key, `?t=${token}`) };
			await backend.sendMail({ to, subject: mail.signupSubject, text: fill(mail.signupBody, values) });
		};
		const tryLink = async (to: string, key: RouteKey, token: string) => {
			try {
				await sendLink(to, key, token);
				return true;
			} catch (error) {
				console.error(error);
				return false;
			}
		};

		switch (route) {
			case 'POST register': {
				if (input.website) return json({ ok: true });
				// Limite por IP folgado: na escola muitas pessoas partilham o mesmo endereço
				await backend.limit(`register:${clientAddress}`, 200);
				await backend.limit(`register:${rules.address(input.email)}`, 5);
				const { attendee, resent } = await change((state) => rules.register(state, input, now, rules.randomToken()));
				const mailed = attendee.going ? await tryLink(attendee.email, 'presentations', attendee.token) : false;
				// Só quem lê a caixa de correio fica com a ligação; no ecrã aparece apenas se o envio falhar,
				// e nunca a quem repete um email já inscrito
				const link = attendee.going && !resent && !mailed ? pageUrl('presentations', `?t=${attendee.token}`) : undefined;
				return json({ ok: true, going: attendee.going, resent, mailed, link });
			}

			case 'POST checkin': {
				await backend.limit(`checkin:${clientAddress}`, 300);
				if (!(await rules.validCode(backend.presenceSecret(), input.code, now.getTime()))) throw new rules.Fail('bad_code', 403);
				const { attendee, known } = await change((state) => rules.arrive(state, input, schedule, now, rules.randomToken()));
				if (known) {
					await backend.limit(`register:${attendee.email}`, 5);
					await sendLink(attendee.email, 'checkin', attendee.token);
					return json({ ok: true, known: true });
				}
				return json({ ok: true, name: attendee.name, token: attendee.token });
			}

			case 'POST presentations': {
				const state = await load();
				// Quem organiza vê a lista sem inscrição, mas só pergunta com uma
				const mine = state.attendees.find((a) => a.token === input.token);
				const name = mine?.name ?? ((await isAdmin()) ? '' : rules.attendee(state, input.token).name);
				return json({ name, items: rules.available(state, articles, schedule, now) });
			}

			case 'POST question': {
				if (input.website) return json({ ok: true });
				await backend.limit(`question:${String(input.token).slice(0, 64)}`, 10);
				const { article, contact, question } = rules.ask(await load(), input, articles, schedule, now);
				await backend.limit(`question:to:${article.id}`, 20);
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
				const svg = await QRCode.toString(pageUrl('checkin', `?c=${code}`, 'pt'), { type: 'svg', margin: 2 });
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
				return json({
					signup: pageUrl('signup', '', 'pt'),
					program: rules
						.programme(state, articles)
						.map(({ article, slot, absent }) => ({ id: article.id, title: article.title, authors: article.authors ?? '', slot, absent })),
					// A ligação pessoal serve para a entregar à mão a quem não recebeu o email
					attendees: state.attendees.map(({ id, name, email, going, arrivedAt, token }) => ({
						id,
						name,
						email,
						going,
						arrivedAt,
						link: pageUrl('presentations', `?t=${token}`, 'pt'),
					})),
					slots: rules.slots(schedule),
				});
			}

			case 'GET admin/health':
				await requireAdmin();
				return json({ checks: await backend.checks(pageUrl('signup', '', 'pt'), now) });

			case 'POST admin':
				await requireAdmin();
				await change((state) => rules.admin(state, input, articles, schedule));
				return json({ ok: true });

			case 'GET admin/csv':
				await requireAdmin();
				return new Response(rules.csv(await load(), articles), {
					headers: {
						...noStore,
						'Content-Type': 'text/csv; charset=utf-8',
						'Content-Disposition': 'attachment; filename="apresentacoes.csv"',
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
