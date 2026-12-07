import { Component, lazy, Suspense, useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { useMotionValue, useTransform, motion } from 'framer-motion'

const Scene = lazy(() => import('./JourneyScene'))
function useMedia(query: string) {
  const [matches, setMatches] = useState(() => matchMedia(query).matches)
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
  const reduced = useMedia('(prefers-reduced-motion: reduce)')
  const compact = useMedia('(max-width: 700px), (pointer: coarse)')
  const [ready, setReady] = useState(false)
  const [failed, setFailed] = useState(false)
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
  const [capable, setCapable] = useState(false)
  useEffect(() => {
    if (reduced) return
    const probe = document.createElement("canvas")
    try {
      const gl = probe.getContext("webgl2")
      setCapable(Boolean(gl))
      gl?.getExtension("WEBGL_lose_context")?.loseContext()
    } catch { setCapable(false) }
  }, [reduced])
  const enabled = capable && !reduced && !failed
  const travel = enabled && ready
  useEffect(() => {
    if (!travel) return
    let disposed = false
    let instance: import('lenis').default | undefined
    import('lenis').then(({ default: Lenis }) => {
      if (!disposed) instance = new Lenis({ autoRaf: true, lerp: .13, prevent: node => !!node.closest('dialog') })
    })
    return () => { disposed = true; instance?.destroy() }
  }, [travel])
  return <motion.div className={travel ? 'journey travelling' : 'journey'} style={{ '--lift': lift, '--visibility': opacity } as CSSProperties}>
    {enabled && <div className="scene" aria-hidden="true"><SceneBoundary onFail={onFail}><Suspense fallback={null}>
      <Scene title={title} dark={dark} compact={compact} count={count} progress={stationProgress} portal={portal} onReady={onReady} onFail={onFail}/>
    </Suspense></SceneBoundary></div>}
    {travel && <motion.div aria-hidden="true" className="progress" style={{ scaleX: scrollYProgress }}/>}
    {enabled && <div ref={portal} className="portal-preview" aria-hidden="true">
      <div className="portal-copy"><strong>{preview.title}</strong><p>{preview.bio}</p></div>
    </div>}
    {children}
  </motion.div>
}





