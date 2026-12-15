import { createButtonIcon, createScroll, createSelector, setScrollValue } from './controls.js';
import { createListMenu } from './list-menu.js';
import { attachTooltip } from './tooltip.js';
import './viewer.css';

const modes = [
  { id: 'height', label: 'Fit to height' },
  { id: 'width', label: 'Fit to width' },
  { id: 'actual', label: 'Zoom 100%' },
];

export function createViewer(work, { onClose, onExitFullscreen }) {
  const panel = document.createElement('section');
  panel.className = 'stillalive-viewer';
  panel.setAttribute('aria-label', 'Просмотр работы');

  const stage = document.createElement('div');
  stage.className = 'stillalive-viewer__stage';
  const image = new Image(work.width, work.height);
  image.src = work.src;
  image.alt = work.alt;
  image.draggable = false;
  stage.append(image);

  const back = createButtonIcon({ icon: 'ArrowNavLeft', label: 'Вернуться к галерее', onClick: closeViewer });
  back.classList.add('stillalive-viewer__back');
  const controls = document.createElement('div');
  controls.className = 'stillalive-viewer__controls';
  const selector = createSelector({ label: modes[0].label, onClick: toggleMenu });
  const zoomHint = attachTooltip(selector, {
    text: 'Ctrl + колесо мыши — изменить масштаб',
    side: 'Top right',
    enabled: () => !menu || menu.hidden,
  });
  const horizontal = createScroll({
    axis: 'X',
    onInput: value => { stage.scrollLeft = horizontalOverflow() * value / 100; },
  });
  const vertical = createScroll({
    axis: 'Y',
    onInput: value => { stage.scrollTop = verticalOverflow() * value / 100; },
  });
  horizontal.classList.add('stillalive-viewer__scroll');
  vertical.classList.add('stillalive-viewer__scroll');
  horizontal.hidden = vertical.hidden = true;
  const status = document.createElement('p');
  status.className = 'stillalive-viewer__status';
  status.setAttribute('role', 'status');
  controls.append(selector, status);
  panel.append(stage, back, controls, horizontal, vertical);

  let mode = 'height';
  let scale = 1;
  let availableHeight = 1;
  let pinch;
  let drag;
  let menu;
  let hintFrame;
  let hintTimer;
  let wasFullscreen = false;

  function layout() {
    const width = panel.clientWidth;
    if (!width) return;
    const fullscreen = document.fullscreenElement === panel;
    if (fullscreen) panel.style.blockSize = '';
    if (mode === 'height') scale = Math.min((fullscreen ? panel.clientHeight : availableHeight) / work.height, 1);
    if (mode === 'width') scale = width / work.width;
    if (mode === 'actual') scale = 1;
    const imageHeight = Math.round(work.height * scale);
    if (!fullscreen) panel.style.blockSize = Math.max(1, Math.min(imageHeight, work.height)) + 'px';
    image.style.inlineSize = Math.max(1, Math.round(work.width * scale)) + 'px';
    image.style.blockSize = Math.max(1, imageHeight) + 'px';
    const label = mode === 'actual' ? '100%' : modes.find(item => item.id === mode)?.label ?? Math.round(scale * 100) + '%';
    selector.firstChild.textContent = label;
    selector.setAttribute('aria-label', label);
    syncScrollbars();
  }

  function horizontalOverflow() { return stage.scrollWidth - stage.clientWidth; }
  function verticalOverflow() { return stage.scrollHeight - stage.clientHeight; }

  function syncScrollbars() {
    const maxX = horizontalOverflow();
    const maxY = verticalOverflow();
    horizontal.hidden = maxX <= 1;
    vertical.hidden = maxY <= 1;
    setScrollValue(horizontal, maxX > 1 ? stage.scrollLeft * 100 / maxX : 0);
    setScrollValue(vertical, maxY > 1 ? stage.scrollTop * 100 / maxY : 0);
    stage.toggleAttribute('data-pannable', !horizontal.hidden || !vertical.hidden);
  }

  stage.addEventListener('scroll', syncScrollbars, { passive: true });

  function centerImage() {
    stage.scrollLeft = horizontalOverflow() / 2;
    stage.scrollTop = verticalOverflow() / 2;
    syncScrollbars();
  }

  async function setMode(item) {
    closeMenu();
    selector.focus({ preventScroll: true });
    if (item.id === 'fullscreen') {
      await toggleFullscreen();
      return;
    }
    mode = item.id;
    layout();
    centerImage();
  }

  function toggleMenu() {
    if (menu) {
      closeMenu();
      return;
    }
    zoomHint.hide();
    const fullscreen = document.fullscreenElement === panel;
    menu = createListMenu({
      platform: 'web',
      items: [...modes, { id: 'fullscreen', label: fullscreen ? 'Exit full screen' : 'Enter full screen' }],
      onSelect: setMode,
    });
    controls.append(menu);
    selector.setAttribute('aria-expanded', 'true');
    menu.querySelector('button').focus({ preventScroll: true });
  }

  function closeMenu() {
    const openMenu = menu;
    menu = undefined;
    openMenu?.remove();
    selector.setAttribute('aria-expanded', 'false');
  }

  function closeViewer() {
    closeMenu();
    if (document.fullscreenElement === panel) toggleFullscreen();
    else onClose();
  }

  async function toggleFullscreen() {
    try {
      if (document.fullscreenElement === panel) await document.exitFullscreen();
      else await panel.requestFullscreen();
      status.textContent = '';
    } catch {
      status.textContent = 'Полноэкранный режим недоступен.';
    }
  }

  panel.addEventListener('fullscreenchange', () => {
    const fullscreen = document.fullscreenElement === panel;
    const exiting = wasFullscreen && !fullscreen;
    wasFullscreen = fullscreen;
    zoomHint.hide();
    layout();
    centerImage();
    if (exiting) requestAnimationFrame(() => {
      if (panel.isConnected && document.fullscreenElement !== panel) onExitFullscreen?.();
    });
  });

  controls.addEventListener('focusout', event => {
    if (!controls.contains(event.relatedTarget)) closeMenu();
  });
  panel.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    if (menu) {
      closeMenu();
      selector.focus({ preventScroll: true });
    } else if (document.fullscreenElement !== panel) {
      closeViewer();
    }
  });

  function zoom(nextScale, point) {
    const oldScale = scale;
    const stageRect = stage.getBoundingClientRect();
    const before = image.getBoundingClientRect();
    const x = (point.clientX - before.left) / oldScale;
    const y = (point.clientY - before.top) / oldScale;
    const limit = Math.max(4, panel.clientWidth / work.width);
    mode = 'custom';
    scale = Math.max(Math.min(availableHeight / work.height, 0.1), Math.min(limit, nextScale));
    layout();
    const after = image.getBoundingClientRect();
    stage.scrollLeft += after.left - stageRect.left + x * scale - (point.clientX - stageRect.left);
    stage.scrollTop += after.top - stageRect.top + y * scale - (point.clientY - stageRect.top);
  }

  panel.addEventListener('wheel', event => {
    if (!event.ctrlKey) return;
    event.preventDefault();
    zoomHint.hide();
    zoom(scale * Math.exp(-event.deltaY * 0.002), event);
  }, { passive: false });

  stage.addEventListener('touchstart', event => {
    if (event.touches.length !== 2) return;
    drag = undefined;
    pinch = Math.max(1, touchDistance(event.touches));
    if (event.cancelable) event.preventDefault();
  }, { passive: false });
  stage.addEventListener('touchmove', event => {
    if (pinch === undefined || event.touches.length !== 2) return;
    if (event.cancelable) event.preventDefault();
    const [first, second] = event.touches;
    const distance = Math.max(1, touchDistance(event.touches));
    zoom(scale * distance / pinch, {
      clientX: (first.clientX + second.clientX) / 2,
      clientY: (first.clientY + second.clientY) / 2,
    });
    pinch = distance;
  }, { passive: false });
  for (const type of ['touchend', 'touchcancel']) {
    stage.addEventListener(type, () => { pinch = undefined; });
  }

  stage.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0 || !stage.hasAttribute('data-pannable')) return;
    drag = [event.clientX, event.clientY, stage.scrollLeft, stage.scrollTop];
    stage.setPointerCapture(event.pointerId);
  });
  stage.addEventListener('pointermove', event => {
    if (!drag) return;
    stage.scrollLeft = drag[2] + drag[0] - event.clientX;
    stage.scrollTop = drag[3] + drag[1] - event.clientY;
  });
  stage.addEventListener('lostpointercapture', () => { drag = undefined; });

  return {
    panel,
    focus() { back.focus({ preventScroll: true }); },
    showHint() {
      hintFrame = requestAnimationFrame(() => {
        hintFrame = requestAnimationFrame(() => {
          zoomHint.show();
          hintTimer = setTimeout(zoomHint.hide, 4500);
        });
      });
    },
    dispose() {
      cancelAnimationFrame(hintFrame);
      clearTimeout(hintTimer);
      zoomHint.hide();
    },
    resize(height) {
      availableHeight = Math.max(1, height);
      layout();
      if (mode === 'height') centerImage();
    },
  };
}

function touchDistance(touches) {
  const [first, second] = touches;
  return Math.hypot(first.clientX - second.clientX, first.clientY - second.clientY);
}
