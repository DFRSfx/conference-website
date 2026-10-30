// Dados globais da conferência. Conteúdo placeholder: substituir pelos valores reais.
export const site = {
	name: 'Conferência MI 2026',
	shortName: 'MI 2026',
	fullName: {
		pt: 'Conferência Internacional de Metodologias de Investigação',
		en: 'International Conference on Research Methodologies',
	},
	edition: 1,
	start: '2026-11-25',
	end: '2026-11-27',
	city: 'Braga',
	country: { pt: 'Portugal', en: 'Portugal' },
	venue: {
		name: 'Centro de Congressos (placeholder)',
		address: 'Rua Exemplo, 123, 4700-000 Braga, Portugal',
		lat: 41.5518,
		lon: -8.4229,
	},
	email: 'secretariado@conferencia-mi.example',
	organizer: {
		pt: 'Unidade curricular de Metodologias de Investigação',
		en: 'Research Methodologies course',
	},
	links: {
		// Sistemas externos — substituir pelos URLs reais
		submit: 'https://submissions.example/mi2026',
		register: 'https://registration.example/mi2026',
		reviewers: 'https://submissions.example/mi2026/review',
		template: '/downloads/template-mi2026.txt', // TODO: substituir pelo template real (.docx/.zip)
	},
	ogImage: '/og/default.png',
} as const;
