import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],

  // GitHub Pages deployment base
  // Change 'CSS-Rettungsmission' to your repository name
  base: process.env.NODE_ENV === 'production'
    ? '/CSS-Rettungsmission/'
    : '/',

  server: {
    port: 3000,
    open: true
  },

  build: {
    outDir: 'dist',
    sourcemap: true,
    // Ensure assets are properly referenced
    assetsDir: 'assets',
    // Generate manifest for better caching
    manifest: true
  },

  // Optimize dependencies
  optimizeDeps: {
    include: ['react', 'react-dom', 'monaco-editor']
  }
})
