import { createSelector } from './controls.js';
import { createListMenu } from './list-menu.js';

const choices = ['50%', '100%', '150%'].map(label => ({ label }));

function renderSelector({ label }) {
  const frame = document.createElement('div');
  frame.style.position = 'relative';
  const button = createSelector({ label, onClick: toggle });
  const panel = document.createElement('div');
  panel.hidden = true;
  panel.style.cssText = 'position:absolute;inset-block-start:100%;inset-inline-start:50%;translate:-50% 0';
  panel.append(createListMenu({
    platform: 'web',
    items: choices,
    onSelect: choice => {
      button.firstChild.textContent = choice.label;
      close();
    },
  }));
  frame.append(button, panel);

  function close({ returnFocus = true } = {}) {
    panel.hidden = true;
    button.setAttribute('aria-expanded', 'false');
    if (returnFocus) button.focus();
  }

  function toggle() {
    if (!panel.hidden) {
      close();
      return;
    }
    panel.hidden = false;
    button.setAttribute('aria-expanded', 'true');
    panel.querySelector('button').focus();
  }

  frame.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !panel.hidden) close();
  });
  frame.addEventListener('focusout', event => {
    if (!panel.hidden && !frame.contains(event.relatedTarget)) close({ returnFocus: false });
  });
  return frame;
}

export default {
  title: 'Components/Selector',
  render: renderSelector,
  args: { label: '100%' },
  parameters: { layout: 'centered' },
};

export const Default = {};
export const AtFiftyPercent = { args: { label: '50%' } };
