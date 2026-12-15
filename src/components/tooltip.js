import '../tokens.css';
import './tooltip.css';

const arrows = {
  Right: new URL('../assets/tooltip-arrow-right.svg', import.meta.url),
  Left: new URL('../assets/tooltip-arrow-left.svg', import.meta.url),
  Top: new URL('../assets/tooltip-arrow-top.svg', import.meta.url),
  Bottom: new URL('../assets/tooltip-arrow-bottom.svg', import.meta.url),
};

export const tooltipSides = [
  'Right', 'Left', 'Top', 'Bottom',
  'Top left', 'Top right', 'Bottom left', 'Bottom right',
];

let tooltipId = 0;
const arrowDepth = 5.586;
const viewportInset = 8;

export function createTooltip({ text = 'Tooltip Tooltip', side = 'Right' } = {}) {
  const tooltip = document.createElement('span');
  tooltip.className = 'stillalive-tooltip';
  tooltip.setAttribute('role', 'tooltip');
  const label = document.createElement('span');
  label.textContent = text;
  const arrow = new Image();
  arrow.alt = '';
  tooltip.append(label, arrow);
  setSide(tooltip, side);
  return tooltip;
}

function setSide(tooltip, side) {
  tooltip.dataset.side = side;
  tooltip.lastElementChild.src = arrows[side.split(' ')[0]];
}

export function attachTooltip(trigger, {
  text, side = 'Right', enabled = () => true, repeatsLabel = false,
} = {}) {
  const tooltip = createTooltip({ text, side });
  tooltip.popover = 'manual';
  if (repeatsLabel) tooltip.setAttribute('aria-hidden', 'true');
  else {
    tooltip.id = 'stillalive-tooltip-' + ++tooltipId;
    trigger.setAttribute('aria-describedby', [trigger.getAttribute('aria-describedby'), tooltip.id].filter(Boolean).join(' '));
  }
  trigger.append(tooltip);
  let listeners;

  function show() {
    if (!trigger.isConnected || !enabled() || tooltip.matches(':popover-open')) return;
    tooltip.showPopover();
    fitTooltipToText(tooltip);
    positionTooltip(tooltip, trigger, side);
    listeners = new AbortController();
    const options = { signal: listeners.signal };
    window.addEventListener('resize', hide, options);
    window.addEventListener('scroll', hide, { ...options, capture: true });
  }

  function hide() {
    listeners?.abort();
    if (tooltip.matches(':popover-open')) tooltip.hidePopover();
  }

  trigger.addEventListener('pointerenter', event => {
    if (event.pointerType !== 'touch') show();
  });
  trigger.addEventListener('pointerleave', () => {
    if (!trigger.matches(':focus-visible')) hide();
  });
  trigger.addEventListener('focus', () => {
    if (trigger.matches(':focus-visible')) show();
  });
  trigger.addEventListener('blur', () => {
    if (!trigger.matches(':hover')) hide();
  });
  trigger.addEventListener('click', hide);
  trigger.addEventListener('keydown', event => {
    if (event.key === 'Escape' && tooltip.matches(':popover-open')) {
      event.preventDefault();
      event.stopPropagation();
      hide();
    }
  });
  return { show, hide };
}

function fitTooltipToText(tooltip) {
  tooltip.style.inlineSize = '';
  const { width, height } = tooltip.getBoundingClientRect();
  const text = document.createRange();
  text.selectNodeContents(tooltip.firstElementChild);
  const longestLine = Math.max(0, ...Array.from(text.getClientRects(), line => line.width));
  const style = getComputedStyle(tooltip);
  const padding = parseFloat(style.paddingInlineStart) + parseFloat(style.paddingInlineEnd);
  const fittedWidth = Math.ceil(longestLine + padding);

  if (fittedWidth < width) {
    tooltip.style.inlineSize = fittedWidth + 'px';
    if (tooltip.getBoundingClientRect().height > height) tooltip.style.inlineSize = '';
  }
}

function positionTooltip(tooltip, trigger, preferredSide) {
  const anchor = trigger.getBoundingClientRect();
  const { width, height } = tooltip.getBoundingClientRect();
  const viewportWidth = document.documentElement.clientWidth;
  const viewportHeight = document.documentElement.clientHeight;
  const [preferred, align] = preferredSide.split(' ');
  const room = {
    Right: anchor.left,
    Left: viewportWidth - anchor.right,
    Top: viewportHeight - anchor.bottom,
    Bottom: anchor.top,
  };
  const opposite = { Right: 'Left', Left: 'Right', Top: 'Bottom', Bottom: 'Top' };
  const horizontal = preferred === 'Left' || preferred === 'Right';
  let direction = preferred;
  if (horizontal && width + arrowDepth + viewportInset > room[preferred]) {
    const other = opposite[preferred];
    direction = width + arrowDepth + viewportInset <= room[other] ? other : room.Top >= room.Bottom ? 'Top' : 'Bottom';
  } else if (!horizontal && height + arrowDepth + viewportInset > room[preferred] && room[opposite[preferred]] > room[preferred]) {
    direction = opposite[preferred];
  }

  setSide(tooltip, direction + (align ? ' ' + align : ''));
  const anchorX = anchor.left + anchor.width / 2;
  const anchorY = anchor.top + anchor.height / 2;
  const arrowX = align === 'left' ? 30 : align === 'right' ? width - 30 : width / 2;
  const candidateX = { Right: anchor.left - width - arrowDepth, Left: anchor.right + arrowDepth };
  const candidateY = { Top: anchor.bottom + arrowDepth, Bottom: anchor.top - height - arrowDepth };
  const left = clamp(candidateX[direction] ?? anchorX - arrowX, viewportInset, viewportWidth - width - viewportInset);
  const top = clamp(candidateY[direction] ?? anchorY - height / 2, viewportInset, viewportHeight - height - viewportInset);
  tooltip.style.left = left + 'px';
  tooltip.style.top = top + 'px';
  tooltip.style.setProperty('--tooltip-arrow-x', clamp(anchorX - left, 14, width - 14) + 'px');
  tooltip.style.setProperty('--tooltip-arrow-y', clamp(anchorY - top, 12, height - 12) + 'px');
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(value, max));
}
