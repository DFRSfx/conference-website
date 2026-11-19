// Fotografias do Unsplash (licença Unsplash: uso gratuito, crédito recomendado).
// Os originais ficam em src/assets/photos e o <Picture> do Astro gera AVIF/WebP no build.
// As fotografias de pessoas são ilustrativas (não são da ISCCT2026) e a legenda di-lo.
import sessaoApresentacao from '../assets/photos/sessao-apresentacao.jpg';
import programacao from '../assets/photos/programacao.jpg';
import gaiaMargem from '../assets/photos/gaia-margem.jpg';
import ponteLuisI from '../assets/photos/ponte-luis-i.jpg';
import serraDoPilar from '../assets/photos/serra-do-pilar.jpg';
import estudantesComputador from '../assets/photos/estudantes-computador.jpg';
import islaGaia from '../assets/photos/isla-gaia.webp';
import auditorio from '../assets/photos/auditorio.jpg';
import type { ImageMetadata } from 'astro';
import type { RouteKey } from '../i18n/routes';

export interface Photo {
	src: ImageMetadata;
	alt: { pt: string; en: string };
	caption: { pt: string; en: string };
	author: string;
	url: string;
}

const photo = (p: Photo) => p;

export const photos = {
	sessaoApresentacao: photo({
		src: sessaoApresentacao,
		alt: { pt: 'Pessoas numa sala a assistir a uma apresentação projetada', en: 'People in a room watching a projected presentation' },
		caption: { pt: 'Apresentação em sessão (ilustrativa)', en: 'Presenting in a session (illustrative)' },
		author: 'Quilia',
		url: 'https://unsplash.com/photos/1-aA2Fadydc',
	}),
	programacao: photo({
		src: programacao,
		alt: { pt: 'Duas pessoas a programar em monitores', en: 'Two people writing code on monitors' },
		caption: { pt: 'Computação e Tecnologia (ilustrativa)', en: 'Computing and Technology (illustrative)' },
		author: 'Compagnons',
		url: 'https://unsplash.com/photos/Im_cQ6hQo10',
	}),
	gaiaMargem: photo({
		src: gaiaMargem,
		alt: { pt: 'Margem do rio Douro em Vila Nova de Gaia, com as caves junto ao cais', en: 'The Douro riverside in Vila Nova de Gaia, with the wine cellars by the quay' },
		caption: { pt: 'Cais de Gaia, junto ao Douro', en: 'Gaia quay, on the Douro' },
		author: 'Cassio Rodrigues',
		url: 'https://unsplash.com/photos/Z0fVhwL6OO4',
	}),
	ponteLuisI: photo({
		src: ponteLuisI,
		alt: { pt: 'Tabuleiro superior da Ponte Luís I, com um metro a atravessar', en: 'Upper deck of the Luís I bridge, with a metro crossing' },
		caption: { pt: 'Ponte Luís I, entre o Porto e Gaia', en: 'Luís I bridge, between Porto and Gaia' },
		author: 'Victor Malyushev',
		url: 'https://unsplash.com/photos/a2yV8hUT-LY',
	}),
	serraDoPilar: photo({
		src: serraDoPilar,
		alt: { pt: 'Mosteiro da Serra do Pilar no alto de Vila Nova de Gaia, sobre os telhados da cidade', en: 'Serra do Pilar monastery above the rooftops of Vila Nova de Gaia' },
		caption: { pt: 'Serra do Pilar, Vila Nova de Gaia', en: 'Serra do Pilar, Vila Nova de Gaia' },
		author: 'Gustavo Soares',
		url: 'https://unsplash.com/photos/vITlwM9fKuk',
	}),
	estudantesComputador: photo({
		src: estudantesComputador,
		alt: { pt: 'Três estudantes a trabalhar juntos num computador', en: 'Three students working together at a computer' },
		caption: { pt: 'Trabalho de estudantes (ilustrativa)', en: 'Student work (illustrative)' },
		author: 'Mimi Thian',
		url: 'https://unsplash.com/photos/slWBjTGhREQ',
	}),
	islaGaia: photo({
		src: islaGaia,
		alt: { pt: 'Campus do ISLA Gaia em Vila Nova de Gaia', en: 'ISLA Gaia campus in Vila Nova de Gaia' },
		caption: { pt: 'ISLA Gaia, Vila Nova de Gaia', en: 'ISLA Gaia, Vila Nova de Gaia' },
		author: 'ISLA Gaia',
		url: 'https://www.islagaia.pt',
	}),
	auditorio: photo({
		src: auditorio,
		alt: { pt: 'Entrada do Auditório Professor Doutor Manuel de Almeida Damásio no ISLA Gaia', en: 'Entrance to the Professor Doutor Manuel de Almeida Damásio Auditorium at ISLA Gaia' },
		caption: { pt: 'Auditório do ISLA Gaia, Vila Nova de Gaia', en: 'ISLA Gaia auditorium, Vila Nova de Gaia' },
		author: 'ISLA Gaia',
		url: 'https://www.islagaia.pt',
	}),
};

export type PhotoKey = keyof typeof photos;

// Fotografia no cabeçalho de algumas páginas interiores
export const pagePhotos: Partial<Record<RouteKey, PhotoKey>> = {
	about: 'estudantesComputador',
	program: 'sessaoApresentacao',
	venue: 'auditorio',
};
