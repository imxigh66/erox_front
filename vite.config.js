import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { imagetools } from 'vite-imagetools';
// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: 'localhost',  // или укажите IP-адрес
    port: 888,       // или укажите другой порт
  },
  assetsInclude: ['**/*.JPEG'],
 
  assetsInclude: ['**/*.mp4', '**/*.MP4']


})


