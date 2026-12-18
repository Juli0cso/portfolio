import { clubeSnippets, type CodeSnippet } from './clubeSnippets'
import { n8nSnippets } from './n8nSnippets'

export type SkillCategory = 'backend' | 'automacao' | 'infra' | 'frontend' | 'outros'
export type Skill = { name: string; category: SkillCategory; icon: string; tone?: string }

/* Cinco grupos, cada um em ordem de leitura: linguagem/framework, depois
   integração, depois dados (backend); orquestração, depois IA (automação);
   sistema, depois cloud (infra). O nível de cada um aparece no tooltip (ver skillLabels em
   Sections.tsx), para nunca parecer domínio do que foi só curso. Idiomas ficam
   fora da grade (ver `languages`). */
export const skills: Skill[] = [
  { name: 'Java', category: 'backend', icon: 'devicon-java-plain', tone: '#e44d26' },
  { name: 'Spring Boot', category: 'backend', icon: 'devicon-spring-original', tone: '#6db33f' },
  { name: 'Spring Data JPA', category: 'backend', icon: 'JPA', tone: '#6db33f' },
  { name: 'JUnit / Testes', category: 'backend', icon: 'JU', tone: '#25a162' },
  { name: 'APIs REST', category: 'backend', icon: 'API', tone: '#ff3333' },
  { name: 'OAuth2', category: 'backend', icon: 'OA', tone: '#ff3333' },
  { name: 'SOAP', category: 'backend', icon: 'XML', tone: '#ff3333' },
  { name: 'POO', category: 'backend', icon: '⌘', tone: '#ff3333' },
  { name: 'Python', category: 'backend', icon: 'devicon-python-plain', tone: '#3776ab' },
  { name: 'Web Scraping', category: 'backend', icon: 'WS', tone: '#ff3333' },
  { name: 'C#', category: 'backend', icon: 'devicon-csharp-plain', tone: '#9b4f96' },
  { name: '.NET', category: 'backend', icon: 'devicon-dot-net-plain', tone: '#512bd4' },
  { name: 'SQL', category: 'backend', icon: 'SQL', tone: '#336791' },
  { name: 'PostgreSQL', category: 'backend', icon: 'devicon-postgresql-plain', tone: '#336791' },
  { name: 'Supabase', category: 'backend', icon: 'devicon-supabase-plain', tone: '#3ecf8e' },
  { name: 'Redis', category: 'backend', icon: 'devicon-redis-plain', tone: '#dc382d' },
  { name: 'MongoDB', category: 'backend', icon: 'devicon-mongodb-plain', tone: '#47a248' },
  { name: 'Firebase', category: 'backend', icon: 'devicon-firebase-plain', tone: '#ffca28' },
  { name: 'PocketBase', category: 'backend', icon: 'PB', tone: '#b8dbe4' },
  { name: 'n8n', category: 'automacao', icon: 'N8N', tone: '#ff6d5a' },
  { name: 'Webhooks', category: 'automacao', icon: 'WH', tone: '#ff3333' },
  { name: 'Chatwoot / Typebot', category: 'automacao', icon: 'CW', tone: '#1f93ff' },
  { name: 'IA Generativa', category: 'automacao', icon: 'AI', tone: '#7c3aed' },
  { name: 'LLMs', category: 'automacao', icon: 'LLM', tone: '#7c3aed' },
  { name: 'Azure OpenAI', category: 'automacao', icon: 'devicon-azure-plain', tone: '#0078d4' },
  { name: 'Agentes de IA', category: 'automacao', icon: 'AGT', tone: '#7c3aed' },
  { name: 'MCP', category: 'automacao', icon: 'MCP', tone: '#7c3aed' },
  { name: 'RAG', category: 'automacao', icon: 'RAG', tone: '#7c3aed' },
  { name: 'Claude / Codex', category: 'automacao', icon: 'CL', tone: '#d97757' },
  { name: 'Linux / CLI', category: 'infra', icon: 'devicon-linux-plain', tone: '#111' },
  { name: 'Bash', category: 'infra', icon: 'devicon-bash-plain', tone: '#4eaa25' },
  { name: 'Docker', category: 'infra', icon: 'devicon-docker-plain', tone: '#2496ed' },
  { name: 'Nginx', category: 'infra', icon: 'devicon-nginx-original', tone: '#009639' },
  { name: 'Git / GitHub', category: 'infra', icon: 'devicon-git-plain', tone: '#f05032' },
  { name: 'Redes', category: 'infra', icon: 'NET', tone: '#0a66c2' },
  { name: 'Oracle Cloud', category: 'infra', icon: 'devicon-oracle-original', tone: '#f80000' },
  { name: 'AWS', category: 'infra', icon: 'devicon-amazonwebservices-plain-wordmark', tone: '#ff9900' },
  { name: 'Azure', category: 'infra', icon: 'devicon-azure-plain', tone: '#0078d4' },
  { name: 'Google Cloud', category: 'infra', icon: 'devicon-googlecloud-plain', tone: '#4285f4' },
  { name: 'Vercel', category: 'infra', icon: 'devicon-vercel-original', tone: '#111' },
  { name: 'HTML / CSS', category: 'frontend', icon: 'devicon-html5-plain', tone: '#e34f26' },
  { name: 'JavaScript', category: 'frontend', icon: 'devicon-javascript-plain', tone: '#d5b900' },
  { name: 'TypeScript', category: 'frontend', icon: 'devicon-typescript-plain', tone: '#3178c6' },
  { name: 'React', category: 'frontend', icon: 'devicon-react-original', tone: '#149eca' },
  { name: 'Tailwind', category: 'frontend', icon: 'devicon-tailwindcss-original', tone: '#06b6d4' },
  { name: 'Figma', category: 'frontend', icon: 'devicon-figma-plain', tone: '#a259ff' },
  { name: 'C / C++', category: 'outros', icon: 'devicon-cplusplus-plain', tone: '#00599c' },
  { name: 'Arduino', category: 'outros', icon: 'devicon-arduino-plain', tone: '#00878f' },
  { name: 'ESP32 / CAM', category: 'outros', icon: 'ESP', tone: '#ff3333' },
  { name: 'Eletrônica', category: 'outros', icon: 'HW', tone: '#f59e0b' },
]

