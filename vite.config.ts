import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Relative base: the same build works on GitHub Pages (/portfolio/), a custom domain, or any host.
  base: './',
});
