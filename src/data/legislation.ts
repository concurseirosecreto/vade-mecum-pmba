export interface Norma {
  id: string;
  numero: string;
  data: string;
  ementa: string;
  esfera: 'Federal' | 'Estadual';
  fonte: string;
  fonteUrl: string;
  status: 'Vigente' | 'Vigente com alterações' | 'Parcialmente revogada' | 'Revogada';
  capitulo: number;
  isNuclear?: boolean;
  artigos: {
    numero: string;
    texto: string;
    relevancia?: string;
  }[];
  resumo: string;
  alteradores: string[];
  observacoes: string;
  dicas?: string[];
  exemplos?: string[];
}

export const capitulos = [
  { id: 1, titulo: 'Normas Constitucionais', icon: '⚖️', cor: 'from-blue-700 to-blue-900' },
  { id: 2, titulo: 'Organização Institucional da PMBA', icon: '🏛️', cor: 'from-green-700 to-green-900' },
  { id: 3, titulo: 'Estatuto, Carreira, Direitos e Remuneração', icon: '🎖️', cor: 'from-yellow-600 to-yellow-800' },
  { id: 4, titulo: 'Disciplina e Regime Jurídico Militar Estadual', icon: '📋', cor: 'from-red-700 to-red-900' },
  { id: 5, titulo: 'Legislação Penal Militar', icon: '⚔️', cor: 'from-purple-700 to-purple-900' },
  { id: 6, titulo: 'Legislação Processual Penal Militar', icon: '🔍', cor: 'from-indigo-700 to-indigo-900' },
  { id: 7, titulo: 'Legislação Penal e Processual Penal Comum', icon: '📜', cor: 'from-teal-700 to-teal-900' },
  { id: 8, titulo: 'Direitos Humanos e Controle da Atividade Policial', icon: '🕊️', cor: 'from-pink-700 to-pink-900' },
  { id: 9, titulo: 'Legislação Especial de Atuação Policial', icon: '🛡️', cor: 'from-orange-700 to-orange-900' },
];

