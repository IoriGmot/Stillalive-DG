import { createButtonIcon, createDropdownListItem } from './controls.js';
import './list-menu.css';

export function createListMenu({ platform = 'mobile', items = [], onSelect, onClose } = {}) {
  const panel = document.createElement('div');
  panel.className = 'stillalive-list-menu';
  panel.dataset.platform = platform;

  const list = document.createElement('ul');
  for (const item of items) {
    const row = document.createElement('li');
    row.append(createDropdownListItem({
      label: item.label,
      onClick: () => onSelect?.(item),
    }));
    list.append(row);
  }

  panel.append(list);
  if (platform === 'mobile') {
    panel.append(createButtonIcon({ icon: 'Cross', label: 'Закрыть', onClick: onClose }));
  }
  return panel;
}
