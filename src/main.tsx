import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { motion, MotionConfig, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import fr from './content/fr'
import en from './content/en'
import './styles.css'

function saved(key: string) {
  try { return localStorage.getItem(key) } catch { return null }
}
function remember(key: string, value: string) {
  try { localStorage.setItem(key, value) } catch { /* Storage is optional. */ }
}

function Icon({ name }: { name: 'moon' | 'sun' | 'arrow' | 'pin' }) {
  const paths = { moon: <path d="M20 14A8.5 8.5 0 0 1 10 4a8.6 8.6 0 1 0 10 10Z"/>, sun: <><circle cx="12" cy="12" r="4"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/></>, arrow: <path d="M5 19 19 5M6 5h13v13"/>, pin: <><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2"/></> }
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">{paths[name]}</svg>
}

function Portrait({ copy }: { copy: typeof fr }) {
  const frame = useRef<HTMLDivElement>(null)
  const dx = useMotionValue(0), dy = useMotionValue(0)
  const x = useSpring(dx, { stiffness: 150, damping: 22 }), y = useSpring(dy, { stiffness: 150, damping: 22 })
  const rotateY = useTransform(x, [-9, 9], [-3, 3]), rotateX = useTransform(y, [-9, 9], [3, -3])
  const reduced = useReducedMotion()
  useEffect(() => {
    if (reduced || !matchMedia('(pointer:fine)').matches) return
    const reset = () => { dx.set(0); dy.set(0) }
    const move = (event: PointerEvent) => {
      const r = frame.current?.getBoundingClientRect()
      if (!r) return
      const ax = event.clientX - r.left - r.width / 2, ay = event.clientY - r.top - r.height / 2
      const distance = Math.hypot(Math.max(0, Math.abs(ax) - r.width / 2), Math.max(0, Math.abs(ay) - r.height / 2))
      const weight = Math.max(0, 1 - distance / 150)
      dx.set(Math.max(-9, Math.min(9, ax * .05)) * weight)
      dy.set(Math.max(-9, Math.min(9, ay * .05)) * weight)
    }
    window.addEventListener('pointermove', move)
    document.addEventListener('pointerleave', reset)
    window.addEventListener('blur', reset)
    return () => { window.removeEventListener('pointermove', move); document.removeEventListener('pointerleave', reset); window.removeEventListener('blur', reset); reset() }
  }, [dx, dy, reduced])
  return <div className="portrait-slot" ref={frame}><motion.figure className="portrait" style={{ x, y, rotateX, rotateY }}>
    <picture><source srcSet="./avatar.webp" type="image/webp"/><img src="./avatar.png" width="1092" height="1092" alt={copy.alt} fetchPriority="high"/></picture>
    <figcaption><span>{copy.figure}</span><span>{copy.caption}</span></figcaption>
  </motion.figure></div>
}

function App() {
  const [language, setLanguage] = useState(saved('language') === 'en' ? 'en' : 'fr')
  const [dark, setDark] = useState(saved('theme') === 'dark')
  const [section, setSection] = useState(0)
  const dialog = useRef<HTMLDialogElement>(null)
  const title = useRef<HTMLHeadingElement>(null)
  const copy = language === 'fr' ? fr : en
  useLayoutEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light'
    document.documentElement.lang = language
    document.title = copy.meta
    document.querySelector('meta[name=description]')?.setAttribute('content', copy.description)
    document.querySelector('meta[name=theme-color]')?.setAttribute('content', dark ? '#0C0C0C' : '#F4F1EA')
    remember('language', language); remember('theme', dark ? 'dark' : 'light')
  }, [copy, language, dark])
  useLayoutEffect(() => {
    const el = title.current!
    const fit = () => {
      const span = el.firstElementChild as HTMLElement
      const width = span.offsetWidth
      if (width) span.style.transform = 'scaleX(' + el.clientWidth / width + ')'
    }
    const observer = new ResizeObserver(fit)
    observer.observe(el); observer.observe(el.firstElementChild!)
    fit()
    return () => observer.disconnect()
  }, [language])
  const open = (i: number) => { setSection(i); dialog.current?.showModal() }
  return <MotionConfig reducedMotion="user"><main className="hero">
    <svg className="filters" aria-hidden="true"><defs><filter id="glass"><feTurbulence type="fractalNoise" baseFrequency=".025" numOctaves="1" result="noise"/><feDisplacementMap in="SourceGraphic" in2="noise" scale="1.5"/></filter></defs></svg>
    <header className="top glass enter"><div className="brand"><i aria-hidden="true"/><strong>{copy.brand}</strong><span>{copy.brandSub}</span></div>
    <nav aria-label={copy.menu}>{copy.nav.map((n,i) => <button key={i} onClick={() => open(i)}>{n}</button>)}</nav>
    <div className="controls"><button aria-label={copy.theme[Number(dark)]} onClick={() => setDark(!dark)}><Icon name={dark ? 'sun' : 'moon'}/></button><button aria-label={copy.lang} onClick={() => setLanguage(language === 'fr' ? 'en' : 'fr')}>{copy.langCode}<span aria-hidden="true"> / {copy.nextLang}</span></button></div></header>
    <div className="editorial"><div className="meta flex items-center justify-between"><span>{copy.identity}</span><span>{copy.year}</span></div>
    <h1 className="enter" ref={title}><span>{copy.title}</span></h1></div>
    <div className="plate enter"><Portrait copy={copy}/></div>
    <footer><div className="intro enter"><div className="location"><Icon name="pin"/>{copy.location}</div><p>{copy.tag}<br/>{copy.actions}</p></div>
    <button className="cta glass enter" onClick={() => open(3)}>{copy.contact}<Icon name="arrow"/></button></footer>
    <dialog ref={dialog} onClick={e => { if (e.target === dialog.current) dialog.current.close() }} aria-labelledby="dialog-title"><div><h2 id="dialog-title">{copy.sections[section]}</h2><p>{copy.notes[section]}</p><button className="glass" onClick={() => dialog.current?.close()}>{copy.close}</button></div></dialog>
  </main></MotionConfig>
}
createRoot(document.getElementById('root')!).render(<App/>)

