/* =========================================================
   GALLERY (vibe wall)
   - Filter buttons: All / Photos / Videos (data-filter, data-type)
   - "Load more" shows the next batch of hidden items
   - Click a tile to open it full screen; arrows and Esc work
   ========================================================= */
const BATCH = 12;

export function initGallery() {
  const wall = document.querySelector('.wall');
  if (!wall) return;
  const items = [...wall.querySelectorAll('.wall__item')];
  const more = document.querySelector('[data-load-more]');
  let filter = 'all';
  let limit = BATCH;

  const render = () => {
    let shown = 0;
    items.forEach((item) => {
      const match = filter === 'all' || item.dataset.type === filter;
      const visible = match && shown < limit;
      if (match) shown += 1;
      item.hidden = !visible;
    });
    const total = items.filter((i) => filter === 'all' || i.dataset.type === filter).length;
    if (more) more.hidden = limit >= total;
  };

  document.querySelectorAll('[data-filter]').forEach((button) => {
    button.addEventListener('click', () => {
      filter = button.dataset.filter; limit = BATCH;
      document.querySelectorAll('[data-filter]').forEach((b) => b.setAttribute('aria-pressed', String(b === button)));
      render();
    });
  });
  if (more) more.addEventListener('click', () => { limit += BATCH; render(); });
  render();
  initLightbox(items);
}

function initLightbox(items) {
  const box = document.querySelector('.lightbox');
  if (!box) return;
  const stage = box.querySelector('.lightbox__stage');
  let index = 0;

  const visible = () => items.filter((i) => !i.hidden);
  const show = (i) => {
    const list = visible();
    index = (i + list.length) % list.length;
    const item = list[index];
    stage.replaceChildren();
    if (item.dataset.type === 'video') {
      const v = document.createElement('video');
      v.src = item.dataset.full; v.controls = true; v.autoplay = true; v.muted = true; v.loop = true; v.playsInline = true;
      stage.append(v);
    } else {
      const img = document.createElement('img');
      img.src = item.dataset.full; img.alt = item.querySelector('img')?.alt || '';
      stage.append(img);
    }
  };
  const open = (item) => { box.classList.add('is-open'); show(visible().indexOf(item)); box.querySelector('.lightbox__close').focus(); };
  const close = () => { box.classList.remove('is-open'); stage.replaceChildren(); };

  items.forEach((item) => item.querySelector('button')?.addEventListener('click', () => open(item)));
  box.querySelector('.lightbox__close').addEventListener('click', close);
  box.querySelector('.lightbox__prev').addEventListener('click', () => show(index - 1));
  box.querySelector('.lightbox__next').addEventListener('click', () => show(index + 1));
  box.addEventListener('click', (e) => { if (e.target === box) close(); });
  document.addEventListener('keydown', (e) => {
    if (!box.classList.contains('is-open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(index - 1);
    if (e.key === 'ArrowRight') show(index + 1);
  });
}
