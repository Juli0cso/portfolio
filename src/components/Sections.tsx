import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { AnimatePresence, motion, useInView, useScroll, useSpring, useTransform } from 'framer-motion'
import { Document, Page, pdfjs } from 'react-pdf'
import 'react-pdf/dist/Page/AnnotationLayer.css'
import 'react-pdf/dist/Page/TextLayer.css'

pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`
import { certificates, experiences, languages, projects, skills, type Skill, type SkillCategory } from '../data/portfolio'
import type { CodeSnippet } from '../data/clubeSnippets'
import { ArrowIcon, GithubIcon, LinkedinIcon, MailIcon, PhoneIcon } from './Icons'
import { SectionHeading, REVEAL_SPRING, REVEAL_ROOT } from './Layout'
import { CountUp, DecodeText, RotatingText, Tilt } from './Effects'
import { InteractiveCharacter } from './InteractiveCharacter'

/* ─── Scroll reveal wrapper ──────────────────────────────────────────────── */
function Reveal({ children, className = '', delay = 0, direction = 'up', scale = false }: {
  children: ReactNode; className?: string; delay?: number; direction?: 'up' | 'down' | 'left' | 'right'; scale?: boolean
}) {
  const ref = useRef(null)
  const inView = useInView(ref, { margin: REVEAL_ROOT })
  const axis = direction === 'left' || direction === 'right' ? 'x' : 'y'
  const sign = direction === 'down' || direction === 'right' ? -1 : 1

  /* Deslocamento curto e sem blur: o desfoque custa repintura a cada quadro e
     borra as bordas duras que definem o visual. Opacidade e transform bastam,
     e rodam na composição. */
  const hidden = { opacity: 0, [axis]: 24 * sign, ...(scale ? { scale: .985 } : {}) }
  const shown = { opacity: 1, [axis]: 0, ...(scale ? { scale: 1 } : {}) }

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={hidden}
      animate={inView ? shown : hidden}
      /* O rearme é instantâneo porque ocorre fora da tela; só a entrada é animada. */
      transition={inView ? { ...REVEAL_SPRING, delay } : { duration: 0 }}
    >
      {children}
    </motion.div>
  )
}

/* ─── Hero ───────────────────────────────────────────────────────────────── */
export function Hero() {
  const section = useRef<HTMLElement>(null)
  /* Parallax do hero: antes um listener de scroll cru lia getBoundingClientRect()
     a cada evento nativo — leitura de layout síncrona, sem lote por frame — e
     escrevia direto no style. useScroll já entrega o progresso pronto (0 no topo
     da seção, 1 quando ela passa inteira pelo topo da viewport, igual à fórmula
     antiga), e useSpring amortece esse valor: sem a mola, o parallax fica preso
     1:1 ao delta do scroll, que em trackpad/mouse é discreto e passa a
     impressão de "pulado" em vez de fluido. --hero-scale nunca foi lido por
     nenhuma regra CSS — dead code removido junto. */
  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end start'] })
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 300, damping: 40, mass: .4 })
  const [desktop, setDesktop] = useState(() => typeof window !== 'undefined' && window.innerWidth >= 768)
  useEffect(() => {
    const query = window.matchMedia('(min-width: 768px)')
    const update = () => setDesktop(query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])
  const contentY = useTransform(smoothProgress, [0, 1], desktop ? [0, -220] : [0, 0])
  const visualY = useTransform(smoothProgress, [0, 1], desktop ? [0, -100] : [0, 0])
  const decorY = useTransform(smoothProgress, [0, 1], desktop ? [0, 180] : [0, 0])
  const heroOpacity = useTransform(smoothProgress, [0, .75], desktop ? [1, 0] : [1, 1])

  return <section id="home" className="hero shell" ref={section}>
    <div className="hero__decor"><motion.i style={{ rotate: 12, y: decorY }} /><motion.i style={{ rotate: -4, y: decorY }} /></div>
    <motion.div className="hero__content" style={{ y: contentY, opacity: heroOpacity }}>
      <p className="eyebrow hero-enter">// SYSTEM.INIT</p>
      <h1 className="hero-enter"><DecodeText text="JÚLIO CÉSAR" /><span className="hero__surname">SOUSA OLIVEIRA</span></h1>
      <h2 className="hero-enter"><RotatingText words={['BACKEND JAVA DEVELOPER', 'AUTOMAÇÃO & INTEGRAÇÕES', 'DEVOPS JR']} /></h2>
      <p className="hero__summary hero-enter">Estudante do 9º semestre de Engenharia da Computação (formatura em jul/2027), focado em backend Java, Spring Boot, APIs REST, automação com n8n e IA aplicada.</p>
      <div className="status-row hero-enter">
        <span><i><b /></i> STATUS: OPEN_TO_WORK</span>
        <span>JÚNIOR · TRAINEE</span>
      </div>
      <div className="social-row hero-enter">
        <a href="https://github.com/Juli0cso" target="_blank" rel="noreferrer"><GithubIcon /> GITHUB</a>
        <a href="https://www.linkedin.com/in/juli0cso/" target="_blank" rel="noreferrer"><LinkedinIcon /> LINKEDIN</a>
        <a href="mailto:jc.nizuu@gmail.com"><MailIcon /> E-MAIL</a>
      </div>
      <div className="hero__actions hero-enter"><a className="btn btn--dark glitch-click" href="/curriculo-julio-cesar.pdf" target="_blank" rel="noopener" download="curriculo-julio-cesar.pdf">VER CURRÍCULO</a><a className="btn btn--red glitch-click" href="#projects">PROJETOS</a></div>
      <div className="hero__location hero-enter"><span>SYS.LOC: BRASÍLIA, DF</span><span>LAT: 15.8128° S</span><span>LNG: 47.9294° W</span></div>
    </motion.div>
    <motion.div className="hero__visual" style={{ y: visualY }}><InteractiveCharacter /><div className="hero__index">JC&nbsp; /&nbsp; DEV</div></motion.div>
    <a href="#skills" className="scroll-mark">SCROLL <i /></a>
  </section>
}

/* ─── Skills ─────────────────────────────────────────────────────────────── */
export function Skills() {
  const tabs: { key: 'all' | SkillCategory; label: string }[] = [
    { key: 'all', label: 'TODAS' }, { key: 'backend', label: 'BACKEND & DADOS' }, { key: 'automacao', label: 'AUTOMAÇÃO & IA' },
    { key: 'infra', label: 'INFRA & DEVOPS' }, { key: 'frontend', label: 'FRONTEND & DESIGN' }, { key: 'outros', label: 'IOT & HARDWARE' },
  ]
  const [tab, setTab] = useState<'all' | SkillCategory>('all')
  const filtered = useMemo(() => tab === 'all' ? skills : skills.filter((skill) => skill.category === tab), [tab])
  return <section id="skills" className="section shell skills"><SectionHeading index="01" eyebrow="CAPABILITIES" title="SKILLS" description="Os quatro primeiros grupos são o que eu uso em produção. Em IoT & Hardware ficam os projetos da faculdade. Passe o mouse para ver o nível de cada uma." />
    <Reveal className="skill-tabs" delay={.1}>{tabs.map(({ key, label }) => <button className={tab === key ? 'active' : ''} aria-pressed={tab === key} onClick={() => setTab(key)} key={key}>{label}</button>)}</Reveal>
    {/* A key troca junto com o filtro: a grade remonta e os cards entram de novo
        em sequência (fade + leve escala), em vez de pular de posição. */}
    <div className="skill-grid" key={tab}>{filtered.map((skill, index) => <SkillCard skill={skill} index={index} key={skill.name} />)}</div>
    <p className="skill-languages"><span>IDIOMAS</span>{languages.map((language) => <b key={language}>{language}</b>)}</p>
  </section>
}

/* ─── Skill card internals ───────────────────────────────────────────────── */
const skillLabels: Record<string, [string, string, number]> = {
  Java: ['LANGUAGE', 'FOCO PRINCIPAL', 4], 'Spring Boot': ['FRAMEWORK', 'EM PRODUÇÃO', 3], 'APIs REST': ['ARCHITECTURE', 'USO DIÁRIO', 4], OAuth2: ['AUTH', 'EM PRODUÇÃO', 3],
  PostgreSQL: ['DATABASE', 'USO DIÁRIO', 4], Supabase: ['DATABASE', 'EM PRODUÇÃO', 4], Redis: ['CACHING', 'EM PRODUÇÃO', 2], Python: ['LANGUAGE', 'SCRIPTS', 3], 'JUnit / Testes': ['TESTING', 'EM PRODUÇÃO', 3],
  n8n: ['AUTOMATION', 'USO DIÁRIO', 5], Webhooks: ['INTEGRATION', 'USO DIÁRIO', 4], LLMs: ['ARTIFICIAL INTELLIGENCE', 'EM PRODUÇÃO', 4], MCP: ['AI TOOLING', 'EM PRODUÇÃO', 3], RAG: ['AI RETRIEVAL', 'PROTÓTIPO', 2], 'Chatwoot / Typebot': ['CHATBOT', 'EM PRODUÇÃO', 3],
  Docker: ['CONTAINERS', 'USO DIÁRIO', 4], 'Linux / CLI': ['OPERATING SYSTEM', 'USO DIÁRIO', 3], Bash: ['SHELL', 'INTERMEDIÁRIO', 3], Nginx: ['WEB SERVER', 'EM PRODUÇÃO', 3], 'Oracle Cloud': ['CLOUD', 'EM PRODUÇÃO', 3], 'Git / GitHub': ['VCS', 'USO DIÁRIO', 3],
  React: ['LIBRARY', 'EM PRODUÇÃO', 3], JavaScript: ['LANGUAGE', 'USO DIÁRIO', 3], 'HTML / CSS': ['MARKUP', 'INTERMEDIÁRIO', 3],
  'Spring Data JPA': ['PERSISTENCE', 'EM PRODUÇÃO', 3], SQL: ['DATABASE', 'USO DIÁRIO', 3], POO: ['PARADIGM', 'INTERMEDIÁRIO', 3], 'Web Scraping': ['AUTOMATION', 'INTERMEDIÁRIO', 3],
  'IA Generativa': ['ARTIFICIAL INTELLIGENCE', 'USO PRÁTICO', 3], Redes: ['INFRASTRUCTURE', 'BASE', 2], TypeScript: ['LANGUAGE', 'EM PRODUÇÃO', 3], Tailwind: ['STYLING', 'EM PRODUÇÃO', 3], Figma: ['DESIGN', 'FAMILIAR', 2],
  'C / C++': ['LANGUAGE', 'FACULDADE', 2], MongoDB: ['DATABASE', 'ESTUDEI', 1], Firebase: ['CLOUD', 'ESTUDEI', 1], Vercel: ['DEPLOYMENT', 'USO PONTUAL', 2], AWS: ['CLOUD', 'INTERMEDIÁRIO', 3], 'Google Cloud': ['CLOUD', 'ESTUDEI', 1], Azure: ['CLOUD', 'ESTUDEI', 1],
  'C#': ['LANGUAGE', 'FAMILIAR', 2], '.NET': ['FRAMEWORK', 'FAMILIAR', 2], PocketBase: ['DATABASE', 'EM PRODUÇÃO', 3], SOAP: ['INTEGRATION', 'EM PRODUÇÃO', 2],
  'Agentes de IA': ['ARTIFICIAL INTELLIGENCE', 'EM PRODUÇÃO', 3], 'Claude / Codex': ['AI CODING', 'USO DIÁRIO', 4], 'Azure OpenAI': ['LLM API', 'EM PRODUÇÃO', 3], Arduino: ['HARDWARE', 'FACULDADE', 3], 'ESP32 / CAM': ['MICROCONTROLLER', 'FACULDADE', 3], Eletrônica: ['HARDWARE', 'FACULDADE', 2],
}

function SkillCard({ skill, index }: { skill: Skill; index: number }) {
  const [hovered, setHovered] = useState(false)
  const [label, setLabel] = useState(skill.name)
  const wrapper = useRef<HTMLDivElement>(null)
  const timer = useRef<number | null>(null)
  const [category, status, level] = skillLabels[skill.name] ?? ['TECHNOLOGY', 'FAMILIAR', 2]
  const enter = () => {
    setHovered(true); let cursor = 0
    if (timer.current) window.clearInterval(timer.current)
    timer.current = window.setInterval(() => {
      setLabel(skill.name.split('').map((char, position) => position < cursor || char === ' ' ? char : 'X01!@#$%^&*><{}[]'[Math.floor(Math.random() * 17)]).join(''))
      cursor += .5
      if (cursor >= skill.name.length) { if (timer.current) window.clearInterval(timer.current); setLabel(skill.name) }
    }, 25)
  }
  const leave = () => {
    setHovered(false); setLabel(skill.name)
    if (timer.current) window.clearInterval(timer.current)
    if (wrapper.current) wrapper.current.style.transform = 'translate3d(0,0,0)'
  }
  const move = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!wrapper.current || window.matchMedia('(pointer:coarse)').matches) return
    const box = wrapper.current.getBoundingClientRect(), x = (event.clientX - box.left - box.width / 2) * .18, y = (event.clientY - box.top - box.height / 2) * .18
    wrapper.current.style.transform = `translate3d(${x}px,${y}px,0)`
  }
  useEffect(() => () => { if (timer.current) window.clearInterval(timer.current) }, [])
  return <div ref={wrapper} className="skill-magnetic" style={{ '--delay': `${Math.min(index, 14) * 32}ms`, '--tone': skill.tone } as React.CSSProperties} onMouseMove={move} onMouseEnter={enter} onMouseLeave={leave} onFocus={enter} onBlur={leave}>
    <article className={`skill-card ${hovered ? 'is-hovered' : ''}`} tabIndex={0}><span>{skill.icon.startsWith('devicon-') ? <i className={skill.icon} /> : skill.icon}</span><b>{label.split('').map((char, position) => <i className={char !== skill.name[position] ? 'scrambled' : ''} key={position}>{char}</i>)}</b></article>
    {hovered && <div className="skill-tooltip"><div><small><span>{category}</span><b>{status}</b></small><strong>{skill.name}</strong><div className="level"><em>LVL</em><span>{Array.from({ length: 5 }, (_, position) => <i className={position < level ? 'active' : ''} style={{ animationDelay: `${position * 100}ms` }} key={position} />)}</span></div></div><i className="skill-tooltip__arrow" /></div>}
  </div>
}

/* ─── Projects ───────────────────────────────────────────────────────────── */
/* A prévia embute sempre o viewport de desktop, inclusive no celular: como
   miniatura, o que interessa é a forma da página inteira, e o layout mobile
   dentro de uma caixa pequena mostra só o topo, cortado. Quem abrir em tela
   cheia recebe o layout mobile, porque lá o iframe usa a largura real do
   aparelho e o site decide sozinho. */
const EMBED_DESKTOP = { width: 1440, height: 800 }

/* O único impedimento real é mixed content: um iframe http:// dentro de uma
   página https:// é bloqueado pelo navegador, sem contorno do lado do cliente.
   Aí caímos no mockup estático. */
function useCanEmbed(url?: string) {
  const [canEmbed, setCanEmbed] = useState(false)
  useEffect(() => {
    setCanEmbed(!!url && !(window.location.protocol === 'https:' && url.startsWith('http://')))
  }, [url])
  return canEmbed
}

/* A prévia embutida é deliberadamente NÃO interativa: um iframe cross-origin
   engole os eventos de mouse da página-mãe, o que congela o cursor customizado e
   faz a seção perder o mouseleave (despausando o carrossel por baixo do usuário).
   O site continua ao vivo aqui; quem quiser usar abre em tela cheia. */
function LivePreview({ src, title, onOpen }: { src: string; title: string; onOpen: () => void }) {
  const box = useRef<HTMLDivElement>(null)
  const [size, setSize] = useState({ scale: 0 })
  useEffect(() => {
    const node = box.current
    if (!node) return
    /* Escala de cobertura, como `object-fit: cover`: a maior entre as duas razões
       preenche a caixa e recorta a sobra. Derivar a altura da caixa manteria o
       enquadramento certo no desktop, mas no celular mostraria 1440x1335 da
       página a 21% — legível em lugar nenhum. Assim o recorte é sempre o mesmo
       canto superior esquerdo de um viewport de 1440x800. */
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect
      const scale = Math.max(width / EMBED_DESKTOP.width, height / EMBED_DESKTOP.height)
      setSize({ scale })
    })
    observer.observe(node)
    return () => observer.disconnect()
  }, [])
  return <div className="project__embed" ref={box}>
    {size.scale > 0 && <iframe
      src={src} title={title} loading="lazy" referrerPolicy="no-referrer" tabIndex={-1} aria-hidden="true"
      sandbox="allow-scripts allow-same-origin allow-forms"
      /* `transform: scale()` e não `zoom`. O zoom é ambíguo entre motores: no
         Safari do iPhone o documento interno acaba enxergando a largura visual
         (~500px) em vez dos 1440px pedidos, e o site cai no próprio layout
         mobile — exatamente o que a prévia não deve mostrar. O transform nunca
         mexe no tamanho de layout, então o viewport interno é sempre 1440px.

         A caixa de layout continua transbordando o card, que foi o motivo de eu
         ter trocado para zoom antes. Isso deixou de importar: o iframe é
         `pointer-events: none` e a camada de clique fica por cima, então o
         transbordo não rouba mais clique de ninguém. */
      style={{
        width: EMBED_DESKTOP.width,
        height: EMBED_DESKTOP.height,
        transform: `scale(${size.scale})`,
        transformOrigin: '0 0',
      }}
    />}
    <button className="project__embed-open" onClick={onOpen} data-cursor-text="ABRIR" aria-label={`Abrir ${title} em tela cheia`}>
      <span>ABRIR EM TELA CHEIA <b>⤢</b></span>
    </button>
  </div>
}

/* Realce de sintaxe mínimo, sem dependência: quebra a linha em comentário /
   string / anotação / palavra-chave / número e deixa o resto como texto. A ordem
   importa — comentários e strings primeiro, senão uma palavra-chave dentro de
   uma string seria pintada. */
const CODE_RULES: { cls: string; re: RegExp }[] = [
  { cls: 'tk-comment', re: /(\/\/[^\n]*|--[^\n]*|\/\*[\s\S]*?\*\/)/ },
  { cls: 'tk-string', re: /("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')/ },
  { cls: 'tk-annot', re: /(@[A-Za-z_][A-Za-z0-9_]*)/ },
  { cls: 'tk-key', re: /\b(public|private|protected|class|void|return|if|else|for|while|new|throw|final|static|synchronized|instanceof|continue|import|package|try|catch|null|true|false|int|long|double|String|const|let|var|function|of|in|typeof|await|async|CREATE|TABLE|ALTER|INSERT|INTO|VALUES|SELECT|UPDATE|DELETE|TRIGGER|FUNCTION|RETURNS|BEGIN|END|IF|THEN|OR|AND|NOT|EXISTS|POLICY|ENABLE|ROW|LEVEL|SECURITY|LANGUAGE|AFTER|BEFORE|EXECUTE|ON|USING|REFERENCES|PRIMARY|KEY|DEFAULT|CASCADE)\b/ },
  { cls: 'tk-num', re: /\b(\d+(?:\.\d+)?L?)\b/ },
]
const CODE_SPLITTER = new RegExp(CODE_RULES.map((rule) => rule.re.source).join('|'), 'g')

function highlight(line: string) {
  const parts: ReactNode[] = []
  let cursor = 0
  for (const match of line.matchAll(CODE_SPLITTER)) {
    const index = match.slice(1).findIndex((group) => group !== undefined)
    if (index < 0) continue
    if (match.index > cursor) parts.push(line.slice(cursor, match.index))
    parts.push(<span className={CODE_RULES[index].cls} key={match.index}>{match[0]}</span>)
    cursor = match.index + match[0].length
  }
  if (cursor < line.length) parts.push(line.slice(cursor))
  return parts
}

/* Markdown inline: negrito, código e link. O resto do texto passa direto. */
const INLINE_MD = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g

function inlineMarkdown(text: string) {
  return text.split(INLINE_MD).filter(Boolean).map((part, index) => {
    if (part.startsWith('**')) return <strong key={index}>{part.slice(2, -2)}</strong>
    if (part.startsWith('`')) return <code key={index}>{part.slice(1, -1)}</code>
    const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part)
    if (link) return <a href={link[2]} target="_blank" rel="noreferrer noopener" key={index}>{link[1]}</a>
    return part
  })
}

