import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useMotionValueEvent, useScroll, useSpring, useTransform } from 'framer-motion'
import { GithubIcon, LinkedinIcon } from './Icons'

/* ─── Types ─────────────────────────────────────────────────────────────── */
interface Track { artist: string; title: string; duration: string; src?: string }

/* ─── Tracks ─────────────────────────────────────────────────────────────── */
const tracks: Track[] = [
  { artist: 'POST MALONE, SWAE LEE', title: 'Sunflower', duration: '2:42' },
  { artist: 'KENDRICK LAMAR', title: 'HUMBLE.', duration: '2:57' },
  { artist: 'TYLER, THE CREATOR', title: 'See You Again', duration: '3:57' },
  { artist: 'FRANK OCEAN', title: 'Nights', duration: '5:07' },
  { artist: 'CHILDISH GAMBINO', title: 'Redbone', duration: '5:26' },
]

/* ─── Navegação ────────────────────────────────────────────────────────────
   Uma lista só para o menu do topo, a busca (CTRL K) e o rodapé. */
export const NAV_LINKS: [string, string][] = [
  ['SKILLS', '#skills'], ['PROJETOS', '#projects'], ['EXPERIÊNCIA', '#experience'],
  ['EVENTOS', '#eventos'], ['CERTIFICADOS', '#certificates'], ['CONTATO', '#contact'],
]

/* ─── Theme picker ───────────────────────────────────────────────────────── */
function ThemePicker() {
  const [theme, setTheme] = useState('light')
  const choose = (next: string) => {
    setTheme(next); localStorage.setItem('portfolio-theme', next)
    const dark = next === 'dark' || (next === 'system' && matchMedia('(prefers-color-scheme: dark)').matches)
    document.documentElement.dataset.theme = dark ? 'dark' : 'light'
  }
  useEffect(() => { choose(localStorage.getItem('portfolio-theme') || 'light') }, [])
  const icon = theme === 'dark' ? '☾' : theme === 'light' ? '☼' : '▣'
  const next = theme === 'dark' ? 'light' : theme === 'light' ? 'system' : 'dark'
  return <button className="sound-btn" title={`Tema: ${theme}`} aria-label="Alterar tema" onClick={() => choose(next)}>{icon}</button>
}

/* ─── JC_OS Terminal ───────────────────────────────────────────────────── */
function JcTerminal({ open, close }: { open: boolean; close: () => void }) {
  const [input, setInput] = useState('')
  const [lines, setLines] = useState<{ type: string; text: string }[]>([
    { type: 'sys', text: 'JC_OS Terminal [versão 2.0]' },
    { type: 'sys', text: 'Digite "help" para ver os comandos.' },
  ])
  const endRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => { if (open) { setTimeout(() => inputRef.current?.focus(), 80) } }, [open])
  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [lines])

  const commands: Record<string, () => { type: string; text: string }[]> = {
    help: () => [
      { type: 'output', text: 'Comandos disponíveis:' },
      { type: 'output', text: '  whoami    — quem sou eu' },
      { type: 'output', text: '  skills    — stack técnica' },
      { type: 'output', text: '  projects  — projetos em destaque' },
      { type: 'output', text: '  events    — eventos' },
      { type: 'output', text: '  contact   — contato' },
      { type: 'output', text: '  zoro      — ???' },
      { type: 'output', text: '  clear     — limpar o terminal' },
    ],
    whoami: () => [
      { type: 'output', text: 'juliocso / Júlio César Sousa Oliveira' },
      { type: 'output', text: 'Cargo: Backend Java Developer (júnior / trainee)' },
      { type: 'output', text: 'Formação: Engenharia da Computação, 9º semestre, formatura em jul/2027' },
      { type: 'output', text: 'Local: Brasília, DF' },
      { type: 'output', text: 'Status: disponível para vagas júnior e trainee' },
    ],
    skills: () => [
      { type: 'output', text: 'Backend : Java · Spring Boot · APIs REST · OAuth2' },
      { type: 'output', text: 'Dados   : PostgreSQL · Supabase · Redis' },
      { type: 'output', text: 'Automação: n8n · Webhooks · LLMs · MCP' },
      { type: 'output', text: 'Infra   : Docker · Linux · Nginx · Oracle Cloud' },
    ],
    projects: () => [
      { type: 'output', text: '[01] Clube da Economia — Spring Boot + PostgreSQL, em produção' },
      { type: 'output', text: '[02] Pipeline de coleta com n8n' },
      { type: 'output', text: '[03] Chatbot de atendimento com IA (profissional)' },
    ],
    events: () => [
      { type: 'output', text: 'ExpoJud 2026 — Brasília, 6 a 8 de outubro' },
      { type: 'output', text: 'Apresentei o Lume, plataforma de IA jurídica da DPDF' },
    ],
    contact: () => [
      { type: 'output', text: 'EMAIL  : jc.nizuu@gmail.com' },
      { type: 'output', text: 'GITHUB : github.com/Juli0cso' },
      { type: 'output', text: 'LINKEDIN: linkedin.com/in/juli0cso' },
    ],
    zoro: () => [
      { type: 'ascii', text: '' },
      { type: 'zoro', text: 'RORONOA ZORO:' },
      { type: 'zoro-quote', text: '"When I decided to follow my dream, I had already discarded my life."' },
      { type: 'sys', text: '[sys] initiating system link to Zoro assistant...' },
    ],
    clear: () => [],
  }

  const run = () => {
    const cmd = input.trim().toLowerCase()
    if (!cmd) return
    const newLine = { type: 'cmd', text: `> ${cmd}` }
    if (cmd === 'clear') { setLines([newLine, ...commands.clear()]); setInput(''); return }
    const result = commands[cmd] ? commands[cmd]() : [{ type: 'error', text: `comando não encontrado: ${cmd}. Digite "help".` }]
    setLines(prev => [...prev, newLine, ...result])
    setInput('')
  }

  if (!open) return null
  return <div className="yash-terminal" onClick={(e) => { if (e.target === e.currentTarget) close() }}>
    <div className="yash-terminal__window">
      <div className="yash-terminal__bar">
        <span>JC_OS / TERMINAL</span>
        <div className="yash-terminal__controls">
          <button aria-label="Fechar terminal" onClick={close}>×</button>
        </div>
      </div>
      <div className="yash-terminal__body" onClick={() => inputRef.current?.focus()}>
        {lines.map((line, i) => (
          <div key={i} className={`yash-term-line yash-term-line--${line.type}`}>
            {line.type === 'ascii' ? <span className="yash-zoro-skull">☠</span> : line.text}
          </div>
        ))}
        <div ref={endRef} />
        <div className="yash-term-input-row">
          <span>&gt;</span>
          <input ref={inputRef} value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => { if (e.key === 'Enter') run() }} placeholder="" autoComplete="off" spellCheck={false} />
        </div>
      </div>
    </div>
  </div>
}

