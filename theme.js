(() => {
  const toggle = document.querySelector('[data-theme-toggle]');
  if (!toggle) return;

  const storageKey = 'barrett-exhibit-theme';
  const savedTheme = localStorage.getItem(storageKey);

  function applyTheme(theme) {
    const isDark = theme === 'dark';
    document.body.dataset.theme = isDark ? 'dark' : 'light';
    toggle.setAttribute('aria-pressed', String(isDark));
    toggle.setAttribute('aria-label', `Switch to ${isDark ? 'light' : 'dark'} mode`);
    toggle.title = `Switch to ${isDark ? 'light' : 'dark'} mode`;
    toggle.querySelector('.theme-toggle-label').textContent = isDark ? 'LIGHT' : 'DARK';
    toggle.querySelector('[aria-hidden="true"]').textContent = isDark ? '☀' : '☾';
  }

  applyTheme(savedTheme === 'dark' ? 'dark' : 'light');

  toggle.addEventListener('click', () => {
    const nextTheme = document.body.dataset.theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem(storageKey, nextTheme);
    applyTheme(nextTheme);
  });
})();