export const languages = ['Português · nativo', 'Espanhol · avançado', 'Inglês · intermediário']

export type Metric = {
  /** Valor exibido. Quando `count` existe, o número anima de 0 até ele. */
  value: string
  label: string
  count?: number
}

export type Project = {
  index: string
  title: string
  description: string
  tags: string[]
  image: string
  highlights: string[]
  /** URL do projeto no ar. Quando presente, o card exibe o selo LIVE e a prévia navegável. */
  link?: string
  /** Rótulo do botão que abre a prévia em tela cheia. */
  linkLabel?: string
  /** Links secundários (canal, repositório, etc.). */
  extraLinks?: { label: string; href: string }[]
  /** Trechos de código exibidos no visualizador. Curados e revisados à mão. */
  codeSnippets?: CodeSnippet[]
  /** Faixa de provas concretas no topo do card. */
  metrics?: Metric[]
  /** Selo para projetos sem link público (ex.: trabalho institucional). */
  badge?: string
  /** Várias imagens no lugar da capa: o card mostra setas para passar. */
  gallery?: { src: string; alt: string }[]
}

export const projects: Project[] = [
  {
    index: '01', title: 'Clube da Economia',
    description: 'Plataforma de garimpo de promoções em produção: o n8n coleta os anúncios, uma API REST em Spring Boot valida e guarda o histórico em Postgres, e a mesma oferta sai na vitrine em React e no canal do Telegram.',
    tags: ['EM PRODUÇÃO', 'JAVA 17', 'SPRING BOOT', 'POSTGRESQL', 'DOCKER', 'N8N'], image: '/api/placeholder/project-clube.svg',
    highlights: ['API REST com integração OAuth2 à API oficial do Mercado Livre', 'Webhook autenticado recebendo as ofertas do n8n', 'Histórico de preços auditado por trigger no banco', 'Publicação automática no canal do Telegram'],
    metrics: [
      { value: '37', count: 37, label: 'testes automatizados' },
      { value: 'jun/2026', label: 'em produção desde' },
      { value: 'Oracle Cloud', label: 'VPS + Nginx + Docker' },
      { value: 'OAuth2', label: 'API do Mercado Livre' },
    ],
    link: 'https://clubedaeconomia.tech/',
    linkLabel: 'TELA CHEIA',
    extraLinks: [{ label: 'VER CANAL', href: 'https://t.me/ClubDeconomia' }],
    codeSnippets: clubeSnippets,
  },
  {
    index: '02', title: 'Nebula · Defensoria Pública do DF',
    description: 'Sistema desktop usado no atendimento ao público da Defensoria, inclusive em unidades prisionais, com formulários de flagrante, pensão alimentícia e presídio. Fiz sozinho todo o backend: os fluxos no n8n que recebem cada formulário e cadastram o assistido e o atendimento no sistema interno por API REST.',
    tags: ['PROJETO PROFISSIONAL', 'EM PRODUÇÃO', 'JAVA', 'N8N', 'APIS REST', 'WEBHOOKS'], image: '/images/nebula/nebula-login-1600.jpg',
    badge: 'PROJETO PROFISSIONAL',
    gallery: [
      { src: '/images/nebula/nebula-login-1600.jpg', alt: 'Tela de login do Nebula' },
      { src: '/images/nebula/nebula-flagrante-1600.jpg', alt: 'Formulário de flagrante do Nebula, com o menu de etapas à esquerda (usuário anonimizado)' },
      { src: '/api/placeholder/project-nebula.svg', alt: 'Diagrama do backend: formulários chegam por webhook ao n8n e viram atendimento via API REST' },
    ],
    highlights: [
      'Backend inteiro feito por mim: fluxos de flagrante, pensão, presídio e plantão',
      'Webhook recebe o formulário, acha ou cadastra o assistido e abre o atendimento via API',
      'Endereço gravado sem duplicar e agenda da defensoria escolhida automaticamente',
      'Regras da API descobertas e documentadas com testes de ponta a ponta',
      'Código não público: projeto institucional',
    ],
    metrics: [
      { value: '30→10 min', label: 'tempo de cadastro' },
      { value: '3', count: 3, label: 'formulários em produção' },
      { value: '100%', label: 'do backend feito por mim' },
      { value: 'Java + n8n', label: 'desktop + fluxos' },
    ],
  },
  {
    index: '03', title: 'Lume · IA jurídica da DPDF',
    description: 'Plataforma web de IA jurídica da Defensoria Pública do DF, usada pelos defensores públicos. Numa só central, ela gera minutas com ou sem jurisprudência, conversa com a IA usando o contexto de cada processo e transcreve sozinha as oitivas para as audiências de custódia. Resumos e transcrições rodam em fila, em segundo plano, e avisam quando terminam.',
    tags: ['PROJETO PROFISSIONAL', 'IA GENERATIVA', 'LLM', 'APIS REST', 'PLATAFORMA WEB'], image: '/images/lume/lume-inicio-1600.jpg',
    badge: 'PROJETO PROFISSIONAL',
    gallery: [
      { src: '/images/lume/lume-inicio-1600.jpg', alt: 'Tela inicial do Lume (dados anonimizados)' },
      { src: '/images/lume/lume-minuta-1600.jpg', alt: 'Módulo Minuta do Lume (dados anonimizados)' },
      { src: '/images/lume/lume-custodia-1600.jpg', alt: 'Módulo Custódia do Lume (dados anonimizados)' },
    ],
    highlights: [
      'Minuta: conversa livre com documentos de contexto de longa duração',
      'Chat Processos: IA com o histórico e os documentos do processo',
      'Custódia: transcrição automática das oitivas do processo',
      'Resumos de processo em fila, com aviso quando ficam prontos',
      'Apresentado no estande da Defensoria na ExpoJud 2026',
    ],
    metrics: [
      { value: '3', count: 3, label: 'módulos na plataforma' },
      { value: 'Fila', label: 'resumos em segundo plano' },
      { value: 'LLM', label: 'minutas e transcrições' },
      { value: 'ExpoJud', label: 'apresentado em 2026' },
    ],
    extraLinks: [{ label: 'VER NA EXPOJUD ↓', href: '#eventos' }],
  },
  {
    index: '04', title: 'Pipeline de Coleta com n8n',
    description: 'Orquestração que alimenta o Clube da Economia: cinco rotinas independentes que coletam anúncios, geram links de afiliado, publicam no Telegram e mantêm a vitrine limpa — coordenadas pelo estado das linhas no banco, sem fila intermediária.',
    tags: ['EM PRODUÇÃO', 'N8N', 'AUTOMAÇÃO', 'REDIS', 'SUPABASE'], image: '/api/placeholder/n8n-editor.png',
    highlights: ['Parser duplo para os dois layouts do Mercado Livre', 'Coleta em lote com sessão reaproveitada no Redis', 'Publicação sorteada em janela de horário útil', 'Retomada por estado: cada etapa reprocessa sozinha'],
    codeSnippets: n8nSnippets,
  },
  {
    index: '05', title: 'Chatbot de atendimento com IA',
    description: 'Atendimento por WhatsApp em que o bot faz a triagem e passa a conversa para uma pessoa quando precisa. A integração por API e webhooks cadastra o atendimento no sistema interno sozinha, e automações com LLM transcrevem áudios e resumem documentos.',
    tags: ['PROJETO PROFISSIONAL', 'CHATWOOT', 'TYPEBOT', 'N8N', 'LLM', 'WEBHOOKS'], image: '/api/placeholder/project-chatbot.svg',
    badge: 'PROJETO PROFISSIONAL',
    highlights: ['Bot no WhatsApp com passagem para atendente humano', 'Cadastro automático do atendimento via API REST', 'Transcrição de áudio e resumo com LLM', 'Código não público: projeto institucional'],
  },
]

