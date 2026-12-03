// Self-reported levels, shown as labels (never converted to percentages).
// Allowed levels: 'Beginner' | 'Intermediate' | 'Advanced'
// `icon` must be a key of the iconMap in components/Skills.jsx.
export const skillCategories = [
  {
    name: 'Programming Languages',
    skills: [
      { name: 'C / C++', level: 'Advanced', icon: 'braces' },
      { name: 'Python', level: 'Beginner', icon: 'terminal' },
    ],
  },
  {
    name: 'Frontend Development',
    skills: [
      { name: 'HTML', level: 'Advanced', icon: 'code' },
      { name: 'CSS', level: 'Advanced', icon: 'palette' },
      { name: 'JavaScript', level: 'Intermediate', icon: 'zap' },
      { name: 'React.js', level: 'Intermediate', icon: 'atom' },
    ],
  },
  {
    name: 'Styling',
    skills: [{ name: 'Tailwind CSS', level: 'Advanced', icon: 'wind' }],
  },
  {
    name: 'Backend Development',
    skills: [
      { name: 'Node.js', level: 'Intermediate', icon: 'server' },
      { name: 'Express.js', level: 'Intermediate', icon: 'route' },
    ],
  },
  {
    name: 'Database',
    skills: [
      { name: 'MongoDB', level: 'Intermediate', icon: 'leaf' },
      { name: 'MySQL', level: 'Intermediate', icon: 'database' },
    ],
  },
  {
    name: 'Development Tools',
    skills: [
      { name: 'Git', level: 'Advanced', icon: 'branch' },
      { name: 'GitHub', level: 'Advanced', icon: 'github' },
    ],
  },
  {
    name: 'Graphic Design',
    skills: [
      { name: 'Adobe Photoshop', level: 'Advanced', icon: 'image' },
      { name: 'Adobe Illustrator', level: 'Advanced', icon: 'pen' },
      { name: 'Canva', level: 'Advanced', icon: 'layers' },
    ],
  },
]

export const levelRank = { Beginner: 1, Intermediate: 2, Advanced: 3 }
