import type { ComponentProps, PointerEvent } from 'react'
import { Button, Glass } from 'glisse'
import 'glisse/styles.css'
import './liquid-controls.css'

export function LiquidButton({ className = '', ...props }: ComponentProps<typeof Button>) {
  return <Button {...props} className={`liquid-control ${className}`} onPointerMove={event => {
    moveGlassHighlight(event)
    props.onPointerMove?.(event)
  }}/>
}

export function LiquidLink({ children, className = '', ...props }: ComponentProps<'a'>) {
  return <a {...props} className={`liquid-control liquid-link ${className}`} onPointerMove={event => {
    moveGlassHighlight(event)
    props.onPointerMove?.(event)
  }}>
    <Glass className="liquid-surface" aria-hidden="true"/>
    <span className="liquid-label">{children}</span>
  </a>
}

export function moveGlassHighlight(event: PointerEvent<HTMLElement>) {
  if (event.pointerType === 'touch') return
  const el = event.currentTarget
  const bounds = el.getBoundingClientRect()
  el.style.setProperty('--light-x', (event.clientX - bounds.left) + 'px')
  el.style.setProperty('--light-y', (event.clientY - bounds.top) + 'px')
}
