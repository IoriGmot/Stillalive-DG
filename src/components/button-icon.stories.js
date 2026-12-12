import { createButtonIcon } from './controls.js';
import { iconNames } from './icons.js';

export default {
  title: 'Components/ButtonIcon',
  render: createButtonIcon,
  args: { label: 'Действие', icon: 'General' },
  argTypes: { icon: { control: 'select', options: iconNames } },
  parameters: { layout: 'centered' },
};

export const Default = {};
