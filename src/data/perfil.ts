// Conteúdo do site em um só lugar.
// Fonte: currículo do Adrian (2026). Não acrescentar fatos sem confirmação.

export const perfil = {
  nome: 'Adrian Doria',
  cargo: 'Analista Administrativo e Financeiro',
  frase: ['4 anos em administrativo e financeiro,', 'e agora me desenvolvendo em automação e IA.'],
  resumo:
    'Experiência em análise financeira, controle orçamentário, compras e dashboards em empresa multinacional. Atualmente estudando e desenvolvendo projetos próprios em automação e IA.',
  local: 'Nossa Senhora do Socorro, SE',
  email: 'adrian.doria454@outlook.com',
  linkedin: 'https://www.linkedin.com/in/adriandoria454',
  github: 'https://github.com/AdrianDoriaTI',
  disponivel: 'Disponível para novas oportunidades',
};

// Os três textos do Adrian ficam espalhados pela página, cada um num formato:
// sobre (abertura), principio (faixa de destaque depois dos conhecimentos) e processos (abre os projetos).
export const sobre = {
  titulo: 'Mais de 4 anos no financeiro de uma grande empresa',
  texto: 'Mais de quatro anos em administrativo e financeiro numa multinacional, exercendo atividades na área de finanças e depois na TI, com relação a controle de orçamento, pagamentos mensais e esporádicos de diversos fornecedores com foco nos projetos da área, novas contratações de serviço, compras de equipamentos, ciclo de compras e notas fiscais e relatórios.',
  numeros: [
    { valor: 4, sufixo: '+', rotulo: 'anos em administrativo e financeiro' },
    { valor: 3, sufixo: '', rotulo: 'cargos na mesma multinacional' },
    { valor: 5, sufixo: '', rotulo: 'sites no ar, contando este, para você conferir' },
  ],
};

export const principio = {
  rotulo: 'Por que controle financeiro',
  texto: 'Controle financeiro é necessário porque o que não se acompanha só aparece quando já não há o que corrigir. Quando orçamento e investimentos ficam visíveis, a decisão se apoia em fatos.',
};

export const processos = {
  abertura: 'Melhorar processos sempre me atraiu, e foi nessa busca que cheguei à automação e IA.',
  paragrafos: [
    'Hoje me desenvolvo na área com vibe coding: entendo o que precisa ser feito, busco o melhor caminho, escolho as ferramentas certas e uso o Claude Code de forma inteligente e com critério, acompanhando cada etapa, da criação às melhorias e à manutenção.',
    'Tenho formação em Análise e Desenvolvimento de Sistemas e projetos próprios, como fluxos em n8n para Agentes de IA no WhatsApp, sistema web de agendamento, sites, um gerador de imagens e modelos 3D com IA local e o Darwin, meu assistente de voz. Valorizo o que construí até aqui e enxergo com grandes expectativas o que ainda está por vir.',
  ],
};

export const fluxoIntro =
  'O que levo para o trabalho: a base em administrativo e financeiro, a análise de dados e o que venho desenvolvendo em automação e IA.';

// Miniaturas da faixa de ferramentas. logo = marca em src/data/logos.ts; icone = ícone genérico.
export const ferramentas = [
  { nome: 'Excel', logo: 'excel' },
  { nome: 'Power BI', logo: 'powerbi' },
  { nome: 'Dashboards', icone: 'dashboard' },
  { nome: 'n8n', logo: 'n8n' },
  { nome: 'PostgreSQL', icone: 'database' },
  { nome: 'Claude', logo: 'claude' },
] as const;

// Conhecimentos como um fluxo: negócio → dados → automação. Cada item tem uma linha explicando o que faço.
export const fluxo = [
  {
    id: 'negocio',
    icone: 'briefcase',
    titulo: 'Negócio',
    sub: 'Administrativo e financeiro',
    itens: [
      { nome: 'Controle orçamentário', icone: 'chart', desc: 'Controle de todo o orçamento da área.' },
      { nome: 'Capex e Opex', icone: 'layers', desc: 'Separação e acompanhamento de investimentos e despesas operacionais.' },
      { nome: 'Provisões e reclassificações', icone: 'calendar', desc: 'Lançamentos de provisão e reclassificações de contas e centros de custo.' },
      { nome: 'ERP SAP', icone: 'database', desc: 'Requisições e pedidos de compra, lançamentos individuais de fornecedores, previsões de pagamento e relatórios KSB1.' },
      { nome: 'Compras e notas fiscais', icone: 'briefcase', desc: 'Lançamentos de notas fiscais e acompanhamento até o pagamento.' },
    ],
  },
  {
    id: 'dados',
    icone: 'chart',
    titulo: 'Dados',
    sub: 'Análise e indicadores',
    itens: [
      { nome: 'Excel', logo: 'excel', desc: 'Planilhas de controle, conciliação e análise do dia a dia.' },
      { nome: 'Power BI', logo: 'powerbi', desc: 'Dashboards financeiros para acompanhamento e apoio a decisões.' },
      { nome: 'Relatórios gerenciais', icone: 'dashboard', desc: 'Consolidação dos números e status em relatórios para a gestão.' },
      { nome: 'SQL e PostgreSQL', icone: 'database', desc: 'Consulta e organização de dados, usados nos meus projetos de automação.' },
    ],
  },
  {
    id: 'automacao',
    icone: 'workflow',
    titulo: 'Automação & IA',
    sub: 'Menos trabalho manual',
    itens: [
      { nome: 'n8n', logo: 'n8n', desc: 'Fluxos de automação de atendimento e sistema web de agendamento.' },
      { nome: 'Integrações', icone: 'workflow', desc: 'Conexão entre ferramentas, como WhatsApp, banco de dados e planilhas.' },
      { nome: 'Agentes de IA', icone: 'bot', desc: 'Assistentes que executam etapas do processo com regras que eu defino.' },
      { nome: 'Claude e Claude Code', logo: 'claude', desc: 'Uso o Claude Code para construir meus projetos: defino o objetivo, acompanho cada etapa, testo e ajusto, e vou aprendendo no processo.' },
    ],
  },
] as const;

