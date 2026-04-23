import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import prerender from '@prerenderer/rollup-plugin'
import PuppeteerRenderer from '@prerenderer/renderer-puppeteer'
import path from 'path'

export default defineConfig({
  plugins: [
    react({
      jsxRuntime: 'automatic',
    }),
    prerender({
      staticDir: path.join(process.cwd(), 'dist'),
      routes: [
        '/',
        '/servicios',
        '/servicios/reprogramacion-llaves',
        '/servicios/aumento-potencia',
        '/servicios/sistemas-contaminacion',
        '/citas',
        '/contacto',
      ],
      renderer: new PuppeteerRenderer({
        headless: true,
        args: ['--no-sandbox', '--disable-setuid-sandbox'],
        renderAfterTime: 300,
      }),
    }),
  ],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom'],
        },
      },
    },
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,
      },
    },
  },
})