export const certificates = [
  {
    index: '01',
    title: 'AWS Academy Cloud Foundations',
    issuer: 'AWS Academy · Amazon Web Services',
    date: '10/2026',
    image: '/certs/aws_cloud_foundations_cert.png',
    description: 'Formação de 20 horas nos fundamentos da computação em nuvem na AWS: infraestrutura global, serviços essenciais de computação (EC2, Lambda), armazenamento (S3), redes (VPC), bancos de dados (RDS, DynamoDB), segurança e IAM, escalabilidade com Auto Scaling e Load Balancing, modelo de preços e o AWS Well-Architected Framework.',
    tags: ['AWS', 'CLOUD', 'INFRAESTRUTURA'],
    credential: 'https://www.credly.com/go/eZ01ahyb',
  },
  {
    index: '02',
    title: 'Agentes de IA com n8n',
    issuer: 'Rocketseat',
    date: '07/2026',
    image: '/certs/n8n_cert.png',
    description: 'Curso voltado para a criação e gestão de agentes de Inteligência Artificial através do domínio da plataforma no-code n8n, abordando automações robustas e manipulação avançada de dados.',
    tags: ['IA', 'N8N', 'AUTOMAÇÃO'],
  },
  {
    index: '03',
    title: 'Introdução à IoT e à Transformação Digital',
    issuer: 'Cisco Networking Academy',
    date: '06/2026',
    image: '/certs/cisco_iot_cert.png',
    description: 'Certificação abordando os conceitos fundamentais da Internet das Coisas (IoT) e o impacto da transformação digital, incluindo interconexão de dispositivos, otimização de processos baseada em dados e inovações no ambiente de negócios corporativos e industriais.',
    tags: ['IOT', 'TRANSFORMAÇÃO DIGITAL', 'CISCO'],
  },
  {
    index: '04',
    title: 'Fundamentos da Programação Web',
    issuer: 'Rocketseat',
    date: '05/2026',
    image: '/certs/web_fundamentals_cert.png',
    description: 'Capacitação no funcionamento essencial da internet e da programação, cobrindo o papel do front-end, back-end, servidores, websites e fundamentos do mercado de tecnologia.',
    tags: ['WEB', 'FRONTEND', 'BACKEND'],
  },
  {
    index: '05',
    title: 'Lógica de Programação',
    issuer: 'Rocketseat',
    date: '05/2026',
    image: '/certs/logic_cert.png',
    description: 'Formação com 30 horas de carga horária focada no raciocínio lógico-computacional, cobrindo pseudocódigo, estruturas condicionais e de repetição, depuração, leitura de código e boas práticas (refatoração e recursividade).',
    tags: ['LÓGICA', 'ALGORITMOS', 'FUNDAMENTOS'],
  },
  // Os dois da ALFFA fecham a lista: são os mais antigos e os únicos sem
  // digitalização, então entram com capa desenhada em vez de foto.
  {
    index: '06',
    title: 'Pacote Office Avançado',
    issuer: 'Cursos ALFFA',
    date: '2021 — 2022',
    image: '/api/placeholder/certificate-office.svg',
    description: 'Formação avançada nas principais ferramentas do Microsoft Office, com foco em produtividade, organização de dados, documentos profissionais e apresentações.',
    tags: ['OFFICE', 'PRODUTIVIDADE', 'FERRAMENTAS'],
  },
  {
    index: '07',
    title: 'Informática Avançada',
    issuer: 'Cursos ALFFA',
    date: '2021 — 2022',
    image: '/api/placeholder/certificate-it.svg',
    description: 'Curso de informática avançada envolvendo sistemas operacionais, manutenção, configuração de computadores e uso técnico de ferramentas digitais.',
    tags: ['HARDWARE', 'SISTEMAS', 'SUPORTE'],
  },
]
export type Experience = {
  role: string
  company: string
  date: string
  status: string
  tone: string
  current?: boolean
  items: string[]
  link?: { label: string; href: string }
}

