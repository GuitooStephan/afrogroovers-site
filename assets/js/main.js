/* =========================================================
   MAIN SCRIPT – loaded on every page as an ES module.
   Each feature lives in its own file in modules/ and only
   runs if the page has the matching element.
   ========================================================= */
import { initHeader } from './modules/header.js';
import { initLanguage } from './modules/lang.js';
import { initHeroVideo } from './modules/hero-video.js';
import { initClips } from './modules/clips.js';
import { initGallery } from './modules/gallery.js';
import { initCountdown } from './modules/countdown.js';

initLanguage();
initHeader();
initHeroVideo();
initClips();
initGallery();
initCountdown();
