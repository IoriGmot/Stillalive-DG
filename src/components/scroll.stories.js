import { createScroll } from './controls.js';

export default {
  title: 'Components/Scroll',
  render: createScroll,
  args: { value: 50 },
  parameters: { layout: 'centered' },
};

export const X = { args: { axis: 'X' } };
export const Y = { args: { axis: 'Y' } };
