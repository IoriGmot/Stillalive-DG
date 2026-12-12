import works from 'virtual:stillalive-gallery';
import { createGallery } from './gallery/gallery.js';
import './site.css';

document.querySelector('#app').append(createGallery(works));
