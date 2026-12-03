import { motion, useReducedMotion } from 'framer-motion'
import { Atom, Code2, Download, FolderOpen, Mail, PenTool } from 'lucide-react'
import { personalInfo } from '../data/personalInfo'

const ease = [0.22, 1, 0.36, 1]

function Word({ children, delay }) {
  return (
    <span className="inline-block overflow-hidden pb-[0.12em] align-bottom">
      <motion.span
        className="inline-block"
        initial={{ y: '110%' }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, delay, ease }}
      >
        {children}
      </motion.span>
    </span>
  )
}

const codeLines = [
  [['const ', 'k'], ['ayush', 'v'], [' = {', 'p']],
  [['  role', 'v'], [': ', 'p'], ["'Frontend Developer'", 's'], [',', 'p']],
  [['  studying', 'v'], [': ', 'p'], ["'BSc CSIT'", 's'], [',', 'p']],
  [['  also', 'v'], [': ', 'p'], ["'Graphic Designer'", 's'], [',', 'p']],
  [['  motto', 'v'], [': ', 'p'], ["'Build. Create. Innovate.'", 's'], [',', 'p']],
  [['}', 'p']],
]
const tone = { k: 'text-accent', v: 'text-fg', p: 'text-muted', s: 'text-accent' }

function CodeWindow({ reduce }) {
  return (
    <div className="glass absolute left-0 top-0 w-[80%] !rounded-2xl p-3 sm:p-4" aria-hidden="true">
      <div className="mb-3 flex items-center gap-1.5">
        <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-300/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
        <span className="ml-3 text-[11px] text-muted sm:text-xs">ayush.js</span>
      </div>
      <pre className="overflow-hidden font-mono text-[11px] leading-[1.7] sm:text-[13px]">
        {codeLines.map((line, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.9 + i * 0.12, duration: 0.4 }}
          >
            {line.map(([text, t], j) => (
              <span key={j} className={tone[t]}>
                {text}
              </span>
            ))}
            {i === codeLines.length - 1 && !reduce && <span className="caret ml-0.5 inline-block h-3 w-1.5 translate-y-0.5 bg-accent" />}
          </motion.div>
        ))}
      </pre>
    </div>
  )
}

function CanvasWindow() {
  const swatches = ['#2563EB', '#38BDF8', '#F8FAFC', '#0F172A']
  return (
    <div className="glass absolute bottom-0 right-0 w-[60%] !rounded-2xl p-3 sm:p-4" aria-hidden="true">
      <div className="mb-2 flex items-center justify-between text-[11px] text-muted sm:text-xs">
        <span>Artboard 1</span>
        <span className="flex gap-1">
          {swatches.map((c) => (
            <span key={c} className="h-3 w-3 rounded-full ring-1 ring-white/30" style={{ background: c }} />
          ))}
        </span>
      </div>
      <svg viewBox="0 0 220 150" className="w-full rounded-xl bg-bg/60">
        <defs>
          <linearGradient id="curve" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#2563EB" />
            <stop offset="1" stopColor="#38BDF8" />
          </linearGradient>
        </defs>
        {/* control handles */}
        <g stroke="rgb(148 163 184 / 0.55)" strokeWidth="1" strokeDasharray="3 3">
          <line x1="28" y1="118" x2="28" y2="40" />
          <line x1="192" y1="32" x2="192" y2="104" />
        </g>
        {/* the curve draws itself once: the hero's single orchestrated moment */}
        <motion.path
          d="M28 118 C28 40, 110 20, 110 78 S192 104, 192 32"
          fill="none"
          stroke="url(#curve)"
          strokeWidth="5"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ delay: 0.7, duration: 1.8, ease: 'easeInOut' }}
        />
        {[[28, 118], [110, 78], [192, 32]].map(([cx, cy], i) => (
          <motion.rect
            key={i}
            x={cx - 4.5}
            y={cy - 4.5}
            width="9"
            height="9"
            rx="1.5"
            fill="rgb(var(--bg))"
            stroke="rgb(56 189 248)"
            strokeWidth="1.8"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            style={{ transformOrigin: `${cx}px ${cy}px` }}
            transition={{ delay: 0.7 + i * 0.8, duration: 0.3 }}
          />
        ))}
        {[[28, 40], [192, 104]].map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r="3.2" fill="rgb(56 189 248)" />
        ))}
      </svg>
    </div>
  )
}

