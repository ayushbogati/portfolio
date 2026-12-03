import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// Replaces %SITE_URL% in index.html with VITE_SITE_URL (set it in .env for production).
const siteUrl = () => ({
  name: 'site-url-html',
  transformIndexHtml(html) {
    const env = loadEnv(process.env.NODE_ENV || 'production', process.cwd(), 'VITE_')
    const url = (env.VITE_SITE_URL || process.env.VITE_SITE_URL || '').replace(/\/$/, '')
    return html.replaceAll('%SITE_URL%', url)
  },
})

export default defineConfig({
  plugins: [react(), siteUrl()],
})
