import { createButton } from './button.js';
import './header.css';

const wide = new URL('../assets/header-wide.svg', import.meta.url);
const wordmark = new URL('../assets/header-wordmark.svg', import.meta.url);
const sign = new URL('../assets/header-sign.svg', import.meta.url);
const title = new URL('../assets/header-title.svg', import.meta.url);

function brandImage(source, role) {
  const img = new Image();
  img.className = 'stillalive-brand__' + role;
  img.src = source;
  img.alt = '';
  return img;
}

export function createHeader({ onContacts } = {}) {
  const header = document.createElement('header');
  header.className = 'stillalive-header';

  const content = document.createElement('div');
  content.className = 'stillalive-header__content';

  const brand = document.createElement('div');
  brand.className = 'stillalive-brand';
  brand.setAttribute('role', 'img');
  brand.setAttribute('aria-label', 'Stillalive — татуировки');
  brand.append(brandImage(wide, 'wide'), brandImage(wordmark, 'wordmark'), brandImage(sign, 'sign'), brandImage(title, 'title'));

  const contacts = createButton({ label: 'Контакты', onClick: onContacts });
  content.append(brand, contacts);
  header.append(content);
  return header;
}
