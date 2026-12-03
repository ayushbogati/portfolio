// Work Showcase images are imported directly from the original assets folders.
// Keep the original filenames and folders unchanged. Edit titles in the lists below.
const tourhubFiles = import.meta.glob('../../assets/Tourhub/*.{png,PNG,jpg,JPG,jpeg,JPEG,webp,WEBP}', {
  eager: true,
  query: '?url',
  import: 'default',
})

const graphicFiles = import.meta.glob('../../assets/Graphic Design/*.{png,PNG,jpg,JPG,jpeg,JPEG,webp,WEBP}', {
  eager: true,
  query: '?url',
  import: 'default',
})

const tourhubTitles = {
  'About us.PNG': 'About Us Page',
  'Contact.PNG': 'Contact Page',
  'Featured Destination.PNG': 'Featured Destinations',
  'Gallery.PNG': 'Travel Gallery',
  'Landing page.PNG': 'TourHub Homepage',
  'Tours.PNG': 'Tours Page',
  'Travel Service.PNG': 'Travel Services',
}

const graphicTitles = {
  'Alpac.PNG': 'Alpac Mascot Design',
  'Banner.PNG': 'Admission Banner Design',
  'Brundi Flag.PNG': 'Burundi Flag Design',
  'ID card.PNG': 'Student ID Card Design',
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
