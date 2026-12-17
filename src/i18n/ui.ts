import type { Lang, RouteKey } from './routes';

type Dict = Record<Lang, string>;

// Título e descrição (meta/OG) de cada página
export const pageMeta: Record<RouteKey, { title: Dict; description: Dict }> = {
	home: {
		title: { pt: 'Início', en: 'Home' },
		description: {
			pt: 'ISCCT2026, conferência académica de estudantes sobre Computação e Tecnologia. 16 de dezembro de 2026, Auditório do ISLA Gaia, Vila Nova de Gaia.',
			en: 'ISCCT2026, a student academic conference on Computing and Technology. 16 December 2026, ISLA Gaia auditorium, Vila Nova de Gaia.',
		},
	},
	about: {
		title: { pt: 'Sobre a conferência', en: 'About the conference' },
		description: { pt: 'O que é a ISCCT2026 e quem a organiza.', en: 'What ISCCT2026 is and who organises it.' },
	},
	topics: {
		title: { pt: 'Temas', en: 'Topics' },
		description: { pt: 'Área científica da ISCCT2026: Informática, Computação e Tecnologia.', en: 'ISCCT2026 scientific area: Computer Science, Computing and Technology.' },
	},
	committees: {
		title: { pt: 'Comissões', en: 'Committees' },
		description: { pt: 'Comissão organizadora e Comité de Programa Científico da ISCCT2026.', en: 'ISCCT2026 organising committee and Scientific Programme Committee.' },
	},
	partners: {
		title: { pt: 'Parceiros', en: 'Partners' },
		description: { pt: 'Instituições ligadas à ISCCT2026.', en: 'Institutions involved in ISCCT2026.' },
	},
	news: {
		title: { pt: 'Notícias', en: 'News' },
		description: { pt: 'Novidades sobre a ISCCT2026.', en: 'Updates about ISCCT2026.' },
	},
	cfp: {
		title: { pt: 'Chamada de trabalhos', en: 'Call for papers' },
		description: { pt: 'Chamada de trabalhos da ISCCT2026: área, submissão e o que falta anunciar.', en: 'ISCCT2026 call for papers: area, submission and what is still to be announced.' },
	},
	submission: {
		title: { pt: 'Normas de submissão', en: 'Submission guidelines' },
		description: { pt: 'Plataforma e normas de submissão da ISCCT2026.', en: 'ISCCT2026 submission platform and guidelines.' },
	},
	review: {
		title: { pt: 'Normas de revisão', en: 'Reviewer guidelines' },
		description: { pt: 'Critérios, responsabilidades, confidencialidade e procedimento da revisão por pares da ISCCT2026.', en: 'Peer-review criteria, responsibilities, confidentiality and procedure for ISCCT2026.' },
	},
	publications: {
		title: { pt: 'Publicações', en: 'Publications' },
		description: { pt: 'Publicação dos trabalhos aceites na ISCCT2026.', en: 'Publication of accepted ISCCT2026 papers.' },
	},
	dates: {
		title: { pt: 'Datas importantes', en: 'Important dates' },
		description: { pt: 'Data da ISCCT2026 e prazos de submissão.', en: 'ISCCT2026 date and submission deadlines.' },
	},
	registration: {
		title: { pt: 'Inscrição', en: 'Registration' },
		description: { pt: 'Inscrição na ISCCT2026.', en: 'Registering for ISCCT2026.' },
	},
	program: {
		title: { pt: 'Programa', en: 'Programme' },
		description: { pt: 'Programa da ISCCT2026.', en: 'ISCCT2026 programme.' },
	},
	presentation: {
		title: { pt: 'Normas de apresentação', en: 'Presentation guidelines' },
		description: { pt: 'Como são apresentados os trabalhos aceites na ISCCT2026.', en: 'How accepted ISCCT2026 papers are presented.' },
	},
	venue: {
		title: { pt: 'Local', en: 'Venue' },
		description: { pt: 'Auditório do ISLA Gaia, Vila Nova de Gaia.', en: 'ISLA Gaia auditorium, Vila Nova de Gaia.' },
	},
	accessibility: {
		title: { pt: 'Declaração de acessibilidade', en: 'Accessibility statement' },
		description: { pt: 'Conformidade do site da ISCCT2026 com as WCAG 2.2 nível AA, barreiras conhecidas e como reportar problemas.', en: 'How the ISCCT2026 website conforms to WCAG 2.2 level AA, known barriers and how to report problems.' },
	},
	faq: {
		title: { pt: 'Perguntas frequentes', en: 'Frequently asked questions' },
		description: { pt: 'Respostas curtas sobre a ISCCT2026: quem pode submeter, prazos, local e o que ainda falta anunciar.', en: 'Short answers about ISCCT2026: who can submit, deadlines, venue and what is still to be announced.' },
	},
	presentations: {
		title: { pt: 'Apresentações', en: 'Presentations' },
		description: { pt: 'Artigos apresentados na ISCCT2026 e perguntas a quem os escreveu.', en: 'Papers presented at ISCCT2026 and questions to their authors.' },
	},
	signup: {
		title: { pt: 'Inscrição para assistir', en: 'Sign up to attend' },
		description: { pt: 'Inscrição para assistir às apresentações da ISCCT2026.', en: 'Sign up to attend the ISCCT2026 presentations.' },
	},
	checkin: {
		title: { pt: 'Entrada na sala', en: 'Check-in' },
		description: { pt: 'Entrada na sala no dia da ISCCT2026.', en: 'Check in on the ISCCT2026 conference day.' },
	},
	contact: {
		title: { pt: 'Contactos', en: 'Contact' },
		description: { pt: 'Contactos da organização da ISCCT2026.', en: 'Contacting the ISCCT2026 organisers.' },
	},
	moments: {
		title: { pt: 'Momentos', en: 'Moments' },
		description: { pt: 'Registos fotográficos e agradecimentos da ISCCT2026 no Auditório do ISLA Gaia.', en: 'Photo highlights and acknowledgements from ISCCT2026 at the ISLA Gaia auditorium.' },
	},
};

