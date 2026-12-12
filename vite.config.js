import { defineConfig } from 'vite';
import { galleryCatalog } from './scripts/gallery-catalog.js';

export default defineConfig({
  base: './',
  plugins: [galleryCatalog()],
});
