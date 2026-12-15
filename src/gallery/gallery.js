import '../tokens.css';
import { createButtonIcon } from '../components/controls.js';
import { createFilter } from '../components/filter.js';
import { createFooter } from '../components/footer.js';
import { createHeader } from '../components/header.js';
import { createViewer } from '../components/viewer.js';
import { galleryFilters } from './gallery-filters.js';
import './gallery.css';

function getColumnCount(width) {
  if (width < 842) return 2;
  if (width < 1024) return 3;
  return Math.min(7, 4 + Math.floor((width - 1024) / 256));
}

function createWorkTile(work, index, eagerCount, onOpen) {
  const tile = document.createElement('li');
  const button = document.createElement('button');
  button.type = 'button';
  const image = new Image(work.width, work.height);
  image.alt = work.alt;
  image.loading = index < eagerCount ? 'eager' : 'lazy';
  image.decoding = 'async';
  image.src = work.src;
  button.addEventListener('click', () => onOpen(work, button));
  button.append(image);
  tile.append(button);
  return tile;
}

export function createGallery(works, { initialWork, about } = {}) {
  const page = document.createElement('div');
  page.className = 'stillalive-gallery';
  const filterSlot = document.createElement('div');
  const viewerSlot = document.createElement('div');
  const topBar = document.createElement('div');
  topBar.className = 'stillalive-gallery__bar';

  const main = document.createElement('main');
  main.className = 'stillalive-gallery__main';

  const grid = document.createElement('ul');
  grid.className = 'stillalive-gallery__grid';
  grid.setAttribute('aria-label', 'Работы Stillalive');

  const empty = document.createElement('p');
  empty.className = 'stillalive-gallery__empty';
  empty.setAttribute('role', 'status');
  empty.textContent = 'В этой категории пока нет работ.';
  main.append(grid, empty);
  if (about) main.append(about);

  const footer = createFooter();
  footer.tabIndex = -1;
  const header = createHeader({
    onContacts() {
      footer.focus({ preventScroll: true });
      footer.scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
    },
  });
  const backToTop = createButtonIcon({
    icon: 'ArrowNavUp',
    label: 'Наверх',
    onClick: scrollToTop,
  });
  backToTop.classList.add('stillalive-gallery__top');
  topBar.append(header, filterSlot);
  page.append(topBar, viewerSlot, main, footer, backToTop);

  let previousScroll = Math.max(0, window.scrollY);
  let hiddenOffset = 0;
  let scrollingToTop = false;
  let viewer;
  let returnScroll = 0;
  let returnFocus;

  function resizeViewer() {
    viewer?.resize((window.visualViewport?.height ?? window.innerHeight) - 62);
  }

  function scrollNaturally(top) {
    scrollingToTop = false;
    delete topBar.dataset.revealing;
    hiddenOffset = Math.min(top, topBar.offsetHeight);
    topBar.style.setProperty('--gallery-bar-top', -hiddenOffset + 'px');
    window.scrollTo({ top, behavior: 'instant' });
    previousScroll = Math.max(0, window.scrollY);
  }

  function openViewer(work, button) {
    if (!viewer) returnScroll = Math.max(0, window.scrollY);
    viewer?.dispose();
    returnFocus = button;
    viewer = createViewer(work, { onClose: closeViewer, onExitFullscreen: scrollToViewer });
    header.hidden = true;
    viewerSlot.replaceChildren(viewer.panel);
    scrollToViewer();
    viewer.focus();
    viewer.showHint();
  }

  function scrollToViewer() {
    resizeViewer();
    scrollNaturally(Math.round(viewerSlot.getBoundingClientRect().top + window.scrollY));
  }

  function closeViewer() {
    viewer.dispose();
    viewer = undefined;
    viewerSlot.replaceChildren();
    header.hidden = false;
    scrollNaturally(returnScroll);
    (returnFocus?.isConnected ? returnFocus : grid.querySelector('button'))?.focus({ preventScroll: true });
    returnFocus = undefined;
  }

  function scrollToTop() {
    scrollingToTop = true;
    updateTopBar();
    window.scrollTo({ top: 0, behavior: scrollBehavior() });
    if (window.scrollY === 0) finishScrollToTop();
  }

  function finishScrollToTop() {
    if (!scrollingToTop) return;
    scrollingToTop = false;
    updateTopBar();
    if (window.scrollY === 0) (viewer ? filterSlot : header).querySelector('button')?.focus({ preventScroll: true });
  }

  function updateTopBar() {
    const scroll = Math.max(0, window.scrollY);
    if (scrollingToTop) {
      delete topBar.dataset.revealing;
      hiddenOffset = Math.min(scroll, topBar.offsetHeight);
      topBar.style.setProperty('--gallery-bar-top', -hiddenOffset + 'px');
      previousScroll = scroll;
      if (scroll === 0) finishScrollToTop();
      return;
    }
    if (scroll < previousScroll && hiddenOffset > 0) topBar.dataset.revealing = '';
    else if (scroll > previousScroll) delete topBar.dataset.revealing;
    if (scroll < previousScroll || scroll === 0) hiddenOffset = 0;
    else hiddenOffset = Math.min(topBar.offsetHeight, hiddenOffset + scroll - previousScroll);
    topBar.style.setProperty('--gallery-bar-top', -hiddenOffset + 'px');
    previousScroll = scroll;
  }
  window.addEventListener('scroll', updateTopBar, { passive: true });
  window.addEventListener('resize', resizeViewer);
  window.visualViewport?.addEventListener('resize', resizeViewer);
  document.addEventListener('scrollend', finishScrollToTop);

  let width = 0;
  let compact = false;
  let filterLayout = '';
  let selected = 'all';
  let visible = works;
  let tiles = [];

  function layoutTiles() {
    const gridWidth = grid.clientWidth;
    if (!gridWidth || !tiles.length) return;
    const columns = getColumnCount(width);
    const styles = getComputedStyle(grid);
    const columnGap = parseFloat(styles.columnGap);
    const rowGap = parseFloat(styles.rowGap);
    const columnWidth = (gridWidth - columnGap * (columns - 1)) / columns;
    const heights = Array(columns).fill(0);

    tiles.forEach((tile, index) => {
      const col = heights.indexOf(Math.min(...heights));
      const { width: imageWidth, height: imageHeight } = visible[index];
      tile.style.inlineSize = columnWidth + 'px';
      tile.style.translate = (col * (columnWidth + columnGap)) + 'px ' + heights[col] + 'px';
      heights[col] += columnWidth * imageHeight / imageWidth + rowGap;
    });
    grid.style.blockSize = Math.ceil(Math.max(...heights) - rowGap) + 'px';
  }

  function renderTiles() {
    visible = selected === 'all' ? works : works.filter(work => work.filters.includes(selected));
    if (compact) {
      visible = [...visible].sort((a, b) => (
        (a.compactOrder ?? Number.MAX_SAFE_INTEGER) - (b.compactOrder ?? Number.MAX_SAFE_INTEGER)
      ));
    }
    tiles = visible.map((work, index) => createWorkTile(work, index, getColumnCount(width), openViewer));
    grid.replaceChildren(...tiles);
    grid.hidden = !tiles.length;
    empty.hidden = !!tiles.length;
    layoutTiles();
    resizeViewer();
  }

  function updateSize(nextWidth) {
    if (nextWidth === width) return;
    width = nextWidth;
    const nextCompact = width < 842;
    if (nextCompact !== compact) {
      compact = nextCompact;
      renderTiles();
    }
    const fits = width >= 1024 ? 'All' : width >= 408 ? '>3' : '<3';
    const inlineLimit = width >= 640 ? 5 : 3;
    const menuPlatform = window.innerWidth <= 768 || fits === '<3' ? 'mobile' : 'web';
    const nextLayout = fits === '>3' ? fits + inlineLimit + menuPlatform : fits;
    if (nextLayout !== filterLayout) {
      filterLayout = nextLayout;
      filterSlot.replaceChildren(createFilter({
        items: galleryFilters,
        selected,
        fits,
        inlineLimit,
        menuPlatform,
        onSelect(item) {
          selected = item.id;
          renderTiles();
        },
      }));
    }
    layoutTiles();
  }

  renderTiles();
  let pendingInitialWork = initialWork;
  let resizeFrame = 0;
  const resizeObserver = new ResizeObserver(([entry]) => {
    if (!page.isConnected) {
      viewer?.dispose();
      window.removeEventListener('scroll', updateTopBar);
      window.removeEventListener('resize', resizeViewer);
      window.visualViewport?.removeEventListener('resize', resizeViewer);
      document.removeEventListener('scrollend', finishScrollToTop);
      cancelAnimationFrame(resizeFrame);
      resizeObserver.disconnect();
      return;
    }
    if (entry.contentRect.width === width) return;
    cancelAnimationFrame(resizeFrame);
    resizeFrame = requestAnimationFrame(() => {
      if (!page.isConnected) return;
      updateSize(entry.contentRect.width);
      resizeViewer();
      if (pendingInitialWork) {
        openViewer(pendingInitialWork);
        pendingInitialWork = undefined;
      }
    });
  });
  resizeObserver.observe(page);
  return page;
}

function scrollBehavior() {
  return matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';
}
