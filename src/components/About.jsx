import { GraduationCap, Code2, Palette, MapPin } from 'lucide-react'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import TiltCard from './TiltCard'
import { personalInfo } from '../data/personalInfo'

const pillars = [
  {
    icon: GraduationCap,
    title: 'Computer Science Student',
    text: 'Studying BSc CSIT at Asian College of Higher Studies, now in the 6th semester.',
  },
  {
    icon: Code2,
    title: 'Frontend Developer',
    text: 'Building responsive, modern web interfaces with React and Tailwind CSS.',
  },
  {
    icon: Palette,
    title: 'Graphic Designer',
    text: 'Designing logos, posters, banners and social media graphics.',
  },
]

export default function About() {
  const [lead, ...rest] = personalInfo.about
  return (
    <section id="about" aria-labelledby="about-title" className="section">
      <SectionHeading id="about-title" title="About me" />
      <div className="grid gap-10 lg:grid-cols-5 lg:gap-14">
        <Reveal className="lg:col-span-3">
          <p className="font-display text-2xl font-bold leading-snug sm:text-3xl">{lead}</p>
          <div className="mt-8 max-w-prose space-y-5 text-base leading-relaxed text-muted sm:text-lg">
            {rest.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <p className="mt-8 inline-flex items-center gap-2 text-sm text-muted">
            <MapPin size={16} className="text-accent" />
            {personalInfo.location}
          </p>
        </Reveal>

        <ul className="grid gap-4 lg:col-span-2">
          {pillars.map(({ icon: Icon, title, text }, i) => (
            <li key={title}>
              <Reveal delay={i * 0.08}>
                <TiltCard className="glass glass-hover flex gap-4 p-5 sm:p-6">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-primary/15 text-accent ring-1 ring-primary/30">
                    <Icon size={22} />
                  </span>
                  <div>
                    <h3 className="text-lg font-bold">{title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{text}</p>
                  </div>
                </TiltCard>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
