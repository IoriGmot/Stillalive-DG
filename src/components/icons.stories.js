import { createIcon, iconNames } from './icons.js';

export default {
  title: 'Foundations/Icons',
  parameters: { layout: 'centered' },
};

export const Catalog = {
  render: () => {
    const grid = document.createElement('dl');
    grid.style.cssText = 'background:var(--surface-control-hover);padding:24px;display:grid;grid-template-columns:24px auto;gap:12px';
    for (const name of iconNames) {
      const term = document.createElement('dt');
      term.append(createIcon(name, { ink: name === 'ChevronDown' }));
      if (name === 'ChevronUP') term.style.background = 'var(--surface-filter)';
      const text = document.createElement('dd');
      text.style.margin = '0';
      text.textContent = name;
      grid.append(term, text);
    }
    return grid;
  },
};
