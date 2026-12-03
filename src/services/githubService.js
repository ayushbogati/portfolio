// Fetches public repositories from the GitHub REST API and maps them to the shape
// used by <ProjectCard />. Nothing is invented: every value comes from the API or
// from the overrides in data/projects.js.

const CACHE_PREFIX = 'ab-gh-'
const CACHE_TTL_MS = 10 * 60 * 1000 // 10 minutes, keeps us well under the unauthenticated rate limit

const readCache = (username) => {
  try {
    const raw = sessionStorage.getItem(CACHE_PREFIX + username)
    if (!raw) return null
    const { at, data } = JSON.parse(raw)
    return Date.now() - at < CACHE_TTL_MS ? data : null
  } catch {
    return null
  }
}

const writeCache = (username, data) => {
  try {
    sessionStorage.setItem(CACHE_PREFIX + username, JSON.stringify({ at: Date.now(), data }))
  } catch {
    /* ignore */
  }
}

export async function fetchRepos(username, { signal } = {}) {
  const cached = readCache(username)
  if (cached) return cached

  let res
  try {
    res = await fetch(
      `https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=100&sort=updated&type=owner`,
      { signal, headers: { Accept: 'application/vnd.github+json' } },
    )
  } catch (err) {
    if (err.name === 'AbortError') throw err
    throw new Error('Could not reach GitHub. Check your connection and try again.')
  }

  if (res.status === 404) throw new Error(`GitHub user "${username}" was not found.`)
  if (res.status === 403 || res.status === 429) {
    throw new Error('GitHub is limiting requests from this network right now. Try again in a few minutes.')
  }
  if (!res.ok) throw new Error(`GitHub returned an unexpected response (${res.status}).`)

  const data = await res.json()
  if (!Array.isArray(data)) throw new Error('GitHub returned data in an unexpected format.')
  writeCache(username, data)
  return data
}

// 'my-cool-app' -> 'My Cool App'. Names that already mix upper and lower case are left alone.
const prettifyName = (name) => {
  const spaced = name.replace(/[-_]+/g, ' ')
  return spaced === spaced.toLowerCase() ? spaced.replace(/\b\w/g, (c) => c.toUpperCase()) : spaced
}

export function normalizeRepo(repo, { featuredRepos = [], repoOverrides = {} } = {}) {
  const o = repoOverrides[repo.name] || {}
  return {
    id: `gh-${repo.id}`,
    source: 'github',
    repoName: repo.name,
    title: o.title || prettifyName(repo.name),
    description: o.description || repo.description || 'No description added on GitHub yet.',
    technologies: o.technologies || (repo.language ? [repo.language] : []),
    language: repo.language || null,
    screenshot: o.screenshot || null,
    repoUrl: repo.html_url,
    liveUrl: o.liveUrl || repo.homepage || null,
    stars: repo.stargazers_count,
    fork: repo.fork,
    updatedAt: repo.pushed_at || repo.updated_at,
    featured: featuredRepos.includes(repo.name),
  }
}