const isTableRow = (line: string) => line.trim().startsWith('|')
const splitRow = (line: string) => line.trim().replace(/^\||\|$/g, '').split('|').map((cell) => cell.trim())
/* A linha separadora do cabeçalho (|---|---|) não vira conteúdo. */
const isTableDivider = (line: string) => /^\|[\s:|-]+\|$/.test(line.trim())

function renderMarkdown(source: string) {
  const lines = source.split('\n')
  const blocks: ReactNode[] = []
  let index = 0

  while (index < lines.length) {
    const line = lines[index]

    if (line.startsWith('```')) {                       // bloco de código
      const body: string[] = []
      index++
      while (index < lines.length && !lines[index].startsWith('```')) body.push(lines[index++])
      index++
      blocks.push(<pre className="md-pre" key={blocks.length}><code>{body.join('\n')}</code></pre>)
      continue
    }

    if (isTableRow(line)) {                             // tabela
      const rows: string[][] = []
      while (index < lines.length && isTableRow(lines[index])) {
        if (!isTableDivider(lines[index])) rows.push(splitRow(lines[index]))
        index++
      }
      const [head, ...body] = rows
      blocks.push(<div className="md-table-wrap" key={blocks.length}><table className="md-table">
        <thead><tr>{head.map((cell, i) => <th key={i}>{inlineMarkdown(cell)}</th>)}</tr></thead>
        <tbody>{body.map((row, i) => <tr key={i}>{row.map((cell, j) => <td key={j}>{inlineMarkdown(cell)}</td>)}</tr>)}</tbody>
      </table></div>)
      continue
    }

    if (line.trim().startsWith('- ')) {                 // lista
      const items: string[] = []
      while (index < lines.length && lines[index].trim().startsWith('- ')) items.push(lines[index++].trim().slice(2))
      blocks.push(<ul className="md-list" key={blocks.length}>{items.map((item, i) => <li key={i}>{inlineMarkdown(item)}</li>)}</ul>)
      continue
    }

    const heading = /^(#{1,3})\s+(.*)$/.exec(line)
    if (heading) {
      const Tag = `h${heading[1].length}` as 'h1' | 'h2' | 'h3'
      blocks.push(<Tag className={`md-h${heading[1].length}`} key={blocks.length}>{inlineMarkdown(heading[2])}</Tag>)
      index++
      continue
    }

    if (/^---+$/.test(line.trim())) { blocks.push(<hr className="md-hr" key={blocks.length} />); index++; continue }

    if (line.trim() === '') { index++; continue }

    const paragraph: string[] = []                      // parágrafo
    while (index < lines.length && lines[index].trim() !== '' && !lines[index].startsWith('```')
           && !isTableRow(lines[index]) && !/^(#{1,3})\s/.test(lines[index])
           && !lines[index].trim().startsWith('- ') && !/^---+$/.test(lines[index].trim())) {
      paragraph.push(lines[index++])
    }
    blocks.push(<p className="md-p" key={blocks.length}>{inlineMarkdown(paragraph.join(' '))}</p>)
  }

  return blocks
}

function CodeViewer({ snippets, title, onClose }: { snippets: CodeSnippet[]; title: string; onClose: () => void }) {
  const [active, setActive] = useState(0)
  const snippet = snippets[active]
  useEffect(() => {
    const key = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose() }
    const previousOverflow = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
    window.addEventListener('keydown', key)
    return () => { window.removeEventListener('keydown', key); document.documentElement.style.overflow = previousOverflow }
  }, [onClose])
  return <motion.div className="code-viewer" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: .2 }} role="dialog" aria-modal="true" aria-label={`Código de ${title}`}>
    <div className="code-viewer__bar">
      <span><i />{title} · CÓDIGO</span>
      <button onClick={onClose} aria-label="Fechar visualizador de código">FECHAR <b>✕</b></button>
    </div>
    <div className="code-viewer__tabs" role="tablist">
      {snippets.map((item, index) => <button key={item.label} role="tab" aria-selected={index === active} className={index === active ? 'active' : ''} onClick={() => setActive(index)}>{item.label}</button>)}
    </div>
    <div className="code-viewer__body">
      <div className="code-viewer__meta">
        <span className="code-viewer__path">{snippet.file}</span>
        <p>{snippet.note}</p>
      </div>
      {snippet.lang === 'image'
        ? <div className="code-viewer__figure"><img src={snippet.code} alt={snippet.note} /></div>
        : snippet.lang === 'md'
        ? <div className="code-viewer__doc">{renderMarkdown(snippet.code)}</div>
        : <pre className="code-viewer__code"><code>{snippet.code.split('\n').map((line, index) => <span className="code-line" key={index}><i>{String(index + 1).padStart(2, '0')}</i><em>{highlight(line)}</em></span>)}</code></pre>}
    </div>
    <p className="code-viewer__foot">Trechos do repositório privado, revisados manualmente. Configurações sensíveis são injetadas por variável de ambiente e não aparecem no código.</p>
  </motion.div>
}

