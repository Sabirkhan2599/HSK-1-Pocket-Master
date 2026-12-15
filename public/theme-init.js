// Apply dark mode before the page draws, so it never flashes white.
// A separate file (not inline) so the site's Content Security Policy can forbid inline scripts.
(function () {
  try {
    var t = localStorage.getItem('hsk_theme') || 'system';
    var dark = t === 'dark' || (t === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
    if (dark) document.documentElement.classList.add('dark');
  } catch (e) {}
})();
