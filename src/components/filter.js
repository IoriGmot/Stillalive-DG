import { createFilterButton } from './controls.js';
import { createListMenu } from './list-menu.js';
import './filter.css';

export function createFilter({
  items = [], selected = items[0]?.id, fits = 'All', showLayers = false,
  inlineLimit = showLayers ? 6 : 3,
  menuPlatform = fits === '<3' ? 'mobile' : 'web', onSelect,
} = {}) {
  const root = document.createElement('div');
  root.className = 'stillalive-filter';
  root.dataset.fits = fits;
  root.setAttribute('role', 'group');
  root.setAttribute('aria-label', 'Фильтры галереи');

  const strip = document.createElement('div');
  strip.className = 'stillalive-filter__strip';
  root.append(strip);

  const mobile = fits === '<3';
  const medium = fits === '>3';
  const fullscreenMenu = menuPlatform === 'mobile';
  const count = mobile ? 0 : medium ? inlineLimit : items.length;
  const menuItems = items.slice(count);
  const defaultLabel = mobile ? 'Все работы' : 'Ещё фильтры';
  const inline = [];
  let trigger;
  let overlay;

  function selectedMenuItem() {
    return menuItems.find(item => item.id === selected);
  }

  function select(item) {
    selected = item.id;
    for (const entry of inline) {
      entry.button.toggleAttribute('data-selected', entry.item.id === selected);
      entry.button.setAttribute('aria-pressed', String(entry.item.id === selected));
    }
    if (trigger) {
      const active = selectedMenuItem();
      trigger.firstChild.textContent = active?.label ?? defaultLabel;
      trigger.toggleAttribute('data-selected', mobile || Boolean(active));
    }
    close();
    onSelect?.(item);
  }

  function close({ returnFocus = true } = {}) {
    if (!overlay || overlay.hidden) return;
    if (overlay.open) overlay.close();
    overlay.hidden = true;
    trigger.setAttribute('aria-expanded', 'false');
    trigger.lastChild.src = closedChevron;
    if (returnFocus) trigger.focus();
  }

  function toggle() {
    if (!overlay.hidden) {
      close();
      return;
    }
    overlay.hidden = false;
    trigger.setAttribute('aria-expanded', 'true');
    trigger.lastChild.src = openChevron;
    if (fullscreenMenu) overlay.showModal();
    overlay.querySelector('button')?.focus();
  }

  for (const item of items.slice(0, count)) {
    const button = createFilterButton({ label: item.label, selected: item.id === selected, onClick: () => select(item) });
    inline.push({ item, button });
    strip.append(button);
  }

  if (mobile || medium) {
    const active = selectedMenuItem();
    trigger = createFilterButton({
      label: active?.label ?? defaultLabel,
      control: 'Closed',
      selected: mobile || Boolean(active),
      onClick: toggle,
    });
    overlay = document.createElement(fullscreenMenu ? 'dialog' : 'div');
    overlay.className = 'stillalive-filter__overlay';
    overlay.hidden = true;
    if (fullscreenMenu) {
      overlay.setAttribute('aria-label', 'Фильтры галереи');
      overlay.addEventListener('cancel', event => {
        event.preventDefault();
        close();
      });
    } else {
      root.addEventListener('focusout', event => {
        if (!root.contains(event.relatedTarget) && !overlay.hidden) close({ returnFocus: false });
      });
      root.addEventListener('keydown', event => {
        if (event.key === 'Escape' && !overlay.hidden) {
          event.stopPropagation();
          close();
        }
      });
    }
    overlay.append(createListMenu({ platform: menuPlatform, items: menuItems, onSelect: select, onClose: close }));
    root.append(trigger, overlay);
  }

  return root;
}

const closedChevron = new URL('../assets/chevron-down.svg', import.meta.url);
const openChevron = new URL('../assets/chevron-up.svg', import.meta.url);
