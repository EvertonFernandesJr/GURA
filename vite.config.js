import { resolve } from 'path';
import { defineConfig } from 'vite';
import basicSsl from '@vitejs/plugin-basic-ssl';

export default defineConfig({
  base: './',
  plugins: [basicSsl()],
  server: {
    open: '/login.html',
  },
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        login: resolve(__dirname, 'login.html'),
        grade: resolve(__dirname, 'gerenciador-grade.html'),
        professores: resolve(__dirname, 'notas-professores.html'),
        noticias: resolve(__dirname, 'noticias.html'),
      },
    },
  },
});