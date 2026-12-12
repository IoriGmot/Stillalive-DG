const assets = {
  ChevronDown: [new URL('../assets/chevron-down.svg', import.meta.url), 16],
  ChevronUP: [new URL('../assets/chevron-up.svg', import.meta.url), 16],
  Cross: [new URL('../assets/cross.svg', import.meta.url), 24],
  General: [new URL('../assets/general.svg', import.meta.url), 24],
  ArrowNavLeft: [new URL('../assets/arrow-nav-left.svg', import.meta.url), 24],
  ArrowNavUp: [new URL('../assets/arrow-nav-up.svg', import.meta.url), 24],
};

const inkChevron = new URL('../assets/chevron-down-ink.svg', import.meta.url);

export const iconNames = Object.keys(assets);

export function createIcon(name, { ink = false } = {}) {
  const [url, size] = assets[name];
  const image = new Image(size, size);
  image.src = ink && name === 'ChevronDown' ? inkChevron : url;
  image.alt = '';
  return image;
}
