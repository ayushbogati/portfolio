import { ExternalLink, FolderGit2, Star } from 'lucide-react'
import { GithubIcon } from './BrandIcons'
import TiltCard from './TiltCard'

const formatDate = (iso) => {
  if (!iso) return null
  const d = new Date(iso)
  return Number.isNaN(d.getTime()) ? null : d.toLocaleDateString('en', { month: 'short', year: 'numeric' })
}

export default function ProjectCard({ project }) {
  const { title, description, technologies = [], screenshot, repoUrl, liveUrl, featured, stars, updatedAt, status } = project
  const comingSoon = status === 'coming-soon'
  const primaryUrl = repoUrl || liveUrl
  const updated = formatDate(updatedAt)

  return (
    <TiltCard className="glass glass-hover group flex h-full flex-col overflow-hidden !rounded-3xl">
      <div className="relative aspect-[16/10] overflow-hidden bg-bg2">
        {screenshot ? (
          <img
            src={screenshot}
            alt={`Screenshot of ${title}`}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="grid h-full w-full place-items-center bg-gradient-to-br from-primary/25 via-bg2 to-accent/20 transition duration-500 group-hover:scale-105">
            <div className="flex flex-col items-center gap-2 text-muted">
              <FolderGit2 size={34} className="text-accent" />
              <span className="text-xs">No screenshot yet</span>
            </div>
          </div>
        )}
        <div className="absolute left-3 top-3 flex flex-wrap gap-2">
          {featured && !comingSoon && (
            <span className="rounded-full bg-primary px-3 py-1 text-xs font-semibold text-white shadow-glow">Featured</span>
          )}
          {comingSoon && (
            <span className="rounded-full border border-accent/50 bg-bg/80 px-3 py-1 text-xs font-semibold text-accent backdrop-blur">
              Coming soon
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="text-xl font-bold leading-snug">{title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{description}</p>

        {technologies.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies used">
            {technologies.map((t) => (
              <li key={t} className="rounded-full bg-primary/15 px-3 py-1 text-xs font-medium text-accent ring-1 ring-primary/25">
                {t}
              </li>
            ))}
          </ul>
        )}

        {(updated || stars > 0) && (
          <p className="mt-4 flex items-center gap-4 text-xs text-muted">
            {updated && <span>Updated {updated}</span>}
            {stars > 0 && (
              <span className="inline-flex items-center gap-1">
                <Star size={13} aria-hidden="true" /> {stars} {stars === 1 ? 'star' : 'stars'}
              </span>
            )}
          </p>
        )}

        <div className="mt-5 flex flex-wrap items-center gap-2.5">
          {comingSoon || !primaryUrl ? (
            <button type="button" disabled aria-disabled="true" className="btn btn-primary !min-h-[44px] !px-5">
              View Project
            </button>
          ) : (
            <a href={primaryUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary !min-h-[44px] !px-5">
              View Project
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          )}
          {repoUrl && !comingSoon && (
            <a
              href={repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost !min-h-[44px] !px-4"
              aria-label={`${title} source code on GitHub (opens in a new tab)`}
            >
              <GithubIcon size={17} /> GitHub
            </a>
          )}
          {liveUrl && !comingSoon && (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost !min-h-[44px] !px-4"
              aria-label={`${title} live demo (opens in a new tab)`}
            >
              <ExternalLink size={16} /> Live Demo
            </a>
          )}
        </div>
      </div>
    </TiltCard>
  )
}