function FloatTile({ children, className, slow }) {
  return (
    <div
      aria-hidden="true"
      className={`glass absolute grid h-12 w-12 place-items-center !rounded-2xl text-accent sm:h-14 sm:w-14 ${slow ? 'float-slower' : 'float-slow'} ${className}`}
    >
      {children}
    </div>
  )
}

export default function Hero() {
  const reduce = useReducedMotion()
  const words = personalInfo.heroHeading.split(' ')
  const roles = personalInfo.title.split(' | ')

  return (
    <section id="home" aria-labelledby="hero-title" className="section grid min-h-[calc(100svh-4.5rem)] overflow-x-clip items-center gap-14 !py-14 lg:grid-cols-[1.05fr_1fr] lg:gap-8 lg:!py-20">
      <div>
        <h1 id="hero-title" className="text-[2.6rem] font-extrabold leading-[1.05] tracking-tight sm:text-6xl xl:text-7xl">
          {words.map((w, i) => (
            <span key={i}>
              <Word delay={0.15 + i * 0.12}>{w}</Word>{' '}
            </span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.75, duration: 0.6, ease }}
          className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-base font-medium text-fg/90 sm:text-lg"
        >
          {roles.map((r) => (
            <span key={r} className="flex items-center gap-2">
              <span aria-hidden="true" className="h-1.5 w-1.5 rotate-45 rounded-[2px] bg-accent" />
              {r}
            </span>
          ))}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.6, ease }}
          className="mt-5 font-display text-2xl font-bold text-accent sm:text-3xl"
        >
          {personalInfo.tagline}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0, duration: 0.6, ease }}
          className="mt-4 max-w-md text-base text-muted sm:text-lg"
        >
          {personalInfo.heroText}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.15, duration: 0.6, ease }}
          className="mt-9 flex flex-wrap gap-3"
        >
          <a href="#work-showcase" className="btn btn-primary">
            <FolderOpen size={18} /> Explore My Work
          </a>
          <a href="#contact" className="btn btn-ghost">
            <Mail size={18} /> Contact Me
          </a>
          {personalInfo.cvUrl ? (
            <a href={personalInfo.cvUrl} download={personalInfo.cvFileName} className="btn btn-ghost">
              <Download size={18} /> Download CV
            </a>
          ) : (
            <button type="button" disabled aria-disabled="true" className="btn btn-ghost" title="The CV will be available here soon">
              <Download size={18} /> CV Coming Soon
            </button>
          )}
        </motion.div>
      </div>

      <div className="relative mx-auto aspect-[1/0.9] w-full max-w-[34rem]">
        <div
          aria-hidden="true"
          className="absolute left-1/2 top-1/2 h-[85%] w-[85%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/30 blur-[90px]"
        />
        <motion.div
          aria-hidden="true"
          className="absolute right-0 -top-6 h-28 w-28 rounded-full border border-accent/40 sm:h-36 sm:w-36"
          animate={reduce ? undefined : { rotate: 360 }}
          transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
        >
          <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-accent" />
        </motion.div>
        <div aria-hidden="true" className="float-slower absolute -bottom-3 left-[12%] h-16 w-16 rotate-12 rounded-2xl border border-primary/40 bg-gradient-to-br from-primary/30 to-transparent sm:h-20 sm:w-20" />

        <CodeWindow reduce={reduce} />
        <CanvasWindow />

        <FloatTile className="right-[6%] top-[30%]">
          <Code2 size={22} />
        </FloatTile>
        <FloatTile className="bottom-[34%] left-[-2%]" slow>
          <PenTool size={22} />
        </FloatTile>
        <FloatTile className="-bottom-2 left-[36%] hidden sm:grid">
          <Atom size={22} />
        </FloatTile>
      </div>
    </section>
  )
}
