// Declaração de acessibilidade: resultados da avaliação de 22/11/2026 (WCAG 2.2 A e AA),
// atualizados a 30/11/2026 com as páginas de apresentações (inscrição, presença, artigos e ecrã da sala).
// Os campos a null dependem de decisão da organização e aparecem no site como "a definir".
import { site } from './site';

type Localized = { pt: string; en: string };
export type Status = 'pass' | 'fail' | 'na';

export interface Criterion {
	id: string;
	level: 'A' | 'AA';
	name: string;
	status: Status;
	note?: Localized;
}

export const accessibility = {
	evaluated: '2026-11-30',
	standard: 'WCAG 2.2',
	level: 'AA',
	conformance: 'full' as 'full' | 'partial' | 'none',
	evaluatedBy: { pt: 'Equipa Tecnologia e Website', en: 'Technology and Website team' } as Localized | null,
	contactEmail: site.email,
	responseDays: 10 as number | null,
	userTesting: false as boolean | null,
};

const n = (pt: string, en: string): Localized => ({ pt, en });

export const criteria: Criterion[] = [
	{ id: '1.1.1', level: 'A', name: 'Non-text Content', status: 'pass', note: n('Fotografias com texto alternativo; ícones e logótipos decorativos escondidos dos leitores de ecrã.', 'Photos have alternative text; decorative icons and logos are hidden from screen readers.') },
	{ id: '1.2.1', level: 'A', name: 'Audio-only and Video-only (Prerecorded)', status: 'na' },
	{ id: '1.2.2', level: 'A', name: 'Captions (Prerecorded)', status: 'na' },
	{ id: '1.2.3', level: 'A', name: 'Audio Description or Media Alternative (Prerecorded)', status: 'na' },
	{ id: '1.2.4', level: 'AA', name: 'Captions (Live)', status: 'na' },
	{ id: '1.2.5', level: 'AA', name: 'Audio Description (Prerecorded)', status: 'na' },
	{ id: '1.3.1', level: 'A', name: 'Info and Relationships', status: 'pass', note: n('Títulos, listas, listas de definição e regiões (cabeçalho, navegação, conteúdo, rodapé) em HTML semântico.', 'Headings, lists, description lists and landmarks (header, navigation, main, footer) use semantic HTML.') },
	{ id: '1.3.2', level: 'A', name: 'Meaningful Sequence', status: 'pass' },
	{ id: '1.3.3', level: 'A', name: 'Sensory Characteristics', status: 'pass' },
	{ id: '1.3.4', level: 'AA', name: 'Orientation', status: 'pass' },
	{ id: '1.3.5', level: 'AA', name: 'Identify Input Purpose', status: 'pass', note: n('Os campos de nome e email da inscrição e das perguntas indicam o seu fim (autocomplete).', 'The name and email fields of the sign-up and question forms declare their purpose (autocomplete).') },
	{ id: '1.4.1', level: 'A', name: 'Use of Color', status: 'pass', note: n('Estados das datas indicados também por texto; ligações sublinhadas.', 'Date states are also shown as text; links are underlined.') },
	{ id: '1.4.2', level: 'A', name: 'Audio Control', status: 'na' },
	{ id: '1.4.3', level: 'AA', name: 'Contrast (Minimum)', status: 'pass', note: n('Texto com contraste de pelo menos 4,5:1 (3:1 em texto grande), incluindo o pior caso do texto sobre a fotografia da página inicial.', 'Text contrast is at least 4.5:1 (3:1 for large text), including the worst case for text over the home page photo.') },
	{ id: '1.4.4', level: 'AA', name: 'Resize Text', status: 'pass' },
	{ id: '1.4.5', level: 'AA', name: 'Images of Text', status: 'pass', note: n('Só o logótipo e o cartaz da chamada de trabalhos têm texto em imagem; a informação do cartaz está também em texto na página.', 'Only the logo and the call for papers poster contain text in images; the poster information is also given as page text.') },
	{ id: '1.4.10', level: 'AA', name: 'Reflow', status: 'pass', note: n('Sem scroll horizontal a 320 px de largura (equivalente a zoom de 400 %).', 'No horizontal scrolling at 320 px wide (equivalent to 400% zoom).') },
	{ id: '1.4.11', level: 'AA', name: 'Non-text Contrast', status: 'pass' },
	{ id: '1.4.12', level: 'AA', name: 'Text Spacing', status: 'pass' },
	{ id: '1.4.13', level: 'AA', name: 'Content on Hover or Focus', status: 'pass', note: n('Os submenus do cabeçalho mantêm-se abertos com o ponteiro por cima e fecham com Escape.', 'Header submenus stay open while hovered and close with Escape.') },
	{ id: '2.1.1', level: 'A', name: 'Keyboard', status: 'pass' },
	{ id: '2.1.2', level: 'A', name: 'No Keyboard Trap', status: 'pass' },
	{ id: '2.1.4', level: 'A', name: 'Character Key Shortcuts', status: 'na' },
	{ id: '2.2.1', level: 'A', name: 'Timing Adjustable', status: 'pass', note: n('O código de presença muda a cada minuto e é aceite durante dois minutos. Este limite é essencial: prova que a pessoa está na sala.', 'The check-in code changes every minute and is accepted for two minutes. This limit is essential: it proves the person is in the room.') },
	{ id: '2.2.2', level: 'A', name: 'Pause, Stop, Hide', status: 'pass', note: n('As animações automáticas param em menos de 5 segundos e não correm com a preferência de movimento reduzido do sistema. A lista de artigos apresentados atualiza-se sozinha e tem um botão para pausar a atualização. O código do ecrã da sala muda a cada minuto porque isso é essencial para provar que a pessoa está na sala.', 'Automatic animations stop within 5 seconds and do not run when the system reduced-motion setting is on. The list of presented papers updates itself and has a button to pause updates. The room screen code changes every minute because that is essential for checking in.') },
	{ id: '2.3.1', level: 'A', name: 'Three Flashes or Below Threshold', status: 'pass' },
	{ id: '2.4.1', level: 'A', name: 'Bypass Blocks', status: 'pass', note: n('Ligação "Saltar para o conteúdo" no início de todas as páginas.', '"Skip to content" link at the start of every page.') },
	{ id: '2.4.2', level: 'A', name: 'Page Titled', status: 'pass' },
	{ id: '2.4.3', level: 'A', name: 'Focus Order', status: 'pass' },
	{ id: '2.4.4', level: 'A', name: 'Link Purpose (In Context)', status: 'pass' },
	{ id: '2.4.5', level: 'AA', name: 'Multiple Ways', status: 'pass', note: n('Menu principal, menu do rodapé, trilho de navegação e ligações anterior/seguinte.', 'Main menu, footer menu, breadcrumbs and previous/next links.') },
	{ id: '2.4.6', level: 'AA', name: 'Headings and Labels', status: 'pass' },
	{ id: '2.4.7', level: 'AA', name: 'Focus Visible', status: 'pass' },
	{ id: '2.4.11', level: 'AA', name: 'Focus Not Obscured (Minimum)', status: 'pass' },
	{ id: '2.5.1', level: 'A', name: 'Pointer Gestures', status: 'pass' },
	{ id: '2.5.2', level: 'A', name: 'Pointer Cancellation', status: 'pass' },
	{ id: '2.5.3', level: 'A', name: 'Label in Name', status: 'pass', note: n('O nome acessível do seletor de língua começa pelo texto visível (PT/EN).', 'The language switcher accessible name starts with its visible text (PT/EN).') },
	{ id: '2.5.4', level: 'A', name: 'Motion Actuation', status: 'na' },
	{ id: '2.5.7', level: 'AA', name: 'Dragging Movements', status: 'na' },
	{ id: '2.5.8', level: 'AA', name: 'Target Size (Minimum)', status: 'pass', note: n('Alvos de toque com pelo menos 24×24 px, exceto ligações dentro de texto corrido.', 'Touch targets are at least 24×24 px, except links inside running text.') },
	{ id: '3.1.1', level: 'A', name: 'Language of Page', status: 'pass' },
	{ id: '3.1.2', level: 'AA', name: 'Language of Parts', status: 'pass', note: n('Os títulos e resumos dos artigos apresentados estão marcados com a língua em que foram escritos.', 'The titles and abstracts of the presented papers are marked with the language they are written in.') },
	{ id: '3.2.1', level: 'A', name: 'On Focus', status: 'pass' },
	{ id: '3.2.2', level: 'A', name: 'On Input', status: 'pass' },
	{ id: '3.2.3', level: 'AA', name: 'Consistent Navigation', status: 'pass' },
	{ id: '3.2.4', level: 'AA', name: 'Consistent Identification', status: 'pass' },
	{ id: '3.2.6', level: 'A', name: 'Consistent Help', status: 'pass', note: n('Contactos e perguntas frequentes sempre no mesmo lugar do rodapé.', 'Contact and FAQ always in the same place in the footer.') },
	{ id: '3.3.1', level: 'A', name: 'Error Identification', status: 'pass', note: n('Campos obrigatórios em falta assinalados pelo browser; os restantes erros aparecem em texto junto do botão de envio.', 'Missing required fields are flagged by the browser; other errors are shown as text next to the submit button.') },
	{ id: '3.3.2', level: 'A', name: 'Labels or Instructions', status: 'pass', note: n('Todos os campos têm uma etiqueta visível.', 'Every field has a visible label.') },
	{ id: '3.3.3', level: 'AA', name: 'Error Suggestion', status: 'pass', note: n('As mensagens de erro dizem o que fazer (por exemplo, escolher outra hora).', 'Error messages say what to do (for example, choose another time).') },
	{ id: '3.3.4', level: 'AA', name: 'Error Prevention (Legal, Financial, Data)', status: 'na', note: n('Os formulários não criam compromissos legais ou financeiros nem apagam dados; a organização corrige inscrições erradas.', 'The forms create no legal or financial commitments and delete no data; the organisers correct wrong sign-ups.') },
	{ id: '3.3.7', level: 'A', name: 'Redundant Entry', status: 'pass', note: n('Nenhum formulário pede duas vezes a mesma informação.', 'No form asks for the same information twice.') },
	{ id: '3.3.8', level: 'AA', name: 'Accessible Authentication (Minimum)', status: 'pass', note: n('A entrada na sala usa uma ligação pessoal, ou nome e email, e o código da sala, que pode ser lido pelo QR code em vez de copiado.', 'Check-in uses a personal link, or name and email, and the room code, which can be scanned from the QR code instead of copied.') },
	{ id: '4.1.2', level: 'A', name: 'Name, Role, Value', status: 'pass', note: n('Botões dos menus indicam se estão abertos (aria-expanded).', 'Menu buttons expose their open state (aria-expanded).') },
	{ id: '4.1.3', level: 'AA', name: 'Status Messages', status: 'pass', note: n('As respostas dos formulários e o número de artigos disponíveis são anunciados aos leitores de ecrã (role="status").', 'Form responses and the number of available papers are announced to screen readers (role="status").') },
];

