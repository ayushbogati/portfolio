// Work Showcase images are imported directly from the original assets folders.
// Keep the original filenames and folders unchanged. Edit titles in the lists below.
const tourhubFiles = import.meta.glob('../../assets/optimized/Tourhub/*.webp', {
  eager: true,
  query: '?url',
  import: 'default',
})

const graphicFiles = import.meta.glob('../../assets/optimized/Graphic Design/*.webp', {
  eager: true,
  query: '?url',
  import: 'default',
})

const tourhubTitles = {
  'About us.webp': 'About Us Page',
  'Contact.webp': 'Contact Page',
  'Featured Destination.webp': 'Featured Destinations',
  'Gallery.webp': 'Travel Gallery',
  'Landing page.webp': 'TourHub Homepage',
  'Tours.webp': 'Tours Page',
  'Travel Service.webp': 'Travel Services',
}

const graphicTitles = {
  'Alpac.webp': 'Alpac Mascot Design',
  'Banner.webp': 'Admission Banner Design',
  'Brundi Flag.webp': 'Burundi Flag Design',
  'ID card.webp': 'Student ID Card Design',
}

const makeItems = (files, titles, category, prefix) =>
  Object.entries(files)
    .map(([path, src]) => {
      const filename = path.split('/').pop()
      const title = titles[filename] || filename.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ')
      return {
        id: `${prefix}-${filename}`,
        title,
        category,
        src,
        alt: title,
      }
    })
    .sort((a, b) => a.title.localeCompare(b.title))

export const designCategories = [
  { id: 'web-development', label: 'Web Development' },
  { id: 'graphic-design', label: 'Graphic Design' },
]

export const designItems = [
  ...makeItems(tourhubFiles, tourhubTitles, 'web-development', 'tourhub'),
  ...makeItems(graphicFiles, graphicTitles, 'graphic-design', 'graphic'),
]
