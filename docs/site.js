// Theme toggle: dark by default, the choice is remembered in this browser.
(function () {
  var root = document.documentElement;
  var btn = document.getElementById('theme-toggle');
  var meta = document.querySelector('meta[name="theme-color"]');
  function paint() {
    var light = root.dataset.theme === 'light';
    btn.textContent = light ? 'LIGHT' : 'DARK';
    if (meta) meta.setAttribute('content', light ? '#F6F2EA' : '#0E0D0C');
  }
  paint();
  btn.addEventListener('click', function () {
    root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
    try { localStorage.setItem('nf-theme-v2', root.dataset.theme); } catch (e) {}
    paint();
  });
})();

// Expandable rows in Publications and News.
document.querySelectorAll('.entry > button').forEach(function (b) {
  b.addEventListener('click', function () {
    var entry = b.parentElement;
    var open = entry.getAttribute('data-open') === 'true';
    entry.setAttribute('data-open', String(!open));
    b.setAttribute('aria-expanded', String(!open));
  });
});
