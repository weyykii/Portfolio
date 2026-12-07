import type { ComponentProps } from 'react'
import { Button, Glass } from 'glisse'
import 'glisse/styles.css'
import './liquid-controls.css'

export function LiquidButton({ className = '', ...props }: ComponentProps<typeof Button>) {
  return <Button {...props} className={`liquid-control ${className}`}/>
}

export function LiquidLink({ children, className = '', ...props }: ComponentProps<'a'>) {
  return <a {...props} className={`liquid-control liquid-link ${className}`}>
    <Glass className="liquid-surface" aria-hidden="true"/>
    <span className="liquid-label">{children}</span>
  </a>
}
