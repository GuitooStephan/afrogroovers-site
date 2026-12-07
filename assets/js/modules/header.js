/* =========================================================
   HEADER
   1. Turns the header solid once the hero has scrolled away
      (pages without a hero have data-solid on the header).
   2. Opens and closes the burger menu on phones.
   ========================================================= */
export function initHeader() {
  const header = document.querySelector('.site-header');
  if (!header) return;

  // 1. Solid after the hero
  const hero = document.querySelector('.hero');
  if (hero && !header.hasAttribute('data-solid')) {
    const observer = new IntersectionObserver(([entry]) => {
      header.classList.toggle('is-solid', !entry.isIntersecting);
    }, { rootMargin: '-90px 0px 0px 0px' });
    observer.observe(hero);
  } else {
    header.classList.add('is-solid');
  }

  // 2. Burger menu
  const burger = header.querySelector('.burger');
  const nav = header.querySelector('.nav');
  if (!burger || !nav) return;
  const setOpen = (open) => {
    nav.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', String(open));
    if (open) header.classList.add('is-solid');
  };
  burger.addEventListener('click', () => setOpen(!nav.classList.contains('is-open')));
  nav.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });
}
