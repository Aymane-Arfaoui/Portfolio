import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// The hero's 3D code and the two fonts used above the fold are only discovered
// after the main bundle runs or the CSS is parsed. Preloading them from the HTML
// lets the browser fetch them in parallel with the main bundle instead.
const preloadCriticalAssets = () => ({
  name: 'preload-critical-assets',
  apply: 'build',
  transformIndexHtml: {
    order: 'post',
    handler(html, ctx) {
      const files = Object.values(ctx.bundle ?? {})
      const tags = []

      const hero = files.find((f) => f.type === 'chunk' && f.name === 'HeroScene')
      if (hero) {
        const entries = new Set(files.filter((f) => f.type === 'chunk' && f.isEntry).map((f) => f.fileName))
        for (const file of [hero.fileName, ...hero.imports]) {
          if (entries.has(file)) continue
          tags.push({
            tag: 'link',
            attrs: { rel: 'modulepreload', crossorigin: true, fetchpriority: 'low', href: `/${file}` },
            injectTo: 'head',
          })
        }
      }

      for (const font of ['space-grotesk-latin-wght-normal', 'inter-latin-wght-normal']) {
        const asset = files.find((f) => f.type === 'asset' && f.fileName.includes(font) && f.fileName.endsWith('.woff2'))
        if (!asset) continue
        tags.push({
          tag: 'link',
          attrs: { rel: 'preload', as: 'font', type: 'font/woff2', crossorigin: true, href: `/${asset.fileName}` },
          injectTo: 'head',
        })
      }

      return tags
    },
  },
})

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), preloadCriticalAssets()],
})
