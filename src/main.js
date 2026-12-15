import works from 'virtual:stillalive-gallery';
import { createGallery } from './gallery/gallery.js';
import './site.css';

const app = document.querySelector('#app');
app.append(createGallery(works, { about: app.querySelector('.stillalive-gallery__about') }));
