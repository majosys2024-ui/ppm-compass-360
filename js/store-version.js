/* One place for the version numbers shown next to the Microsoft Marketplace listing.
   Update STORE when Microsoft approves a new package.
   Elements: <span data-ver="store">, <span data-ver="store-date">, <a data-store-link>. */
(function () {
  var V = {
    store: 'v1.9.0.2',
    'store-date': '7 December 2026'
  };
  var URL = 'https://marketplace.microsoft.com/en-us/product/WA200013694?tab=Overview';
  function apply() {
    document.querySelectorAll('[data-ver]').forEach(function (el) {
      var v = V[el.getAttribute('data-ver')];
      if (v) el.textContent = v;
    });
    document.querySelectorAll('a[data-store-link]').forEach(function (a) {
      a.href = URL;
      a.target = '_blank';
      a.rel = 'noopener';
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', apply);
  else apply();
})();
