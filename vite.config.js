import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // Keep fonts and images as files, so prerender.js can find them.
    assetsInlineLimit: 0,
    // Only the server build sees the images; prerender.js copies them over.
    ssrEmitAssets: true,
  },
})
