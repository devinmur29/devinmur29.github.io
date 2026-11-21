(() => {
  const root = document.documentElement;
  const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
  const storageKey = 'color-theme';
  let preference;

  try {
    const savedTheme = window.localStorage.getItem(storageKey);
    if (savedTheme === 'dark' || savedTheme === 'light') {
      preference = savedTheme;
    }
  } catch {
    // The toggle still works on this page when storage is unavailable.
  }

  let toggle;
  function applyTheme() {
    const theme = preference ?? (systemTheme.matches ? 'dark' : 'light');
    root.dataset.bsTheme = theme;
    toggle?.setAttribute('aria-pressed', String(theme === 'dark'));
  }

  applyTheme();
  systemTheme.addEventListener('change', applyTheme);

  document.addEventListener('DOMContentLoaded', () => {
    toggle = document.querySelector('.theme-toggle');
    applyTheme();
    toggle.hidden = false;
    toggle.addEventListener('click', () => {
      preference = root.dataset.bsTheme === 'dark' ? 'light' : 'dark';
      applyTheme();
      try {
        window.localStorage.setItem(storageKey, preference);
      } catch {
        // The current page already reflects the selected theme.
      }
    });
  });
})();
