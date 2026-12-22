// Sets the colour theme before the first paint: the visitor's own choice if they made one, otherwise the system's.
// Every GoodDesigns page loads this in its <head>, ahead of its styles. The clones under /sites/ don't.
(() => {
  const KEY = 'gd-theme';
  const system = matchMedia('(prefers-color-scheme: dark)');
  const saved = () => { try { return localStorage.getItem(KEY); } catch (e) { return null; } };
  const systemTheme = () => (system.matches ? 'dark' : 'light');
  function apply() {
    const choice = saved();
    const theme = choice === 'dark' || choice === 'light' ? choice : systemTheme();
    document.documentElement.dataset.theme = theme;
    const toggle = document.getElementById('theme-toggle');
    if (toggle) toggle.setAttribute('aria-pressed', String(theme === 'dark'));
  }
  apply();
  system.addEventListener('change', apply);
  addEventListener('storage', (e) => { if (e.key === KEY || e.key === null) apply(); });
  document.addEventListener('DOMContentLoaded', () => {
    apply();
    document.getElementById('theme-toggle')?.addEventListener('click', () => {
      const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      // Choosing what the system already uses goes back to following it.
      try { if (next === systemTheme()) localStorage.removeItem(KEY); else localStorage.setItem(KEY, next); } catch (e) { /* lasts for this page */ }
      apply();
      document.documentElement.dataset.theme = next;
      document.getElementById('theme-toggle').setAttribute('aria-pressed', String(next === 'dark'));
    });
  });
})();
