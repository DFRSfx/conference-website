// Código partilhado pelas páginas de apresentações no browser
export { fill } from '../i18n/presentations';

export type Copy = Record<string, string> & { errors: Record<string, string> };

export const copyOf = (element: HTMLElement): Copy => JSON.parse(element.dataset.copy ?? '{}');

export const errorText = (errors: Record<string, string>, code: string) => errors[code] ?? errors.server;

export async function api(path: string, data?: unknown, method = data ? 'POST' : 'GET') {
	try {
		const response = await fetch(`/api/${path}/`, {
			method,
			headers: data ? { 'Content-Type': 'application/json' } : undefined,
			body: data ? JSON.stringify(data) : undefined,
		});
		const body = await response.json().catch(() => ({ error: 'server' }));
		return { ok: response.ok, status: response.status, body };
	} catch {
		return { ok: false, status: 0, body: { error: 'server' } };
	}
}

export function say(element: Element, text: string, bad = false) {
	element.textContent = text;
	element.classList.toggle('bad', bad);
}

export function onSubmit(form: HTMLFormElement, send: (values: Record<string, FormDataEntryValue>) => Promise<void>) {
	let busy = false;
	form.addEventListener('submit', async (event) => {
		event.preventDefault();
		if (busy) return;
		busy = true;
		// aria-disabled em vez de disabled: o botão não perde o foco
		const button = form.querySelector('[type=submit]');
		button?.setAttribute('aria-disabled', 'true');
		try {
			await send(Object.fromEntries(new FormData(form)));
		} finally {
			busy = false;
			button?.removeAttribute('aria-disabled');
		}
	});
}