function FullscreenPreview({ src, title, onClose }: { src: string; title: string; onClose: () => void }) {
  useEffect(() => {
    const key = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose() }
    const previousOverflow = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
    window.addEventListener('keydown', key)
    return () => { window.removeEventListener('keydown', key); document.documentElement.style.overflow = previousOverflow }
  }, [onClose])
  return <motion.div className="project-fullscreen" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: .25 }} role="dialog" aria-modal="true" aria-label={title}>
    <div className="project-fullscreen__bar">
      <span><i />{title}</span>
      <button onClick={onClose} aria-label="Fechar prévia em tela cheia">FECHAR <b>✕</b></button>
    </div>
    <iframe src={src} title={`${title} em tela cheia`} sandbox="allow-scripts allow-same-origin allow-forms allow-popups" referrerPolicy="no-referrer" />
  </motion.div>
}

export function Projects() {
  const [active, setActive] = useState(0)
  const [direction, setDirection] = useState(1)
  const [paused, setPaused] = useState(false)
  const [fullscreen, setFullscreen] = useState(false)
  const [showCode, setShowCode] = useState(false)
  /* Uma vez que a pessoa escolhe um projeto, o autoplay para de vez: continuar
     girando trocaria o card por baixo de quem está lendo ou clicando. */
  const [engaged, setEngaged] = useState(false)
  const project = projects[active]
  const canEmbed = useCanEmbed(project.link)
  const move = (step: number) => { setDirection(step); setActive((current) => (current + step + projects.length) % projects.length) }
  const pick = (step: number) => { setEngaged(true); move(step) }
  /* O relógio só corre com a seção à vista. Antes ele começava no carregamento
     da página, então quem levasse alguns segundos rolando até aqui já chegava
     com o carrossel adiantado — nunca no primeiro projeto. */
  const section = useRef<HTMLElement>(null)
  const sectionInView = useInView(section, { margin: '-25% 0px' })
  useEffect(() => { if (paused || fullscreen || engaged || !sectionInView) return; const timer = window.setInterval(() => move(1), 35000); return () => window.clearInterval(timer) }, [paused, active, fullscreen, engaged, sectionInView])
  return <section ref={section} id="projects" className="section shell" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}><SectionHeading index="02" eyebrow="PORTFOLIO" title="PROJETOS EM DESTAQUE" description="Sistemas que eu construí ou dos quais fiz parte, de backend a automação e IA." />
    <Reveal className="project-tilt" delay={.1} scale>
      <Tilt className="" max={2}><article className={`project project--${direction > 0 ? 'next' : 'prev'}`} key={project.title}>
      <div className="project__head"><div><h3>{project.title}</h3><div className="tags">{project.tags.filter((tag) => tag !== project.badge).map((tag) => <span key={tag}>{tag}</span>)}</div></div><div className="project__meta">{project.link && <span className="project__badge"><i />LIVE</span>}{project.badge && <span className="project__badge project__badge--static">{project.badge}</span>}<span className="project__number">PROJECT::{project.index}</span></div></div>
      {project.metrics && <dl className="metrics">{project.metrics.map((metric) => <div key={metric.label}><dt>{metric.label}</dt><dd>{metric.count !== undefined ? <CountUp to={metric.count} /> : metric.value}</dd></div>)}</dl>}
      <div className="project__body"><div className={`project__image ${project.link && canEmbed ? 'project__image--live' : ''}`} data-cursor-text={project.link && canEmbed ? '' : 'EXPLORE'}>{project.link && canEmbed
        ? <LivePreview src={project.link} title={project.title} onOpen={() => setFullscreen(true)} />
        : project.gallery?.length ? <ProjectGallery images={project.gallery} key={project.title} /> : <img src={project.image} alt={`Prévia do projeto ${project.title}`} loading="lazy" decoding="async" />}</div><div className="project__copy"><p>{project.description}</p><h4>SYSTEM HIGHLIGHTS</h4><ul>{project.highlights.map((item) => <li key={item}><b>#</b>{item}</li>)}</ul>
        {/* Sem site ao vivo, o código passa a ser a ação principal do card. */}
        {project.link && <a className="project__visit" href={project.link} target="_blank" rel="noopener noreferrer" data-cursor-text="ABRIR">
          <i aria-hidden="true" /><span>ACESSAR O SITE NO AR</span><small>{project.link.replace(/^https?:\/\//, '').replace(/\/$/, '')}</small><b aria-hidden="true">↗</b>
        </a>}
        {(project.link || project.codeSnippets?.length || project.extraLinks?.length) && <div className="project__live">
          {project.link && <button className="project__live-cta" onClick={() => setFullscreen(true)} data-cursor-text="FULL">{project.linkLabel ?? 'TELA CHEIA'} <b>⤢</b></button>}
          {project.codeSnippets?.length ? <button className={project.link ? 'project__live-alt' : 'project__live-cta'} onClick={() => setShowCode(true)} data-cursor-text="CODE">{project.link ? 'CÓDIGO' : 'VER CÓDIGO'} <b>{'{ }'}</b></button> : null}
          {project.extraLinks?.map((extra) => extra.href.startsWith('#')
            ? <a className="project__live-alt" href={extra.href} key={extra.href}>{extra.label}</a>
            : <a className="project__live-alt" href={extra.href} target="_blank" rel="noreferrer noopener" key={extra.href}>{extra.label}</a>)}
        </div>}
      </div></div>
      <div className="project__controls"><span>{String(active + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}</span><div><button aria-label="Projeto anterior" onClick={() => pick(-1)}>←</button><button aria-label="Próximo projeto" onClick={() => pick(1)}>→</button></div></div>
    </article></Tilt>
    </Reveal><div className="project-dots">{projects.map((item, index) => <button aria-label={`Abrir ${item.title}`} className={active === index ? 'active' : ''} onClick={() => { setEngaged(true); setDirection(index > active ? 1 : -1); setActive(index) }} key={item.title} />)}</div>
    {fullscreen && project.link && <FullscreenPreview src={project.link} title={project.title} onClose={() => setFullscreen(false)} />}
    {showCode && project.codeSnippets?.length ? <CodeViewer snippets={project.codeSnippets} title={project.title} onClose={() => setShowCode(false)} /> : null}
  </section>
}

/* Galeria do card de projeto: setas e pontinhos, com crossfade curto. */
function ProjectGallery({ images }: { images: { src: string; alt: string }[] }) {
  const [index, setIndex] = useState(0)
  const go = (step: number) => setIndex((current) => (current + step + images.length) % images.length)
  return <div className="project-gallery" onKeyDown={(e) => { if (e.key === 'ArrowLeft') go(-1); if (e.key === 'ArrowRight') go(1) }}>
    <AnimatePresence initial={false}>
      <motion.img key={images[index].src} src={images[index].src} alt={images[index].alt} loading="lazy" decoding="async"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: .3 }} />
    </AnimatePresence>
    <button className="project-gallery__arrow project-gallery__arrow--prev" aria-label="Imagem anterior" onClick={() => go(-1)}>←</button>
    <button className="project-gallery__arrow project-gallery__arrow--next" aria-label="Próxima imagem" onClick={() => go(1)}>→</button>
    <div className="project-gallery__dots">{images.map((image, i) => <button key={image.src} aria-label={`Ver imagem ${i + 1}`} className={i === index ? 'active' : ''} onClick={() => setIndex(i)} />)}</div>
  </div>
}

/* ─── Certificates ───────────────────────────────────────────────────────── */
export function Certificates() {
  const [active, setActive] = useState(0)
  const [direction, setDirection] = useState(1)
  const [paused, setPaused] = useState(false)
  const certificate = certificates[active]
  const move = (step: number) => { setDirection(step); setActive((current) => (current + step + certificates.length) % certificates.length) }
  useEffect(() => { if (paused) return; const timer = window.setInterval(() => move(1), 6000); return () => window.clearInterval(timer) }, [paused, active])
  return <section id="certificates" className="section shell certificates" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}><SectionHeading index="05" eyebrow="QUALIFICATIONS" title="CERTIFICADOS" description="Cursos e qualificações que complementam minha formação técnica e experiência profissional." />
    <Reveal delay={.1} scale><article className={`certificate-card certificate-card--${direction > 0 ? 'next' : 'prev'}`} key={certificate.title}>
      <div className="certificate-card__image" data-cursor-text="VIEW">
        {certificate.image.endsWith('.pdf') ? (
          <Document file={certificate.image} loading={<div style={{ padding: '2rem', color: '#888' }}>Carregando certificado...</div>}>
            <Page pageNumber={1} renderTextLayer={false} renderAnnotationLayer={false} width={800} />
          </Document>
        ) : (
          <img src={certificate.image} alt={`Certificado ${certificate.title}`} loading="lazy" decoding="async" />
        )}
        <span>CERT::{certificate.index}</span>
      </div>
      {/* Todos os textos ficam empilhados na mesma célula e só o ativo aparece: a coluna assume a altura do mais longo e o card não muda de tamanho ao trocar. */}
      <div className="certificate-card__stack">{certificates.map((item) => <div className="certificate-card__copy" aria-hidden={item !== certificate} key={item.title}><div className="certificate-card__meta"><span>// {item.date}</span><b>[ VERIFIED_COURSE ]</b></div><small>{item.issuer}</small><h3>{item.title}</h3><i /><p>{item.description}</p><div className="tags">{item.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>{item.credential && <a className="certificate-card__verify" href={item.credential} target="_blank" rel="noreferrer">VERIFICAR CREDENCIAL ↗</a>}</div>)}</div>
      <span className="certificate-card__corner certificate-card__corner--tl" /><span className="certificate-card__corner certificate-card__corner--br" />
    </article></Reveal>
    <div className="certificate-controls"><div>{certificates.map((item, index) => <button className={active === index ? 'active' : ''} aria-label={`Abrir certificado ${item.title}`} onClick={() => { setDirection(index > active ? 1 : -1); setActive(index) }} key={item.title} />)}</div><span>{String(active + 1).padStart(2, '00')} / {String(certificates.length).padStart(2, '00')}</span><div><button aria-label="Certificado anterior" onClick={() => move(-1)}>←</button><button aria-label="Próximo certificado" onClick={() => move(1)}>→</button></div></div>
    <small className="certificate-stream">CERT_STREAM_CONNECTED // {certificates.length}_ENTRIES_LOADED</small>
  </section>
}

export function Experience() {
  const pin = useRef<HTMLDivElement>(null)
  const viewport = useRef<HTMLDivElement>(null)
  const list = useRef<HTMLDivElement>(null)
  /* Quanto a lista passa da altura da foto. Esse excesso vira altura extra da
     seção: enquanto você rola por ele, foto e painel ficam presos na tela e só
     a lista sobe. Em tela estreita (empilhado) não há trava: distance = 0. */
  const [distance, setDistance] = useState(0)

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 901px)')
    const measure = () => {
      if (!viewport.current || !list.current || !desktop.matches) { setDistance(0); return }
      setDistance(Math.max(0, list.current.scrollHeight - viewport.current.clientHeight))
    }
    const observer = new ResizeObserver(measure)
    if (viewport.current) observer.observe(viewport.current)
    if (list.current) observer.observe(list.current)
    desktop.addEventListener('change', measure)
    measure()
    return () => { observer.disconnect(); desktop.removeEventListener('change', measure) }
  }, [])

  const { scrollYProgress } = useScroll({ target: pin, offset: ['start start', 'end end'] })
  /* A mola deixa a rolagem da lista macia, sem o degrau da roda do mouse. */
  const listY = useSpring(useTransform(scrollYProgress, (p) => -p * distance), { stiffness: 140, damping: 28, mass: .4 })
  /* Zoom da foto: começa ampliada e assenta ao longo da trava. */
  const zoom = useSpring(useTransform(scrollYProgress, [0, 1], [1.14, 1.02]), { stiffness: 120, damping: 30 })
  const progress = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])

  return <section id="experience" className="section shell"><SectionHeading index="03" eyebrow="EXPERIENCE" title="EXPERIÊNCIA" description="Estágios em ordem do mais recente, com o que eu entreguei em cada um." />
    <div ref={pin} className="journey-pin" style={{ '--pin-extra': `${distance}px` } as React.CSSProperties}>
      <div className="journey">
        <motion.div className="journey__frame" data-cursor-text="JÚLIO"
          initial={{ clipPath: 'inset(0 0 100% 0)' }} whileInView={{ clipPath: 'inset(0 0 0% 0)' }}
          viewport={{ once: true, margin: '-10% 0px' }} transition={{ duration: 1, ease: [.16, 1, .3, 1] }}>
          <picture>
            <source type="image/webp" srcSet="/images/julio-expojud-560.webp 560w, /images/julio-expojud-960.webp 960w" sizes="(max-width: 560px) 90vw, 420px" />
            <motion.img style={{ scale: zoom }} src="/images/julio-expojud-960.jpg" srcSet="/images/julio-expojud-560.jpg 560w, /images/julio-expojud-960.jpg 960w" sizes="(max-width: 560px) 90vw, 420px" width={960} height={1715} loading="lazy" decoding="async" alt="Júlio César na ExpoJud 2026, de corpo inteiro, com o crachá do evento" />
          </picture>
          <span className="journey__tag journey__tag--top">JC.DEV // BSB</span>
          <span className="journey__tag journey__tag--bottom">EXPOJUD 2026</span>
        </motion.div>
        <div ref={viewport} className={`journey__viewport ${distance > 0 ? 'is-pinned' : ''}`}>
          <motion.div ref={list} className="timeline" style={{ y: distance > 0 ? listY : 0 }}>
            <span className="timeline__beam" aria-hidden="true" />
            {experiences.map((experience, index) => (
              <motion.article key={experience.role} className={`timeline-item ${experience.current ? 'timeline-item--current' : ''}`} style={{ '--tone': experience.tone } as React.CSSProperties}
                initial={{ opacity: 0, filter: 'blur(12px)', x: 60, scale: .98, skewX: 2 }}
                whileInView={{ opacity: 1, filter: 'blur(0px)', x: 0, scale: 1, skewX: 0 }}
                viewport={{ once: true, margin: '-8% 0px' }}
                transition={{ duration: .8, delay: index * .12, ease: [.16, 1, .3, 1] }}>
                <i className="timeline__node" aria-hidden="true"><em /><em /><b /></i>
                <time className="timeline__date">{experience.date}</time>
                <div className="timeline__head"><div><h3>{experience.role}</h3></div><b>{experience.status}</b></div>
                <h4>{experience.company}</h4>
                <ul>{experience.items.map((item) => <li key={item}>{item}</li>)}</ul>
                {experience.link && <a className="timeline__link" href={experience.link.href}>{experience.link.label} <b aria-hidden="true">↓</b></a>}
              </motion.article>
            ))}
          </motion.div>
          {distance > 0 && <span className="journey__progress" aria-hidden="true"><motion.i style={{ height: progress }} /></span>}
        </div>
      </div>
    </div>
  </section>
}

