// Home: dias em falta e os dois momentos ligados ao scroll (frase que acende e cronograma lento).
// Script único e pequeno: sem JS, ou com movimento reduzido, a página mostra tudo estático.
const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));
const smooth = (t: number) => t * t * (3 - 2 * t);

// Dias recalculados no browser para não ficarem desatualizados entre deploys
function updateDays() {
	document.querySelectorAll<HTMLElement>('[data-days]').forEach((el) => {
		const n = Math.ceil((Date.parse(el.dataset.days!) - Date.now()) / 86_400_000);
		el.textContent = n <= 0 ? el.dataset.today! : n === 1 ? el.dataset.one! : el.dataset.many!.replace('{n}', String(n));
	});
}

// Parte o texto em palavras, que acendem à medida que a frase atravessa o ecrã
function setupWords(el: HTMLElement) {
	const words = el.textContent!.trim().split(/\s+/);
	el.innerHTML = words.map((w) => `<span class="word">${w}</span>`).join(' ');
	el.classList.add('is-live');
	const spans = [...el.children];
	return () => {
		const r = el.getBoundingClientRect();
		// Começa quando a frase entra no ecrã e acaba antes de ela chegar a meio
		const p = clamp((innerHeight * 0.92 - r.top) / (r.height * 0.5 + innerHeight * 0.1));
		const lit = Math.round(p * spans.length);
		spans.forEach((s, i) => s.classList.toggle('is-lit', i < lit));
	};
}

// Cronograma: a secção é muito mais alta do que o palco fixo. Primeiro fica a vista geral, com todas
// as datas; depois cada data tem o seu momento. O scroll continua nativo; só a linha do tempo abranda.
function setupStory(root: HTMLElement) {
	const stage = root.querySelector<HTMLElement>('[data-stage]')!;
	const steps = [...root.querySelectorAll<HTMLElement>('[data-step]')];
	const positions = steps.map((s) => Number(s.dataset.pos));
	const last = steps.length - 1;
	const overview = 0.7; // Parte do percurso dedicada à vista geral, em "datas"
	let active = -2;
	root.classList.add('is-live');

	return () => {
		const r = root.getBoundingClientRect();
		if (r.bottom < 0 || r.top > innerHeight) return;
		const travel = r.height - stage.offsetHeight;
		const offset = parseFloat(getComputedStyle(stage).top) || 0;
		const p = clamp((offset - r.top) / Math.max(1, travel)) * (last + overview) - overview;
		const i = clamp(Math.floor(p), 0, last);
		const f = clamp(p - i);
		// A linha fica parada na data durante a primeira metade do percurso e só depois avança
		const move = p < 0 ? 0 : smooth(clamp((f - 0.5) / 0.5));
		root.style.setProperty('--fill', ((i + move) / last).toFixed(4));
		root.style.setProperty('--fill-x', (positions[i] + ((positions[i + 1] ?? positions[i]) - positions[i]) * move).toFixed(4));
		const next = p < 0 ? -1 : f > 0.8 ? Math.min(i + 1, last) : i;
		if (next === active) return;
		active = next;
		steps.forEach((s, k) => {
			s.classList.toggle('is-active', k === active);
			s.classList.toggle('is-past', k < active);
		});
		root.classList.toggle('is-telling', active >= 0);
		root.classList.toggle('is-final', active === last);
	};
}

updateDays();

if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
	const updates: (() => void)[] = [];
	const words = document.querySelector<HTMLElement>('[data-words]');
	const story = document.querySelector<HTMLElement>('[data-story]');
	if (words) updates.push(setupWords(words));
	// Em ecrãs muito baixos (telemóvel deitado) o palco não cabe: fica a lista normal
	if (story && matchMedia('(min-height: 40rem)').matches) updates.push(setupStory(story));

	let queued = false;
	const run = () => {
		queued = false;
		updates.forEach((u) => u());
	};
	const queue = () => {
		if (queued) return;
		queued = true;
		requestAnimationFrame(run);
	};
	addEventListener('scroll', queue, { passive: true });
	addEventListener('resize', queue, { passive: true });
	run();
}
