import { createButton } from './button.js';
import { createIcon } from './icons.js';
import './controls.css';

export function createButtonIcon({ icon = 'General', label, onClick }) {
  const button = createButton({ label: '', onClick });
  button.classList.add('stillalive-control', 'stillalive-icon-button');
  button.setAttribute('aria-label', label);
  button.append(createIcon(icon));
  return button;
}

export function createSelector({ label = '100%', expanded = false, onClick } = {}) {
  const button = createButton({ label, onClick });
  button.classList.add('stillalive-control', 'stillalive-selector');
  button.setAttribute('aria-expanded', String(expanded));
  button.append(createIcon('ChevronDown', { ink: true }));
  return button;
}

export function createFilterButton({ label = 'Фильтр', selected = false, control = 'None', onClick } = {}) {
  const button = createButton({ label, onClick });
  button.classList.add('stillalive-filter-button');
  if (control === 'None') {
    button.setAttribute('aria-pressed', String(selected));
  } else {
    button.setAttribute('aria-expanded', String(control === 'Open'));
    button.append(createIcon(control === 'Open' ? 'ChevronUP' : 'ChevronDown'));
  }
  if (selected) button.dataset.selected = '';
  return button;
}

export function createDropdownListItem({ label = 'List item', onClick } = {}) {
  const button = createButton({ label, onClick });
  button.classList.add('stillalive-control', 'stillalive-dropdown-row');
  return button;
}

export function createScroll({ axis = 'X', label, value = 0, onInput } = {}) {
  const track = document.createElement('span');
  track.className = 'stillalive-scroll';
  track.dataset.axis = axis;

  const input = document.createElement('input');
  input.type = 'range';
  input.value = value;
  input.setAttribute('aria-label', label ?? (axis === 'Y' ? 'Вертикальная прокрутка' : 'Горизонтальная прокрутка'));
  if (axis === 'Y') input.setAttribute('aria-orientation', 'vertical');

  function update() {
    track.style.setProperty('--scroll-offset', (input.valueAsNumber / 100) + '');
  }

  update();
  input.addEventListener('input', () => {
    update();
    onInput?.(input.valueAsNumber);
  });
  const thumb = document.createElement('span');
  thumb.className = 'stillalive-scroll__thumb';
  thumb.setAttribute('aria-hidden', 'true');
  track.append(input, thumb);
  return track;
}