/* ─── Command palette (CTRL+K navigation) ───────────────────────────────── */
function CommandPalette({ open, close }: { open: boolean; close: () => void }) {
  const [query, setQuery] = useState('')
  const links = NAV_LINKS.map(([name, href]) => [name, href]).concat([['FORMAÇÃO', '#education']])
  if (!open) return null
  const filtered = links.filter(([name]) => name.includes(query.toUpperCase()))
  return <div className="terminal-overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) close() }}><div className="terminal-panel">
    <div className="terminal-panel__head"><span>JC::COMMAND_CENTER</span><button onClick={close}>ESC</button></div>
    <label><span>›</span><input autoFocus value={query} onChange={(event) => setQuery(event.target.value)} placeholder="DIGITE UM COMANDO..." /></label>
    <div className="terminal-results">{filtered.map(([name, href], index) => <a href={href} onClick={close} key={href}><i>{String(index + 1).padStart(2, '0')}</i><span>{name}</span><b>↵</b></a>)}</div>
    <small>↑↓ NAVIGATE · ENTER SELECT · ESC CLOSE</small>
  </div></div>
}

/* ─── Mini player JCAMP v1.0 ───────────────────────────────────────────── */
function MiniPlayer({ open, close }: { open: boolean; close: () => void }) {
  const [trackIndex, setTrackIndex] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [progress, setProgress] = useState(0)
  const progressRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const track = tracks[trackIndex]

  const prevTrack = () => { setTrackIndex(i => (i - 1 + tracks.length) % tracks.length); setProgress(0) }
  const nextTrack = () => { setTrackIndex(i => (i + 1) % tracks.length); setProgress(0) }
  const togglePlay = () => setPlaying(p => !p)

  useEffect(() => {
    if (playing) {
      progressRef.current = setInterval(() => setProgress(p => p >= 100 ? 0 : p + 0.3), 100)
    } else {
      if (progressRef.current) clearInterval(progressRef.current)
    }
    return () => { if (progressRef.current) clearInterval(progressRef.current) }
  }, [playing, trackIndex])

  if (!open) return null

  // Parse duration to seconds for display
  const [minStr, secStr] = track.duration.split(':')
  const totalSec = parseInt(minStr) * 60 + parseInt(secStr)
  const elapsed = Math.round((progress / 100) * totalSec)
  const elMin = String(Math.floor(elapsed / 60)).padStart(2, '0')
  const elSec = String(elapsed % 60).padStart(2, '0')

  return <div className="mini-player">
    <div className="mini-player__head"><span>♫ JCAMP V1.0</span><button onClick={close}>×</button></div>
    <div className="mini-player__display">
      <small>{track.artist}</small>
      <strong>{track.title}</strong>
      <div className="mini-player__bars">{Array.from({ length: 12 }, (_, i) => <i className={playing ? 'playing' : ''} style={{ animationDelay: `${i * 70}ms` }} key={i} />)}</div>
    </div>
    <div className="mini-player__progress-row">
      <span>{elMin}:{elSec}</span>
      <div className="mini-player__progress-bar"><div style={{ width: `${progress}%` }} /></div>
      <span>{track.duration}</span>
    </div>
    <div className="mini-player__controls">
      <button onClick={prevTrack} aria-label="Previous">⏮</button>
      <button className="mini-player__play" onClick={togglePlay} aria-label={playing ? 'Pause' : 'Play'}>{playing ? 'Ⅱ' : '▶'}</button>
      <button onClick={nextTrack} aria-label="Next">⏭</button>
    </div>
  </div>
}

