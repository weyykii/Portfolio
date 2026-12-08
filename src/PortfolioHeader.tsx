import { useEffect, useRef, useState, type FocusEvent, type PointerEvent, type ReactNode } from 'react'
import { useMotionValueEvent, useReducedMotion, useSpring } from 'framer-motion'
import { Glass } from 'glisse'
import type fr from './content/fr'
import { LiquidLink, moveGlassHighlight } from './LiquidControl'

const sizes = ['normal', 'compact', 'wide'] as const
const sections = ['#about', '#projects', '#thesis', '#contact']

export default function PortfolioHeader({ copy, children }: { copy: typeof fr; children: ReactNode }) {
  const [size, setSize] = useState<(typeof sizes)[number]>('normal')
  const lens = useRef<HTMLDivElement>(null)
  const hovering = useRef(false)
  const reduceMotion = useReducedMotion()
  const [active, setActive] = useState('')
  useEffect(() => {
    const destinations = sections.map(hash => document.getElementById(hash.slice(1)))
    let frame = 0
    const update = () => {
      frame = 0
      let section = ''
      destinations.forEach((element, index) => {
        if (element && element.getBoundingClientRect().top <= innerHeight * .42) section = sections[index]
      })
      setActive(section)
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update) }
    update()
    addEventListener('scroll', schedule, { passive: true })
    addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(frame)
      removeEventListener('scroll', schedule)
      removeEventListener('resize', schedule)
    }
  }, [])
  const position = useSpring(0, { stiffness: 360, damping: 27, mass: .55 })
  useMotionValueEvent(position, 'change', x => {
    lens.current?.style.setProperty('--lens-x', x + 'px')
  })

  function showLens(nav: HTMLElement, clientX: number) {
    const element = lens.current
    if (!element || reduceMotion) return
    const bounds = nav.getBoundingClientRect()
    const halfWidth = element.offsetWidth / 2
    const destination = Math.max(0, Math.min(bounds.width - halfWidth * 2, clientX - bounds.left - halfWidth))
    if (!nav.hasAttribute('data-lens')) position.jump(destination)
    else position.set(destination)
    nav.setAttribute('data-lens', '')
  }

  function pointAtLink(nav: HTMLElement, target: EventTarget | null) {
    const link = target instanceof Element ? target.closest('a') : null
    if (link && nav.contains(link)) {
      const bounds = link.getBoundingClientRect()
      showLens(nav, bounds.left + bounds.width / 2)
    } else nav.removeAttribute('data-lens')
  }

  function followPointer(event: PointerEvent<HTMLElement>) {
    if (event.pointerType === 'touch') return
    hovering.current = true
    showLens(event.currentTarget, event.clientX)
  }

  function leaveNav(event: PointerEvent<HTMLElement>) {
    hovering.current = false
    pointAtLink(event.currentTarget, event.currentTarget.querySelector('a:focus-visible'))
  }

  function leaveFocus(event: FocusEvent<HTMLElement>) {
    if (!hovering.current) pointAtLink(event.currentTarget, event.relatedTarget)
  }

  return <header className="top enter" data-size={size} onPointerMove={moveGlassHighlight}>
    <Glass className="top-surface" aria-hidden="true" data-glisse-refraction="on"/>
    <div className="header-identity">
      <div className="window-controls" role="group" aria-label={copy.barSize.label}>
        {sizes.map(mode => <button key={mode} type="button" className={'window-dot window-dot-' + mode}
          aria-label={copy.barSize[mode]} title={copy.barSize[mode]} aria-pressed={mode === size}
          onClick={() => setSize(mode)}/>)}
      </div>
      <a className="brand" href="#home"><i aria-hidden="true"/><strong>{copy.brand}</strong><span>{copy.brandSub}</span></a>
    </div>
    <nav aria-label={copy.menu} onPointerMove={followPointer} onPointerLeave={leaveNav}
      onFocus={event => pointAtLink(event.currentTarget, event.target)} onBlur={leaveFocus}>
      {copy.nav.map((name, index) => <LiquidLink key={sections[index]} href={sections[index]} aria-current={active === sections[index] ? 'location' : undefined}>{name}</LiquidLink>)}
      <Glass ref={lens} className="nav-lens" variant="clear" aria-hidden="true" data-glisse-refraction="on"/>
    </nav>
    {children}
  </header>
}