/* ─── Education ──────────────────────────────────────────────────────────── */
export function Education() {
  return <section id="education" className="section shell"><SectionHeading index="06" eyebrow="ACADEMIC_LOG" title="FORMAÇÃO" />
    <Reveal delay={.1} scale>
      <article className="education-card"><div className="education-card__meta"><span>// 2023 — 2027</span><b>STATUS: EM_ANDAMENTO</b></div><h3>ENGENHARIA DA COMPUTAÇÃO</h3><p>UNICEUB — CENTRO UNIVERSITÁRIO DE BRASÍLIA</p><div className="education-card__line"><span>Semestre atual</span><span>9º</span></div><div className="education-card__line"><span>Formatura prevista</span><span>JULHO/2027</span></div></article>
    </Reveal>
  </section>
}

/* ─── Contact ────────────────────────────────────────────────────────────── */
/* O formulário usava action="mailto:" com method="post": o navegador ou abre o
   cliente de e-mail com o corpo embaralhado, ou não faz nada — e quem preencheu
   sai achando que enviou. Aqui o envio é uma requisição de verdade.

   O endereço do serviço vem de VITE_CONTACT_ENDPOINT (Formspree, Web3Forms e
   afins aceitam FormData direto). Sem ele configurado, caímos num mailto bem
   montado, que ao menos abre o e-mail já preenchido em vez de falhar calado. */
