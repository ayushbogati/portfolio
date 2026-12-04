import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { designCategories, designItems } from '../data/designGallery'

const labelOf = (id) => designCategories.find((c) => c.id === id)?.label || id

function Lightbox({ items, index, onClose, onChange }) {
  const closeRef = useRef(null)
  const item = items[index]

  useEffect(() => {
    const previouslyFocused = document.activeElement
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => {
      document.body.style.overflow = prevOverflow
      previouslyFocused?.focus?.()
    }
  }, [])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onChange((index + 1) % items.length)
      if (e.key === 'ArrowLeft') onChange((index - 1 + items.length) % items.length)
      if (e.key === 'Tab') {
        const focusables = document.querySelectorAll('[data-lightbox] button')
        if (!focusables.length) return
        const first = focusables[0]
        const last = focusables[focusables.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [index, items.length, onChange, onClose])

  return (
    <motion.div
      data-lightbox
      role="dialog"
      aria-modal="true"
      aria-label={`${item.title}, image preview`}
      className="fixed inset-0 z-[120] flex flex-col items-center justify-center bg-black/85 p-4 backdrop-blur-md"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <button ref={closeRef} type="button" onClick={onClose} aria-label="Close preview" className="absolute right-4 top-4 grid h-12 w-12 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20">
        <X size={22} />
      </button>
      {items.length > 1 && (
        <>
          <button type="button" aria-label="Previous work" onClick={(e) => { e.stopPropagation(); onChange((index - 1 + items.length) % items.length) }} className="absolute left-3 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20">
            <ChevronLeft size={24} />
          </button>
          <button type="button" aria-label="Next work" onClick={(e) => { e.stopPropagation(); onChange((index + 1) % items.length) }} className="absolute right-3 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20">
            <ChevronRight size={24} />
          </button>
        </>
      )}
      <motion.figure
        key={item.id}
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.25 }}
        className="flex max-h-full max-w-5xl flex-col items-center"
        onClick={(e) => e.stopPropagation()}
      >
        <img src={item.src} alt={item.alt || item.title} decoding="async" className="max-h-[75svh] max-w-full rounded-2xl object-contain shadow-2xl" />
        <figcaption className="mt-4 text-center text-white">
          <p className="font-display text-lg font-bold">{item.title}</p>
          <p className="text-sm text-white/70">{labelOf(item.category)}{items.length > 1 && ` (${index + 1} of ${items.length})`}</p>
        </figcaption>
      </motion.figure>
    </motion.div>
  )
}

export default function DesignGallery() {
  const [category, setCategory] = useState('all')
  const [openIndex, setOpenIndex] = useState(null)

  const visible = useMemo(
    () => category === 'all' ? designItems : designItems.filter((item) => item.category === category),
    [category],
  )
  const close = useCallback(() => setOpenIndex(null), [])

  return (
    <section id="work-showcase" aria-labelledby="work-showcase-title" className="section">
      <SectionHeading
        id="work-showcase-title"
        title="Work Showcase"
        lead="A collection of my work in web development, graphic design, and creative projects."
      />

      <div role="group" aria-label="Filter work by category" className="mb-8 flex flex-wrap gap-2">
        {[{ id: 'all', label: 'All Work' }, ...designCategories].map((c) => (
          <button key={c.id} type="button" className="chip" aria-pressed={category === c.id} onClick={() => { setCategory(c.id); setOpenIndex(null) }}>
            {c.label}
          </button>
        ))}
      </div>

      <motion.ul layout className="grid grid-cols-1 gap-x-5 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((item) => {
            const itemIndex = visible.findIndex((entry) => entry.id === item.id)
            return (
              <motion.li
                key={item.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 12 }}
                transition={{ duration: 0.25 }}
                className="min-w-0"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(itemIndex)}
                  className="glass glass-hover group block w-full overflow-hidden !rounded-2xl text-left"
                  aria-label={`View ${item.title} larger`}
                >
                  <span className="block overflow-hidden">
                    <img
                      src={item.src}
                      alt={item.alt || item.title}
                      loading="lazy"
                      decoding="async"
                      className="block h-auto w-full transition duration-500 group-hover:scale-[1.025]"
                    />
                  </span>
                  <span className="flex items-center justify-between gap-3 px-4 py-4">
                    <span className="min-w-0">
                      <span className="block font-display font-bold text-fg">{item.title}</span>
                      <span className="mt-1 block text-xs font-medium text-muted">{labelOf(item.category)}</span>
                    </span>
                    <Maximize2 size={17} className="shrink-0 text-muted transition-colors group-hover:text-accent" aria-hidden="true" />
                  </span>
                </button>
              </motion.li>
            )
          })}
        </AnimatePresence>
      </motion.ul>

      <AnimatePresence>
        {openIndex !== null && visible[openIndex] && (
          <Lightbox items={visible} index={openIndex} onClose={close} onChange={setOpenIndex} />
        )}
      </AnimatePresence>
    </section>
  )
}
