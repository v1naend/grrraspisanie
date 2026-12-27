'use strict';
(() => {
  const root = document.documentElement;
  const mq = matchMedia('(prefers-color-scheme: dark)');
  const DEF = { theme: 'auto', accent: 'cobalt', font: 'medeo' };
  const prefs = { ...DEF };
  try { Object.assign(prefs, JSON.parse(localStorage.getItem('prefs2'))); } catch (e) {}
  function apply() {
    root.dataset.theme = prefs.theme === 'auto' ? (mq.matches ? 'dark' : 'light') : prefs.theme;
    root.dataset.accent = prefs.accent;
    root.dataset.font = prefs.font;
    document.querySelector('meta[name="theme-color"]').content = getComputedStyle(root).getPropertyValue('--hero').trim() || '#2747b8';
    document.querySelectorAll('[data-pref]').forEach((b) => b.setAttribute('aria-pressed', prefs[b.dataset.pref] === b.value));
  }
  mq.addEventListener('change', apply);
  addEventListener('DOMContentLoaded', () => {
    document.addEventListener('click', (e) => {
      const b = e.target.closest('[data-pref]');
      if (!b) return;
      prefs[b.dataset.pref] = b.value;
      try { localStorage.setItem('prefs2', JSON.stringify(prefs)); } catch (err) {}
      apply();
    });
    apply();
  });
  apply();
})();
