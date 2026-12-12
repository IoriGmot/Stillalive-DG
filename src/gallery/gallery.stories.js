import works from 'virtual:stillalive-gallery';
import { createGallery } from './gallery.js';

export default {
  title: 'Pages/Gallery',
  parameters: { layout: 'fullscreen' },
};

export const Showcase = { render: () => createGallery(works) };
