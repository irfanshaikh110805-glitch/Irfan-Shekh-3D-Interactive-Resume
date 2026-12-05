import { useEffect, useRef, useState } from 'react'

interface CountUpProps {
  /** e.g. "9+", "12", "100%". Non-numeric values (e.g. "BCA") render as-is. */
  value: string
  duration?: number
}

/** Counts up from 0 when scrolled into view. Keeps the suffix ("+", "%"...). */
export default function CountUp({ value, duration = 1400 }: CountUpProps) {
  const match = value.match(/^(\d+)(.*)$/)
  const target = match ? parseInt(match[1], 10) : 0
  const suffix = match ? match[2] : ''
  const ref = useRef<HTMLSpanElement>(null)
  const [n, setN] = useState(0)

  useEffect(() => {
    const el = ref.current
    if (!el || !match) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce || !('IntersectionObserver' in window)) {
      setN(target)
      return
    }
    let raf = 0
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      const start = performance.now()
      const tick = (now: number) => {
        const p = Math.min((now - start) / duration, 1)
        setN(Math.round(target * (1 - Math.pow(1 - p, 3)))) // easeOutCubic
        if (p < 1) raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
    }, { threshold: 0.6 })
    observer.observe(el)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(raf)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, duration])

  if (!match) return <>{value}</>

  return (
    <>
      <span ref={ref} aria-hidden="true" className="tabular-nums">{n}{suffix}</span>
      <span className="sr-only">{value}</span>
    </>
  )
}
