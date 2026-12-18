import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { AnimatePresence, animate, motion, useInView, useReducedMotion } from 'framer-motion'

const glyphs = '01!@#$%^&*><{}[]ABCDEFGHIJKLMNOPQRSTUVWXYZ'

export function DecodeText({ text, className = '' }: { text: string; className?: string }) {
  const [value, setValue] = useState(text)
  const running = useRef(false)

  const decode = () => {
    if (running.current) return
    running.current = true
    let cursor = 0
    const timer = window.setInterval(() => {
      setValue(text.split('').map((char, index) => {
        if (char === ' ') return ' '
        return index < cursor ? char : glyphs[Math.floor(Math.random() * glyphs.length)]
      }).join(''))
      cursor += .55
      if (cursor >= text.length + 1) {
        window.clearInterval(timer)
        setValue(text)
        running.current = false
      }
    }, 35)
  }

  useEffect(() => { const timer = window.setTimeout(decode, 250); return () => window.clearTimeout(timer) }, [text])

  return <span className={`decode-text glitch-hover ${className}`} data-text={text} onMouseEnter={decode}>
    {value.split('').map((char, index) => <span key={index} className={char !== text[index] && char !== ' ' ? 'decode-char' : ''}>{char}</span>)}
  </span>
}

/* Título rotativo: troca a palavra inteira com um fade + deslize curto, em vez
   de "digitar" letra a letra. O texto fica legível o tempo todo e o recrutador
   não precisa esperar a máquina de escrever terminar para ler o cargo. */
export function RotatingText({ words, interval = 2800 }: { words: string[]; interval?: number }) {
  const [index, setIndex] = useState(0)
  useEffect(() => {
    const timer = window.setInterval(() => setIndex((current) => (current + 1) % words.length), interval)
    return () => window.clearInterval(timer)
  }, [words.length, interval])
  return <span className="rotating-text" aria-live="off">
    {/* Leitor de tela e buscador recebem a lista completa de uma vez. */}
    <span className="sr-only">{words.join(' · ')}</span>
    <AnimatePresence mode="wait" initial={false}>
      <motion.span
        key={words[index]}
        aria-hidden="true"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: .28, ease: [0.22, 1, 0.36, 1] }}
      >{words[index]}</motion.span>
    </AnimatePresence>
  </span>
}

/* Número que conta de 0 até o valor na primeira vez que entra na tela. Escreve
   direto no nó (sem re-render a cada quadro) e, com movimento reduzido, já
   nasce no valor final. */
export function CountUp({ to, duration = .8, className = '' }: { to: number; duration?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' })
  const reduce = useReducedMotion()
  useEffect(() => {
    const node = ref.current
    if (!node || !inView) return
    if (reduce) { node.textContent = String(to); return }
    const controls = animate(0, to, { duration, ease: [0.22, 1, 0.36, 1], onUpdate: (value) => { node.textContent = String(Math.round(value)) } })
    return () => controls.stop()
  }, [inView, reduce, to, duration])
  /* O valor final é o que vai no HTML pré-renderizado (ver vite.config.ts); aqui
     no cliente a contagem parte do zero. */
  return <span ref={ref} className={className}>{reduce ? to : 0}</span>
}

export function Tilt({ children, className = '', max = 8 }: { children: ReactNode; className?: string; max?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const frame = useRef(0)
  const move = (event: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia('(pointer: coarse)').matches) return
    const { clientX, clientY } = event
    cancelAnimationFrame(frame.current)
    frame.current = requestAnimationFrame(() => {
      const node = ref.current
      if (!node) return
      const box = node.getBoundingClientRect()
      const x = (clientX - box.left) / box.width - .5
      const y = (clientY - box.top) / box.height - .5
      node.style.setProperty('--tilt-x', `${-y * max}deg`)
      node.style.setProperty('--tilt-y', `${x * max}deg`)
      node.style.setProperty('--shine-x', `${(x + .5) * 100}%`)
      node.style.setProperty('--shine-y', `${(y + .5) * 100}%`)
    })
  }
  const reset = () => {
    cancelAnimationFrame(frame.current)
    ref.current?.style.setProperty('--tilt-x', '0deg')
    ref.current?.style.setProperty('--tilt-y', '0deg')
  }
  return <div ref={ref} className={`tilt-card ${className}`} onMouseMove={move} onMouseLeave={reset}><div className="tilt-shine" />{children}</div>
}

export function InteractionSound() {
  useEffect(() => {
    let context: AudioContext | null = null
    const click = (event: MouseEvent) => {
      if (!(event.target as HTMLElement).closest('a,button,.cursor-pointer') || localStorage.getItem('portfolio-sound') === 'off') return
      context ??= new AudioContext()
      const oscillator = context.createOscillator(), gain = context.createGain(), now = context.currentTime
      oscillator.type = 'triangle'; oscillator.frequency.setValueAtTime(800, now); oscillator.frequency.exponentialRampToValueAtTime(600, now + .05)
      gain.gain.setValueAtTime(.001, now); gain.gain.linearRampToValueAtTime(.06, now + .005); gain.gain.exponentialRampToValueAtTime(.001, now + .05)
      oscillator.connect(gain); gain.connect(context.destination); oscillator.start(now); oscillator.stop(now + .06)
    }
    window.addEventListener('click', click)
    return () => { window.removeEventListener('click', click); context?.close() }
  }, [])
  return null
}

export const cssVars = (values: Record<string, string>): CSSProperties => values as CSSProperties
