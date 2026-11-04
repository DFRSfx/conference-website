// O que ainda falta definir para quem submete. Lista canónica: aparece nas normas de submissão
// e é referida na chamada de trabalhos. `team` é o id em src/content/teams.json (equipa responsável,
// segundo o plano das equipas de 29/10); sem `team` quando o plano não o atribui.
// Quando um item ficar definido, retirá-lo daqui e pôr o facto na página respetiva.
export interface PendingItem {
	label: { pt: string; en: string };
	team?: string;
}

export const submissionPending: PendingItem[] = [
	{ label: { pt: 'Formato e modelo (template) dos trabalhos', en: 'Paper format and template' }, team: 'publication-quality' },
	{ label: { pt: 'Tipos de submissão e limite de páginas', en: 'Submission types and page limits' }, team: 'publication-quality' },
	{ label: { pt: 'Referências e declaração de uso de IA', en: 'References and AI-use declaration' }, team: 'publication-quality' },
	{ label: { pt: 'Língua das submissões (política português/inglês)', en: 'Submission language (Portuguese/English policy)' }, team: 'scientific-programme' },
	{ label: { pt: 'Processo e critérios de revisão', en: 'Review process and criteria' }, team: 'scientific-programme' },
	{ label: { pt: 'Ligação ao EasyChair', en: 'EasyChair link' }, team: 'technology-website' },
	{ label: { pt: 'Publicação dos trabalhos aceites', en: 'Publication of accepted papers' } },
];
