// vite.config.js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    // Adicione a seção proxy aqui:
    proxy: {
      // Quando o frontend tentar acessar 'http://localhost:5173/api/...'
      // O proxy irá redirecionar para 'http://localhost:8080/...'
      '/api': {
        target: 'http://localhost:8080', // O endereço real do seu backend
        changeOrigin: true, // Necessário para a correta conversão de host
        rewrite: (path) => path.replace(/^\/api/, ''), // Remove o '/api' da requisição antes de enviá-la ao backend
      },
    },
  },
});