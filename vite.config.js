import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: '192.168.0.5',  // или укажите IP-адрес
    port: 888,       // или укажите другой порт
  },
})