export const normas: Norma[] = [
  // ===== CAPÍTULO 1: NORMAS CONSTITUCIONAIS =====
  {
    id: 'cf1988',
    numero: 'Constituição Federal de 1988',
    data: '05/10/1988',
    ementa: 'Constituição da República Federativa do Brasil',
    esfera: 'Federal',
    fonte: 'Presidência da República / Planalto',
    fonteUrl: 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm',
    status: 'Vigente com alterações',
    capitulo: 1,
    isNuclear: true,
    artigos: [
      { numero: 'Art. 5º', texto: 'Todos são iguais perante a lei, sem distinção de qualquer natureza, garantindo-se aos brasileiros e aos estrangeiros residentes no País a inviolabilidade do direito à vida, à liberdade, à igualdade, à segurança e à propriedade...', relevancia: 'Direitos fundamentais aplicáveis à atividade policial; limites da atuação estatal; prisão em flagrante e mandado judicial.' },
      { numero: 'Art. 37', texto: 'A administração pública direta e indireta de qualquer dos Poderes da União, dos Estados, do Distrito Federal e dos Municípios obedecerá aos princípios de legalidade, impessoalidade, moralidade, publicidade e eficiência...', relevancia: 'Princípios que regem toda a Administração Pública, incluindo a PMBA (legalidade, impessoalidade, moralidade, publicidade, eficiência).' },
      { numero: 'Art. 42', texto: 'Os membros das Polícias Militares e Corpos de Bombeiros Militares, instituições organizadas com base na hierarquia e disciplina, são militares dos Estados, do Distrito Federal e dos Territórios.', relevancia: 'Define a natureza jurídica dos policiais militares estaduais; aplicação subsidiária do art. 142 (militares das Forças Armadas).' },
      { numero: 'Art. 142', texto: 'As Forças Armadas, constituídas pela Marinha, pelo Exército e pela Aeronáutica, são instituições nacionais permanentes e regulares, organizadas com base na hierarquia e na disciplina...', relevancia: 'Aplicação subsidiária aos PM por força do art. 42, § 1º da CF/88.' },
      { numero: 'Art. 144', texto: 'A segurança pública, dever do Estado, direito e responsabilidade de todos, é exercida para a preservação da ordem pública e da incolumidade das pessoas e do patrimônio...', relevancia: 'Define a competência constitucional das Polícias Militares: policiamento ostensivo e preservação da ordem pública. §§ 5º e 6º são os mais cobrados em concursos.' },
    ],
    resumo: 'A Constituição Federal de 1988 é a norma suprema do ordenamento jurídico brasileiro. Para a PMBA, destacam-se: (1) o art. 5º, que limita a atuação policial e assegura direitos fundamentais; (2) o art. 37 (princípios da Administração Pública); (3) o art. 42, que define a natureza jurídica dos policiais militares estaduais; (4) o art. 144, §§ 5º e 6º, que atribui às PMs o policiamento ostensivo e a preservação da ordem pública como força auxiliar e reserva do Exército.',
    alteradores: ['EC nº 18/1998', 'EC nº 19/1998', 'EC nº 20/1998', 'EC nº 45/2004', 'EC nº 103/2019 (Reforma Previdenciária)', 'EC nº 104/2019', 'EC nº 126/2022'],
    observacoes: 'O art. 42, § 1º determina aplicação subsidiária dos §§ 7º e 8º do art. 142 aos PM estaduais, vedando sindicalização e greve. O art. 144, § 6º: PMs são forças auxiliares e reserva do Exército. A EC 104/2019 criou as polícias penais federal e estadual.',
    dicas: [
      '📌 DICA DE PROVA: O art. 144, § 5º atribui às PMs o POLICIAMENTO OSTENSIVO e a PRESERVAÇÃO DA ORDEM PÚBLICA. Memorize: PM = Ostensivo + Ordem Pública.',
      '📌 O art. 42, § 1º remete ao art. 142, §§ 7º e 8º: PM não pode fazer greve, não pode se sindicalizar e está sujeito à lei especial sobre perda do posto.',
      '📌 O art. 5º, XI: a casa é asilo inviolável — PM só pode entrar com mandado judicial, em flagrante, desastre, socorro ou consentimento do morador.',
    ],
    exemplos: [
      '🎯 EXEMPLO DE QUESTÃO: "Nos termos do art. 144 da CF/88, compete às Polícias Militares: (A) exercer com exclusividade as funções de polícia judiciária... (B) executar o policiamento ostensivo e a preservação da ordem pública." — GABARITO: B',
    ],
  },
  {
    id: 'ceba',
    numero: 'Constituição do Estado da Bahia',
    data: '05/10/1989',
    ementa: 'Constituição do Estado da Bahia',
    esfera: 'Estadual',
    fonte: 'Assembleia Legislativa da Bahia (ALBA)',
    fonteUrl: 'https://www.al.ba.gov.br/legislacao/constituicao-do-estado',
    status: 'Vigente com alterações',
    capitulo: 1,
    isNuclear: true,
    artigos: [
      { numero: 'Art. 58', texto: 'A segurança pública, dever do Estado, direito e responsabilidade de todos, é exercida para a preservação da ordem pública e da incolumidade das pessoas e do patrimônio...', relevancia: 'Organização estadual da segurança pública na Bahia.' },
      { numero: 'Art. 60', texto: 'À Polícia Militar, instituição permanente e regular, organizada com base na hierarquia e disciplina militar, cabe executar, com exclusividade, ressalvadas as missões peculiares às Forças Armadas, o policiamento ostensivo fardado...', relevancia: 'Missão constitucional estadual da PMBA.' },
      { numero: 'Art. 61', texto: 'A Polícia Militar será comandada por Oficial do último posto da ativa da PMBA, nomeado pelo Governador do Estado.', relevancia: 'Comando da PMBA.' },
    ],
    resumo: 'A Constituição Estadual da Bahia, promulgada em 05/10/1989, reproduz e complementa os preceitos da CF/88 para o âmbito estadual. Seus arts. 58 a 62 tratam da segurança pública no Estado da Bahia, definindo a competência e a estrutura da PMBA.',
    alteradores: ['Diversas Emendas Constitucionais Estaduais (ECEs)'],
    observacoes: 'Deve ser lida em conjunto com a CF/88. Em caso de conflito, prevalece a norma federal por força da hierarquia constitucional. Consultar a versão atualizada no sítio da ALBA.',
    dicas: [
      '📌 A CEB/1989 foi promulgada exatamente 1 (um) ano após a CF/1988, em 05/10/1989.',
      '📌 O Governador do Estado nomeia o Comandante-Geral da PMBA (art. 61 CEB + art. 4º Lei 13.201/2014).',
    ],
  },

  // ===== CAPÍTULO 2: ORGANIZAÇÃO INSTITUCIONAL =====
  {
    id: 'dl667',
    numero: 'Decreto-Lei nº 667/1969',
    data: '02/07/1969',
    ementa: 'Reorganiza as Polícias Militares e os Corpos de Bombeiros Militares dos Estados, dos Territórios e do Distrito Federal, e dá outras providências.',
    esfera: 'Federal',
    fonte: 'Presidência da República / Planalto',
    fonteUrl: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del0667.htm',
    status: 'Vigente com alterações',
    capitulo: 2,
    isNuclear: true,
    artigos: [
      { numero: 'Art. 1º', texto: 'As Polícias Militares consideradas forças auxiliares, reserva do Exército, serão organizadas na conformidade deste Decreto-lei.', relevancia: 'Define a natureza jurídica das PMs como força auxiliar e reserva do Exército.' },
      { numero: 'Art. 3º', texto: 'Instituídas para a manutenção da ordem pública e segurança interna nos Estados, nos Territórios e no Distrito Federal, compete às Polícias Militares: (a) executar com exclusividade o policiamento ostensivo fardado...', relevancia: 'Missões constitucionais das PMs.' },
      { numero: 'Art. 22', texto: 'Cabe às Polícias Militares, com os órgãos policiais competentes, colaborar com a segurança interna e manutenção da ordem...', relevancia: 'Missão subsidiária das PMs.' },
      { numero: 'Art. 24', texto: 'Os direitos, vencimentos, vantagens e regalias do pessoal das Polícias Militares constarão de legislação especial de cada Unidade da Federação...', relevancia: 'Fundamento legal para a legislação estadual de pessoal da PMBA.' },
    ],
    resumo: 'Diploma federal que reorganizou as PMs após a CF/1967. Definiu as PMs como força auxiliar e reserva do Exército, com missão de policiamento ostensivo. Parcialmente revogado/alterado pela Lei nº 14.751/2023 (Lei Orgânica Nacional das PMs).',
    alteradores: ['Decreto-Lei nº 1.072/1969', 'Decreto-Lei nº 2.010/1983', 'Lei nº 14.751/2023 (revoga parcialmente)'],
    observacoes: 'Com a promulgação da Lei nº 14.751/2023 (Lei Orgânica Nacional das PMs), vários dispositivos do DL 667/1969 foram expressamente revogados. Verificar o texto consolidado no Portal do Planalto para identificar quais artigos permanecem vigentes.',
    dicas: [
      '📌 O DL 667/1969 é a base legal federal para a organização das PMs. A Lei 14.751/2023 não o revogou totalmente — apenas artigos específicos.',
      '📌 PMs = força auxiliar + reserva do Exército (art. 1º DL 667/69 e art. 144, § 6º CF/88).',
    ],
  },
  {
    id: 'dec88777',
    numero: 'Decreto nº 88.777/1983',
    data: '30/09/1983',
    ementa: 'Aprova o regulamento para as Polícias Militares e Corpos de Bombeiros Militares (R-200).',
    esfera: 'Federal',
    fonte: 'Presidência da República / Planalto',
    fonteUrl: 'https://www.planalto.gov.br/ccivil_03/decreto/D88777.htm',
    status: 'Vigente com alterações',
    capitulo: 2,
    artigos: [
      { numero: 'Art. 2º', texto: 'Define os conceitos fundamentais das PMs, incluindo: policiamento ostensivo, ordem pública, missão das PMs, hierarquia e disciplina.', relevancia: 'Glossário normativo fundamental para a PMBA.' },
      { numero: 'Art. 9º', texto: 'Trata da organização básica das PMs: comando, estado-maior, unidades operacionais e administrativas.', relevancia: 'Estrutura organizacional básica das PMs.' },
    ],
    resumo: 'Regulamento do DL 667/1969, conhecido como R-200. Fornece as definições conceituais e organizacionais fundamentais para as PMs. Muito cobrado em concursos por trazer definições técnicas de "ordem pública", "policiamento ostensivo" e missões das PMs.',
    alteradores: ['Decreto nº 90.608/1984', 'Parcialmente impactado pela Lei nº 14.751/2023'],
    observacoes: 'O conceito clássico de "policiamento ostensivo" e "ordem pública" constante neste regulamento é frequentemente cobrado em provas de concurso da PMBA.',
    dicas: [
      '📌 DICA CONCURSO: O R-200 define: "Ordem pública é o conjunto de regras formais que emanam do ordenamento jurídico da Nação." Memorize esta definição!',
      '📌 Policiamento Ostensivo: "ação policial exercida com exclusividade pelas PM, de forma a tornar evidente e aparente a presença do Estado."',
    ],
    exemplos: [
      '🎯 O Decreto 88.777/83 é o chamado R-200. Define: Policiamento Ostensivo = ação policial que, pelo uniforme, equipamento, viatura, torna-se evidente ao público.',
    ],
  },
  {
    id: 'lei14751',
    numero: 'Lei Federal nº 14.751/2023',
    data: '12/12/2023',
    ementa: 'Institui a Lei Orgânica Nacional das Polícias Militares e dos Corpos de Bombeiros Militares dos Estados, do Distrito Federal e dos Territórios.',
    esfera: 'Federal',
    fonte: 'Presidência da República / Planalto',
    fonteUrl: 'https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/l14751.htm',
    status: 'Vigente',
    capitulo: 2,
    isNuclear: true,
    artigos: [
      { numero: 'Art. 4º', texto: 'Nas suas atribuições constitucionais, as polícias militares e os corpos de bombeiros militares dos Estados são titulares da polícia ostensiva e da preservação da ordem pública...', relevancia: 'Confirma a titularidade constitucional das PMs.' },
      { numero: 'Art. 7º', texto: 'São atribuições das polícias militares: I - executar o policiamento ostensivo fardado; II - executar operações e ações de polícia de preservação da ordem pública; III - realizar a polícia judiciária militar...', relevancia: 'Rol taxativo das atribuições das PMs.' },
      { numero: 'Art. 18', texto: 'São garantias das polícias militares e de seus membros: V - prisão em unidade prisional militar antes de decisão transitada em julgado; XI - assistência jurídica; XXVI - estabilidade após 3 anos de efetivo serviço...', relevancia: 'Garantias dos policiais militares — amplamente cobrado em concursos.' },
      { numero: 'Art. 22', texto: 'São vedações aos membros das polícias militares: I - aderir a movimentos de paralisação; II - praticar atos de insubordinação; III - filiar-se a partido político (exceto para fins eleitorais)...', relevancia: 'Vedações — tema recorrente em provas.' },
      { numero: 'Art. 25', texto: 'Direitos dos membros das PMs: remuneração, progressão, férias, licenças, promoções, assistência à saúde, pensão militar...', relevancia: 'Direitos dos policiais militares na lei orgânica nacional.' },
      { numero: 'Art. 28', texto: 'A Inspetoria-Geral das Polícias Militares e dos Corpos de Bombeiros Militares (IGPM/BM) incumbe-se dos estudos, da coleta e registro de dados...', relevancia: 'Controle federal sobre as PMs estaduais.' },
    ],
    resumo: 'A Lei nº 14.751/2023 é a primeira Lei Orgânica Nacional das PMs e CBMs, editada com fundamento no art. 22, XXI da CF/88. Trata de organização, efetivos, material, garantias, vedações, direitos, deveres, remuneração, inatividade e pensão. Revogou parcialmente o DL 667/1969. Norma nova e importante para concursos.',
    alteradores: ['Lei nº 13.675/2018 (alterada por esta lei)'],
    observacoes: 'Norma mais recente e de grande relevância para concursos. A lei prevê que os Estados devem adaptar sua legislação às normas nacionais. Verificar a compatibilidade do Estatuto da PMBA (Lei 7.990/2001) e da Lei 13.201/2014 com esta lei nacional.',
    dicas: [
      '📌 NOVA LEI — MUITO COBRADA: A Lei 14.751/2023 é a "Lei Orgânica Nacional das PMs". Foi publicada em 12/12/2023.',
      '📌 Art. 18, V: PM preso deve ficar em UNIDADE PRISIONAL MILITAR (não penitenciária comum) antes do trânsito em julgado.',
      '📌 Art. 18, XXVI: Estabilidade após 3 (TRÊS) anos de efetivo serviço. Não confunda com o servidor público civil (2 anos de estágio probatório).',
      '📌 Art. 22: PM não pode fazer greve, não pode se sindicalizar (reivindicações coletivas), não pode filiar-se a partido político (exceto para fins eleitorais na reserva).',
    ],
    exemplos: [
      '🎯 A Lei 14.751/2023 prevê que PM preso em flagrante deve permanecer na repartição policial apenas o tempo necessário para lavratura do auto, sendo transferido imediatamente para estabelecimento militar (art. 18, VIII).',
    ],
  },
  {
    id: 'lei13201',
    numero: 'Lei Estadual nº 13.201/2014',
    data: '09/12/2014',
    ementa: 'Reorganiza a Polícia Militar da Bahia, dispõe sobre o seu efetivo e dá outras providências.',
    esfera: 'Estadual',
    fonte: 'Portal de Legislação do Estado da Bahia / Casa Civil',
    fonteUrl: 'https://www.legislabahia.ba.gov.br',
    status: 'Vigente com alterações',
    capitulo: 2,
    isNuclear: true,
    artigos: [
      { numero: 'Art. 1º', texto: 'À Polícia Militar da Bahia - PMBA, órgão em regime especial de Administração Direta, compete: I - executar, com exclusividade, o policiamento ostensivo fardado; II - executar operações de polícia ostensiva...', relevancia: 'Missão institucional e competências da PMBA.' },
      { numero: 'Art. 2º', texto: 'A PMBA tem como valores: I - legalidade; II - hierarquia; III - disciplina; IV - impessoalidade; V - moralidade; VI - transparência; VII - publicidade; VIII - efetividade; IX - eficiência; X - ética; XI - respeito aos direitos humanos; XII - dignidade da pessoa humana...', relevancia: 'Valores institucionais da PMBA — cobrado em provas.' },
      { numero: 'Art. 4º', texto: 'A Polícia Militar será comandada por Oficial da ativa da PMBA, do último posto do Quadro de Oficiais Policiais Militares, nomeado pelo Governador do Estado.', relevancia: 'Comando da PMBA.' },
      { numero: 'Arts. 5º a 20', texto: 'Estrutura organizacional da PMBA: Comando Geral, Estado-Maior, Diretores, Comandantes de Unidades, Assessorias.', relevancia: 'Organograma institucional da PMBA.' },
    ],
    resumo: 'Lei que reorganizou a PMBA em 2014, definindo sua missão, estrutura, efetivo, competências e princípios. Substituiu a estrutura anterior. Define os valores institucionais e o organograma geral da corporação.',
    alteradores: ['Lei nº 14.171/2019', 'Lei nº 14.186/2020', 'Lei nº 14.653/2024'],
    observacoes: 'Deve ser lida em conjunto com a Lei 7.990/2001 (Estatuto). A Lei 14.186/2020 alterou dispositivos desta lei, da Lei 7.990/2001 e da Lei 13.202/2014. A Lei 14.653/2024 é a mais recente alteradora — verificar os dispositivos modificados.',
    dicas: [
      '📌 MEMORIZE os 16 VALORES da PMBA do art. 2º: legalidade, hierarquia, disciplina, impessoalidade, moralidade, transparência, publicidade, efetividade, eficiência, ética, respeito aos direitos humanos, proteção à dignidade humana, profissionalismo, unidade de doutrina, interdisciplinaridade e autonomia institucional.',
      '📌 O Comandante-Geral é do ÚLTIMO POSTO do Quadro de Oficiais PM (Coronel PM), nomeado pelo Governador.',
    ],
  },

  // ===== CAPÍTULO 3: ESTATUTO, CARREIRA, DIREITOS E REMUNERAÇÃO =====
  {
    id: 'lei7990',
    numero: 'Lei Estadual nº 7.990/2001',
    data: '27/12/2001',
    ementa: 'Dispõe sobre o Estatuto dos Policiais Militares do Estado da Bahia e dá outras providências.',
    esfera: 'Estadual',
    fonte: 'Portal de Legislação do Estado da Bahia / PMBA',
    fonteUrl: 'http://www.pm.ba.gov.br/7990.htm',
    status: 'Vigente com alterações',
    capitulo: 3,
    isNuclear: true,
    artigos: [
      { numero: 'Art. 1º', texto: 'Este Estatuto regula o ingresso, as situações institucionais, as obrigações, os deveres, direitos, garantias e prerrogativas dos integrantes da Polícia Militar do Estado da Bahia.', relevancia: 'Âmbito de aplicação do Estatuto.' },
      { numero: 'Art. 3º', texto: 'A hierarquia e a disciplina são a base institucional da Polícia Militar. § 1º - A hierarquia policial militar é a organização em carreira da autoridade em níveis diferentes...', relevancia: 'Definição de hierarquia e disciplina — muito cobrado.' },
      { numero: 'Art. 7º', texto: 'Os postos e graduações da PMBA são: OFICIAIS: Coronel PM, Tenente-Coronel PM, Major PM, Capitão PM, 1º Tenente PM, 2º Tenente PM; PRAÇAS: Subtenente PM, 1º Sargento PM, 2º Sargento PM, 3º Sargento PM, Cabo PM, Soldado PM 1ª Classe, Soldado PM 2ª Classe.', relevancia: 'Hierarquia completa da PMBA — essencial para o concurso.' },
      { numero: 'Art. 52', texto: 'As penalidades disciplinares aplicáveis aos PM são: I - advertência; II - repreensão; III - detenção; IV - suspensão; V - licenciamento ex officio; VI - exclusão a bem da disciplina; VII - reforma disciplinar; VIII - demissão.', relevancia: 'Rol das penalidades disciplinares — muito cobrado.' },
      { numero: 'Art. 55', texto: 'A pena de detenção não excederá 30 (trinta) dias.', relevancia: 'Limite máximo da detenção disciplinar.' },
      { numero: 'Art. 130, IV', texto: 'É impedimento para figurar em lista de pré-qualificação para promoção: ser denunciado ou pronunciado em processo-crime, enquanto a sentença final não transitar em julgado.', relevancia: 'Impedimento para promoção — importante para provas.' },
      { numero: 'Art. 163', texto: 'A carreira policial militar é caracterizada pela atividade continuada e inteiramente devotada às finalidades da Instituição e pela possibilidade de ascensão hierárquica, na conformidade do merecimento e antiguidade do policial militar.', relevancia: 'Conceito de carreira policial militar.' },
      { numero: 'Art. 164', texto: 'O ingresso na carreira de oficial PM é feito no posto de Tenente PM, satisfeitas as exigências legais, mediante curso de formação realizado na própria Instituição.', relevancia: 'Ingresso na carreira de oficial.' },
      { numero: 'Art. 165', texto: 'O ingresso na carreira de Praça da Polícia Militar ocorrerá na graduação de soldado PM 1ª classe, mediante curso de formação realizado na própria Instituição.', relevancia: 'Ingresso na carreira de praça.' },
    ],
    resumo: 'O Estatuto dos Policiais Militares da Bahia é a principal norma que rege a vida funcional dos integrantes da PMBA. Regula ingresso, promoções, situações institucionais (ativa, reserva remunerada, reforma), deveres, direitos, garantias, prerrogativas, regime disciplinar e processos administrativos.',
    alteradores: [
      'Lei nº 10.957/2008 (abono de permanência)',
      'Lei nº 11.356/2009 (Prêmio por Desempenho Policial)',
      'Lei nº 11.920/2010',
      'Lei nº 13.471/2015',
      'Lei nº 14.171/2019',
      'Lei nº 14.186/2020',
      'Lei nº 14.653/2024',
    ],
    observacoes: 'O Estatuto não revogou expressamente o Decreto Estadual nº 29.535/1983 (RDPM), que permanece parcialmente aplicável nas matérias não reguladas pelo Estatuto. Atenção à possível incompatibilidade entre o regime disciplinar do Estatuto (Lei 7.990/2001) e a Lei Federal nº 13.967/2019 e a Lei nº 14.751/2023.',
    dicas: [
      '📌 HIERARQUIA PMBA: Oficiais (do maior para o menor): Coronel → Ten.-Coronel → Major → Capitão → 1º Ten. → 2º Ten. Praças: Subtenente → 1º Sgt → 2º Sgt → 3º Sgt → Cabo → Sd 1ª Cl → Sd 2ª Cl.',
      '📌 Ingresso OFICIAL: pelo posto de 2º Tenente (após CFOPM — Curso de Formação de Oficiais PM).',
      '📌 Ingresso PRAÇA: pela graduação de Soldado PM 2ª Classe (após Curso de Formação de Soldados).',
      '📌 A pena de detenção tem limite de 30 dias (art. 55). A suspensão pode ser de até 180 dias.',
      '📌 Penalidades: ADRetenção-Suspensão-Licenciamento-Exclusão-Reforma-Demissão (ordem crescente de gravidade).',
    ],
    exemplos: [
      '🎯 HIERARQUIA: Em uma ocorrência com 1º Ten, Capitão e Major presentes, o COMANDO é do Major (maior posto). Entre dois Capitães, o mais antigo comanda.',
      '🎯 PENALIDADE: PM pratica transgressão leve → Advertência (oral) ou Repreensão (escrita). Transgressão grave → Suspensão ou Detenção. Ato incompatível com a honra → Demissão.',
    ],
  },
  {
    id: 'lei3803',
    numero: 'Lei Estadual nº 3.803/1980',
    data: '19/11/1980',
    ementa: 'Dispõe sobre a remuneração dos Policiais Militares do Estado da Bahia e dá outras providências.',
    esfera: 'Estadual',
    fonte: 'Portal de Legislação do Estado da Bahia / Casa Civil',
    fonteUrl: 'https://www.legislabahia.ba.gov.br',
    status: 'Vigente com alterações',
    capitulo: 3,
    artigos: [
      { numero: 'Artigos principais', texto: 'Dispõe sobre vencimentos, gratificações e vantagens dos policiais militares da PMBA na ativa e na inatividade.', relevancia: 'Remuneração base da PMBA.' },
    ],
    resumo: 'Lei que trata da remuneração dos policiais militares da Bahia. Estabelece os vencimentos básicos e as gratificações. Foi objeto de diversas alterações ao longo dos anos. Deve ser consultada na versão consolidada.',
    alteradores: ['Diversas leis estaduais alteradoras ao longo das décadas de 1980 a 2024'],
    observacoes: 'Lei antiga, com múltiplas alterações. Consultar sempre o texto consolidado no Portal LegislaBahia. Verificar compatibilidade com a Lei 14.751/2023 no tocante à remuneração.',
    dicas: [
      '📌 Remuneração dos PM inclui: vencimento-base + adicionais + gratificações previstas em lei.',
      '📌 PM na inatividade: aposentadoria é denominada REFORMA (não "aposentadoria" como no serviço público civil).',
    ],
  },
  {
    id: 'lei3955',
    numero: 'Lei Estadual nº 3.955/1981',
    data: '1981',
    ementa: 'Dispõe sobre as promoções dos Oficiais da ativa da Polícia Militar do Estado da Bahia.',
    esfera: 'Estadual',
    fonte: 'Portal de Legislação do Estado da Bahia / Casa Civil',
    fonteUrl: 'https://www.legislabahia.ba.gov.br',
    status: 'Vigente com alterações',
    capitulo: 3,
    artigos: [
      { numero: 'Artigos principais', texto: 'Estabelece os critérios, requisitos e procedimentos para promoção de Oficiais PM da ativa: por antiguidade, merecimento e bravura.', relevancia: 'Sistema de promoções dos oficiais da PMBA.' },
    ],
    resumo: 'Lei que trata do sistema de promoções dos Oficiais da ativa da PMBA. Estabelece os critérios de antiguidade e merecimento. Deve ser lida em conjunto com o Estatuto (Lei 7.990/2001), especialmente os arts. 120 a 140.',
    alteradores: ['Diversas leis estaduais'],
    observacoes: 'Verificar possível revogação tácita ou expressa por dispositivos do Estatuto (Lei 7.990/2001). Consultar texto consolidado.',
    dicas: [
      '📌 Promoções de Oficiais: por ANTIGUIDADE (maior tempo no posto) e por MERECIMENTO (classificação qualitativa).',
      '📌 Promoção por BRAVURA: decorrente de ato de bravura em serviço — prerrogativa especial.',
    ],
  },

  // ===== CAPÍTULO 4: DISCIPLINA E REGIME JURÍDICO MILITAR =====
  {
    id: 'dec29535',
    numero: 'Decreto Estadual nº 29.535/1983',
    data: '11/03/1983',
    ementa: 'Dispõe sobre o Regulamento Disciplinar da Polícia Militar da Bahia e dá outras providências (RDPM-BA).',
    esfera: 'Estadual',
    fonte: 'Portal de Legislação do Estado da Bahia / LegislaBahia',
    fonteUrl: 'https://www.legislabahia.ba.gov.br/documentos/decreto-no-29535-de-11-de-marco-de-1983',
    status: 'Vigente com alterações',
    capitulo: 4,
    isNuclear: true,
    artigos: [
      { numero: 'Art. 1º', texto: 'O Regulamento Disciplinar da Polícia Militar tem por finalidade especificar e classificar as transgressões disciplinares, estabelecer normas relativas à amplitude e aplicação das punições disciplinares...', relevancia: 'Finalidade do RDPM-BA.' },
      { numero: 'Art. 5º', texto: 'A hierarquia policial-militar é a ordenação da autoridade, em níveis diferentes, dentro da estrutura da Polícia Militar...', relevancia: 'Conceito de hierarquia no RDPM.' },
      { numero: 'Art. 6º', texto: 'Disciplina policial-militar é a rigorosa observância e o acatamento integral das leis, regulamentos, normas e disposições que fundamentam o organismo policial-militar...', relevancia: 'Conceito de disciplina no RDPM.' },
      { numero: 'Arts. 19-20', texto: 'Classificação das transgressões disciplinares em: leves, médias e graves.', relevancia: 'Classificação das transgressões — muito cobrada em provas.' },
      { numero: 'Art. 25', texto: 'A detenção consiste no cerceamento da liberdade do punido, o qual deve permanecer no local que for determinado, normalmente o quartel, sem que fique, no entanto, confinado.', relevancia: 'Conceito legal de detenção disciplinar.' },
      { numero: 'Art. 33', texto: 'Critérios para aplicação e dosagem da sanção disciplinar.', relevancia: 'Dosimetria das punições.' },
    ],
    resumo: 'O RDPM-BA é o regulamento disciplinar da PMBA. Especifica as transgressões disciplinares, classifica-as em leves, médias e graves, e estabelece as normas para aplicação das punições. Não foi expressamente revogado pela Lei 7.990/2001, sendo aplicável de forma subsidiária nas matérias não reguladas pelo Estatuto.',
    alteradores: ['Lei nº 7.990/2001 (derrogação parcial — prevalece o Estatuto nas matérias que trata expressamente)'],
    observacoes: 'ATENÇÃO — INCOMPATIBILIDADE NORMATIVA: O RDPM-BA é de 1983 e foi apenas parcialmente derrogado pelo Estatuto de 2001. Há normas do RDPM incompatíveis com a Constituição Federal de 1988 (Estado Democrático de Direito) e com a Lei nº 13.967/2019 (que extinguiu a prisão disciplinar sem decisão judicial). Verificar a nota técnica ao final deste Vade Mecum.',
    dicas: [
      '📌 ATENÇÃO: Transgressões LEVES, MÉDIAS e GRAVES no RDPM-BA (arts. 19-20). Gravar esta classificação!',
      '📌 O RDPM-BA lista 107 transgressões disciplinares numeradas — as mais cobradas são as relacionadas à hierarquia, disciplina, conduta pública e serviço.',
      '📌 A sanção de DETENÇÃO (art. 25 RDPM-BA): PM fica no quartel, SEM confinamento. Não confunda com prisão!',
    ],
    exemplos: [
      '🎯 EXEMPLO: "Deixar o PM de se apresentar ao superior hierárquico conforme regulamento" = transgressão ao dever hierárquico = classificada como MÉDIA no RDPM-BA.',
      '🎯 "Desrespeitar regras de trânsito" (item 79 do RDPM-BA) = transgressão LEVE.',
    ],
  },
  {
    id: 'lei13967',
    numero: 'Lei Federal nº 13.967/2019',
    data: '26/12/2019',
    ementa: 'Altera o Decreto-Lei nº 1.001, de 21 de outubro de 1969 (Código Penal Militar), para extinguir a pena de detenção sem sentença judicial e adequar o regime disciplinar militar.',
    esfera: 'Federal',
    fonte: 'Presidência da República / Planalto',
    fonteUrl: 'https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2019/lei/l13967.htm',
    status: 'Vigente',
    capitulo: 4,
    artigos: [
      { numero: 'Art. 1º', texto: 'Altera o CPM para extinguir a hipótese de prisão disciplinar sem sentença judicial transitada em julgado.', relevancia: 'Impacto direto no regime disciplinar dos PM estaduais.' },
    ],
    resumo: 'Lei que alterou o Código Penal Militar extinguindo a pena de "prisão disciplinar" sem decisão judicial. Gera impacto nos regulamentos disciplinares estaduais que ainda preveem formas de restrição de liberdade por via administrativa.',
    alteradores: [],
    observacoes: 'INCOMPATIBILIDADE: O RDPM-BA (Decreto 29.535/1983) e o Estatuto da PMBA (Lei 7.990/2001, art. 55) ainda preveem a pena de detenção (restrição de liberdade por até 30 dias). Há controvérsia doutrinária e jurisprudencial sobre a constitucionalidade dessas previsões estaduais à luz da Lei 13.967/2019 e do art. 5º, LXI da CF/88.',
    dicas: [
      '📌 ATENÇÃO — TEMA POLÊMICO: A Lei 13.967/2019 extingue prisão disciplinar SEM decisão judicial no CPM. Mas o RDPM-BA e o Estatuto PMBA ainda preveem DETENÇÃO administrativa. Há conflito normativo.',
      '📌 Art. 5º, LXI CF/88: Ninguém pode ser preso senão em flagrante delito ou por ordem escrita e fundamentada de autoridade judiciária competente — SALVO transgressão militar.',
      '📌 A transgressão militar é EXCEÇÃO constitucional ao princípio da reserva judicial da prisão.',
    ],
  },

  // ===== CAPÍTULO 5: LEGISLAÇÃO PENAL MILITAR =====
  {
    id: 'cpm',
    numero: 'Decreto-Lei nº 1.001/1969 (CPM)',
    data: '21/10/1969',
    ementa: 'Código Penal Militar.',
    esfera: 'Federal',
    fonte: 'Presidência da República / Planalto',
    fonteUrl: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del1001.htm',
    status: 'Vigente com alterações',
    capitulo: 5,
    isNuclear: true,
    artigos: [
      { numero: 'Art. 9º', texto: 'Consideram-se crimes militares, em tempo de paz: I - os crimes de que trata este Código, quando definidos de modo diverso na lei penal comum; II - os crimes previstos neste Código, embora também previstos com igual definição na lei penal comum, quando praticados por militar da ativa...', relevancia: 'FUNDAMENTAL: define o que é crime militar em tempo de paz.' },
      { numero: 'Art. 10', texto: 'Consideram-se crimes militares, em tempo de guerra: os crimes previstos neste Código...', relevancia: 'Crime militar em tempo de guerra.' },
      { numero: 'Art. 22', texto: 'É considerado militar, para efeito da aplicação deste Código, qualquer pessoa que, em tempo de paz ou de guerra, seja incorporada às Forças Armadas, para nelas servir em posto, graduação, ou sujeição à disciplina militar.', relevancia: 'Conceito de militar para fins do CPM — inclui PM estaduais.' },
      { numero: 'Art. 163', texto: 'Motim: reunião de mais de 3 militares com o fim de praticar violência ou ameaça por interesse coletivo.', relevancia: 'Crime de motim — vedado às PMs.' },
      { numero: 'Art. 164', texto: 'Revolta: motim armado.', relevancia: 'Crime de revolta.' },
      { numero: 'Art. 205', texto: 'Homicídio doloso, quando o agente é militar e o crime resulta de atividade de natureza militar.', relevancia: 'Homicídio doloso praticado por PM.' },
      { numero: 'Art. 209', texto: 'Lesão corporal: se o ofendido é militar e o crime é cometido em lugar sujeito à administração militar.', relevancia: 'Lesão corporal como crime militar.' },
      { numero: 'Art. 303', texto: 'Abuso de autoridade: artigo revogado pela Lei nº 13.869/2019.', relevancia: 'ATENÇÃO: revogado — usar Lei 13.869/2019.' },
    ],
    resumo: 'O Código Penal Militar (CPM) define os crimes militares e as penas aplicáveis aos militares das Forças Armadas e, por extensão (art. 9º), aos policiais militares estaduais. Para os PM da PMBA, os crimes militares em tempo de paz são aqueles tipificados no CPM, quando praticados em contexto militar. O STJ e o STF têm jurisprudência consolidada sobre o alcance do art. 9º, II do CPM.',
    alteradores: ['Lei nº 13.967/2019', 'Lei nº 9.299/1996 (crimes dolosos contra a vida de civil → Júri)', 'Diversas leis federais'],
    observacoes: 'ATENÇÃO: O art. 9º, II, "a" do CPM é o mais cobrado em concursos — define quais crimes comuns se tornam militares quando praticados por PM da ativa. Nos crimes dolosos contra a vida praticados por militar contra civil, a competência é do TRIBUNAL DO JÚRI (Lei 9.299/96, art. 9º, § único do CPM e Súmula 172 do STJ).',
    dicas: [
      '📌 CRIME MILITAR = praticado por MILITAR + em LUGAR MILITAR + contra PATRIMÔNIO MILITAR ou em razão da FUNÇÃO MILITAR. A fórmula do art. 9º é: militar da ativa + crime do CPM = crime militar.',
      '📌 Crime doloso contra a vida de CIVIL por PM → Competência do TRIBUNAL DO JÚRI (não da Justiça Militar).',
      '📌 DESERÇÃO (art. 187 CPM): PM que se ausenta sem autorização por mais de 8 dias. Crime militar grave.',
      '📌 MOTIM (art. 163 CPM): mais de 3 militares + violência ou ameaça + interesse coletivo. Pena de 8 a 20 anos.',
    ],
    exemplos: [
      '🎯 PM off-duty (folga) briga com civil em bar e o fere = Crime COMUM (lesão corporal CP, art. 129), julgado pela Justiça Comum. Não há nexo com a atividade militar.',
      '🎯 PM em serviço usa arma da corporação e lesiona civil sem justificativa = pode ser crime militar (art. 209 CPM) ou crime de abuso de autoridade (Lei 13.869/2019), dependendo das circunstâncias.',
    ],
  },

  // ===== CAPÍTULO 6: LEGISLAÇÃO PROCESSUAL PENAL MILITAR =====
  {
    id: 'cppm',
    numero: 'Decreto-Lei nº 1.002/1969 (CPPM)',
    data: '21/10/1969',
    ementa: 'Código de Processo Penal Militar.',
    esfera: 'Federal',
    fonte: 'Presidência da República / Planalto',
    fonteUrl: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del1002.htm',
    status: 'Vigente com alterações',
    capitulo: 6,
    isNuclear: true,
    artigos: [
      { numero: 'Art. 7º', texto: 'A polícia judiciária militar é exercida nos termos do art. 8º, pelas seguintes autoridades, conforme a jurisdição e em razão da matéria: a) pelos Comandantes das Forças Armadas...', relevancia: 'Polícia Judiciária Militar — PM é autoridade de PJM.' },
      { numero: 'Art. 8º', texto: 'Incumbe à polícia judiciária militar: a) apurar os crimes militares, bem como os que, por lei especial, estão sujeitos à jurisdição militar, e sua autoria; b) prestar aos juízes e aos Conselhos de Justiça o auxílio necessário...', relevancia: 'Atribuições da PJM — PM realiza inquérito policial militar (IPM).' },
      { numero: 'Art. 10', texto: 'O inquérito policial militar é a apuração sumária de fato que, nos termos legais, configure crime militar, e de sua autoria. Tem o caráter de instrução provisória...', relevancia: 'Conceito de Inquérito Policial Militar (IPM).' },
      { numero: 'Art. 398', texto: 'Prisão em flagrante por crime militar: procedimento específico do CPPM.', relevancia: 'Flagrante em crime militar.' },
    ],
    resumo: 'O Código de Processo Penal Militar regula o processo penal nos crimes militares. Define a polícia judiciária militar, o inquérito policial militar (IPM), as prisões processuais militares, os ritos processuais e os recursos na Justiça Militar. Para a PMBA, o CPPM é aplicável nos processos por crimes militares julgados na Vara de Auditoria Militar da Bahia.',
    alteradores: ['Lei nº 13.967/2019', 'Diversas leis federais'],
    observacoes: 'A Bahia possui Vara de Auditoria Militar (parte do TJ-BA), não Tribunal de Justiça Militar próprio. A competência para crimes dolosos contra a vida de civil é do Tribunal do Júri (Lei 9.299/96).',
    dicas: [
      '📌 IPM = Inquérito Policial Militar. Apura crime militar. Presidido pela autoridade de PJM (Comandante da unidade ou delegado de PJM).',
      '📌 O CPPM é aplicado subsidiariamente ao CPP nos pontos onde o CPPM for omisso.',
      '📌 A Justiça Militar estadual na Bahia: 1ª instância = Vara de Auditoria Militar; 2ª instância = Câmara Criminal do TJ-BA.',
    ],
  },

  // ===== CAPÍTULO 7: LEGISLAÇÃO PENAL E PROCESSUAL PENAL COMUM =====
  {
    id: 'cp',
    numero: 'Decreto-Lei nº 2.848/1940 (CP)',
    data: '07/12/1940',
    ementa: 'Código Penal.',
    esfera: 'Federal',
    fonte: 'Presidência da República / Planalto',
    fonteUrl: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm',
    status: 'Vigente com alterações',
    capitulo: 7,
    artigos: [
      { numero: 'Art. 23', texto: 'Não há crime quando o agente pratica o fato: I - em estado de necessidade; II - em legítima defesa; III - em estrito cumprimento de dever legal; IV - no exercício regular de direito.', relevancia: 'FUNDAMENTAL para PM: excludentes de ilicitude. Uso da força.' },
      { numero: 'Art. 24', texto: 'Considera-se em estado de necessidade quem pratica o fato para salvar de perigo atual que não provocou por sua vontade, nem podia de outro modo evitar, direito próprio ou alheio, cujo sacrifício, nas circunstâncias, não era razoável exigir-se.', relevancia: 'Estado de necessidade — aplicação pela PM.' },
      { numero: 'Art. 25', texto: 'Entende-se em legítima defesa quem, usando moderadamente dos meios necessários, repele injusta agressão, atual ou iminente, a direito seu ou de outrem.', relevancia: 'Legítima defesa — uso da força pela PM.' },
      { numero: 'Art. 292 CPP (e art. 284 CPP)', texto: 'Uso de força para efetivação de prisão. O emprego da força só é permitido quando indispensável, no caso de resistência ou tentativa de fuga.', relevancia: 'Emprego de força pela PM — deve ser proporcional e necessário.' },
    ],
    resumo: 'O Código Penal é aplicável à atividade policial da PMBA nos casos em que o crime não seja militar. O PM deve conhecer as excludentes de ilicitude (art. 23 CP) — legítima defesa, estado de necessidade, estrito cumprimento de dever legal — para justificar o uso legal da força.',
    alteradores: ['Lei nº 12.015/2009', 'Lei nº 13.964/2019 (Pacote Anticrime)', 'Diversas leis'],
    observacoes: 'O PM que usa força proporcional em serviço, dentro dos limites legais, age em ESTRITO CUMPRIMENTO DE DEVER LEGAL — excludente de ilicitude.',
    dicas: [
      '📌 EXCLUDENTES de ilicitude: Estado de Necessidade + Legítima Defesa + Estrito Cumprimento de Dever Legal + Exercício Regular de Direito.',
      '📌 PM que usa força dentro dos limites legais age em ESTRITO CUMPRIMENTO DE DEVER LEGAL (art. 23, III CP). A força deve ser PROPORCIONAL e NECESSÁRIA.',
      '📌 Legítima Defesa: agressão INJUSTA + atual ou IMINENTE + uso MODERADO dos meios necessários.',
    ],
    exemplos: [
      '🎯 PM age em legítima defesa quando: suspeito ataca com faca → PM atira para defender sua vida. Desde que a reação seja proporcional e moderada.',
    ],
  },
  {
    id: 'cpp',
    numero: 'Decreto-Lei nº 3.689/1941 (CPP)',
    data: '03/10/1941',
    ementa: 'Código de Processo Penal.',
    esfera: 'Federal',
    fonte: 'Presidência da República / Planalto',
    fonteUrl: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del3689.htm',
    status: 'Vigente com alterações',
    capitulo: 7,
    artigos: [
      { numero: 'Art. 301', texto: 'Qualquer do povo poderá e as autoridades policiais e seus agentes deverão prender quem quer que seja encontrado em flagrante delito.', relevancia: 'Obrigatoriedade da prisão em flagrante pela PM.' },
      { numero: 'Art. 302', texto: 'Considera-se em flagrante delito quem: I - está cometendo a infração penal; II - acaba de cometê-la; III - é perseguido, logo após, pela autoridade, pelo ofendido ou qualquer pessoa, em situação que faça presumir ser autor da infração; IV - é encontrado, logo depois, com instrumentos, armas ou objetos que façam presumir ser ele o autor da infração.', relevancia: 'Conceito de flagrante delito — ESSENCIAL para a PM.' },
      { numero: 'Art. 306', texto: 'A prisão de qualquer pessoa e o local onde se encontre serão comunicados imediatamente ao juiz competente, ao Ministério Público e à família do preso ou à pessoa por ele indicada.', relevancia: 'Comunicação da prisão — dever do PM.' },
      { numero: 'Art. 310', texto: 'Ao receber o auto de prisão em flagrante, o juiz deverá promover audiência de custódia...', relevancia: 'Audiência de custódia — PM deve ter conhecimento.' },
    ],
    resumo: 'O Código de Processo Penal regula a atividade da PM na esfera processual penal comum. O PM deve conhecer as modalidades de flagrante (art. 302), os procedimentos de prisão em flagrante, a comunicação obrigatória ao juiz e ao MP, e a audiência de custódia.',
    alteradores: ['Lei nº 13.964/2019 (Pacote Anticrime — criou audiência de custódia no CPP)', 'Lei nº 12.403/2011 (prisões cautelares)'],
    observacoes: 'A audiência de custódia (art. 310 CPP) deve ocorrer em até 24h após a prisão. O PM precisa saber que a comunicação da prisão é imediata (art. 306 CPP).',
    dicas: [
      '📌 FLAGRANTE: 4 modalidades — (1) próprio/real (está cometendo), (2) impróprio/imperfeito (acaba de cometer), (3) presumido/ficto (perseguido), (4) presumido/ficto por assemelhação (encontrado com objetos).',
      '📌 AUDIÊNCIA DE CUSTÓDIA: em até 24 horas. PM deve comunicar prisão AO JUIZ + AO MP + À FAMÍLIA.',
      '📌 PRISÃO EM FLAGRANTE: PM tem DEVER de prender. Qualquer do povo tem PODER (faculdade).',
    ],
    exemplos: [
      '🎯 PM vê pessoa saindo de loja com mercadoria escondida sob a roupa = FLAGRANTE PRÓPRIO (art. 302, I CPP). Deve efetuar a prisão.',
      '🎯 Vítima liga para PM 10 min após roubo informando direção do suspeito → PM persegue e prende = FLAGRANTE IMPRÓPRIO (art. 302, III CPP).',
    ],
  },

  // ===== CAPÍTULO 8: DIREITOS HUMANOS =====
  {
    id: 'lei13869',
    numero: 'Lei Federal nº 13.869/2019',
    data: '05/09/2019',
    ementa: 'Dispõe sobre os crimes de abuso de autoridade; altera a Lei nº 7.960, de 21 de dezembro de 1989, a Lei nº 9.296, de 24 de julho de 1996, a Lei nº 8.069, de 13 de julho de 1990, e a Lei nº 8.906, de 4 de julho de 1994; e revoga a Lei nº 4.898, de 9 de dezembro de 1965.',
    esfera: 'Federal',
    fonte: 'Presidência da República / Planalto',
    fonteUrl: 'https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2019/lei/l13869.htm',
    status: 'Vigente',
    capitulo: 8,
    isNuclear: true,
    artigos: [
      { numero: 'Art. 1º', texto: 'Esta Lei define os crimes de abuso de autoridade, cometidos por agente público, servidor ou não, que, no exercício de suas funções ou a pretexto de exercê-las, abuse do poder que lhe foi atribuído.', relevancia: 'Âmbito de aplicação — PM é agente público.' },
      { numero: 'Art. 9º', texto: 'Decretar medida de privação da liberdade em manifesta desconformidade com as hipóteses legais: pena de 1 a 4 anos e multa.', relevancia: 'Prisão ilegal praticada por PM = crime de abuso de autoridade.' },
      { numero: 'Art. 12', texto: 'Deixar injustificadamente de comunicar prisão em flagrante à autoridade judiciária no prazo legal: pena de 6 meses a 2 anos e multa.', relevancia: 'Dever de comunicação de prisão — PM deve cumprir.' },
      { numero: 'Art. 13', texto: 'Constranger o preso ou o detento, mediante ato não previsto em lei, com o fim de obter confissão, declaração ou informação: pena de 1 a 4 anos e multa.', relevancia: 'Vedação de tortura psicológica para obter confissão.' },
      { numero: 'Art. 15', texto: 'Constranger a depor ou a produzir prova contra si próprio, ou contra cônjuge, companheiro, ascendente ou descendente: pena de 1 a 4 anos e multa.', relevancia: 'Direito ao silêncio — PM não pode forçar confissão.' },
    ],
    resumo: 'A Lei de Abuso de Autoridade é diretamente aplicável aos policiais militares. Define condutas que, quando praticadas por PM no exercício ou pretexto de exercício da função, configuram crimes. O PM deve conhecer os tipos penais para não incorrer neles e para identificar abusos de terceiros.',
    alteradores: [],
    observacoes: 'Esta lei revogou a Lei 4.898/1965. Atenção: o art. 1º, § 2º exige DOLO ESPECÍFICO (finalidade de prejudicar ou beneficiar a si próprio ou terceiro, ou por mero capricho ou satisfação pessoal) — não há crime culposo de abuso de autoridade.',
    dicas: [
      '📌 ABUSO DE AUTORIDADE: exige DOLO ESPECÍFICO — finalidade de prejudicar, beneficiar ou por capricho/satisfação pessoal. SEM dolo específico = não há crime.',
      '📌 PM não pode: prender ilegalmente, deixar de comunicar flagrante, forçar confissão, impedir acesso a advogado, submeter preso a vexame.',
      '📌 Penas variam de 6 meses a 4 anos + multa + sanções administrativas e civis.',
    ],
    exemplos: [
      '🎯 PM prende cidadão sem flagrante e sem mandado = crime de ABUSO DE AUTORIDADE (art. 9º Lei 13.869/19) + possível crime de sequestro e cárcere privado (CP).',
    ],
  },
  {
    id: 'lei9455',
    numero: 'Lei Federal nº 9.455/1997',
    data: '07/04/1997',
    ementa: 'Define os crimes de tortura e dá outras providências.',
    esfera: 'Federal',
    fonte: 'Presidência da República / Planalto',
    fonteUrl: 'https://www.planalto.gov.br/ccivil_03/leis/l9455.htm',
    status: 'Vigente',
    capitulo: 8,
    artigos: [
      { numero: 'Art. 1º', texto: 'Constitui crime de tortura: I - constranger alguém com emprego de violência ou grave ameaça, causando-lhe sofrimento físico ou mental: a) com o fim de obter informação, declaração ou confissão...', relevancia: 'Conceito e tipos de tortura — PM pode ser sujeito ativo.' },
      { numero: 'Art. 1º, § 2º', texto: 'Aquele que se omite em face dessas condutas, quando tinha o dever de evitá-las ou apurá-las, incorre na pena de detenção de 1 a 4 anos.', relevancia: 'OMISSÃO: PM que vê tortura e se omite também responde.' },
    ],
    resumo: 'A Lei de Tortura tem importância crítica para a atividade policial. O PM que pratica tortura responde criminalmente com penas pesadas (2 a 8 anos de reclusão, aumentadas até 50% se a vítima for criança, gestante etc.). A omissão também é crime.',
    alteradores: [],
    observacoes: 'Tortura é crime INAFIANÇÁVEL e INSUSCETÍVEL de graça ou anistia (art. 5º, XLIII CF/88). Pena aumentada se vítima for criança, gestante, deficiente, adolescente.',
    dicas: [
      '📌 TORTURA = inafiançável + imprescritível + insuscetível de graça ou anistia (CF/88, art. 5º, XLIII).',
      '📌 PM que SE OMITE em face de tortura praticada por colega também comete crime (art. 1º, § 2º Lei 9.455/97).',
      '📌 Tortura dolosa + qualificada pela morte: reclusão de 8 a 16 anos.',
    ],
  },

  // ===== CAPÍTULO 9: LEGISLAÇÃO ESPECIAL DE ATUAÇÃO POLICIAL =====
  {
    id: 'lei8072',
    numero: 'Lei Federal nº 8.072/1990',
    data: '25/07/1990',
    ementa: 'Dispõe sobre os crimes hediondos, nos termos do art. 5º, inciso XLIII, da Constituição Federal, e determina outras providências.',
    esfera: 'Federal',
    fonte: 'Presidência da República / Planalto',
    fonteUrl: 'https://www.planalto.gov.br/ccivil_03/leis/l8072.htm',
    status: 'Vigente com alterações',
    capitulo: 9,
    artigos: [
      { numero: 'Art. 1º', texto: 'São considerados hediondos os seguintes crimes: homicídio qualificado, latrocínio, extorsão qualificada, extorsão mediante sequestro, estupro, estupro de vulnerável, epidemia, falsificação de medicamentos, favorecimento à prostituição de menor...', relevancia: 'Rol dos crimes hediondos — PM deve memorizar.' },
      { numero: 'Art. 2º', texto: 'Os crimes hediondos, a prática da tortura, o tráfico ilícito de entorpecentes e drogas afins e o terrorismo são insuscetíveis de: anistia, graça e indulto.', relevancia: 'Vedações aos crimes hediondos.' },
    ],
    resumo: 'A Lei de Crimes Hediondos é essencial para a atividade policial. Define os crimes que recebem tratamento penal mais rigoroso: sem fiança, sem anistia, sem graça, sem indulto, com pena em regime fechado inicialmente.',
    alteradores: ['Lei nº 8.930/1994', 'Lei nº 9.695/1998', 'Lei nº 11.464/2007', 'Lei nº 12.015/2009', 'Lei nº 13.142/2015', 'Lei nº 13.497/2017', 'Lei nº 13.964/2019'],
    observacoes: 'Com a Lei 13.964/2019 (Pacote Anticrime), o rol de crimes hediondos foi ampliado. PM morto em razão da função passou a ser qualificador do homicídio (Lei 13.142/2015).',
    dicas: [
      '📌 HEDIONDOS: inafiançável + insuscetível de anistia, graça e indulto. Regime inicial: fechado (para reincidentes).',
      '📌 PM morto em razão da função → homicídio QUALIFICADO → crime HEDIONDO (Lei 13.142/2015).',
      '📌 DECORATE: homicídio qualificado, latrocínio, extorsão c/ morte, sequestro c/ morte, estupro, estupro de vulnerável.',
    ],
  },
  {
    id: 'lei11343',
    numero: 'Lei Federal nº 11.343/2006',
    data: '23/08/2006',
    ementa: 'Institui o Sistema Nacional de Políticas Públicas sobre Drogas - Sisnad; prescreve medidas para prevenção do uso indevido, atenção e reinserção social de usuários e dependentes de drogas; estabelece normas para repressão à produção não autorizada e ao tráfico ilícito de drogas.',
    esfera: 'Federal',
    fonte: 'Presidência da República / Planalto',
    fonteUrl: 'https://www.planalto.gov.br/ccivil_03/_ato2004-2006/2006/lei/l11343.htm',
    status: 'Vigente com alterações',
    capitulo: 9,
    artigos: [
      { numero: 'Art. 28', texto: 'Quem adquirir, guardar, tiver em depósito, transportar ou trouxer consigo, para consumo pessoal, drogas sem autorização ou em desacordo com determinação legal... (usuário — penas alternativas)', relevancia: 'Usuário de drogas — não é preso.' },
      { numero: 'Art. 33', texto: 'Importar, exportar, remeter, preparar, produzir, fabricar, adquirir, vender, expor à venda, oferecer, ter em depósito, transportar, trazer consigo, guardar, prescrever, ministrar, entregar a consumo ou fornecer drogas... Pena: 5 a 15 anos de reclusão e pagamento de 500 a 1.500 dias-multa.', relevancia: 'Tráfico de drogas — crime hediondo equiparado.' },
      { numero: 'Art. 40', texto: 'As penas previstas nos arts. 33 a 37 são aumentadas de 1/6 a 2/3 se: I - a natureza, a procedência da substância ou do produto apreendido e as circunstâncias do fato evidenciarem a transnacionalidade do delito; IV - o crime tiver sido praticado com violência, grave ameaça, emprego de arma de fogo...', relevancia: 'Causas de aumento do tráfico.' },
    ],
    resumo: 'A Lei de Drogas é das mais aplicadas pela PM na atividade de policiamento ostensivo. A PM deve conhecer a distinção entre USUÁRIO (art. 28) e TRAFICANTE (art. 33), pois o tratamento jurídico é radicalmente diferente.',
    alteradores: ['Lei nº 13.840/2019'],
    observacoes: 'O STF decidiu em 2024 (Tema 506, RE 635.659) pela descriminalização do porte de drogas para uso pessoal. Verificar a situação atual desta questão ao momento da prova.',
    dicas: [
      '📌 USUÁRIO (art. 28): porte para consumo pessoal → NÃO vai preso → penas: advertência, prestação de serviço, medida educativa.',
      '📌 TRAFICANTE (art. 33): 5 a 15 anos de reclusão. Crime HEDIONDO EQUIPARADO (art. 5º, XLIII CF/88).',
      '📌 DISTINÇÃO USUÁRIO × TRAFICANTE: analisar natureza e quantidade da droga, local e circunstâncias, antecedentes, comportamento social (art. 28, § 2º).',
      '📌 PM pode ser acusado de ASSOCIAÇÃO AO TRÁFICO (art. 35) se facilitar ou integrar organização criminosa ligada ao tráfico.',
    ],
    exemplos: [
      '🎯 PM aborda cidadão com 3 papelotes de cocaína: avalia se é usuário ou traficante. Critérios: quantidade, forma de embalagem, local (ponto de venda conhecida), antecedentes, declaração do abordado.',
    ],
  },
  {
    id: 'lei10826',
    numero: 'Lei Federal nº 10.826/2003',
    data: '22/12/2003',
    ementa: 'Dispõe sobre registro, posse e comercialização de armas de fogo e munição, sobre o Sistema Nacional de Armas - SINARM, define crimes e dá outras providências (Estatuto do Desarmamento).',
    esfera: 'Federal',
    fonte: 'Presidência da República / Planalto',
    fonteUrl: 'https://www.planalto.gov.br/ccivil_03/leis/2003/l10826.htm',
    status: 'Vigente com alterações',
    capitulo: 9,
    artigos: [
      { numero: 'Art. 6º', texto: 'É proibido o porte de arma de fogo em todo o território nacional, salvo para: I - militares das Forças Armadas; II - policiais militares dos Estados e do Distrito Federal...', relevancia: 'PM tem PORTE DE ARMA garantido por lei.' },
      { numero: 'Art. 13', texto: 'Deixar de observar as cautelas necessárias para impedir que menor de 18 anos ou pessoa portadora de deficiência mental se apodere de arma de fogo que esteja sob sua posse ou que seja de sua propriedade: Pena – detenção de 1 a 2 anos e multa.', relevancia: 'Dever de guarda da arma — PM responde se menor se apoderar.' },
      { numero: 'Art. 17', texto: 'Adquirir, alugar, receber, transportar, conduzir, ocultar, ter em depósito, desmontar, montar, remontar, adulterar, modificar ou importar arma de fogo ou acessório sem autorização: pena de 3 a 6 anos.', relevancia: 'Tráfico de armas.' },
    ],
    resumo: 'O Estatuto do Desarmamento é fundamental para a atividade da PM. Define quem pode portar arma, os crimes relacionados ao porte e comércio ilegal de armas, e as responsabilidades do PM sobre sua arma funcional.',
    alteradores: ['Lei nº 11.706/2008', 'Lei nº 13.964/2019', 'Decretos federais regulamentadores'],
    observacoes: 'O PM tem porte de arma garantido em lei, mas responde criminalmente se perder a arma por negligência ou se menor de 18 anos se apoderar dela. O PM deve comunicar imediatamente a perda/furto da arma funcional.',
    dicas: [
      '📌 PM tem PORTE DE ARMA garantido (art. 6º, II Lei 10.826/03) — MESMO NA FOLGA e na RESERVA REMUNERADA.',
      '📌 PM que perde arma por descuido + menor se apodera = crime do art. 13 (detenção 1-2 anos).',
      '📌 Porte ilegal de arma de fogo (sem registro, sem autorização) = 2 a 4 anos de reclusão (art. 14).',
    ],
  },
  {
    id: 'lei11340',
    numero: 'Lei Federal nº 11.340/2006',
    data: '07/08/2006',
    ementa: 'Cria mecanismos para coibir a violência doméstica e familiar contra a mulher... (Lei Maria da Penha).',
    esfera: 'Federal',
    fonte: 'Presidência da República / Planalto',
    fonteUrl: 'https://www.planalto.gov.br/ccivil_03/_ato2004-2006/2006/lei/l11340.htm',
    status: 'Vigente com alterações',
    capitulo: 9,
    artigos: [
      { numero: 'Art. 5º', texto: 'Para efeitos desta Lei, configura violência doméstica e familiar contra a mulher qualquer ação ou omissão baseada no gênero que lhe cause morte, lesão, sofrimento físico, sexual ou psicológico e dano moral ou patrimonial...', relevancia: 'Conceito de violência doméstica.' },
      { numero: 'Art. 7º', texto: 'São formas de violência doméstica e familiar: I - violência física; II - violência psicológica; III - violência sexual; IV - violência patrimonial; V - violência moral.', relevancia: 'Formas de violência doméstica — PM deve identificar todas.' },
      { numero: 'Art. 11', texto: 'Quando a PM tomar conhecimento de violência doméstica: I - garantir proteção policial, quando necessário; II - encaminhar ao hospital; III - fornecer transporte para local seguro; IV - acompanhar à residência para retirada de objetos pessoais; V - informar à ofendida sobre direitos e serviços disponíveis.', relevancia: 'DEVER DO PM no atendimento de violência doméstica.' },
      { numero: 'Art. 12', texto: 'Em todos os casos de violência doméstica em que houver vias de fato, lesão corporal ou ameaça, o PM deverá: I - registrar ocorrência; II - colher prontuário; III - remeter o expediente ao juizado...', relevancia: 'Obrigações procedimentais do PM.' },
      { numero: 'Art. 41', texto: 'Aos crimes praticados com violência doméstica e familiar contra a mulher, independentemente da pena prevista, não se aplica a Lei nº 9.099/1995.', relevancia: 'Violência doméstica NÃO é competência do JECRIM.' },
    ],
    resumo: 'A Lei Maria da Penha é de extrema importância para o policiamento ostensivo. O PM deve saber identificar a violência doméstica, os procedimentos de atendimento obrigatórios e as medidas protetivas de urgência.',
    alteradores: ['Lei nº 13.505/2017', 'Lei nº 13.827/2019 (medidas protetivas)', 'Lei nº 13.894/2019', 'Lei nº 14.188/2021', 'Lei nº 14.550/2023'],
    observacoes: 'A Lei 13.827/2019 permite que o PM aplique medidas protetivas de urgência em caso de risco à vida ou integridade da mulher, sem necessidade imediata de autorização judicial, comunicando ao juiz em seguida.',
    dicas: [
      '📌 Violência doméstica NÃO vai para o JECRIM (art. 41). Vai para Vara Especializada de Violência Doméstica.',
      '📌 O PM DEVE prender em flagrante nas hipóteses de violência doméstica — independentemente da vontade da vítima (STF, Súmula 600).',
      '📌 Lei 13.827/2019: PM pode aplicar medida protetiva de afastamento do agressor imediatamente, comunicando o juiz em 24 horas.',
      '📌 5 FORMAS de violência (art. 7º): física, psicológica, sexual, patrimonial, moral. Memorize!',
    ],
    exemplos: [
      '🎯 PM atende ocorrência de violência doméstica: marido agride esposa. DEVE: (1) prender em flagrante, (2) registrar BO, (3) encaminhar vítima ao hospital, (4) informar sobre direitos e medidas protetivas.',
    ],
  },
  {
    id: 'lei8069',
    numero: 'Lei Federal nº 8.069/1990 (ECA)',
    data: '13/07/1990',
    ementa: 'Dispõe sobre o Estatuto da Criança e do Adolescente e dá outras providências.',
    esfera: 'Federal',
    fonte: 'Presidência da República / Planalto',
    fonteUrl: 'https://www.planalto.gov.br/ccivil_03/leis/l8069.htm',
    status: 'Vigente com alterações',
    capitulo: 9,
    artigos: [
      { numero: 'Art. 106', texto: 'Nenhum adolescente será privado de sua liberdade senão em flagrante de ato infracional ou por ordem escrita e fundamentada da autoridade judiciária competente.', relevancia: 'Prisão de adolescente — regras específicas.' },
      { numero: 'Art. 171', texto: 'O adolescente apreendido por força de ordem judicial será, desde logo, encaminhado à autoridade judiciária.', relevancia: 'Procedimento de apreensão de adolescente.' },
      { numero: 'Art. 172', texto: 'O adolescente apreendido em flagrante de ato infracional será, desde logo, encaminhado à autoridade policial competente.', relevancia: 'Flagrante de adolescente — encaminhamento.' },
    ],
    resumo: 'O ECA regula os direitos da criança e do adolescente e os atos infracionais praticados por adolescentes. O PM deve saber que adolescente não pode ser preso, mas pode ser "apreendido" em flagrante de ato infracional, sendo encaminhado à Delegacia da Criança e Adolescente.',
    alteradores: ['Lei nº 12.010/2009', 'Lei nº 13.257/2016', 'Lei nº 13.509/2017', 'Lei nº 13.964/2019'],
    observacoes: 'Criança (0-11 anos) e adolescente (12-17 anos). Adolescente em conflito com a lei → ato infracional. Menor de 12 anos → medida de proteção, não infracional.',
    dicas: [
      '📌 CRIANÇA: 0 a 11 anos (11 anos completos). ADOLESCENTE: 12 a 17 anos.',
      '📌 Adolescente NÃO é PRESO — é APREENDIDO. Não vai para penitenciária — vai para unidade socioeducativa (CASE, CREAS).',
      '📌 PM não pode manter adolescente na delegacia — deve encaminhar imediatamente ao Conselho Tutelar ou Delegacia da Infância e Juventude.',
    ],
  },
];