const CONTACT_ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined
const CONTACT_EMAIL = 'jc.nizuu@gmail.com'

type SendState = 'idle' | 'sending' | 'sent' | 'error'

function ContactForm() {
  const [state, setState] = useState<SendState>('idle')

  const abrirEmail = (data: FormData) => {
    const assunto = `Contato pelo portfólio — ${data.get('name')}`
    const corpo = `${data.get('message')}\n\n—\n${data.get('name')}\n${data.get('email')}`
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(assunto)}&body=${encodeURIComponent(corpo)}`
  }

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)

    /* Campo isca, invisível para gente e irresistível para robô de spam. O nome
       `_gotcha` é a convenção do Formspree, então ele também filtra do lado
       dele — a checagem aqui vale para qualquer outro serviço. */
    if (data.get('_gotcha')) return

    if (!CONTACT_ENDPOINT) return abrirEmail(data)

    setState('sending')
    try {
      const response = await fetch(CONTACT_ENDPOINT, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: data,
      })
      if (!response.ok) throw new Error(String(response.status))
      form.reset()
      setState('sent')
    } catch {
      setState('error')
    }
  }

  const enviando = state === 'sending'

  return <form className="contact-form" onSubmit={submit} noValidate={false}>
    <h3>ENVIAR MENSAGEM</h3>
    <label><span>[ NOME ]</span><input name="name" required disabled={enviando} /></label>
    <label><span>[ E-MAIL ]</span><input type="email" name="email" required disabled={enviando} /></label>
    <label><span>[ MENSAGEM ]</span><textarea name="message" rows={6} required disabled={enviando} /></label>
    <input className="contact-form__trap" type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" />
    <button type="submit" disabled={enviando}>
      {enviando ? '[ ENVIANDO... ]' : '[ ENVIAR ]'} <ArrowIcon size={14} />
    </button>
    <p className={`contact-form__status is-${state}`} role="status" aria-live="polite">
      {state === 'sent' && 'Mensagem enviada. Respondo assim que puder.'}
      {state === 'error' && <>Não consegui enviar agora. Escreva direto para <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</>}
    </p>
  </form>
}

export function Contact() {
  return <section id="contact" className="section shell"><SectionHeading index="07" eyebrow="GET IN TOUCH" title="CONTATO" />
    <Reveal className="contact-grid" delay={.1}>
      <Reveal className="contact-copy" direction="left" delay={.15}><h3>Vamos conversar</h3><p>Tem uma vaga júnior ou trainee, um projeto ou quer falar sobre backend, automação e IA aplicada? Respondo por e-mail, LinkedIn ou telefone.</p>
        <a href="mailto:jc.nizuu@gmail.com"><i><MailIcon /></i><span><small>E-mail</small>jc.nizuu@gmail.com</span></a>
        <a href="tel:+5561985695532"><i><PhoneIcon /></i><span><small>Telefone</small>+55 (61) 98569-5532</span></a>
        <div className="contact-social"><span>REDES</span><a href="https://github.com/Juli0cso" target="_blank" rel="noreferrer"><GithubIcon /></a><a href="https://www.linkedin.com/in/juli0cso/" target="_blank" rel="noreferrer"><LinkedinIcon /></a></div>
      </Reveal>
      <Reveal direction="right" delay={.25} scale>
        <ContactForm />
      </Reveal>
    </Reveal>
  </section>
}
