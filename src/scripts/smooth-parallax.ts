import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

let lenis: Lenis | null = null;
let rafCallback: ((time: number) => void) | null = null;

export function initSmoothParallax(): () => void {
	// Respect reduced-motion preferences
	if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
		return () => {};
	}

	// 1. Initialize Lenis Smooth Scroll across the website
	if (!lenis) {
		lenis = new Lenis({
			duration: 1.15,
			easing: (t) => Math.min(1, 1.001 - 2 ** (-10 * t)),
			smoothWheel: true,
			touchMultiplier: 1.5,
		});

		lenis.on('scroll', ScrollTrigger.update);
		(window as any).__lenis = lenis;

		rafCallback = (time: number) => {
			lenis?.raf(time * 1000);
		};
		gsap.ticker.add(rafCallback);
		gsap.ticker.lagSmoothing(0);
	}

	// 2. Initialize Osmo Multi-Layer Parallax Hero
	const triggerElement = document.querySelector<HTMLElement>('[data-parallax-layers]');
	if (triggerElement) {
		const parallaxSection = triggerElement.closest('.parallax') || triggerElement;
		const tl = gsap.timeline({
			scrollTrigger: {
				trigger: parallaxSection,
				start: 'top top',
				end: 'bottom top',
				scrub: 0,
			},
		});

		const layers = [
			{ layer: '1', yPercent: 70 },
			{ layer: '2', yPercent: 55 },
			{ layer: '3', yPercent: 40 },
			{ layer: '4', yPercent: 10 },
		];

		layers.forEach((layerObj, idx) => {
			const elements = triggerElement.querySelectorAll(`[data-parallax-layer="${layerObj.layer}"]`);
			if (elements.length > 0) {
				tl.to(
					elements,
					{
						yPercent: layerObj.yPercent,
						ease: 'none',
					},
					idx === 0 ? undefined : '<'
				);
			}
		});
	}

	// 3. Global Subtle Parallax for any image or element with [data-parallax]
	const parallaxElements = document.querySelectorAll<HTMLElement>('[data-parallax]');
	parallaxElements.forEach((el) => {
		const speed = parseFloat(el.getAttribute('data-parallax') || '12');
		gsap.to(el, {
			yPercent: speed,
			ease: 'none',
			scrollTrigger: {
				trigger: el,
				start: 'top bottom',
				end: 'bottom top',
				scrub: true,
			},
		});
	});

	// Cleanup callback
	return () => {
		ScrollTrigger.getAll().forEach((st) => st.kill());
		if (triggerElement) gsap.killTweensOf(triggerElement);
	};
}
