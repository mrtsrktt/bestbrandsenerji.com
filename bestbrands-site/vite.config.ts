import { copyFileSync, existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { stockMiddleware } from './server/stock-service.mjs'

// https://vite.dev/config/
export default defineConfig({
  optimizeDeps: {
    exclude: ['maplibre-gl'],
  },
  plugins: [react(), {
    name: 'bestbrands-api',
    configureServer(server) {
      server.middlewares.use('/api/stock-quote', stockMiddleware)
    },
    configurePreviewServer(server) {
      server.middlewares.use('/api/stock-quote', stockMiddleware)
    },
    closeBundle() {
      const distDir = fileURLToPath(new URL('./dist/', import.meta.url))
      const indexHtml = resolve(distDir, 'index.html')
      const notFoundHtml = resolve(distDir, '404.html')
      if (existsSync(indexHtml)) {
        copyFileSync(indexHtml, notFoundHtml)
      }
    },
  }],
})
