/* =========================================================
   SHORT CLIPS (vibe wall, home strip)
   <video data-clip> plays only while on screen, muted, looping.
   With reduced motion they stay on their poster image.
   ========================================================= */
import { prefersReducedMotion } from './motion.js';

export function initClips() {
  const clips = document.querySelectorAll('video[data-clip]');
  if (!clips.length || prefersReducedMotion()) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(({ target, isIntersecting }) => {
      if (isIntersecting) target.play().catch(() => {}); else target.pause();
    });
  }, { threshold: 0.3 });
  clips.forEach((clip) => observer.observe(clip));
}