export const knownIssues: { criterion: string; text: Localized; fix: Localized }[] = [];

export const fixedIssues: { criterion: string; text: Localized; when: string }[] = [
	{ criterion: '1.4.10', text: n('Com zoom de 400 %, o botão do menu saía do ecrã e aparecia scroll horizontal (issue #5).', 'At 400% zoom the menu button went off screen and a horizontal scrollbar appeared (issue #5).'), when: '2026-11-09' },
	{ criterion: '2.5.8', text: n('Ligações de crédito das fotografias com menos de 24 px de altura (issue #6).', 'Photo credit links under 24 px tall (issue #6).'), when: '2026-11-09' },
	{ criterion: '1.4.3', text: n('Tema escuro declarado sem existir, o que podia alterar cores do browser (issue #7).', 'Dark theme declared without one existing, which could change browser colours (issue #7).'), when: '2026-11-09' },
	{ criterion: '2.4.5', text: n('Páginas em falta no menu e no mapa do site (issue #8).', 'Pages missing from the menu and sitemap (issue #8).'), when: '2026-11-09' },
	{ criterion: '2.1.1', text: n('Etapas do cronograma não alcançáveis por teclado (issue #9).', 'Timeline steps could not be reached by keyboard (issue #9).'), when: '2026-11-09' },
	{ criterion: '1.1.1', text: n('Ícones decorativos do menu do cabeçalho anunciados pelos leitores de ecrã.', 'Decorative header menu icons were announced by screen readers.'), when: '2026-11-22' },
	{ criterion: '1.4.3', text: n('Crédito da fotografia da página inicial sem contraste suficiente sobre zonas claras da foto.', 'Home page photo credit lacked contrast over light areas of the photo.'), when: '2026-11-22' },
	{ criterion: '2.4.11', text: n('Elemento focado podia ficar tapado pelo cabeçalho fixo.', 'A focused element could be hidden under the sticky header.'), when: '2026-11-22' },
	{ criterion: '2.2.2', text: n('Indicador da etapa atual a pulsar sem parar; agora para ao fim de 5 segundos.', 'The current-step indicator pulsed indefinitely; it now stops within 5 seconds.'), when: '2026-11-22' },
	{ criterion: '2.2.2', text: n('Seta de dica do cronograma a animar sem parar; agora oscila três vezes e para.', 'The timeline hint arrow animated indefinitely; it now moves three times and stops.'), when: '2026-11-22' },
	{ criterion: '2.5.3', text: n('Seletor de língua com nome acessível ("Select language") diferente do texto visível (PT/EN).', 'Language switcher accessible name ("Select language") did not match its visible text (PT/EN).'), when: '2026-11-22' },
	{ criterion: '1.3.1', text: n('Etapas do cronograma com um papel ARIA inválido dentro da lista.', 'Timeline steps had an invalid ARIA role inside the list.'), when: '2026-11-22' },
	{ criterion: '2.2.2', text: n('A lista de artigos apresentados atualizava-se sozinha sem forma de a pausar; tem agora um botão para pausar e retomar.', 'The list of presented papers updated itself with no way to pause it; it now has a button to pause and resume.'), when: '2026-11-30' },
	{ criterion: '3.1.2', text: n('Títulos e resumos em inglês na página portuguesa de apresentações sem indicação da língua.', 'English titles and abstracts on the Portuguese presentations page had no language marked.'), when: '2026-11-30' },
];
