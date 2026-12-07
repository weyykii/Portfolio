import { useLayoutEffect, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import { Glass } from 'glisse'
import fr from './content/fr'
import en from './content/en'
import Journey from './Journey'
import './styles.css'
import Stations from './Stations'
import Terminal, { type Language } from './Terminal'
import { LiquidButton, LiquidLink } from './LiquidControl'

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

export default function App() {
  const [language, setLanguage] = useState<Language>('fr')
  const [dark, setDark] = useState(false)
  const copy = language === 'fr' ? fr : en
  useLayoutEffect(() => {
    setLanguage(saved('language') === 'en' ? 'en' : 'fr')
    setDark(saved('theme') === 'dark')
  }, [])
  useLayoutEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light'
    document.documentElement.lang = language
    document.title = copy.meta
    document.querySelector('meta[name=description]')?.setAttribute('content', copy.description)
    document.querySelector('meta[name=theme-color]')?.setAttribute('content', dark ? '#0C0C0C' : '#F4F1EA')
  }, [copy, language, dark])
  const changeLanguage = (next: Language) => {
    remember('language', next)
    setLanguage(next)
  }
  const changeTheme = (nextDark: boolean) => {
    remember('theme', nextDark ? 'dark' : 'light')
    setDark(nextDark)
  }
  return <MotionConfig reducedMotion="user"><Journey title={copy.title.toUpperCase()} dark={dark} count={copy.stations.items.length} preview={{ title: copy.stations.about, bio: copy.stations.bio }}>
    <a className="skip-link" href="#portfolio-content">{copy.skip}</a>
    <svg className="filters" aria-hidden="true"><defs><filter id="glass"><feTurbulence type="fractalNoise" baseFrequency=".025" numOctaves="1" result="noise"/><feDisplacementMap in="SourceGraphic" in2="noise" scale="1.5"/></filter></defs></svg>
    <header className="top enter">
    <Glass className="top-surface" aria-hidden="true" data-glisse-refraction="on"/>
    <a className="brand" href="#home"><i aria-hidden="true"/><strong>{copy.brand}</strong><span>{copy.brandSub}</span></a>
    <nav aria-label={copy.menu}>{copy.nav.map((n,i) => <LiquidLink key={i} href={["#about","#projects","#thesis","#contact"][i]}>{n}</LiquidLink>)}</nav>
    <div className="controls">
      <LiquidButton aria-label={copy.theme[Number(dark)]} icon={<Icon name={dark ? 'sun' : 'moon'}/>} onClick={() => changeTheme(!dark)}/>
      <LiquidButton aria-label={copy.langCode + ' / ' + copy.nextLang + ' · ' + copy.lang} onClick={() => changeLanguage(language === 'fr' ? 'en' : 'fr')}>{copy.langCode}<span aria-hidden="true"> / {copy.nextLang}</span></LiquidButton>
    </div></header>
    <main id="portfolio-content" tabIndex={-1}>
    <section className="hero" id="home" data-stop><div className="meta flex items-center justify-between"><span>{copy.identity}</span><span>{copy.year}</span></div>
    <div className="editorial"><h1 className="enter"><span>{copy.title}</span></h1><p>{copy.tag}</p></div>
    <footer><div className="intro enter"><div className="location"><Icon name="pin"/>{copy.location}</div><p>{copy.actions}</p></div>
    <span className="scroll-hint">{copy.scroll} ↓</span><LiquidLink className="cta enter" href="#contact">{copy.contact}<Icon name="arrow"/></LiquidLink></footer></section>
    <Stations copy={copy} terminal={<Terminal copy={copy} dark={dark} language={language} onTheme={changeTheme} onLanguage={changeLanguage}/>}/>
  </main></Journey></MotionConfig>
}
