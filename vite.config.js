import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// The production site is served from a GitHub Pages project path.
export default defineConfig({
  base: '/zhixiaotong-showcase/',
  plugins: [vue()],
})
