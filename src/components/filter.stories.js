import { createFilter } from './filter.js';

const items = [
  'Все работы', 'Набитые тату', 'Чёрно-белое', 'Цветное', 'Аниме',
  'Япония', 'Хтонь', 'Лайнарт', 'Шейдинг', 'Процесски',
].map((label, id) => ({ label, id }));

export default {
  title: 'Components/Filter',
  render: ({ fits, width, showLayers, inlineLimit, menuPlatform }) => {
    const frame = document.createElement('div');
    frame.style.inlineSize = width + 'px';
    frame.style.maxInlineSize = '100%';
    frame.append(createFilter({ items, fits, showLayers, inlineLimit, menuPlatform, selected: fits === '<3' ? 0 : 1 }));
    return frame;
  },
  parameters: { layout: 'fullscreen' },
};

export const All = { args: { fits: 'All', width: 1920 } };
export const MoreThanThree = { args: { fits: '>3', width: 408 } };
export const ExtraLayers = { args: { fits: '>3', width: 768, showLayers: true } };
export const MobileOverflow = { args: { fits: '>3', width: 768, inlineLimit: 5, menuPlatform: 'mobile' } };
export const FewerThanThree = { args: { fits: '<3', width: 320 } };
