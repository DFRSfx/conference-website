// Posição e data do marcador "Atualizado a" recalculadas no browser, para não ficarem presas à data do build.
const locales: Record<string, string> = { pt: 'pt-PT', en: 'en-GB' };

const now = new Date();
const localUtc = new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate(), now.getHours(), now.getMinutes()));
const iso = localUtc.toISOString().slice(0, 10);

document.querySelectorAll<HTMLElement>('[data-tl-start]').forEach((el) => {
	const start = Number(el.dataset.tlStart);
	const end = Number(el.dataset.tlEnd);
	if (!Number.isFinite(start) || !Number.isFinite(end) || end <= start) return;

	const lang = el.dataset.tlLang === 'en' ? 'en' : 'pt';
	const month = new Intl.DateTimeFormat(locales[lang], { timeZone: 'UTC', month: 'short' }).format(localUtc).replace('.', '');
	const label = `${localUtc.getUTCDate()} ${month}`;
	const pos = Math.min(100, Math.max(0, ((+localUtc - start) / (end - start)) * 100));
	const visible = pos > 0 && pos < 100;

	el.style.setProperty('--today', `${pos}%`);
	el.querySelectorAll<HTMLElement>('.tl').forEach((tl) => tl.style.setProperty('--today', `${pos}%`));
	el.querySelectorAll<HTMLElement>('.today').forEach((marker) => {
		marker.style.setProperty('--pos', `${pos}%`);
		marker.hidden = !visible;
	});
	el.querySelectorAll<HTMLElement>('.today-badge-mobile').forEach((badge) => {
		badge.hidden = !visible;
	});
	el.querySelectorAll<HTMLTimeElement>('.today time, .today-badge-mobile time').forEach((time) => {
		time.dateTime = iso;
		time.textContent = label;
	});
});
