// ---------------------------------------------------------------------------
// PROJECTS: three ways to control what shows up
//
// 1) Everything public on GitHub loads automatically (see services/githubService.js).
// 2) featuredRepos: repo names (exact GitHub names) to pin to the top.
// 3) repoOverrides: add a screenshot, nicer title/description, tech list or live demo
//    to a GitHub repo, keyed by its exact repo name.
// 4) manualProjects: projects that are not on GitHub, or that are not ready yet.
// ---------------------------------------------------------------------------

export const githubConfig = {
  username: 'ayushbogati',
  hideForksByDefault: true,
}

export const featuredRepos = [
  // 'my-repo-name',
]

export const repoOverrides = {
  // 'my-repo-name': {
  //   title: 'Nicer Project Title',
  //   description: 'One or two sentences about what it does.',
  //   screenshot: '/images/my-repo-name.png', // file in /public/images/
  //   technologies: ['React', 'Node.js'],
  //   liveUrl: 'https://my-demo.vercel.app',
  // },
}

// Screenshots: put files in /public/images/ and reference them as '/images/<file>'.
export const manualProjects = [
  {
    id: 'pc-builder-ecommerce',
    title: 'PC Builder E-commerce Website',
    status: 'coming-soon', // remove this line once the details below are filled in
    description: 'Details and screenshots will be added once the project is finalized.',
    technologies: [],
    screenshot: null, // e.g. '/images/pc-builder.png'
    repoUrl: null, // e.g. 'https://github.com/ayushbogati/pc-builder'
    liveUrl: null,
    featured: true,
  },
]