export const ui = {
	'nav.label': { pt: 'Principal', en: 'Main' },
	'nav.menu': { pt: 'Menu', en: 'Menu' },
	'nav.conference': { pt: 'Conferência', en: 'Conference' },
	'nav.submissions': { pt: 'Submissões', en: 'Submissions' },
	'nav.participate': { pt: 'Participar', en: 'Take part' },
	'nav.close': { pt: 'Fechar', en: 'Close' },
	'cta.submit': { pt: 'Submeter artigo', en: 'Submit paper' },
	'cta.cfp': { pt: 'Chamada de trabalhos', en: 'Call for papers' },
	'cta.calendar': { pt: 'Adicionar ao calendário', en: 'Add to calendar' },
	'skip': { pt: 'Saltar para o conteúdo', en: 'Skip to content' },
	'lang.switch': { pt: 'Read in English', en: 'Ler em português' },
	'breadcrumb': { pt: 'Trilho de navegação', en: 'Breadcrumb' },
	'pager.label': { pt: 'Nesta secção', en: 'In this section' },
	'pager.prev': { pt: 'Anterior', en: 'Previous' },
	'pager.next': { pt: 'Seguinte', en: 'Next' },
	'footer.contact': { pt: 'Contacto', en: 'Contact' },
	'footer.links': { pt: 'Ligações rápidas', en: 'Quick links' },
	'tba': { pt: 'A anunciar', en: 'To be announced' },
	'external': { pt: '(abre site externo)', en: '(opens external site)' },
	'dates.done': { pt: 'Concluído', en: 'Done' },
	'dates.next': { pt: 'Próxima data', en: 'Next date' },
	'dates.tentative': { pt: 'Proposta', en: 'Proposed' },
	'dates.ics': { pt: 'Adicionar ao calendário (.ics)', en: 'Add to calendar (.ics)' },
	'dates.all': { pt: 'Todas as datas', en: 'All dates' },
	'news.all': { pt: 'Todas as notícias', en: 'All news' },
	'news.latest': { pt: 'Últimas notícias', en: 'Latest news' },
	'home.when': { pt: 'Quando', en: 'When' },
	'home.where': { pt: 'Onde', en: 'Where' },
	'home.publications': { pt: 'Publicação', en: 'Publication' },
	'program.empty': {
		pt: 'O programa será publicado quando estiver definido.',
		en: 'The programme will be published once it is set.',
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
	'contact.secretariat': { pt: 'Organização', en: 'Organisers' },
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