/* ─── Header ─────────────────────────────────────────────────────────────── */
export function Header() {
  const [cmdPalette, setCmdPalette] = useState(false)
  const [terminal, setTerminal] = useState(false)
  /* framer já corre o listener de scroll numa única fila interna, batida por
     rAF — dispensa o addEventListener('scroll', ...) manual que rodava fora
     de sincronia com o resto das animações da página. */
  const [scrolled, setScrolled] = useState(() => typeof window !== 'undefined' && window.scrollY > 50)
  const [player, setPlayer] = useState(false)
  const { scrollY } = useScroll()
  useMotionValueEvent(scrollY, 'change', (value) => {
    setScrolled((prev) => { const next = value > 50; return prev === next ? prev : next })
  })

  useEffect(() => {
    const key = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); setCmdPalette(true) }
      if (event.key === 'Escape') { setCmdPalette(false); setTerminal(false) }
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  }, [])

  return <><header className={`header ${scrolled ? 'header--scrolled' : ''}`}><div className="header__inner">
    <a className="brand" href="#home"><b>JC</b><span>DEVELOPER PORTFOLIO</span></a>
    <nav className="header__nav" aria-label="Seções">{NAV_LINKS.map(([name, href]) => <a href={href} key={href}>{name}</a>)}</nav>
    <div className="header__tools">
      <button className="sound-btn" onClick={() => setPlayer(!player)} title="Player de música" aria-label="Abrir player de música">♫</button>
      <button className="terminal-trigger" onClick={() => setCmdPalette(true)} aria-label="Abrir busca de seções"><span>⌕</span><i>BUSCAR...</i><kbd>CTRL K</kbd></button>
      <a className="header__resume magnetic glitch-click" href="/curriculo-julio-cesar.pdf" target="_blank" rel="noopener" download="curriculo-julio-cesar.pdf">CURRÍCULO</a>
      <ThemePicker />
      <button className="menu yash-os-btn" aria-label="Abrir terminal JC_OS" onClick={() => setTerminal(true)} title="Terminal JC_OS">⊟</button>
    </div>
  </div></header>
    <CommandPalette open={cmdPalette} close={() => setCmdPalette(false)} />
    <JcTerminal open={terminal} close={() => setTerminal(false)} />
    <MiniPlayer open={player} close={() => setPlayer(false)} />
  </>
}

/* ─── Assistant rail (ASK ZORO) ─────────────────────────────────────────── */
/* Base do Zoro: respostas fixas, escritas a partir dos mesmos fatos do
   currículo. Nada aqui pode afirmar algo que o currículo não sustente. */
