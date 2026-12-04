import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const guideHtml = fileURLToPath(new URL('./public/uule-formats/index.html', import.meta.url))

// Vite's SPA fallback would otherwise replace this standalone page with App.vue.
function serveUuleGuide() {
  return {
    name: 'serve-uule-guide',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const path = new URL(req.url, 'http://localhost').pathname
        if (!/^\/(?:google-adwords-preview-location\/)?uule-formats\/?$/.test(path)) {
          next()
          return
        }
        res.setHeader('Content-Type', 'text/html; charset=utf-8')
        res.end(readFileSync(guideHtml, 'utf8'))
      })
    },
  }
}

// GitHub Pages serves the site from https://<user>.github.io/<repo>/,
// so every asset URL must be prefixed with the repository name.
export default defineConfig({
  base: '/google-adwords-preview-location/',
  plugins: [vue(), serveUuleGuide()],
})
