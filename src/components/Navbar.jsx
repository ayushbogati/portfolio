import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import ThemeToggle from './ThemeToggle'
import { navLinks, personalInfo } from '../data/personalInfo'
import { useActiveSection } from '../hooks/useActiveSection'

const ids = navLinks.map((l) => l.id)

export default function Navbar({ theme, onToggleTheme }) {
  const [open, setOpen] = useState(false)
  const active = useActiveSection(ids)
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.4 })

  // Close the mobile menu with Escape and when the viewport grows to desktop size.
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    const onResize = () => window.innerWidth >= 1024 && setOpen(false)
    window.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [open])

  return (
    <header className="sticky top-0 z-50 px-3 pt-3 sm:px-5">
      <motion.div
        aria-hidden="true"
        style={{ scaleX: progress }}
        className="fixed left-0 top-0 z-[60] h-0.5 w-full origin-left bg-gradient-to-r from-primary to-accent"
      />
      <nav aria-label="Main" className="glass mx-auto max-w-6xl !rounded-full px-3 py-2 sm:px-4">
        <div className="flex items-center justify-between gap-3">
          <a
            href="#home"
            onClick={() => setOpen(false)}
            className="flex items-center gap-2.5 rounded-full py-1 pl-1 pr-3"
            aria-label={`${personalInfo.name}, back to top`}
          >
            <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-primary to-accent font-display text-sm font-extrabold text-white">
              AB
            </span>
            <span className="font-display text-sm font-bold tracking-[0.14em] sm:text-base">AYUSH BOGATI</span>
          </a>

          <ul className="hidden items-center gap-0.5 lg:flex">
            {navLinks.map((l) => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  aria-current={active === l.id ? 'true' : undefined}
                  className={`relative block rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                    active === l.id ? 'text-fg' : 'text-muted hover:text-fg'
                  }`}
                >
                  {active === l.id && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 -z-10 rounded-full bg-primary/20 ring-1 ring-primary/40"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <ThemeToggle theme={theme} onToggle={onToggleTheme} />
            <button
              type="button"
              className="grid h-11 w-11 place-items-center rounded-full border text-fg lg:hidden"
              style={{ borderColor: 'var(--glass-border)', background: 'var(--glass)' }}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen((o) => !o)}
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              id="mobile-menu"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden lg:hidden"
            >
              <ul className="grid gap-1 px-1 pb-3 pt-3">
                {navLinks.map((l) => (
                  <li key={l.id}>
                    <a
                      href={`#${l.id}`}
                      onClick={() => setOpen(false)}
                      aria-current={active === l.id ? 'true' : undefined}
                      className={`flex min-h-[48px] items-center rounded-2xl px-4 text-base font-medium ${
                        active === l.id ? 'bg-primary/20 text-fg ring-1 ring-primary/40' : 'text-muted hover:bg-primary/10 hover:text-fg'
                      }`}
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  )
}
