/* =========================================================
   LANGUAGE (FR / EN)
   Every text exists twice: <span lang="fr">…</span><span lang="en">…</span>.
   CSS hides the language that is not active (see base/utilities.css).
   French is the default; the choice is remembered in the browser.
   ========================================================= */
const KEY = 'ag-lang';

export function initLanguage() {
  let lang = 'fr';
  try { lang = localStorage.getItem(KEY) || (navigator.language.startsWith('fr') ? 'fr' : 'en'); } catch { /* storage blocked: keep French */ }
  apply(lang);

  document.querySelectorAll('[data-set-lang]').forEach((button) => {
    button.addEventListener('click', () => {
      apply(button.dataset.setLang);
      try { localStorage.setItem(KEY, button.dataset.setLang); } catch { /* ignore */ }
    });
  });
}

function apply(lang) {
  document.documentElement.dataset.lang = lang;
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-set-lang]').forEach((b) =>
    b.setAttribute('aria-pressed', String(b.dataset.setLang === lang)));
}
