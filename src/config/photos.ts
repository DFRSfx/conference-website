// Fotografias do Unsplash (licença Unsplash: uso gratuito, crédito recomendado).
// Os originais ficam em src/assets/photos e o <Image> do Astro gera AVIF/WebP no build.
import auditorio from '../assets/photos/auditorio.jpg';
import bomJesusEscadorio from '../assets/photos/bom-jesus-escadorio.jpg';
import salaDeLeitura from '../assets/photos/sala-de-leitura.jpg';
import arcoPortaNova from '../assets/photos/arco-porta-nova.jpg';
import bragaVista from '../assets/photos/braga-vista.jpg';
import bomJesusJardins from '../assets/photos/bom-jesus-jardins.jpg';
import biblioteca from '../assets/photos/biblioteca.jpg';
import type { ImageMetadata } from 'astro';

export interface Photo {
	src: ImageMetadata;
	alt: { pt: string; en: string };
	caption: { pt: string; en: string };
	author: string;
	url: string;
}

const photo = (p: Photo) => p;

export const photos = {
	auditorio: photo({
		src: auditorio,
		alt: { pt: 'Orador num palco perante um auditório cheio', en: 'Speaker on stage in front of a full auditorium' },
		caption: { pt: 'Keynotes e sessões plenárias', en: 'Keynotes and plenary sessions' },
		author: 'Marwen Larafa',
		url: 'https://unsplash.com/photos/_96edJ8IVC4',
	}),
	bomJesusEscadorio: photo({
		src: bomJesusEscadorio,
		alt: { pt: 'Escadório barroco do Bom Jesus do Monte, em Braga', en: 'Baroque stairway of Bom Jesus do Monte, Braga' },
		caption: { pt: 'Bom Jesus do Monte, Braga', en: 'Bom Jesus do Monte, Braga' },
		author: 'Angela Compagnone',
		url: 'https://unsplash.com/photos/yU7ZLo_3Yz4',
	}),
	salaDeLeitura: photo({
		src: salaDeLeitura,
		alt: { pt: 'Investigadores a trabalhar numa sala de leitura de biblioteca', en: 'Researchers working in a library reading room' },
		caption: { pt: 'Investigação em curso, de todas as áreas', en: 'Research in progress, from every field' },
		author: 'Johan Mouchet',
		url: 'https://unsplash.com/photos/PjpRF0LhBB8',
	}),
	arcoPortaNova: photo({
		src: arcoPortaNova,
		alt: { pt: 'Arco da Porta Nova, entrada histórica do centro de Braga', en: 'Arco da Porta Nova, historic gateway to central Braga' },
		caption: { pt: 'Arco da Porta Nova, centro histórico', en: 'Arco da Porta Nova, old town' },
		author: 'Juan Gomez',
		url: 'https://unsplash.com/photos/f-Z-PUvqgsw',
	}),
	bragaVista: photo({
		src: bragaVista,
		alt: { pt: 'Estátua de pedra com vista sobre a cidade de Braga e as serras ao fundo', en: 'Stone statue overlooking the city of Braga and the hills beyond' },
		caption: { pt: 'Braga vista do Bom Jesus', en: 'Braga seen from Bom Jesus' },
		author: 'André Eusébio',
		url: 'https://unsplash.com/photos/zdFY6z5v3fE',
	}),
	bomJesusJardins: photo({
		src: bomJesusJardins,
		alt: { pt: 'Jardins floridos no santuário do Bom Jesus do Monte', en: 'Flower gardens at the Bom Jesus do Monte sanctuary' },
		caption: { pt: 'Jardins do Bom Jesus do Monte', en: 'Bom Jesus do Monte gardens' },
		author: 'Filipe Nobre',
		url: 'https://unsplash.com/photos/J9NbjtXObWI',
	}),
	biblioteca: photo({
		src: biblioteca,
		alt: { pt: 'Biblioteca com estantes e mesas junto a uma parede envidraçada', en: 'Library with shelves and tables beside a glass wall' },
		caption: { pt: 'Espaços de estudo e discussão', en: 'Spaces for study and discussion' },
		author: 'Drahomír Hugo Posteby-Mach',
		url: 'https://unsplash.com/photos/n4y3eiQSIoc',
	}),
};

export type PhotoKey = keyof typeof photos;

// Fotografia no cabeçalho de algumas páginas interiores
export const pagePhotos: Partial<Record<import('../i18n/routes').RouteKey, PhotoKey>> = {
	about: 'biblioteca',
	cfp: 'salaDeLeitura',
	program: 'auditorio',
	venue: 'bomJesusJardins',
};
