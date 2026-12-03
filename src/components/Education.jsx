import { motion } from 'framer-motion'
import { GraduationCap, School, BookOpen } from 'lucide-react'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { education } from '../data/education'

const icons = [GraduationCap, BookOpen, School]

export default function Education() {
  return (
    <section id="education" aria-labelledby="education-title" className="section">
      <SectionHeading id="education-title" title="Education" lead="From school to a bachelor's degree in computer science." />

      <ol className="relative ml-4 sm:ml-6">
        {/* the timeline rail draws downward when it scrolls into view */}
        <motion.span
          aria-hidden="true"
          className="absolute -left-px top-2 h-[calc(100%-1rem)] w-0.5 origin-top bg-gradient-to-b from-accent via-primary to-primary/10"
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
        />
        {education.map((e, i) => {
          const Icon = icons[i] || School
          return (
            <li key={e.institution} className="relative pb-10 pl-8 last:pb-0 sm:pl-12">
              <span
                aria-hidden="true"
                className={`absolute -left-[13px] top-5 grid h-7 w-7 place-items-center rounded-full border-2 border-accent bg-bg ${e.current ? 'shadow-[0_0_0_6px_rgb(var(--accent)/0.18)]' : ''}`}
              >
                <span className={`h-2.5 w-2.5 rounded-full ${e.current ? 'bg-accent' : 'bg-primary'}`} />
              </span>
              <Reveal delay={i * 0.06}>
                <article className="glass glass-hover p-5 sm:p-7">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-start gap-4">
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-primary/15 text-accent ring-1 ring-primary/30">
                        <Icon size={20} />
                      </span>
                      <div>
                        <h3 className="text-xl font-bold">{e.program || e.degree}</h3>
                        {e.program && <p className="text-sm text-muted">{e.degree}</p>}
                      </div>
                    </div>
                    <p className="text-sm font-medium text-muted">{e.period}</p>
                  </div>
                  <p className="mt-4 font-semibold">{e.institution}</p>
                  {e.detail && <p className="text-sm text-muted">{e.detail}</p>}
                  {e.status && (
                    <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-primary/15 px-3.5 py-1.5 text-sm font-medium text-accent ring-1 ring-primary/30">
                      <span className="h-2 w-2 rounded-full bg-accent" />
                      {e.status}
                    </p>
                  )}
                </article>
              </Reveal>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
