import { defineConfig } from 'vite';
// base './' faz o jogo funcionar em qualquer endereço (ex.: GitHub Pages)
export default defineConfig({ base: './', build: { outDir: 'dist', chunkSizeWarningLimit: 900 } });