export const experiences: Experience[] = [
  {
    role: 'Estagiário de Desenvolvimento Backend Java e DevOps', company: 'Defensoria Pública do Distrito Federal (DPDF)', date: 'FEV/2026 — ATUAL', status: 'ATUAL', tone: '#ff3333', current: true,
    items: [
      'Todo o backend do Nebula, feito por mim: fluxos no n8n que recebem os formulários da aplicação desktop em Java (time de 5 pessoas) e cadastram o atendimento por API REST.',
      'Redução do tempo de cadastro de atendimentos de cerca de 30 para até 10 minutos.',
      'Integração do atendimento por WhatsApp (Chatwoot + Typebot) via API e webhooks.',
      'Automações com LLMs (transcrição de áudios e resumos), servidor MCP e protótipo de RAG.',
      'Parte do time que desenvolve o Lume, plataforma de IA jurídica da Defensoria (resumo de processos em fila e integrações com APIs), apresentada na ExpoJud 2026.',
      'Correção de bug no roteamento de atendimentos entre unidades.',
    ],
    link: { label: 'VER A EXPOJUD 2026', href: '#eventos' },
  },
  {
    role: 'Estagiário de TI', company: 'Tribunal Superior do Trabalho (TST)', date: 'JAN — FEV/2026', status: 'TST', tone: '#a855f7',
    items: ['Suporte técnico interno e apoio em infraestrutura de redes.'],
  },
  {
    role: 'Estagiário de Suporte de TI e Desenvolvimento', company: 'B2G', date: 'JAN — JUN/2025', status: 'B2G', tone: '#f59e0b',
    items: ['Robôs em Python e Java que davam lances automáticos em licitações públicas.', 'Suporte a usuários, configuração de sistemas e atendimento remoto via chamados.'],
  },
]
