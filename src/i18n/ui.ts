import type { Lang, RouteKey } from './routes';

type Dict = Record<Lang, string>;

// Título e descrição (meta/OG) de cada página
export const pageMeta: Record<RouteKey, { title: Dict; description: Dict }> = {
	home: {
		title: { pt: 'Início', en: 'Home' },
		description: {
			pt: 'Conferência Internacional de Metodologias de Investigação 2026: chamada de artigos, programa, inscrição e local.',
			en: 'International Conference on Research Methodologies 2026: call for papers, programme, registration and venue.',
		},
	},
	about: {
		title: { pt: 'Sobre a conferência', en: 'About the conference' },
		description: {
			pt: 'Boas-vindas, missão e objetivos da Conferência MI 2026.',
			en: 'Welcome, mission and goals of the MI 2026 Conference.',
		},
	},
	topics: {
		title: { pt: 'Temas', en: 'Topics' },
		description: {
			pt: 'Temas recomendados para submissão, organizados em três dimensões.',
			en: 'Recommended submission topics, organised in three dimensions.',
		},
	},
	committees: {
		title: { pt: 'Comissões', en: 'Committees' },
		description: {
			pt: 'Comissão organizadora, conselho consultivo e comissão científica.',
			en: 'Organising committee, advisory board and scientific committee.',
		},
	},
	partners: {
		title: { pt: 'Parceiros', en: 'Partners' },
		description: {
			pt: 'Entidades de apoio, editoras e conferências associadas.',
			en: 'Supporting organisations, publishers and co-located conferences.',
		},
	},
	news: {
		title: { pt: 'Notícias', en: 'News' },
		description: {
			pt: 'Últimas novidades sobre a Conferência MI 2026.',
			en: 'Latest updates about the MI 2026 Conference.',
		},
	},
	cfp: {
		title: { pt: 'Call for Papers', en: 'Call for Papers' },
		description: {
			pt: 'Chamada de artigos: tipos de submissão, procedimento e prazos.',
			en: 'Call for papers: submission types, procedure and deadlines.',
		},
	},
	submission: {
		title: { pt: 'Normas de submissão', en: 'Submission guidelines' },
		description: {
			pt: 'Tipos de artigo, formato, limite de páginas e template.',
			en: 'Paper types, format, page limits and template.',
		},
	},
	publications: {
		title: { pt: 'Publicações', en: 'Publications' },
		description: {
			pt: 'Onde são publicados os artigos aceites: atas e revistas.',
			en: 'Where accepted papers are published: proceedings and journals.',
		},
	},
	dates: {
		title: { pt: 'Datas importantes', en: 'Important dates' },
		description: {
			pt: 'Prazos de submissão, notificação, versão final e datas da conferência.',
			en: 'Submission, notification and camera-ready deadlines, and conference dates.',
		},
	},
	registration: {
		title: { pt: 'Inscrição', en: 'Registration' },
		description: {
			pt: 'Preços de inscrição presencial e online, prazos e condições.',
			en: 'On-site and online registration fees, deadlines and conditions.',
		},
	},
	program: {
		title: { pt: 'Programa', en: 'Programme' },
		description: {
			pt: 'Programa da conferência por dia: sessões, oradores e salas.',
			en: 'Conference programme by day: sessions, speakers and rooms.',
		},
	},
	presentation: {
		title: { pt: 'Normas de apresentação', en: 'Presentation guidelines' },
		description: {
			pt: 'Duração, formato e recomendações para apresentações orais e posters.',
			en: 'Duration, format and recommendations for oral and poster presentations.',
		},
	},
	venue: {
		title: { pt: 'Local e viagem', en: 'Venue & travel' },
		description: {
			pt: 'Local da conferência, como chegar e alojamento.',
			en: 'Conference venue, getting there and accommodation.',
		},
	},
	contact: {
		title: { pt: 'Contactos', en: 'Contact' },
		description: {
			pt: 'Contactos do secretariado da Conferência MI 2026.',
			en: 'Contact the MI 2026 Conference secretariat.',
		},
	},
};

