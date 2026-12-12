import { createButton } from './button.js';

export default {
  title: 'Components/Button',
  render: ({ label }) => createButton({ label }),
  argTypes: {
    label: { control: 'text', description: 'Видимая подпись кнопки.' },
  },
  parameters: { layout: 'centered' },
};

export const Default = { args: { label: 'Button' } };

export const Contacts = { args: { label: 'Контакты' } };
