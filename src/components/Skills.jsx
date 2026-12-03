import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Atom, Braces, Code2, Database, GitBranch, Image as ImageIcon, Layers, Leaf, Palette,
  PenTool, Route, Server, Terminal, Wind, Zap,
} from 'lucide-react'
import SectionHeading from './SectionHeading'
import TiltCard from './TiltCard'
import { GithubIcon } from './BrandIcons'
import { levelRank, skillCategories } from '../data/skills'

const iconMap = {
  braces: Braces, terminal: Terminal, code: Code2, palette: Palette, zap: Zap, atom: Atom,
  wind: Wind, server: Server, route: Route, leaf: Leaf, database: Database, branch: GitBranch,
  github: GithubIcon, image: ImageIcon, pen: PenTool, layers: Layers,
}

const levelTone = {
  Beginner: 'text-muted',
  Intermediate: 'text-accent',
  Advanced: 'text-accent',
}

function LevelBars({ level }) {
  const filled = levelRank[level] || 0
  return (
    <div className="flex gap-1.5" aria-hidden="true">
      {[1, 2, 3].map((n) => (
        <span key={n} className="h-1.5 w-9 overflow-hidden rounded-full bg-fg/10">
          {n <= filled && (
            <motion.span
              className="block h-full origin-left rounded-full bg-gradient-to-r from-primary to-accent"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.15 + n * 0.12, ease: [0.22, 1, 0.36, 1] }}
            />
          )}
        </span>
      ))}
    </div>
  )
}

export default function Skills() {
  const [active, setActive] = useState('All')

  const skills = useMemo(
    () =>
      skillCategories.flatMap((c) => c.skills.map((s) => ({ ...s, category: c.name }))).filter(
        (s) => active === 'All' || s.category === active,
      ),
    [active],
  )

  return (
    <section id="skills" aria-labelledby="skills-title" className="section">
      <SectionHeading id="skills-title" title="Skills" lead="Self-reported proficiency across the tools I build and design with." />

      <div role="group" aria-label="Filter skills by category" className="mb-8 flex flex-wrap gap-2">
        {['All', ...skillCategories.map((c) => c.name)].map((name) => (
          <button key={name} type="button" className="chip" aria-pressed={active === name} onClick={() => setActive(name)}>
            {name}
          </button>
        ))}
      </div>

      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {skills.map((s) => {
            const Icon = iconMap[s.icon] || Code2
            return (
              <motion.li
                key={s.name}
                layout
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.3 }}
              >
                <TiltCard className="glass glass-hover group flex h-full flex-col gap-5 p-5 sm:p-6">
                  <div className="flex items-start gap-4">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-primary/15 text-accent ring-1 ring-primary/30 transition duration-300 group-hover:bg-primary group-hover:text-white">
                      <Icon size={22} />
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-lg font-bold leading-tight">{s.name}</h3>
                      <p className="mt-0.5 text-sm text-muted">{s.category}</p>
                    </div>
                  </div>
                  <div className="mt-auto flex items-center justify-between gap-3">
                    <span className={`text-sm font-semibold ${levelTone[s.level]}`}>{s.level}</span>
                    <LevelBars level={s.level} />
                  </div>
                </TiltCard>
              </motion.li>
            )
          })}
        </AnimatePresence>
      </ul>

      <p className="mt-6 text-sm text-muted">Bars show the level label only: Beginner is one, Intermediate two, Advanced three.</p>
    </section>
  )
}