export const ui = {
	'nav.label': { pt: 'Principal', en: 'Main' },
	'nav.menu': { pt: 'Menu', en: 'Menu' },
	'nav.conference': { pt: 'Conferência', en: 'Conference' },
	'nav.submissions': { pt: 'Submissões', en: 'Submissions' },
	'nav.program': { pt: 'Programa', en: 'Programme' },
	'cta.submit': { pt: 'Submeter artigo', en: 'Submit paper' },
	'cta.register': { pt: 'Inscrever', en: 'Register' },
	'skip': { pt: 'Saltar para o conteúdo', en: 'Skip to content' },
	'lang.switch': { pt: 'Read in English', en: 'Ler em português' },
	'breadcrumb': { pt: 'Localização', en: 'Breadcrumb' },
	'pager.label': { pt: 'Nesta secção', en: 'In this section' },
	'pager.prev': { pt: 'Anterior', en: 'Previous' },
	'pager.next': { pt: 'Seguinte', en: 'Next' },
	'footer.contact': { pt: 'Contacto', en: 'Contact' },
	'footer.links': { pt: 'Ligações rápidas', en: 'Quick links' },
	'footer.reviewers': { pt: 'Acesso revisores', en: 'Reviewers login' },
	'external': { pt: '(abre site externo)', en: '(opens external site)' },
	'dates.done': { pt: 'Concluído', en: 'Done' },
	'dates.next': { pt: 'Próximo prazo', en: 'Next deadline' },
	'dates.ics': { pt: 'Adicionar ao calendário (.ics)', en: 'Add to calendar (.ics)' },
	'dates.all': { pt: 'Todas as datas', en: 'All dates' },
	'news.all': { pt: 'Todas as notícias', en: 'All news' },
	'news.latest': { pt: 'Últimas notícias', en: 'Latest news' },
	'home.when': { pt: 'Quando', en: 'When' },
	'home.where': { pt: 'Onde', en: 'Where' },
	'home.publications': { pt: 'Publicação', en: 'Publication' },
	'home.template': { pt: 'Descarregar template', en: 'Download template' },
	'home.readcfp': { pt: 'Ler a chamada de artigos', en: 'Read the call for papers' },
	'program.empty': {
		pt: 'O programa detalhado será publicado em outubro de 2026.',
		en: 'The detailed programme will be published in October 2026.',
	},
	'program.time': { pt: 'Hora', en: 'Time' },
	'program.session': { pt: 'Sessão', en: 'Session' },
	'program.room': { pt: 'Sala', en: 'Room' },
	'program.days': { pt: 'Dias', en: 'Days' },
	'program.speakers': { pt: 'Oradores convidados', en: 'Invited speakers' },
	'fees.category': { pt: 'Categoria', en: 'Category' },
	'fees.early': { pt: 'Até', en: 'Until' },
	'fees.late': { pt: 'Depois de', en: 'After' },
	'fees.onsite': { pt: 'Presencial', en: 'On-site' },
	'fees.online': { pt: 'Online', en: 'Online' },
	'committees.index': { pt: 'Índice alfabético', en: 'Alphabetical index' },
	'venue.map': { pt: 'Ver no OpenStreetMap', en: 'View on OpenStreetMap' },
	'venue.address': { pt: 'Morada', en: 'Address' },
	'contact.secretariat': { pt: 'Secretariado', en: 'Secretariat' },
	'contact.reply': {
		pt: 'Respondemos normalmente em 2 dias úteis.',
		en: 'We usually reply within 2 working days.',
	},
	'404.title': { pt: 'Página não encontrada', en: 'Page not found' },
	'404.text': {
		pt: 'O endereço pode ter mudado. Experimenta começar pela página inicial.',
		en: 'The address may have changed. Try starting from the home page.',
	},
	'404.home': { pt: 'Ir para o início', en: 'Go to home page' },
} as const satisfies Record<string, Dict>;

export function t(lang: Lang) {
	return (key: keyof typeof ui) => ui[key][lang];
}

const locales: Record<Lang, string> = { pt: 'pt-PT', en: 'en-GB' };
export const htmlLang: Record<Lang, string> = { pt: 'pt-PT', en: 'en' };
export const ogLocale: Record<Lang, string> = { pt: 'pt_PT', en: 'en_GB' };

export function formatDate(date: Date, lang: Lang, opts: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'long', year: 'numeric' }) {
	return new Intl.DateTimeFormat(locales[lang], { timeZone: 'UTC', ...opts }).format(date);
}

export function formatRange(start: Date, end: Date, lang: Lang) {
	return new Intl.DateTimeFormat(locales[lang], { timeZone: 'UTC', day: 'numeric', month: 'long', year: 'numeric' }).formatRange(start, end);
}

export function formatMoney(value: number, lang: Lang) {
	return new Intl.NumberFormat(locales[lang], { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(value);
}