// O que estou estudando agora. Linguagens ficam em segundo plano, de propósito.
export const estudando = {
  foco: [
    { nome: 'LLMs e IA generativa', icone: 'bot' },
    { nome: 'Claude Code', logo: 'claude' },
    { nome: 'Agentes de IA', icone: 'bot' },
    { nome: 'MCP (Model Context Protocol)', icone: 'workflow' },
    { nome: 'APIs e integrações', icone: 'globe' },
    { nome: 'Automação com n8n', logo: 'n8n' },
    { nome: 'SQL e PostgreSQL', icone: 'database' },
    { nome: 'Power BI e dashboards', logo: 'powerbi' },
  ],
  linguagens: 'Tecnologias dos meus projetos, em segundo plano: Astro, Tailwind, TypeScript, JavaScript, Python, HTML e CSS. Sites hospedados na Cloudflare e na Vercel.',
} as const;

export const experiencias = [
  {
    cargo: 'Control Analyst',
    empresa: 'Cencosud S.A.',
    periodo: 'Dez 2023 — Mai 2026',
    resumo: 'Controle orçamentário de TI: Capex e Opex, provisões, SAP e dashboards em Power BI.',
  },
  {
    cargo: 'Analista Administrativo',
    empresa: 'Stefanini Group',
    periodo: 'Ago 2022 — Dez 2023',
    resumo: 'Acompanhamento de projetos de TI, compras, notas fiscais e controle financeiro.',
  },
  {
    cargo: 'Assistente Administrativo',
    empresa: 'Randstad Brasil',
    periodo: 'Nov 2021 — Ago 2022',
    resumo: 'CSC financeiro: compras, pedidos e ajustes fiscais das lojas da Cencosud Brasil.',
  },
];

export const formacao = {
  curso: 'Análise e Desenvolvimento de Sistemas',
  instituicao: 'UNINASSAU',
  periodo: '2023 – 2025',
};

export const certificacoes = {
  emissor: 'Alura',
  itens: ['Dashboard com Power BI', 'Dashboards Financeiros', 'Análise Financeira Eficiente', 'SQLite Online: instruções SQL'],
};

// Ciclo que acompanhei no financeiro: a vitrine do lado administrativo (só atividades reais, sem números inventados).
export const ciclo = [
  { titulo: 'Requisição', onde: 'SAP', texto: 'A necessidade vira requisição de compra, ligada ao projeto e ao centro de custo certos.' },
  { titulo: 'Pedido de compra', onde: 'SAP', texto: 'Pedido emitido e acompanhado: contratações de serviço e compras de equipamentos.' },
  { titulo: 'Nota fiscal', onde: 'SAP', texto: 'Lançamento individual das notas de fornecedores e acompanhamento até o pagamento.' },
  { titulo: 'Pagamento', onde: 'Previsões', texto: 'Previsão e acompanhamento de pagamentos mensais e esporádicos de diversos fornecedores.' },
  { titulo: 'Provisão e ajustes', onde: 'Capex · Opex', texto: 'Provisões e reclassificações de contas e centros de custo, separando investimento de despesa.' },
  { titulo: 'Relatório e decisão', onde: 'KSB1 · Excel · Power BI', texto: 'Orçamento consolidado em relatórios e dashboards para a gestão decidir com base em fatos.' },
];

