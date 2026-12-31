const root = document.documentElement;
document.getElementById('theme').addEventListener('click', () => {
  const dark = root.dataset.theme
    ? root.dataset.theme === 'dark'
    : matchMedia('(prefers-color-scheme: dark)').matches;
  root.dataset.theme = dark ? 'light' : 'dark';
  try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {}
});

const filters = document.querySelectorAll('[data-f]');
filters.forEach(button => button.addEventListener('click', () => {
  filters.forEach(b => b.setAttribute('aria-pressed', b === button));
  document.querySelectorAll('[data-c]').forEach(li => {
    li.hidden = button.dataset.f !== 'all' && li.dataset.c !== button.dataset.f;
  });
}));
