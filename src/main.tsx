import { useLayoutEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { MotionConfig } from 'framer-motion'
import fr from './content/fr'
import en from './content/en'
import Journey from './Journey'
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

function App() {
  const [language, setLanguage] = useState(saved('language') === 'en' ? 'en' : 'fr')
  const [dark, setDark] = useState(saved('theme') === 'dark')
  const [section, setSection] = useState(0)
  const dialog = useRef<HTMLDialogElement>(null)
  const copy = language === 'fr' ? fr : en
  useLayoutEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light'
    document.documentElement.lang = language
    document.title = copy.meta
    document.querySelector('meta[name=description]')?.setAttribute('content', copy.description)
    document.querySelector('meta[name=theme-color]')?.setAttribute('content', dark ? '#0C0C0C' : '#F4F1EA')
    remember('language', language); remember('theme', dark ? 'dark' : 'light')
  }, [copy, language, dark])
  const open = (i: number) => { setSection(i); dialog.current?.showModal() }
  return <MotionConfig reducedMotion="user"><Journey title={copy.title.toUpperCase()} dark={dark}><main className="hero">
    <svg className="filters" aria-hidden="true"><defs><filter id="glass"><feTurbulence type="fractalNoise" baseFrequency=".025" numOctaves="1" result="noise"/><feDisplacementMap in="SourceGraphic" in2="noise" scale="1.5"/></filter></defs></svg>
    <header className="top glass enter"><div className="brand"><i aria-hidden="true"/><strong>{copy.brand}</strong><span>{copy.brandSub}</span></div>
    <nav aria-label={copy.menu}>{copy.nav.map((n,i) => <button key={i} onClick={() => open(i)}>{n}</button>)}</nav>
    <div className="controls"><button aria-label={copy.theme[Number(dark)]} onClick={() => setDark(!dark)}><Icon name={dark ? 'sun' : 'moon'}/></button><button aria-label={copy.lang} onClick={() => setLanguage(language === 'fr' ? 'en' : 'fr')}>{copy.langCode}<span aria-hidden="true"> / {copy.nextLang}</span></button></div></header>
    <div className="meta flex items-center justify-between"><span>{copy.identity}</span><span>{copy.year}</span></div>
    <div className="editorial"><h1 className="enter"><span>{copy.title}</span></h1><p>{copy.tag}</p></div>
    <footer><div className="intro enter"><div className="location"><Icon name="pin"/>{copy.location}</div><p>{copy.actions}</p></div>
    <span className="scroll-hint">{copy.scroll} ↓</span><button className="cta glass enter" onClick={() => open(3)}>{copy.contact}<Icon name="arrow"/></button></footer>
    <dialog ref={dialog} onClick={e => { if (e.target === dialog.current) dialog.current.close() }} aria-labelledby="dialog-title"><div><h2 id="dialog-title">{copy.sections[section]}</h2><p>{copy.notes[section]}</p><button className="glass" onClick={() => dialog.current?.close()}>{copy.close}</button></div></dialog>
  </main></Journey></MotionConfig>
}
createRoot(document.getElementById('root')!).render(<App/>)



