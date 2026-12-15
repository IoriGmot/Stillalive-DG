import works from 'virtual:stillalive-gallery';
import aboutHtml from './about.html?raw';
import { createGallery } from './gallery.js';

export default {
  title: 'Pages/Gallery',
  parameters: { layout: 'fullscreen' },
};

export const Showcase = {
  render() {
    const markup = document.createElement('template');
    markup.innerHTML = aboutHtml;
    return createGallery(works, { about: markup.content.firstElementChild });
  },
};
