import { createDropdownListItem } from './controls.js';

export default {
  title: 'Components/DropdownListItem',
  render: ({ width, label }) => {
    const parent = document.createElement('div');
    parent.style.inlineSize = width + 'px';
    parent.append(createDropdownListItem({ label }));
    return parent;
  },
  args: { width: 286, label: 'List item' },
  parameters: { layout: 'centered' },
};

export const Default = {};
export const LongLabel = { args: { width: 240, label: 'Подборка эскизов и фотографий готовых татуировок по индивидуальным проектам' } };
