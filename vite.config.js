import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react({
      // Necesario para React 19+ con Vite 7+
      jsxRuntime: 'automatic',
    })
  ],
  // In some environments Vite may try to analyze HTML files as JS imports.
  // Including HTML files as assets prevents import-analysis errors for inline scripts (e.g. analytics snippets).
  assetsInclude: ['**/*.html'],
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
