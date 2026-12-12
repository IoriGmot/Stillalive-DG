import { createFilterButton } from './controls.js';

export default {
  title: 'Components/Filter-button',
  render: createFilterButton,
  args: { label: 'Фильтр', selected: false, control: 'None' },
  argTypes: { control: { control: 'select', options: ['None', 'Closed', 'Open'] } },
  parameters: { layout: 'centered' },
};

export const Default = {};
export const Toggled = { args: { selected: true } };
export const Closed = { args: { control: 'Closed' } };
export const Open = { args: { control: 'Open' } };
