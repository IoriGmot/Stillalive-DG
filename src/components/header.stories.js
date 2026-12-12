import { createHeader } from './header.js';

export default {
  title: 'Components/Header',
  render: ({ width }) => {
    const frame = document.createElement('div');
    frame.style.inlineSize = width + 'px';
    frame.append(createHeader());
    return frame;
  },
  parameters: { layout: 'fullscreen' },
};

export const At320 = { args: { width: 320 } };
export const At768 = { args: { width: 768 } };
export const At836 = { args: { width: 836 } };
export const At837 = { args: { width: 837 } };
export const At1920 = { args: { width: 1920 } };
