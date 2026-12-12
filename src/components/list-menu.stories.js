import { createListMenu } from './list-menu.js';

export default {
  title: 'Components/ListMenu',
  render: ({ platform }) => {
    const frame = document.createElement('div');
    if (platform === 'mobile') frame.style.cssText = 'width:318px;height:650px';
    const items = Array.from({ length: 7 }, (_, id) => ({ id, label: 'List item' }));
    frame.append(createListMenu({ platform, items }));
    return frame;
  },
  parameters: { layout: 'centered' },
};

export const Mobile = { args: { platform: 'mobile' } };
export const Web = { args: { platform: 'web' } };
