import { readFile, readdir } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { imageSizeFromFile } from 'image-size/fromFile';
import { normalizePath } from 'vite';
import { galleryFilters } from '../src/gallery/gallery-filters.js';

const imageDirectory = fileURLToPath(new URL('../img/', import.meta.url));
const catalogPath = join(imageDirectory, 'gallery.json');
const supportedFilters = new Set(galleryFilters.map(({ id }) => id));
const supportedExtension = /\.(?:avif|gif|jpe?g|png|webp)$/i;
const moduleId = 'virtual:stillalive-gallery';
const resolvedId = '\0' + moduleId;
const watchedCatalog = normalizePath(catalogPath);

export function galleryCatalog() {
  return {
    name: 'stillalive-gallery-catalog',
    resolveId(id) {
      return id === moduleId ? resolvedId : null;
    },
    handleHotUpdate({ file, server, timestamp }) {
      if (normalizePath(file) !== watchedCatalog) return;
      const catalogModule = server.moduleGraph.getModuleById(resolvedId);
      if (!catalogModule) return;
      server.moduleGraph.invalidateModule(catalogModule, new Set(), timestamp, true);
      server.ws.send({ type: 'full-reload', path: '*' });
      return [];
    },
    async load(id) {
      if (id !== resolvedId) return null;
      this.addWatchFile(catalogPath);

      const catalog = JSON.parse(await readFile(catalogPath, 'utf8'));
      if (!Array.isArray(catalog)) throw new Error('img/gallery.json: ожидается массив работ.');
      const files = new Set(await readdir(imageDirectory));
      const seen = new Set();

      const entries = await Promise.all(catalog.map(async (entry, index) => {
        const { file, filters, alt, compactOrder } = entry ?? {};
        const location = 'img/gallery.json, запись ' + (index + 1);
        if (typeof file !== 'string' || /[/\\?#%]/.test(file) || !supportedExtension.test(file) || !files.has(file)) {
          throw new Error(location + ': укажите точное имя существующего изображения в img.');
        }
        if (seen.has(file)) throw new Error(location + ': повторяется файл ' + file);
        seen.add(file);
        if (!Array.isArray(filters) || filters.some(filter => !supportedFilters.has(filter))) {
          throw new Error(location + ': неизвестный фильтр для ' + file);
        }
        if (alt !== undefined && typeof alt !== 'string') {
          throw new Error(location + ': alt должен быть строкой.');
        }
        if (compactOrder !== undefined && (!Number.isSafeInteger(compactOrder) || compactOrder < 1)) {
          throw new Error(location + ': compactOrder должен быть целым положительным числом.');
        }

        const imagePath = join(imageDirectory, file);
        this.addWatchFile(imagePath);
        const dimensions = await imageSizeFromFile(imagePath);
        const rotated = [5, 6, 7, 8].includes(dimensions.orientation);
        const [width, height] = rotated
          ? [dimensions.height, dimensions.width]
          : [dimensions.width, dimensions.height];
        if (!width || !height) throw new Error(location + ': не удалось прочитать размеры ' + file);

        return { file, filters, alt: alt ?? 'Работа Stillalive ' + (index + 1), compactOrder, width, height };
      }));

      const imports = entries.map(({ file }, i) => 'import image' + i + ' from ' + JSON.stringify('/img/' + file + '?url'));
      const items = entries.map((entry, i) => '{ ...' + JSON.stringify(entry) + ', src: image' + i + ' }');
      return imports.join('\n') + '\nexport default [' + items.join(',\n') + '];';
    },
  };
}
