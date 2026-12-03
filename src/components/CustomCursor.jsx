import { useEffect, useState } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import { useFinePointer } from '../hooks/useMediaQuery'

// A soft ring that trails the pointer and grows over interactive elements.
// The normal cursor stays visible, so nothing about usability changes.
// Not rendered on touch devices or when the visitor prefers reduced motion.
const INTERACTIVE = 'a, button, [role="button"], input, textarea, select, label, summary'

export default function CustomCursor() {
  const fine = useFinePointer()
  const reduce = useReducedMotion()
  const enabled = fine && !reduce

  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 380, damping: 32, mass: 0.5 })
  const sy = useSpring(y, { stiffness: 380, damping: 32, mass: 0.5 })
  const [hovering, setHovering] = useState(false)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    if (!enabled) return
    const move = (e) => {
      x.set(e.clientX)
      y.set(e.clientY)
      setShown(true)
      setHovering(Boolean(e.target instanceof Element && e.target.closest(INTERACTIVE)))
    }
    const leave = () => setShown(false)
    window.addEventListener('mousemove', move, { passive: true })
    document.documentElement.addEventListener('mouseleave', leave)
    return () => {
      window.removeEventListener('mousemove', move)
      document.documentElement.removeEventListener('mouseleave', leave)
    }
  }, [enabled, x, y])

  if (!enabled) return null

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[150] rounded-full border border-accent"
        style={{ x: sx, y: sy, translateX: '-50%', translateY: '-50%' }}
        animate={{
          width: hovering ? 52 : 30,
          height: hovering ? 52 : 30,
          opacity: shown ? (hovering ? 0.9 : 0.55) : 0,
          backgroundColor: hovering ? 'rgb(56 189 248 / 0.12)' : 'rgb(56 189 248 / 0)',
        }}
        transition={{ duration: 0.2 }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[150] h-1.5 w-1.5 rounded-full bg-accent"
        style={{ x, y, translateX: '-50%', translateY: '-50%', opacity: shown ? 1 : 0 }}
      />
    </>
  )
}
