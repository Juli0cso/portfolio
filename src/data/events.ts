/* Eventos ficam como dados, fora do JSX: o próximo evento entra aqui sem mexer
   em layout. Só fatos confirmados; ver profile_truth.md. */

export type LumeScreen = Omit<EventPhoto, 'caption'> & { label: string }

export type EventPhoto = {
  /** Nome-base em /public/images/expojud: gera -800.webp, -1600.webp e -1600.jpg. */
  base: string
  width: number
  height: number
  alt: string
  caption: string
  /** Enquadramento quando a foto é recortada (object-position). */
  focus?: string
}

export type EventModule = { name: string; description: string; icon: string }

export type PortfolioEvent = {
  id: string
  label: string
  title: string
  subtitle: string
  paragraphs: string[]
  stats: { value: string; label: string; count?: number; prefix?: string; suffix?: string }[]
  hero: EventPhoto
  photos: EventPhoto[]
  product: { name: string; description: string; tags: string[]; screens: LumeScreen[]; modules: EventModule[] }
  companies: string[]
}

const dir = '/images/expojud'

export const expojud: PortfolioEvent = {
  id: 'eventos',
  label: 'IN THE FIELD',
  title: 'ExpoJud 2026: apresentando o Lume',
  subtitle: 'Brasília · 6 a 8 de outubro · representando a Defensoria Pública do DF',
  paragraphs: [
    'Em outubro participei pela primeira vez da ExpoJud, o maior congresso de tecnologia e inovação do ecossistema de Justiça do país, representando a Defensoria Pública do Distrito Federal.',
    'Durante os três dias, apresentei o Lume, ferramenta de inteligência artificial que desenvolvemos para apoiar o trabalho dos defensores públicos: análise de processos, elaboração de minutas e acompanhamento de audiências de custódia.',
    'Foi a primeira vez que mostrei um sistema em que trabalho para um público desse tamanho, num evento que reuniu gigantes da tecnologia como Microsoft, Lenovo, Oracle, Huawei e Red Hat. Saí de lá com novas referências, conversas com profissionais da área e a certeza de que a tecnologia pode tornar o serviço público melhor.',
  ],
  stats: [
    { value: '10ª', count: 10, suffix: 'ª', label: 'edição' },
    { value: '3', count: 3, label: 'dias de estande' },
    { value: '~120', count: 120, prefix: '~', label: 'expositores' },
    { value: '1', label: 'produto de IA apresentado' },
  ],
  hero: {
    base: `${dir}/expojud-julio-painel`, width: 1449, height: 2576, focus: '22% 58%',
    alt: 'Júlio em frente ao painel da ExpoJud 2026 com crachá de desenvolvedor da DPDF',
    caption: 'No painel da ExpoJud X, CICB, Brasília',
  },
  photos: [
    {
      base: `${dir}/expojud-lume-estande`, width: 1600, height: 2844, focus: '40% 72%',
      alt: 'Notebook no estande da Defensoria com o Lume aberto na tela inicial',
      caption: 'O Lume rodando no estande',
    },
    {
      base: `${dir}/expojud-cracha`, width: 1600, height: 2844, focus: '50% 45%',
      alt: 'Crachá da ExpoJud com a função Desenvolvedor, DPDF',
      caption: 'Credenciado como desenvolvedor da DPDF',
    },
    {
      base: `${dir}/expojud-brindes`, width: 1600, height: 2133, focus: '50% 60%',
      alt: 'Brindes de expositores da ExpoJud sobre uma mesa',
      caption: 'Lembranças dos expositores',
    },
  ],
  product: {
    name: 'Lume',
    description: 'Plataforma web de IA jurídica da Defensoria Pública do DF. Reúne numa só central a criação de minutas, a conversa com a IA sobre cada processo e o apoio às audiências de custódia, com resumos e transcrições feitos em segundo plano.',
    tags: ['IA GENERATIVA', 'LLM', 'APIS REST', 'PLATAFORMA WEB'],
    /* Telas reais com usuário, nomes e números de processo trocados por dados fictícios. */
    screens: [
      { label: 'Início', base: '/images/lume/lume-inicio', width: 1917, height: 913, alt: 'Tela inicial do Lume com os módulos Minuta, Chat Processos e Custódia e a lista de tarefas concluídas' },
      { label: 'Minuta', base: '/images/lume/lume-minuta', width: 1918, height: 909, alt: 'Área de trabalho Minuta do Lume, com a lista de conversas e o botão de nova conversa' },
      { label: 'Custódia', base: '/images/lume/lume-custodia', width: 1917, height: 910, alt: 'Área de trabalho Custódia do Lume, que transcreve automaticamente as oitivas do processo' },
    ],
    modules: [
      { name: 'Minuta', icon: '✎', description: 'Conversa livre com a IA, com documentos de contexto, para gerar minutas com ou sem jurisprudência.' },
      { name: 'Chat Processos', icon: '⌕', description: 'Conversa com a IA no contexto do processo: resumo, partes e movimentações.' },
      { name: 'Custódia', icon: '⚖', description: 'Ao abrir a conversa, o Lume transcreve sozinho as oitivas do processo para preparar a audiência.' },
    ],
  },
  companies: ['Microsoft', 'Lenovo', 'Oracle', 'Huawei', 'Red Hat'],
}
