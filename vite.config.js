import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { imagetools } from 'vite-imagetools';

export default defineConfig({
  plugins: [react()],
  server: {
      host: 'localhost',
      port: 8080,
      https: false, // Отключите HTTPS, если ваш сервер работает на HTTP
  },
});

