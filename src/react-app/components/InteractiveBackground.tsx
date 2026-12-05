import { useEffect, useCallback } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'

export default function InteractiveBackground() {
  const mouseX = useMotionValue(50)
  const mouseY = useMotionValue(50)

  // Use springs with optimized settings for performance
  const smoothX = useSpring(mouseX, { stiffness: 100, damping: 30 })
  const smoothY = useSpring(mouseY, { stiffness: 100, damping: 30 })

  // Perf: the gradient is painted ONCE and the layer is moved with a transform
  // (compositor-only). Re-writing the gradient every mouse move forced a full-screen repaint per frame.
  const shiftX = useTransform(smoothX, (v) => `${v - 50}%`)
  const shiftY = useTransform(smoothY, (v) => `${v - 50}%`)

  const gridX = useTransform(smoothX, (v) => v * 0.01)
  const gridY = useTransform(smoothY, (v) => v * 0.01)

  const handleMouseMove = useCallback((e: MouseEvent) => {
    // Throttle updates for better performance
    const xObj = (e.clientX / window.innerWidth) * 100
    const yObj = (e.clientY / window.innerHeight) * 100
    
    mouseX.set(50 + (xObj - 50) * 0.05)
    mouseY.set(50 + (yObj - 50) * 0.05)
  }, [mouseX, mouseY])

  useEffect(() => {
    // Use throttled event listener for better performance
    let rafId: number
    const throttledMouseMove = (e: MouseEvent) => {
      if (rafId) return
      rafId = requestAnimationFrame(() => {
        handleMouseMove(e)
        rafId = 0
      })
    }

    window.addEventListener('mousemove', throttledMouseMove, { passive: true })
    return () => {
      window.removeEventListener('mousemove', throttledMouseMove)
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [handleMouseMove])

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-[-1]">
      {/* Animated gradient background */}
      <motion.div
        className="absolute -inset-[6%] opacity-10 will-change-transform"
        style={{
          background: 'radial-gradient(circle at 50% 50%, #fef3c7 0%, #fde68a 25%, #fcd34d 50%, #ffffff 100%)',
          x: shiftX,
          y: shiftY
        }}
      />

      {/* Floating orbs */}
      {[...Array(5)].map((_, i) => (
        <div
          key={i}
          className="bg-orb fixed w-2 h-2 bg-amber-400 rounded-full opacity-40"
          style={{
            left: `${20 + i * 15}%`,
            top: `${30 + (i % 2) * 40}%`,
            animationDuration: `${8 + i * 2}s`,
            animationDelay: `${i * 0.5}s`
          }}
        />
      ))}

      {/* Grid overlay */}
      <motion.div
        className="absolute inset-0 opacity-5 interactive-grid will-change-transform"
        style={{
          x: gridX,
          y: gridY
        }}
      />
    </div>
  )
}
