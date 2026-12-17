// Dados globais da conferência. Só factos confirmados pela organização;
// o que ainda não existe é null e o site mostra "a anunciar".
export const site = {
	name: 'ISCCT2026',
	fullName: {
		pt: 'International Student Conference on Computing and Technology',
		en: 'International Student Conference on Computing and Technology',
	},
	start: '2026-12-16',
	end: '2026-12-16',
	city: 'Vila Nova de Gaia',
	country: { pt: 'Portugal', en: 'Portugal' },
	venue: {
		name: { pt: 'Auditório do ISLA Gaia', en: 'ISLA Gaia auditorium' },
		mapQuery: 'ISLA Gaia, Vila Nova de Gaia',
	},
	area: {
		pt: 'Informática: Computação e Tecnologia',
		en: 'Computer Science: Computing and Technology',
	},
	organizer: {
		pt: 'Comissão organizadora de estudantes dos Mestrados em Engenharia Informática e em Engenharia de Tecnologias e Sistemas Web do ISLA Gaia, no âmbito da unidade curricular de Metodologias de Investigação',
		en: 'Student organising committee of the MSc programmes in Computer Engineering and Web Technologies and Systems Engineering at ISLA Gaia, as part of the Research Methodologies course',
	},
	host: { name: 'ISLA Gaia', url: 'https://www.islagaia.pt' },
	coHost: null as { name: string; url: string } | null,
	// A definir pela organização
	email: 'firmino.silva@islagaia.pt' as string | null,
	phone: '+351 962 832 832' as string | null,
	links: {
		submit: 'https://submissions.iscct.islagaia.net' as string | null,
	},
	ogImage: '/og/default.png',
} as const;
