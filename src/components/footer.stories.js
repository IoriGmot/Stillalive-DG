import { createFooter } from './footer.js';

export default {
  title: 'Components/Footer',
  render: ({ width }) => {
    const frame = document.createElement('div');
    frame.style.inlineSize = width + 'px';
    frame.append(createFooter());
    return frame;
  },
  parameters: { layout: 'fullscreen' },
};

export const At320 = { args: { width: 320 } };
export const At1023 = { args: { width: 1023 } };
export const At1024 = { args: { width: 1024 } };
export const At1920 = { args: { width: 1920 } };
