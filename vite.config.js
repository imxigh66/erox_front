import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
      host: 'localhost',
      port: 8081,
      https: false,
      // ⚠️ proxy ВНУТРИ server!
      proxy: {
        // Если используете относительные пути в axios
        '/api': {
          target: 'http://localhost:5000',
          changeOrigin: true,
          secure: false,
        },
        '/images': { 
          target: 'http://localhost:999', 
          changeOrigin: true 
        }
      }
  }
});