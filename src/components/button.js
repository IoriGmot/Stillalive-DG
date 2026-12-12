import '../tokens.css';
import './button.css';

export function createButton({ label = 'Button', onClick } = {}) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'stillalive-button';
  button.textContent = label;
  if (onClick) button.addEventListener('click', onClick);
  return button;
}
