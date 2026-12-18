import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion'
import type { EventPhoto, LumeScreen, PortfolioEvent } from '../data/events'
import { SectionHeading } from './Layout'
import { CountUp } from './Effects'

const EASE = [0.22, 1, 0.36, 1] as const

/* ─── Foto responsiva ────────────────────────────────────────────────────────
   WebP em duas larguras com JPG de reserva. width/height explícitos reservam o
   espaço antes do download (zero layout shift); o recorte visual vem do CSS. */
function Picture({ photo, sizes, eager = false, className = '' }: { photo: Omit<EventPhoto, 'caption'>; sizes: string; eager?: boolean; className?: string }) {
  return <picture className={className}>
    <source type="image/webp" srcSet={`${photo.base}-800.webp 800w, ${photo.base}-1600.webp 1600w`} sizes={sizes} />
    <img
      src={`${photo.base}-1600.jpg`}
      width={photo.width}
      height={photo.height}
      alt={photo.alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      style={photo.focus ? { objectPosition: photo.focus } : undefined}
    />
  </picture>
}

/* ─── Lightbox ───────────────────────────────────────────────────────────────
   <dialog> nativo com showModal(): o navegador já prende o foco, deixa o resto
   da página inerte e fecha com Esc. Aqui só somamos clique fora e setas. */
function Lightbox({ photos, index, onClose, onMove }: { photos: EventPhoto[]; index: number | null; onClose: () => void; onMove: (step: number) => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  const open = index !== null

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  useEffect(() => {
    if (!open) return
    const key = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') { event.preventDefault(); onMove(1) }
      if (event.key === 'ArrowLeft') { event.preventDefault(); onMove(-1) }
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  }, [open, onMove])

  const photo = index !== null ? photos[index] : null
  return <dialog
    ref={ref}
    className="lightbox"
    aria-label="Fotos da ExpoJud 2026"
    onClose={onClose}
    /* O clique no próprio <dialog> (e não num filho) é o clique no fundo. */
    onClick={(event) => { if (event.target === event.currentTarget) onClose() }}
  >
    {photo && <figure className="lightbox__figure">
      <Picture photo={photo} sizes="(max-width: 900px) 100vw, 60vw" eager />
      <figcaption><span>{String(index! + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}</span>{photo.caption}</figcaption>
    </figure>}
    <button className="lightbox__close" onClick={onClose} aria-label="Fechar foto">✕</button>
    <button className="lightbox__nav lightbox__nav--prev" onClick={() => onMove(-1)} aria-label="Foto anterior">←</button>
    <button className="lightbox__nav lightbox__nav--next" onClick={() => onMove(1)} aria-label="Próxima foto">→</button>
  </dialog>
}

/* ─── Seção ──────────────────────────────────────────────────────────────── */
/* "Red Hat" -> "redhat": nome do arquivo em public/images/logos. */
const logoSlug = (company: string) => company.toLowerCase().replace(/[^a-z0-9]/g, '')

/* Janela do app com abas: troca a tela com um crossfade curto. */
function LumeScreens({ screens }: { screens: LumeScreen[] }) {
  const [active, setActive] = useState(0)
  return <motion.figure className="lume__screens" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-10% 0px" }} transition={{ duration: .6, ease: [.16, 1, .3, 1] }}>
    <div className="lume__window-bar" role="tablist" aria-label="Telas do Lume">
      <span className="lume__dots" aria-hidden="true"><i /><i /><i /></span>
      {screens.map((screen, i) => <button key={screen.label} role="tab" aria-selected={active === i} className={active === i ? 'active' : ''} onClick={() => setActive(i)}>{screen.label}</button>)}
    </div>
    <div className="lume__screen">
      <AnimatePresence initial={false}>
        <motion.div key={screens[active].base} className="lume__screen-layer" initial={{ opacity: 0, scale: 1.01 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: .35, ease: [.23, 1, .32, 1] }}>
          <Picture photo={screens[active]} sizes="(max-width: 900px) 100vw, 1100px" />
        </motion.div>
      </AnimatePresence>
    </div>
    <figcaption>Telas reais do Lume. Usuário, nomes e números de processo foram trocados por dados fictícios.</figcaption>
  </motion.figure>
}

export function EventSection({ event, index }: { event: PortfolioEvent; index: string }) {
  const reduce = useReducedMotion()
  const heroRef = useRef<HTMLButtonElement>(null)
  const heroInView = useInView(heroRef, { once: true, margin: '0px 0px -15% 0px' })
  const gallery = [event.hero, ...event.photos]
  const [lightbox, setLightbox] = useState<number | null>(null)
  const move = useCallback((step: number) => setLightbox((current) => current === null ? null : (current + step + gallery.length) % gallery.length), [gallery.length])

  /* Tudo nesta seção entra uma vez só: é conteúdo de leitura, não de enfeite. */
  const enter = (delay: number) => ({
    initial: { opacity: 0, y: reduce ? 0 : 14 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '0px 0px -12% 0px' },
    transition: { duration: .5, ease: EASE, delay },
  })

  return <section id={event.id} className="section shell event">
    <SectionHeading index={index} eyebrow={event.label} title="EVENTOS" />

    <div className="event__bento">
      {/* Foto principal: revela de baixo para cima com clip-path e assenta a escala. */}
      <motion.button
        ref={heroRef}
        type="button"
        className="event__hero"
        onClick={() => setLightbox(0)}
        aria-label={`Ampliar foto: ${event.hero.alt}`}
        data-cursor-text="VER"
        initial={reduce ? { opacity: 0 } : { clipPath: 'inset(100% 0% 0% 0%)' }}
        animate={heroInView ? (reduce ? { opacity: 1 } : { clipPath: 'inset(0% 0% 0% 0%)' }) : undefined}
        transition={{ duration: reduce ? .2 : .7, ease: EASE }}
      >
        <motion.span
          className="event__hero-img"
          initial={{ scale: reduce ? 1 : 1.04 }}
          animate={heroInView ? { scale: 1 } : undefined}
          transition={{ duration: .9, ease: EASE }}
        >
          <Picture photo={event.hero} sizes="(max-width: 900px) 100vw, 40vw" />
        </motion.span>
        <span className="event__hero-tag">{event.hero.caption}</span>
      </motion.button>

      <div className="event__copy">
        <motion.h3 {...enter(.1)}>{event.title}</motion.h3>
        <motion.p className="event__subtitle" {...enter(.16)}>{event.subtitle}</motion.p>
        {event.paragraphs.map((paragraph, i) => <motion.p className="event__text" key={i} {...enter(.22 + i * .06)}>{paragraph}</motion.p>)}
        <motion.dl className="metrics metrics--event" {...enter(.4)}>
          {event.stats.map((stat) => <div key={stat.label}>
            <dt>{stat.label}</dt>
            <dd>{stat.count !== undefined ? <>{stat.prefix}<CountUp to={stat.count} />{stat.suffix}</> : stat.value}</dd>
          </div>)}
        </motion.dl>
      </div>
    </div>

    {/* Fotos menores: grade no desktop, carrossel com scroll-snap no celular. */}
    <ul className="event__photos" aria-label="Fotos do evento">
      {event.photos.map((photo, i) => <motion.li key={photo.base} {...enter(.06 * i)}>
        <button type="button" onClick={() => setLightbox(i + 1)} aria-label={`Ampliar foto: ${photo.alt}`} data-cursor-text="VER">
          <span className="event__photo-frame"><Picture photo={photo} sizes="(max-width: 900px) 78vw, 30vw" /></span>
          <span className="event__photo-caption">{photo.caption}</span>
        </button>
      </motion.li>)}
    </ul>

    <motion.article className="lume" {...enter(0)}>
      <header className="lume__head">
        <div className="lume__intro">
          <span className="lume__kicker">PRODUTO APRESENTADO · IA JURÍDICA · DPDF</span>
          <h3>{event.product.name}<i aria-hidden="true">.</i></h3>
          <p>{event.product.description}</p>
          <div className="tags lume__tags">{event.product.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
        </div>
      </header>
      <LumeScreens screens={event.product.screens} />
      <span className="lume__modules-label">MÓDULOS DA PLATAFORMA</span>
      <ul className="lume__modules">
        {event.product.modules.map((module, i) => <motion.li key={module.name} {...enter(.08 + i * .06)}>
          <span className="lume__module-top"><span className="lume__icon" aria-hidden="true">{module.icon}</span><em>MÓDULO {String(i + 1).padStart(2, '0')}</em></span>
          <strong>{module.name}</strong>
          <span>{module.description}</span>
        </motion.li>)}
      </ul>
    </motion.article>

    <div className="event__companies">
      <span className="event__companies-label">O EVENTO REUNIU</span>
      {/* Lista real para leitores de tela; a faixa animada é só visual. */}
      <p className="sr-only">{event.companies.join(', ')} e outras empresas de tecnologia.</p>
      <div className="marquee" aria-hidden="true">
        <div className="marquee__track">
          {/* Duas metades idênticas, cada uma com a lista repetida 3x: a faixa
              anda -50% e recomeça sem emenda, mesmo em tela larga. */}
          {[0, 1].map((copy) => <span className="marquee__group" key={copy}>
            {[0, 1, 2].flatMap((round) => event.companies.map((company) => <span className="company-tile" key={`${round}-${company}`}>
              <img src={`/images/logos/${logoSlug(company)}.svg`} alt="" width={40} height={40} loading="lazy" decoding="async" />
              <small>{company}</small>
            </span>))}
          </span>)}
        </div>
      </div>
    </div>

    <Lightbox photos={gallery} index={lightbox} onClose={() => setLightbox(null)} onMove={move} />
  </section>
}
