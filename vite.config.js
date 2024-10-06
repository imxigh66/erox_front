import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { imagetools } from 'vite-imagetools';

export default defineConfig({
  plugins: [react(), imagetools()],
  server: {
    host: '198.12.234.106',
    port: 888,
  },
  assetsInclude: ['**/*.JPEG'],
  base: '/', // Изменено для хостинга
});
