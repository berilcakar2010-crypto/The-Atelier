import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// `base: './'` keeps the build portable (GitHub Pages, a local file server, etc.).
export default defineConfig({
  plugins: [react()],
  base: './',
});
