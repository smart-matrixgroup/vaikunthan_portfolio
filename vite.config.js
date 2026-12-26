import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'

// Custom domain (www.vaikunthan.com) => base is '/'.
// Pages: "/" (portfolio), "/card" (digital business card), "/visiting-card" (print card).
export default defineConfig({
  plugins: [react()],
  base: '/',
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        card: resolve(__dirname, 'card/index.html'),
        vcard: resolve(__dirname, 'visiting-card/index.html'),
      },
    },
  },
})
