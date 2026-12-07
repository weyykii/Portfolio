import { Component, lazy, Suspense, useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { useMotionValue, useMotionValueEvent, useTransform } from 'framer-motion'

const Scene = lazy(() => import('./JourneyScene'))
function useMedia(query: string) {
  const [matches, setMatches] = useState(false)
  useEffect(() => {
    const media = matchMedia(query)
    const update = () => setMatches(media.matches)
    update(); media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [query])
  return matches
}
class SceneBoundary extends Component<{ children: ReactNode; onFail: () => void }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  componentDidCatch() { this.props.onFail() }
  render() { return this.state.failed ? null : this.props.children }
}
export default function Journey({ title, dark, count, preview, children }: { title: string; dark: boolean; count: number; preview: { title: string; bio: string }; children: ReactNode }) {
  const reduced = useMedia('(prefers-reduced-motion: reduce), (forced-colors: active)')
  const compact = useMedia('(max-width: 700px), (pointer: coarse)')
  const [ready, setReady] = useState(false)
  const [failed, setFailed] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const progressBar = useRef<HTMLDivElement>(null)
  const portal = useRef<HTMLDivElement>(null)
  const onReady = useCallback(() => setReady(true), [])
  const onFail = useCallback(() => setFailed(true), [])
  const scrollYProgress = useMotionValue(0)
  const stationProgress = useMotionValue(0)
  useEffect(() => {
    const scrollToSection = () => {
      document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ block: 'start' })
    }
    // The target may be mounted after the browser first handles the URL fragment.
    const frame = requestAnimationFrame(scrollToSection)
    window.addEventListener('hashchange', scrollToSection)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('hashchange', scrollToSection)
    }
  }, [])
  useEffect(() => {
    let stops: number[] = []
    const sync = () => {
      const distance = document.documentElement.scrollHeight - window.innerHeight
      const y = window.scrollY
      let i = 0
      while (i + 1 < stops.length && y >= stops[i + 1]) i++
      const next = stops[i + 1]
      const segment = next === undefined ? 0 : Math.max(0, (y - stops[i]) / Math.max(1, next - stops[i]))
      stationProgress.set((i + segment) / Math.max(1, stops.length - 1))
      scrollYProgress.set(distance > 0 ? Math.max(0, Math.min(1, window.scrollY / distance)) : 0)
    }
    const measure = () => {
      const limit = Math.max(0, document.documentElement.scrollHeight - innerHeight)
      stops = Array.from(document.querySelectorAll<HTMLElement>('[data-stop]'), el => {
        const r = el.getBoundingClientRect()
        return Math.max(0, Math.min(limit, window.scrollY + r.top + (r.height - innerHeight) / 2))
      })
      sync()
    }
    const observer = new ResizeObserver(measure)
    observer.observe(document.body)
    window.addEventListener("scroll", sync, { passive: true })
    window.addEventListener("resize", measure)
    measure()
    return () => {
      observer.disconnect()
      window.removeEventListener("scroll", sync)
      window.removeEventListener("resize", measure)
    }
  }, [scrollYProgress, stationProgress])
  const lift = useTransform(stationProgress, [0, .08], ['0vh', '-18vh'])
  const opacity = useTransform(stationProgress, [0, .07], [1, 0])
  useMotionValueEvent(lift, 'change', value => root.current?.style.setProperty('--lift', value))
  useMotionValueEvent(opacity, 'change', value => root.current?.style.setProperty('--visibility', String(value)))
  useMotionValueEvent(scrollYProgress, 'change', value => {
    if (progressBar.current) progressBar.current.style.transform = 'scaleX(' + value + ')'
  })
  const [capable, setCapable] = useState(false)
  const [softwareRendering, setSoftwareRendering] = useState(false)
  useEffect(() => {
    if (reduced) return
    let task: number | undefined
    let frame: number | undefined
    const intentEvents = ['pointermove', 'wheel', 'touchstart'] as const
    const probe = () => {
      try {
        const gl = document.createElement('canvas').getContext('webgl2')
        if (!gl) return
        const debugInfo = gl.getExtension('WEBGL_debug_renderer_info')
        const renderer = debugInfo ? String(gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL)) : ''
        const software = /swiftshader|llvmpipe|softpipe|software|basic render|warp/i.test(renderer)
        gl.getExtension('WEBGL_lose_context')?.loseContext()
        setSoftwareRendering(software)
        setCapable(true)
      } catch { setCapable(false) }
    }
    const noteIntent = () => {
      for (const event of intentEvents) window.removeEventListener(event, noteIntent)
      // Start graphics after the visitor begins exploring, once the input has painted.
      frame = requestAnimationFrame(() => {
        if ('requestIdleCallback' in window) task = window.requestIdleCallback(probe, { timeout: 180 })
        else probe()
      })
    }
    for (const event of intentEvents) window.addEventListener(event, noteIntent, { passive: true })
    return () => {
      if (frame !== undefined) cancelAnimationFrame(frame)
      if (task !== undefined) window.cancelIdleCallback(task)
      for (const event of intentEvents) window.removeEventListener(event, noteIntent)
    }
  }, [reduced])
  const enabled = capable && !reduced && !failed
  const travel = enabled && ready
  useEffect(() => {
    if (!travel) return
    if (progressBar.current) progressBar.current.style.transform = 'scaleX(' + scrollYProgress.get() + ')'
    let disposed = false
    let instance: import('lenis').default | undefined
    import('lenis').then(({ default: Lenis }) => {
      if (!disposed) instance = new Lenis({ autoRaf: true, lerp: .13, prevent: node => !!node.closest('dialog') })
    })
    return () => { disposed = true; instance?.destroy() }
  }, [travel, scrollYProgress])
  const refraction = travel && !compact && !softwareRendering
  return <div ref={root} className={travel ? 'journey travelling' : 'journey'} data-refraction={refraction ? '' : undefined} data-glisse-refraction={refraction ? undefined : 'off'}>
    {enabled && <div className="scene" aria-hidden="true"><SceneBoundary onFail={onFail}><Suspense fallback={null}>
      <Scene title={title} dark={dark} compact={compact} lightweight={compact || softwareRendering} count={count} progress={stationProgress} portal={portal} onReady={onReady} onFail={onFail}/>
    </Suspense></SceneBoundary></div>}
    {travel && <div ref={progressBar} aria-hidden="true" className="progress"/>}
    {enabled && <div ref={portal} className="portal-preview" aria-hidden="true">
      <div className="portal-copy"><strong>{preview.title}</strong><p>{preview.bio}</p></div>
    </div>}
    {children}
  </div>
}





