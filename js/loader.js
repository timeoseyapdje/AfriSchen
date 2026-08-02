const MIN_VISIBLE_MS = 550;
const start = performance.now();

export function hideLoader() {
  const el = document.getElementById('loader');
  if (!el) return;
  const elapsed = performance.now() - start;
  const wait = Math.max(0, MIN_VISIBLE_MS - elapsed);
  setTimeout(() => {
    el.classList.add('is-hidden');
    setTimeout(() => el.remove(), 450);
  }, wait);
}
