/* =========================================================
   HERO VIDEO
   Picks the wide video on desktop and the vertical one on phones
   (data-src-wide / data-src-tall on the <video>), plays it muted
   in a loop, and offers a pause button. With reduced motion it
   stays on the poster image.
   ========================================================= */
import { prefersReducedMotion } from './motion.js';

export function initHeroVideo() {
  const video = document.querySelector('.hero__media');
  if (!video) return;
  const toggle = document.querySelector('.video-toggle');
  const tall = window.matchMedia('(max-aspect-ratio: 4/5)');

  const load = () => {
    const src = tall.matches ? video.dataset.srcTall : video.dataset.srcWide;
    video.poster = tall.matches ? video.dataset.posterTall : video.dataset.posterWide;
    if (prefersReducedMotion()) { setPaused(true); return; }
    if (video.getAttribute('src') !== src) { video.src = src; }
    video.play().catch(() => setPaused(true));
  };

  const setPaused = (paused) => {
    if (paused) video.pause(); else video.play().catch(() => {});
    if (toggle) toggle.setAttribute('aria-pressed', String(paused));
  };

  if (toggle) toggle.addEventListener('click', () => {
    if (!video.getAttribute('src')) { video.src = tall.matches ? video.dataset.srcTall : video.dataset.srcWide; }
    setPaused(!video.paused);
  });
  tall.addEventListener('change', load);
  load();
}
