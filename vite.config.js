import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base: './', // relative paths so it works under /<repo-name>/ on GitHub Pages
  plugins: [react(), tailwindcss()],
})
