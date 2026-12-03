import { useCallback, useEffect, useMemo, useState } from 'react'
import { AlertTriangle, RefreshCw } from 'lucide-react'
import SectionHeading from './SectionHeading'
import ProjectCard from './ProjectCard'
import Reveal from './Reveal'
import { GithubIcon } from './BrandIcons'
import { featuredRepos, githubConfig, manualProjects, repoOverrides } from '../data/projects'
import { fetchRepos, normalizeRepo } from '../services/githubService'
import { personalInfo } from '../data/personalInfo'

const sorters = {
  featured: (a, b) => Number(b.featured) - Number(a.featured) || new Date(b.updatedAt) - new Date(a.updatedAt),
  updated: (a, b) => new Date(b.updatedAt) - new Date(a.updatedAt),
  name: (a, b) => a.title.localeCompare(b.title),
  stars: (a, b) => (b.stars || 0) - (a.stars || 0) || new Date(b.updatedAt) - new Date(a.updatedAt),
}

function Skeleton() {
  return (
    <div className="glass animate-pulse overflow-hidden" aria-hidden="true">
      <div className="aspect-[16/10] bg-fg/10" />
      <div className="space-y-3 p-6">
        <div className="h-5 w-2/3 rounded bg-fg/10" />
        <div className="h-3 w-full rounded bg-fg/10" />
        <div className="h-3 w-5/6 rounded bg-fg/10" />
        <div className="h-11 w-36 rounded-full bg-fg/10" />
      </div>
    </div>
  )
}

export default function Projects() {
  const [state, setState] = useState({ status: 'loading', repos: [], error: '' })
  const [sort, setSort] = useState('featured')
  const [language, setLanguage] = useState('All')
  const [showForks, setShowForks] = useState(!githubConfig.hideForksByDefault)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    setState((s) => ({ ...s, status: 'loading', error: '' }))
    fetchRepos(githubConfig.username, { signal: controller.signal })
      .then((data) => setState({ status: 'ready', repos: data.map((r) => normalizeRepo(r, { featuredRepos, repoOverrides })), error: '' }))
      .catch((err) => {
        if (err.name !== 'AbortError') setState({ status: 'error', repos: [], error: err.message })
      })
    return () => controller.abort()
  }, [attempt])

  const retry = useCallback(() => setAttempt((n) => n + 1), [])

  const languages = useMemo(
    () => ['All', ...new Set(state.repos.map((r) => r.language).filter(Boolean))],
    [state.repos],
  )
  const hasForks = state.repos.some((r) => r.fork)

  const projects = useMemo(() => {
    const manualUrls = new Set(manualProjects.map((p) => p.repoUrl).filter(Boolean))
    const github = state.repos
      .filter((r) => !manualUrls.has(r.repoUrl))
      .filter((r) => showForks || !r.fork)
      .filter((r) => language === 'All' || r.language === language)
      .sort(sorters[sort])
    const manual = language === 'All' ? manualProjects : []
    return [...manual, ...github]
  }, [state.repos, showForks, language, sort])

  return (
    <section id="projects" aria-labelledby="projects-title" className="section">
      <SectionHeading
        id="projects-title"
        title="Projects"
        lead="My public repositories load directly from GitHub, alongside projects I feature by hand."
      />

      {state.status === 'ready' && (
        <Reveal className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div role="group" aria-label="Filter repositories by language" className="flex flex-wrap gap-2">
            {languages.map((l) => (
              <button key={l} type="button" className="chip" aria-pressed={language === l} onClick={() => setLanguage(l)}>
                {l}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {hasForks && (
              <label className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 text-sm text-muted">
                <input type="checkbox" checked={showForks} onChange={(e) => setShowForks(e.target.checked)} className="h-4 w-4 accent-[rgb(var(--primary))]" />
                Include forks
              </label>
            )}
            <label className="inline-flex items-center gap-2 text-sm text-muted">
              Sort by
              <select value={sort} onChange={(e) => setSort(e.target.value)} className="field !w-auto !rounded-full !py-2.5 pr-8 text-sm [&>option]:bg-bg2 [&>option]:text-fg">
                <option value="featured">Featured first</option>
                <option value="updated">Recently updated</option>
                <option value="name">Name</option>
                <option value="stars">Stars</option>
              </select>
            </label>
          </div>
        </Reveal>
      )}

      <div aria-live="polite" aria-busy={state.status === 'loading'}>
        {state.status === 'loading' && (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <span className="sr-only">Loading repositories from GitHub</span>
            <Skeleton /><Skeleton /><Skeleton />
          </div>
        )}

        {state.status === 'error' && (
          <div role="alert" className="glass mx-auto flex max-w-xl flex-col items-center gap-4 p-8 text-center">
            <AlertTriangle className="text-amber-400" size={32} />
            <h3 className="text-xl font-bold">Repositories couldn't be loaded</h3>
            <p className="text-sm text-muted">{state.error}</p>
            <div className="flex flex-wrap justify-center gap-3">
              <button type="button" onClick={retry} className="btn btn-primary">
                <RefreshCw size={17} /> Try again
              </button>
              <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                <GithubIcon size={17} /> View on GitHub
              </a>
            </div>
          </div>
        )}
      </div>

      {state.status === 'ready' && (
        <>
          {projects.length > 0 ? (
            <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {projects.map((p) => (
                <li key={p.id}>
                  <ProjectCard project={p} />
                </li>
              ))}
            </ul>
          ) : (
            <p className="glass p-8 text-center text-muted">No repositories match these filters.</p>
          )}
          {state.repos.length === 0 && (
            <p className="mt-6 text-center text-sm text-muted">No public repositories were found on GitHub yet.</p>
          )}
        </>
      )}

      {/* Manual projects stay visible even if GitHub fails */}
      {state.status === 'error' && manualProjects.length > 0 && (
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {manualProjects.map((p) => (
            <li key={p.id}>
              <ProjectCard project={p} />
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
