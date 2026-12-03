import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'

export default function LoadingScreen() {
  const [visible, setVisible] = useState(true)
  const reduce = useReducedMotion()

  useEffect(() => {
    const done = () => setTimeout(() => setVisible(false), reduce ? 200 : 1100)
    if (document.readyState === 'complete') {
      const t = done()
      return () => clearTimeout(t)
    }
    let t
    const onLoad = () => (t = done())
    window.addEventListener('load', onLoad, { once: true })
    // Never trap the visitor if a slow asset delays the load event.
    const failsafe = setTimeout(() => setVisible(false), 3500)
    return () => {
      window.removeEventListener('load', onLoad)
      clearTimeout(t)
      clearTimeout(failsafe)
    }
  }, [reduce])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loader"
          role="status"
          aria-label="Loading portfolio"
          className="fixed inset-0 z-[200] grid place-items-center bg-bg"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45 }}
        >
          <div className="flex flex-col items-center gap-6">
            <div className="relative grid h-24 w-24 place-items-center">
              <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full -rotate-90" aria-hidden="true">
                <circle cx="50" cy="50" r="46" fill="none" stroke="rgb(var(--fg) / 0.1)" strokeWidth="3" />
                <motion.circle
                  cx="50"
                  cy="50"
                  r="46"
                  fill="none"
                  stroke="rgb(var(--accent))"
                  strokeWidth="3"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: reduce ? 0.2 : 1, ease: 'easeInOut' }}
                />
              </svg>
              <span className="font-display text-2xl font-extrabold tracking-tight text-fg">AB</span>
            </div>
            <p className="text-sm text-muted">Loading portfolio</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
