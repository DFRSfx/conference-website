// Percurso de um trabalho na conferência. O `id` liga cada passo à sua data em dates.json.
export const processSteps = {
	pt: [
		{ id: 'cfp-open', title: 'Chamada de trabalhos', text: 'A organização publica a área científica, as regras e a plataforma de submissão.' },
		{ id: 'submission', title: 'Submissão', text: 'Os autores enviam o trabalho pela plataforma, dentro do prazo.' },
		{ id: 'notification', title: 'Revisão e decisão', text: 'Os trabalhos são revistos e os autores recebem os pareceres e a decisão.' },
		{ id: 'camera-ready', title: 'Camera-ready', text: 'Os autores dos trabalhos aceites submetem a versão final pronta para publicação, já com as alterações dos pareceres e formatação definitiva.' },
		{ id: 'conference', title: 'Apresentação', text: 'Cada trabalho aceite é apresentado numa sessão, no dia da conferência.' },
	],
	en: [
		{ id: 'cfp-open', title: 'Call for papers', text: 'The organisers publish the scientific area, the rules and the submission platform.' },
		{ id: 'submission', title: 'Submission', text: 'Authors send their paper through the platform, before the deadline.' },
		{ id: 'notification', title: 'Review and decision', text: 'Papers are reviewed and authors receive the reviews and the decision.' },
		{ id: 'camera-ready', title: 'Camera-ready', text: 'Authors of accepted papers submit the final publication-ready version, incorporating review feedback and final formatting.' },
		{ id: 'conference', title: 'Presentation', text: 'Each accepted paper is presented in a session on the conference day.' },
	],
};
