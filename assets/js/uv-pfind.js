/* homepage: find your program - filters the six program rows already on the page.
   No data is fetched and nothing is invented: it only hides rows that do not match. */
(function () {
  var q = document.getElementById('pfindQ');
  var list = document.getElementById('pfindL');
  if (!q || !list) return;
  var items = [].slice.call(list.querySelectorAll('li'));
  var none = document.getElementById('pfindE');
  var count = document.getElementById('pfindN');
  var all = count ? (count.getAttribute('data-all') || count.textContent) : '';
  var lang = document.documentElement.lang === 'en' ? 'en' : 'ar';

  function norm(s) {
    return String(s || '')
      .toLowerCase()
      .replace(/[\u0623\u0625\u0622]/g, '\u0627')
      .replace(/\u0649/g, '\u064a')
      .replace(/\u0629/g, '\u0647')
      .replace(/[\u064b-\u0652]/g, '')
      .replace(/\s+/g, ' ');
  }

  function run() {
    var v = norm(q.value.trim());
    var n = 0;
    items.forEach(function (li) {
      var hit = !v || norm(li.textContent).indexOf(v) > -1;
      if (hit) { li.hidden = false; n++; } else { li.hidden = true; }
    });
    if (none) none.hidden = n > 0;
    if (count) {
      count.textContent = v ? (lang === 'en' ? n + ' of ' + items.length : n + ' \u0645\u0646 ' + items.length) : all;
    }
  }

  q.addEventListener('input', run);
  q.addEventListener('search', run);
  run();
})();
