import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  build: {
    // The stylesheet ships pre-minified; re-minifying rewrites values (e.g. gradient directions) away from the design source.
    cssMinify: false,
  },
})