export const indiceRemissivo: Record<string, string[]> = {
  'Abuso de autoridade': ['lei13869', 'cpm'],
  'Adolescente': ['lei8069'],
  'Arma de fogo': ['lei10826'],
  'Audiência de custódia': ['cpp'],
  'Carreira policial': ['lei7990', 'lei3955'],
  'Crimes hediondos': ['lei8072', 'lei11343'],
  'Crimes militares': ['cpm', 'cppm'],
  'Detenção disciplinar': ['dec29535', 'lei7990', 'lei13967'],
  'Disciplina': ['dec29535', 'lei7990', 'dl667'],
  'Drogas': ['lei11343'],
  'Estatuto dos PM': ['lei7990'],
  'Excludentes de ilicitude': ['cp'],
  'Flagrante': ['cpp', 'lei8069'],
  'Hierarquia': ['lei7990', 'dec29535', 'dl667'],
  'Ingresso na PMBA': ['lei7990'],
  'Inquérito Policial Militar': ['cppm'],
  'Justiça Militar': ['cppm', 'cpm'],
  'Lei Orgânica Nacional': ['lei14751'],
  'Legítima defesa': ['cp'],
  'Menor': ['lei8069'],
  'Organização da PMBA': ['lei13201', 'dl667'],
  'Penalidades disciplinares': ['lei7990', 'dec29535'],
  'Policiamento ostensivo': ['cf1988', 'lei13201', 'dl667', 'dec88777'],
  'Promoções': ['lei3955', 'lei7990'],
  'Remuneração': ['lei3803', 'lei14751'],
  'Segurança pública': ['cf1988', 'ceba'],
  'Tortura': ['lei9455'],
  'Uso da força': ['cp', 'lei13869'],
  'Valores institucionais': ['lei13201'],
  'Violência doméstica': ['lei11340'],
};

