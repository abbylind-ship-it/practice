import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

const proxy = {
  '/api': {
    target: 'http://localhost:5000',
    rewrite: path => path.replace(/^\/api(?=\/|$)/, ''),
  },
}

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    port: 3000,
    strictPort: true,
    proxy,
    watch: { ignored: ['**/db.json'] },
  },
  preview: { proxy },
})
