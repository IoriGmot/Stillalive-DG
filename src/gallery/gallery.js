import '../tokens.css';
import { createButtonIcon } from '../components/controls.js';
import { createFilter } from '../components/filter.js';
import { createFooter } from '../components/footer.js';
import { createHeader } from '../components/header.js';
import { galleryFilters } from './gallery-filters.js';
import './gallery.css';

function getColumnCount(width) {
  if (width < 842) return 2;
  if (width < 1024) return 3;
  return Math.min(7, 4 + Math.floor((width - 1024) / 256));
}

function createWorkTile(work, index, eagerCount) {
  const tile = document.createElement('li');
  const image = new Image(work.width, work.height);
  image.alt = work.alt;
  image.loading = index < eagerCount ? 'eager' : 'lazy';
  image.decoding = 'async';
  image.src = work.src;
  tile.append(image);
  return tile;
}

export function createGallery(works) {
  const page = document.createElement('div');
  page.className = 'stillalive-gallery';
  const filterSlot = document.createElement('div');

  const main = document.createElement('main');
  main.className = 'stillalive-gallery__main';

  const grid = document.createElement('ul');
  grid.className = 'stillalive-gallery__grid';
  grid.setAttribute('aria-label', 'Работы Stillalive');

  const empty = document.createElement('p');
  empty.className = 'stillalive-gallery__empty';
  empty.setAttribute('role', 'status');
  empty.textContent = 'В этой категории пока нет работ.';
  main.append(grid, empty);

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
    onClick() {
      header.querySelector('button').focus({ preventScroll: true });
      page.scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
    },
  });
  backToTop.classList.add('stillalive-gallery__top');
  page.append(header, filterSlot, main, footer, backToTop);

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
    tiles = visible.map((work, index) => createWorkTile(work, index, getColumnCount(width)));
    grid.replaceChildren(...tiles);
    grid.hidden = !tiles.length;
    empty.hidden = !!tiles.length;
    layoutTiles();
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
    const nextLayout = fits === '>3' ? fits + inlineLimit : fits;
    if (nextLayout !== filterLayout) {
      filterLayout = nextLayout;
      filterSlot.replaceChildren(createFilter({
        items: galleryFilters,
        selected,
        fits,
        inlineLimit,
        onSelect(item) {
          selected = item.id;
          renderTiles();
        },
      }));
    }
    layoutTiles();
  }

  renderTiles();
  let resizeFrame = 0;
  const resizeObserver = new ResizeObserver(([entry]) => {
    if (!page.isConnected) {
      cancelAnimationFrame(resizeFrame);
      resizeObserver.disconnect();
      return;
    }
    if (entry.contentRect.width === width) return;
    cancelAnimationFrame(resizeFrame);
    resizeFrame = requestAnimationFrame(() => {
      if (page.isConnected) updateSize(entry.contentRect.width);
    });
  });
  resizeObserver.observe(page);
  return page;
}

function scrollBehavior() {
  return matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';
}
