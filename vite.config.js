import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { imagetools } from 'vite-imagetools';

export default defineConfig({
  plugins: [react()],
  server: {
    host: 'eroxshoes.com',
    port: 443,  // HTTPS порт по умолчанию
    https: true,  // Включение HTTPS с самоподписанным сертификатом
  },
});