const zoroReplies: { keys: string[]; text: string }[] = [
  { keys: ['projeto', 'project'], text: 'Três destaques: o Clube da Economia (API em Java 17 + Spring Boot, PostgreSQL, 37 testes, em produção desde jun/2026), o pipeline de coleta em n8n que alimenta o Clube e um chatbot de atendimento com IA (Chatwoot + Typebot + LLM). Veja a seção de projetos ↑' },
  { keys: ['stack', 'tecnologia', 'skill'], text: 'Backend: Java, Spring Boot, APIs REST, OAuth2, PostgreSQL/Supabase, Redis. Automação e IA: n8n, webhooks, LLMs, MCP. Infra: Docker, Linux, Nginx, Oracle Cloud.' },
  { keys: ['expojud', 'lume', 'evento'], text: 'Em outubro de 2026 o Júlio representou a Defensoria Pública do DF na ExpoJud, em Brasília, e apresentou o Lume nos três dias. O Lume é a plataforma de IA jurídica da Defensoria; a parte dele foi o resumo de processos em fila e as integrações com APIs.' },
  { keys: ['experi', 'estágio', 'estagio', 'dpdf', 'defensoria'], text: 'Hoje estagia na Defensoria Pública do DF (desde fev/2026): fez sozinho todo o backend do Nebula (fluxos n8n integrados por API), que reduziu o cadastro de atendimentos de ~30 para até 10 minutos, e integrações com n8n, WhatsApp e LLMs. Antes: TST (suporte e redes) e B2G (robôs de lance em licitações, em Python e Java).' },
  { keys: ['vaga', 'trabalho', 'work', 'contrat', 'disponível', 'disponivel'], text: 'Sim! Busca vaga júnior ou trainee em backend Java, automação e integrações. Está no 9º semestre de Engenharia da Computação, com formatura em julho de 2027. Aceita presencial em Brasília, híbrido ou remoto.' },
  { keys: ['faculdade', 'formação', 'formacao', 'curso', 'semestre', 'uniceub'], text: 'Engenharia da Computação no UniCEUB, em Brasília. Está no 9º semestre, com formatura prevista para julho de 2027.' },
  { keys: ['contato', 'email', 'e-mail', 'contact'], text: 'E-mail: jc.nizuu@gmail.com · LinkedIn: linkedin.com/in/juli0cso · ou o formulário na seção de contato ↓' },
  { keys: ['zoro', 'quem é você', 'quem e voce'], text: '"Quando decidi seguir meu sonho, já tinha deixado minha vida para trás." Sou o ZORO, o guardião deste portfólio. Pergunte sobre projetos, stack, experiência, ExpoJud ou vagas.' },
]
const zoroQuickReplies = [
  { label: 'Quais são seus projetos?' },
  { label: 'Qual é a sua stack?' },
  { label: 'O que foi a ExpoJud?' },
  { label: 'Está aberto a vagas?' },
]

export function AssistantRail() {
  const [open, setOpen] = useState(false)
  const [atTop, setAtTop] = useState(true)
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState([{ from: 'ai', text: 'Olá! Sou o ZORO, assistente deste portfólio. Pergunte sobre projetos, stack, experiência, ExpoJud ou vagas.' }])
  const messagesRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (messagesRef.current) messagesRef.current.scrollTop = messagesRef.current.scrollHeight
  }, [messages])

  useEffect(() => {
    const update = () => setAtTop(window.scrollY < window.innerHeight * .72)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  const send = (text?: string) => {
    const value = (text ?? input).trim(); if (!value) return
    const normalized = value.toLowerCase()
    const answer = zoroReplies.find((reply) => reply.keys.some((key) => normalized.includes(key)))?.text
      ?? 'Não entendi. Pergunte sobre projetos, stack, experiência, ExpoJud ou vagas.'
    setMessages(curr => [...curr, { from: 'user', text: value }, { from: 'ai', text: answer }])
    setInput('')
  }

  return <aside className={`assistant-rail ${open ? 'assistant-rail--open' : ''}`}>
    {atTop && <button className="assistant-teaser" onClick={() => setOpen(true)}>FALE COM O ZORO <b>→</b></button>}
    <button className="assistant-tab" onClick={() => setOpen(!open)}><span>⚔</span>ASK ZORO</button>
    {open && <div className="assistant-panel">
      <header>
        <div><b>ZORO_SYS</b><small>STATUS::ONLINE</small></div>
        <button onClick={() => setOpen(false)} aria-label="Fechar assistente">×</button>
      </header>
      <div className="assistant-messages" ref={messagesRef}>{messages.map((msg, i) => <p className={msg.from} key={i}>{msg.from === 'ai' && <span className="zoro-prefix">ZORO_SYS&gt; </span>}{msg.text}</p>)}</div>
      <div className="zoro-quick-replies">{zoroQuickReplies.map(qr => <button key={qr.label} onClick={() => send(qr.label)}>{qr.label}</button>)}</div>
      <label><span>›</span><input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => { if (e.key === 'Enter') send() }} placeholder="PERGUNTE ALGO..." /><button onClick={() => send()}>ENVIAR</button></label>
    </div>}
  </aside>
}

