import { defineConfig } from 'vite';

export default defineConfig({
  // Use relative asset paths so the built dist/ works on GitHub Pages subpaths, itch.io, Netlify, Vercel, etc.
  base: './'
});