export const notaTecnicaCompatibilidade = `
## NOTA TÉCNICA — COMPATIBILIDADE NORMATIVA
### Regulamento Disciplinar Estadual da PMBA × Legislação Federal Superveniente

**1. RDPM-BA (Decreto 29.535/1983) × Lei Federal nº 13.967/2019:**
O RDPM-BA e o Estatuto da PMBA (Lei 7.990/2001, art. 55) preveem a pena de detenção (restrição de liberdade administrativa por até 30 dias). A Lei Federal 13.967/2019 alterou o CPM para extinguir a prisão disciplinar sem decisão judicial no âmbito federal. Há controvérsia sobre a aplicação desta vedação às PMs estaduais, uma vez que o art. 5º, LXI da CF/88 ressalva expressamente a transgressão militar como exceção ao princípio da reserva judicial da prisão.

**2. RDPM-BA (1983) × Constituição Federal de 1988:**
Diversas disposições do RDPM-BA de 1983 foram promulgadas sob a égide do regime militar, podendo conter incompatibilidades com o Estado Democrático de Direito inaugurado pela CF/88. Exemplos: previsões que restringem direito de defesa em processos disciplinares e que impõem sanções sem o devido processo legal.

**3. Lei 7.990/2001 × Lei Federal nº 14.751/2023:**
A Lei Orgânica Nacional das PMs (14.751/2023), editada com fundamento no art. 22, XXI da CF/88, prevê (art. 18, XXVI) estabilidade após 3 anos de efetivo serviço. Verificar se o Estatuto estadual está alinhado a esta garantia nacional.

**4. Recomendação:** Para fins de concurso, adotar as normas estaduais em vigor (Lei 7.990/2001, Decreto 29.535/1983) como base. Quando houver conflito com norma federal mais recente, registrar a incompatibilidade e aguardar posicionamento do STF/STJ ou adequação legislativa estadual.
`;
