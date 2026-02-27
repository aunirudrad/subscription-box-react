import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: process.env.VITE_BASE_PATH || "/subscription-box-react",
  server: {
    port: 3000,
    open: false,
    host: '0.0.0.0'
  }
})
