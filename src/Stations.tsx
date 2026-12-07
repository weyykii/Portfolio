import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { animate, useInView, useReducedMotion } from 'framer-motion'
import type fr from './content/fr'
import { LiquidButton, LiquidLink } from './LiquidControl'
import './stations.css'

type Copy = typeof fr
function Count({ value, label }: { value: number; label: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const visible = useInView(ref, { once: true })
  const reduced = useReducedMotion()
  useEffect(() => {
    if (!visible || reduced || !ref.current?.closest('.travelling')) return
    const run = animate(0, value, { duration: .8, onUpdate: n => { if (ref.current) ref.current.textContent = String(Math.round(n)) } })
    return () => run.stop()
  }, [value, visible, reduced])
  return <span><b ref={ref}>{value}</b> {label}</span>
}
function Intro({ text, tech }: { text: string; tech: string[] }) {
  const ref = useRef<HTMLDivElement>(null)
  const visible = useInView(ref, { margin: '160px' })
  const reduced = useReducedMotion()
  const animateText = visible && !reduced
  useEffect(() => {
    if (!animateText) return
    const el = ref.current!
    let frame = 0
    const update = () => {
      frame = 0
      const top = el.getBoundingClientRect().top
      const ratio = Math.max(0, Math.min(1, (innerHeight * .96 - top) / (innerHeight * .24)))
      el.style.setProperty('--chars', String(ratio * (text.length + 4)))
      el.style.setProperty('--shift', Math.max(-180, Math.min(180, top * .22)) + 'px')
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update) }
    update(); window.addEventListener('scroll', schedule, { passive: true }); window.addEventListener('resize', schedule)
    return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', schedule); window.removeEventListener('resize', schedule) }
  }, [text, animateText])
  let index = 0
  return <div ref={ref}><p className="bio">{animateText ? <>
    <span className="sr-only">{text}</span><span aria-hidden="true">{text.split(' ').map((word,i) => <span key={i}><span className="word">{Array.from(word).map(c => <span key={index} style={{'--i':index++} as CSSProperties}>{c}</span>)}</span>{' '}</span>)}</span>
    </> : text}</p>
    <span className="sr-only">{tech.join(', ')}</span>
    <div className="ticker" aria-hidden="true">{[tech,[...tech].reverse()].map((row,i) => <div key={i}>{[...row,...row].map((t,j) => <span key={j}>{t}</span>)}</div>)}</div></div>
}
export default function Stations({ copy, terminal }: { copy: Copy; terminal: ReactNode }) {
  const s = copy.stations
  const dialog = useRef<HTMLDialogElement>(null)
  const [selected, select] = useState(0)
  const project = s.items[selected]
  const open = (i: number) => { select(i); dialog.current?.showModal() }
  return <div className="stations">
    <section className="station" id="about" aria-labelledby="about-title" data-stop><div className="station-copy"><h2 id="about-title">{s.about}</h2><Intro text={s.bio} tech={s.tech}/></div></section>
    <section className="station" id="path" aria-labelledby="path-title" data-stop><div className="station-copy"><h2 id="path-title">{s.path}</h2>
      <div className="counts"><Count value={s.items.length} label={s.count[0]}/><Count value={1} label={s.count[1]}/></div>
      <ol className="timeline">{s.steps.map(([date,title,body]) => <li key={date}><small>{date}</small><h3>{title}</h3><p>{body}</p></li>)}</ol>
      <LiquidLink className="station-action" href="./cv.pdf" download>{s.cv} ↓</LiquidLink> <small>{s.document}</small></div></section>
    <section id="projects" aria-label={s.projects}>{s.items.map((item,i) => <article data-stop className="station project" key={i}>
      <div className="station-copy"><div className="project-index"><span>{s.projects}</span><strong>{String(i+1).padStart(2,'0')}</strong><span>/ {String(s.items.length).padStart(2,'0')}</span></div>
      <small>{item.category}</small><h2>{item.title}</h2><p>{item.description}</p><p className="tools">{item.tools.join(' · ') || s.pendingTools}</p>
      <LiquidButton className="station-action" onClick={()=>open(i)}>{s.open} ↗</LiquidButton></div>
      <LiquidButton className="rack-preview" data-glisse-refraction="off" onClick={()=>open(i)} aria-label={s.capture + ' · ' + s.open + ' · ' + item.title}><span className="rack-caption">{s.capture} ↗</span></LiquidButton>
    </article>)}</section>
    <section className="station" id="thesis" aria-labelledby="thesis-title" data-stop><div className="station-copy"><h2 id="thesis-title">{s.thesis}</h2><p>{s.summary}</p>
      <LiquidLink className="station-action" href="./memoire.pdf" download>{s.download} ↓</LiquidLink> <small>{s.document}</small></div></section>
    {terminal}
    <section className="station" id="contact" aria-labelledby="contact-title" data-stop><div className="station-copy"><h2 id="contact-title">{s.contact}</h2><p>{s.invitation}</p>
      <div className="contact-links">{s.channels.map((name,i)=><LiquidLink key={i} href={s.links[i]}>{name}<span aria-hidden="true">↗</span></LiquidLink>)}</div><small>{s.contactNote}</small></div></section>
    <dialog ref={dialog} className="project-dialog" data-lenis-prevent aria-labelledby="detail-title" onClick={e=>{if(e.target===dialog.current) dialog.current.close()}}>
      <div><small>{project.category}</small><h2 id="detail-title">{project.title}</h2><dl>{[project.context,project.work,project.tools.join(' · ') || s.pendingTools,project.result].map((value,i)=><div key={i}><dt>{s.labels[i]}</dt><dd>{value}</dd></div>)}</dl><LiquidButton autoFocus onClick={()=>dialog.current?.close()}>{copy.close}</LiquidButton></div>
    </dialog>
  </div>
}
