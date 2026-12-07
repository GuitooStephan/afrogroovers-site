/* =========================================================
   COUNTDOWN – "68 days to go" on the Coming up card.
   Set the date on the element: <span data-countdown="2027-02-13">.
   ========================================================= */
export function initCountdown() {
  document.querySelectorAll('[data-countdown]').forEach((el) => {
    const [y, m, d] = el.dataset.countdown.split('-').map(Number);
    const target = new Date(y, m - 1, d);
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const days = Math.round((target - today) / 86400000);
    const fr = el.querySelector('[lang="fr"]');
    const en = el.querySelector('[lang="en"]');
    if (days > 1) { fr.textContent = `J-${days}`; en.textContent = `${days} days to go`; }
    else if (days === 1) { fr.textContent = 'Demain !'; en.textContent = 'Tomorrow!'; }
    else if (days === 0) { fr.textContent = "C'est ce soir !"; en.textContent = 'Tonight!'; }
    else { el.hidden = true; }
  });
}
