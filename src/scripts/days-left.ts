// Dias em falta recalculados no browser, para não ficarem desatualizados entre deploys.
// É o único JS da home: as animações ligadas ao scroll são CSS.
document.querySelectorAll<HTMLElement>('[data-days]').forEach((el) => {
	const n = Math.ceil((Date.parse(el.dataset.days!) - Date.now()) / 86_400_000);
	el.textContent = n <= 0 ? el.dataset.today! : n === 1 ? el.dataset.one! : el.dataset.many!.replace('{n}', String(n));
});
