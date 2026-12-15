import { createButton } from './button.js';
import { attachTooltip, createTooltip, tooltipSides } from './tooltip.js';

export default {
  title: 'Components/Tooltip',
  parameters: { layout: 'centered' },
};

export const AllSides = {
  render() {
    const layout = document.createElement('div');
    layout.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:24px;width:min(560px,calc(100vw - 48px))';
    for (const side of tooltipSides) {
      const sample = document.createElement('div');
      const label = document.createElement('p');
      label.style.cssText = 'color:var(--color-near-white);font:14px Roboto Flex Variable,sans-serif';
      label.textContent = side;
      sample.append(label, createTooltip({ side }));
      layout.append(sample);
    }
    return layout;
  },
};

export const Interactive = {
  args: { text: 'Tooltip Tooltip', side: 'Right' },
  argTypes: { side: { control: 'select', options: tooltipSides } },
  render({ text, side }) {
    const button = createButton({ label: 'Наведи или нажми Tab' });
    attachTooltip(button, { text, side });
    return button;
  },
};
