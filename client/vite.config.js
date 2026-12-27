import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  appType: 'mpa',
  build: {
    // Two pages: the home page for clients, and /hire/ for recruiters
    rollupOptions: { input: { main: 'index.html', hire: 'hire/index.html' } },
  },
  server: {
    port: 5173,
  },
})