/* ─── Scroll rail ────────────────────────────────────────────────────────── */
export function ScrollRail() {
  /* Barra ligada direto ao motion value: a escrita no DOM sai da rAF interna
     do framer, sem passar pelo ciclo de render do React a cada tick de
     scroll. Só o número percentual — que precisa virar texto — usa state, e
     mesmo assim só re-renderiza quando o inteiro arredondado muda. */
  const { scrollYProgress } = useScroll()
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 300, damping: 40, mass: .4 })
  const heightPercent = useTransform(smoothProgress, (value) => `${Math.min(100, Math.max(0, value * 100))}%`)
  const [percent, setPercent] = useState(0)
  useMotionValueEvent(smoothProgress, 'change', (value) => {
    const next = Math.round(Math.min(1, Math.max(0, value)) * 100)
    setPercent((prev) => prev === next ? prev : next)
  })
  return <div className="scroll-rail"><span>SYS.SCROLL</span><div><motion.i style={{ height: heightPercent }} /></div><b>{String(percent).padStart(2, '0')}%</b></div>
}

/* ─── Vocabulário de entrada ─────────────────────────────────────────────────
   Uma curva e uma régua de disparo para o site inteiro, para as seções não
   entrarem cada uma com um tempo diferente.

   REVEAL_SPRING troca a antiga curva de duração fixa (tween) por uma mola
   levemente superamortecida: sem balanço no assentamento — a mesma leitura
   "seca" de antes — mas ao contrário de um tween, uma mola herda a
   velocidade de onde estava se for interrompida. Rolar pra cima e pra baixo
   rápido reiniciava o tween do zero e dava um salto visível; a mola apenas
   muda de direção suavemente, o que é a maior parte do que "não fluido"
   queria dizer aqui.

   REVEAL_ROOT encurta a área de detecção só embaixo: a entrada dispara quando o
   elemento sobe 18% na tela, e a saída só ocorre depois que ele passou inteiro
   pelo topo. Como a saída acontece fora da vista, dá para rearmar a animação
   sem que o rearme apareça — é o que faz o efeito repetir ao subir e descer. */
export const REVEAL_SPRING = { type: 'spring', stiffness: 170, damping: 26, mass: .9 } as const
export const REVEAL_ROOT = '0px 0px -18% 0px'

/* ─── Section heading ────────────────────────────────────────────────────── */
export function SectionHeading({ index, eyebrow, title, description }: { index: string; eyebrow: string; title: string; description?: string }) {
  const ref = useRef(null)
  const inView = useInView(ref, { margin: REVEAL_ROOT })
  return (
    <motion.div
      ref={ref}
      className="section-heading"
      initial={{ opacity: 0, y: 26 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 26 }}
      transition={inView ? REVEAL_SPRING : { duration: 0 }}
    >
      <p><i /><em>// {index}</em> — {eyebrow}</p>
      <h2 className="glitch-hover" data-text={title}>{title}</h2>
      {/* A régua vermelha risca da esquerda logo depois do título assentar:
          gesto mecânico, no lugar de um fade genérico. */}
      <motion.b
        style={{ transformOrigin: 'left center' }}
        initial={{ scaleX: 0 }}
        animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
        transition={inView ? { ...REVEAL_SPRING, delay: .18 } : { duration: 0 }}
      />
      {description && <span>{description}</span>}
    </motion.div>
  )
}

/* ─── Divider ────────────────────────────────────────────────────────────── */
export function Divider() {
  const ref = useRef(null)
  const inView = useInView(ref, { margin: REVEAL_ROOT })
  return (
    <motion.div
      ref={ref}
      className="divider shell"
      initial={{ opacity: 0, scaleX: 0 }}
      animate={inView ? { opacity: 1, scaleX: 1 } : { opacity: 0, scaleX: 0 }}
      transition={inView ? REVEAL_SPRING : { duration: 0 }}
    >
      <i /><b /><i /><span />
    </motion.div>
  )
}

/* ─── Footer ─────────────────────────────────────────────────────────────── */
export function Footer() {
  return <footer className="footer"><div className="shell footer__top"><div className="brand"><b>JC</b><span>DEVELOPER PORTFOLIO</span></div>
    <nav aria-label="Rodapé"><a href="#home">INÍCIO</a>{NAV_LINKS.map(([name, href]) => <a href={href} key={href}>{name}</a>)}</nav>
    <div className="footer__social"><a href="https://github.com/Juli0cso" target="_blank" rel="noreferrer" aria-label="GitHub"><GithubIcon /></a><a href="https://www.linkedin.com/in/juli0cso/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><LinkedinIcon /></a></div>
  </div><div className="shell footer__bottom">© {new Date().getFullYear()} JÚLIO CÉSAR SOUSA OLIVEIRA. TODOS OS DIREITOS RESERVADOS.</div></footer>
}
