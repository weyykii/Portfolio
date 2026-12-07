import { Component, lazy, Suspense, useCallback, useEffect, useState, type CSSProperties, type ReactNode } from 'react'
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
export default function Journey({ title, dark, children }: { title: string; dark: boolean; children: ReactNode }) {
  const reduced = useMedia('(prefers-reduced-motion: reduce)')
  const compact = useMedia('(max-width: 700px), (pointer: coarse)')
  const [ready, setReady] = useState(false)
  const [failed, setFailed] = useState(false)
  const onReady = useCallback(() => setReady(true), [])
  const onFail = useCallback(() => setFailed(true), [])
  const scrollYProgress = useMotionValue(0)
  useEffect(() => {
    const sync = () => {
      const distance = document.documentElement.scrollHeight - window.innerHeight
      scrollYProgress.set(distance > 0 ? Math.max(0, Math.min(1, window.scrollY / distance)) : 0)
    }
    const observer = new ResizeObserver(sync)
    observer.observe(document.body)
    window.addEventListener("scroll", sync, { passive: true })
    window.addEventListener("resize", sync)
    sync()
    return () => {
      observer.disconnect()
      window.removeEventListener("scroll", sync)
      window.removeEventListener("resize", sync)
    }
  }, [scrollYProgress])
  const lift = useTransform(scrollYProgress, [0, .6], ['0vh', '-18vh'])
  const opacity = useTransform(scrollYProgress, [0, .5], [1, 0])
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
      <Scene title={title} dark={dark} compact={compact} progress={scrollYProgress} onReady={onReady} onFail={onFail}/>
    </Suspense></SceneBoundary></div>}
    {travel && <motion.div aria-hidden="true" className="progress" style={{ scaleX: scrollYProgress }}/>}
    {children}
  </motion.div>
}





