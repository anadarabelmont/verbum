import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Site de projeto: publicado em https://anadarabelmont.github.io/verbum/
export default defineConfig({
  base: '/verbum/',
  plugins: [react(), tailwindcss()],
});
