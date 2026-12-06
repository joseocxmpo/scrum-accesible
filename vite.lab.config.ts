import path from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Design lab: app aparte para ver pantallas en alta fidelidad. No es el sitio.
export default defineConfig({
  root: path.resolve(import.meta.dirname, 'lab'),
  base: process.env.LAB_BASE ?? '/',
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: { '@': path.resolve(import.meta.dirname, './src') },
  },
  server: { port: 3002, strictPort: true },
  build: { outDir: path.resolve(import.meta.dirname, 'dist-lab'), emptyOutDir: true },
})
