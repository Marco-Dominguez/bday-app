import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  base: '/sorpresa/',
  plugins: [react()],
  server: {
    proxy: {
      '/sorpresa/api': {
        target: 'http://localhost:3001',
        rewrite: (path) => path.replace(/^\/sorpresa/, ''),
      },
    },
  },
})
