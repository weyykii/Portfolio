import { useRef, useState, type ReactNode } from 'react'
import type fr from './content/fr'
import { LiquidButton } from './LiquidControl'
import './stations.css'

type Copy = typeof fr
export default function Stations({ copy, terminal }: { copy: Copy; terminal: ReactNode }) {
  const s = copy.stations
  const dialog = useRef<HTMLDialogElement>(null)
  const [selected, select] = useState(0)
  const project = s.items[selected]
  const open = (i: number) => { select(i); dialog.current?.showModal() }
  return <div className="stations">
    <section className="station" id="about" aria-labelledby="about-title" data-stop><div className="station-copy"><h2 id="about-title">{s.about}</h2>
      <p className="bio">{s.bio}</p>
      <ul className="skill-list">{s.tech.map(tool => <li key={tool}>{tool}</li>)}</ul>
    </div></section>
    <section className="station" id="path" aria-labelledby="path-title" data-stop><div className="station-copy"><h2 id="path-title">{s.path}</h2>
      <ol className="timeline">{s.steps.map(([date,title,body]) => <li key={date}><small>{date}</small><h3>{title}</h3><p>{body}</p></li>)}</ol>
      <a className="action-secondary station-action" href="./cv.pdf" download>{s.cv} <span aria-hidden="true">↓</span></a> <small>{s.document}</small></div></section>
    <section id="projects" aria-label={s.projects}>{s.items.map((item,i) => <article data-stop className="station project" key={i}>
      <div className="station-copy"><div className="project-index"><span>{s.projects}</span><span>{i+1} / {s.items.length}</span></div>
      <small>{item.category}</small><h2>{item.title}</h2><p>{item.description}</p><p className="tools">{item.tools.join(' · ') || s.pendingTools}</p>
      <button className="action-primary station-action" onClick={()=>open(i)}>{s.open}<span aria-hidden="true">↗</span></button></div>
      <div className="rack-preview" aria-hidden="true"><div className="rack-art" data-model={i % 3}><i/><i/><i/></div><span className="rack-caption">{s.capture}</span></div>
    </article>)}</section>
    <section className="station" id="thesis" aria-labelledby="thesis-title" data-stop><div className="station-copy"><h2 id="thesis-title">{s.thesis}</h2><p>{s.summary}</p>
      <a className="action-primary station-action" href="./memoire.pdf" download>{s.download}<span aria-hidden="true">↓</span></a> <small>{s.document}</small></div></section>
    {terminal}
    <section className="station" id="contact" aria-labelledby="contact-title" data-stop><div className="station-copy"><h2 id="contact-title">{s.contact}</h2><p>{s.invitation}</p>
      <ul className="contact-links">{s.channels.map((name,i)=><li key={i}><a href={s.links[i]}>{name}<span aria-hidden="true">↗</span></a></li>)}</ul><small>{s.contactNote}</small></div></section>
    <dialog ref={dialog} className="project-dialog" data-lenis-prevent aria-labelledby="detail-title" onClick={e=>{if(e.target===dialog.current) dialog.current.close()}}>
      <div><small>{project.category}</small><h2 id="detail-title">{project.title}</h2><dl>{[project.context,project.work,project.tools.join(' · ') || s.pendingTools,project.result].map((value,i)=><div key={i}><dt>{s.labels[i]}</dt><dd>{value}</dd></div>)}</dl><LiquidButton autoFocus onClick={()=>dialog.current?.close()}>{copy.close}</LiquidButton></div>
    </dialog>
  </div>
}
