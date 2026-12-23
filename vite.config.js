import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // GitHub Actions builds for GitHub Pages, which serves from /e-commerce-shopping/
  // Local development and Vercel use /
  base: process.env.GITHUB_ACTIONS ? '/e-commerce-shopping/' : '/',
  plugins: [react()],
})