// Darwin, o projeto principal. Cada passo muda o estado da esfera.
export const darwin = {
  frase: 'Meu assistente pessoal de voz. Eu falo, ele leva o pedido ao projeto certo, acompanha e traz a resposta.',
  problema: 'Eu tinha vários projetos, cada um numa janela, e precisava abrir um por um para pedir qualquer coisa.',
  solucao: 'Uma conversa só, no computador ou no celular, que coordena todos eles e só faz o que é arriscado com a minha aprovação.',
  passos: [
    { estado: 'listening', rotulo: 'Escutando', titulo: 'Eu falo ou escrevo', texto: 'Voz em tempo real ou chat, no computador ou pelo Telegram. A esfera reage enquanto escuta.' },
    { estado: 'thinking', rotulo: 'Pensando', titulo: 'Ele entende o pedido', texto: 'Identifica de qual projeto se trata: automações, sites, imagens, vídeos ou arquivos.' },
    { estado: 'executing', rotulo: 'Executando', titulo: 'Delega e acompanha', texto: 'O pedido vai para o Claude Code de cada projeto, com arquivos, ferramentas e regras próprias. Cada passo aparece na tela.' },
    { estado: 'speaking', rotulo: 'Falando', titulo: 'Responde, e eu aprovo', texto: 'Traz o resultado de volta. Publicar, enviar ou apagar só acontece com o meu sim.' },
  ],
  curiosidade: 'Foi o próprio Darwin que publicou, com a minha aprovação, o post em que apresentei ele no LinkedIn.',
  tags: ['Claude Code', 'Voz em tempo real', 'Sistema multiagente', 'n8n', 'Telegram'],
} as const;

export const revela = {
  frase: 'Estúdio de criação com IA que roda no meu próprio computador, em português.',
  problema: 'Gerar imagens e modelos 3D costuma exigir assinatura, créditos e envio dos arquivos para a nuvem.',
  solucao: 'Um programa instalado, com chat simples, que escolhe o modelo certo e gera tudo localmente numa placa de 8 GB.',
  recursos: [
    { titulo: 'Imagens conversando', estado: 'Funcionando', texto: 'Escreva ou fale o que quer, com foto de referência se precisar.' },
    { titulo: 'Imagem para modelo 3D', estado: 'Funcionando', texto: 'No estilo de Meshy e Tripo: uma imagem vira um modelo girável, com download em .glb.' },
    { titulo: 'Vídeos curtos', estado: 'Em progresso', texto: 'Já gera clipes curtos, ainda bem limitados pelo hardware.' },
  ],
  tags: ['Claude Code', 'ComfyUI', 'IA local'],
  link: 'https://github.com/AdrianDoriaTI/revela',
};

// Demais projetos. Todos criados com IA (Claude Code): o Adrian define o objetivo e as regras e valida o resultado.
export const projetos = [
  {
    nome: 'Agenda Web Pro',
    imagem: 'agenda',
    status: 'No ar',
    problema: 'Agenda no caderno e no WhatsApp, sem visão do dia nem do financeiro.',
    solucao: 'Sistema em que o cliente marca sozinho e o barbeiro vê agenda, equipe, comissão e caixa.',
    tags: ['n8n', 'PostgreSQL', 'Regras de negócio'],
    links: [
      { rotulo: 'Ver o site', url: 'https://www.agendawebpro.com.br/site/barbearias/' },
      { rotulo: 'Sobre o sistema', url: 'https://github.com/AdrianDoriaTI/agenda-web-pro' },
    ],
  },
  {
    nome: 'Sistemas, sites e agentes',
    imagem: 'vendas',
    status: 'Em melhoria',
    problema: 'Pequenos negócios precisam de presença e automação, e não sabem por onde começar.',
    solucao: 'Meu portfólio de vendas, com os serviços e trabalhos. Ainda não é a versão final.',
    tags: ['Vendas', 'Astro', 'WebGL'],
    links: [{ rotulo: 'Visitar', url: 'https://adrian-doria-site.adriandoria.workers.dev' }],
  },
  {
    nome: 'Ponto Certo',
    imagem: 'hamburgueria',
    status: 'Demonstração',
    problema: 'Hamburgueria que recebe pedido solto por mensagem.',
    solucao: 'Site com cardápio e pedido que chega pronto no WhatsApp. Marca fictícia, para demonstração.',
    tags: ['Cardápio', 'Pedido', 'Cloudflare'],
    links: [{ rotulo: 'Abrir demonstração', url: 'https://ponto-certo-demo.adriandoria.workers.dev' }],
  },
  {
    nome: 'Imobiliária Horizonte',
    imagem: 'imobiliaria',
    status: 'Demonstração',
    problema: 'Anúncio com poucas fotos não deixa o cliente imaginar o imóvel.',
    solucao: 'Site com imóveis em 3D e simulação de financiamento. Imobiliária fictícia, para demonstração.',
    tags: ['3D', 'Simulador', 'Cloudflare'],
    links: [{ rotulo: 'Abrir demonstração', url: 'https://imobiliaria-horizonte-demo.adriandoria.workers.dev' }],
  },
];
