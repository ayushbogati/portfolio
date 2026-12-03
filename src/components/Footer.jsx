import { Mail } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './BrandIcons'
import { navLinks, personalInfo } from '../data/personalInfo'

export default function Footer() {
  const year = new Date().getFullYear()
  const social = [
    { label: 'GitHub', href: personalInfo.github, icon: GithubIcon, external: true },
    { label: 'LinkedIn', href: personalInfo.linkedin, icon: LinkedinIcon, external: true },
    { label: 'Email', href: `mailto:${personalInfo.email}`, icon: Mail },
  ]
  return (
    <footer className="mx-auto mt-10 w-full max-w-6xl px-5 pb-8 sm:px-8">
      <div className="glass grid gap-8 p-6 sm:p-8 md:grid-cols-[1.2fr_1fr_auto] md:items-start">
        <div>
          <p className="font-display text-lg font-bold tracking-[0.14em]">AYUSH BOGATI</p>
          <p className="mt-2 max-w-xs text-sm text-muted">Frontend developer and graphic designer from {personalInfo.location}.</p>
          <a href={`mailto:${personalInfo.email}`} className="mt-3 inline-block text-sm font-medium text-accent hover:underline">
            {personalInfo.email}
          </a>
        </div>
        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-x-6 gap-y-1">
            {navLinks.map((l) => (
              <li key={l.id}>
                <a href={`#${l.id}`} className="inline-flex min-h-[40px] items-center text-sm text-muted transition hover:text-fg">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <ul className="flex gap-2">
          {social.map(({ label, href, icon: Icon, external }) => (
            <li key={label}>
              <a
                href={href}
                {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                aria-label={external ? `${label} (opens in a new tab)` : label}
                className="grid h-11 w-11 place-items-center rounded-full border text-fg transition hover:border-primary/60 hover:text-accent"
                style={{ borderColor: 'var(--glass-border)', background: 'var(--glass)' }}
              >
                <Icon size={19} />
              </a>
            </li>
          ))}
        </ul>
      </div>
      <p className="mt-6 text-center text-sm text-muted">&copy; {year} Ayush Bogati. All rights reserved.</p>
    </footer>
  )
}
