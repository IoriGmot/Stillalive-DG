import works from 'virtual:stillalive-gallery';
import { createGallery } from '../gallery/gallery.js';

export default {
  title: 'Components/Viewer',
  parameters: { layout: 'fullscreen' },
};

export const FitToHeight = {
  render: () => createGallery(works, {
    initialWork: works.find(work => work.file === 'photo_2026-10-12_22-06-56 1.png'),
  }),
};
