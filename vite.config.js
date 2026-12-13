import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { createBookingHandler } from './api/consultations.js'

function attachBookings(server) {
  const env = loadEnv(server.config.mode, server.config.root, ['SMTP_', 'BOOKING_'])
  server.middlewares.use('/api/consultations', createBookingHandler(env))
}

export default defineConfig({
  plugins: [react(), tailwindcss(), {
    name: 'consultation-requests',
    configureServer: attachBookings,
    configurePreviewServer: attachBookings,
  }],
  server: {
    port: 5173,
    strictPort: true,
    watch: { ignored: ['**/public/fonts/**'] },
  },
})
