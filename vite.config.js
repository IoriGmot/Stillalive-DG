import { readFile } from 'node:fs/promises';
import { defineConfig } from 'vite';
import { galleryCatalog } from './scripts/gallery-catalog.js';

export default defineConfig({
  base: './',
  plugins: [
    galleryCatalog(),
    {
      name: 'stillalive-gallery-about',
      async transformIndexHtml(html) {
        const marker = '<!-- gallery-about -->';
        if (!html.includes(marker)) return html;
        const about = await readFile(new URL('./src/gallery/about.html', import.meta.url), 'utf8');
        return html.replace(marker, about);
      },
    },
  ],
});
