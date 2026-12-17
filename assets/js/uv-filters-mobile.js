/* Mobile filter collapse for the programs finder.
   Adds a "Filters" button above the filter bar below 760px so the first program
   is visible without scrolling. Desktop (761px and up) is untouched.
   Revert: remove this script tag (and the .pf-toggle rules in palette-building.css). */
(function () {
  function label() {
    var lang = (document.documentElement.getAttribute('lang') || 'en').toLowerCase();
    return lang.indexOf('ar') === 0 ? 'الفلاتر' : 'Filters';
  }
  function countActive(root) {
    var n = 0;
    var cols = root.querySelectorAll('#pfC button.on');
    for (var i = 0; i < cols.length; i++) {
      if (parseInt(cols[i].getAttribute('data-v'), 10) >= 0) n++;
    }
    var yrs = root.querySelectorAll('#pfY button.on');
    for (var j = 0; j < yrs.length; j++) {
      if (parseInt(yrs[j].getAttribute('data-v'), 10) > 0) n++;
    }
    var q = document.getElementById('pfQ');
    var s = document.getElementById('pfS');
    var o = document.getElementById('pfO');
    if (q && q.value.trim()) n++;
    if (s && s.value.trim()) n++;
    if (o && o.value !== '0') n++;
    return n;
  }
  function build() {
    var root = document.getElementById('finder');
    if (!root) return false;
    var bar = root.querySelector('.pf-bar');
    if (!bar) return false;
    if (!bar.id) bar.id = 'pfBar';
    var btn = root.querySelector('.pf-toggle');
    if (!btn) {
      btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'pf-toggle';
      btn.setAttribute('aria-expanded', 'false');
      btn.setAttribute('aria-controls', 'pfBar');
      btn.innerHTML = '<span class="pf-tl">' + label() + '</span>' +
                      '<span class="pf-tn" aria-hidden="true">0</span>' +
                      '<span class="pf-tc2" aria-hidden="true">&#9662;</span>';
      root.insertBefore(btn, bar);
    }
    function sync() {
      var n = countActive(root);
      var badge = btn.querySelector('.pf-tn');
      if (badge) badge.textContent = String(n);
      btn.classList.toggle('has', n > 0);
      var tl = btn.querySelector('.pf-tl');
      if (tl) tl.textContent = label();
      btn.setAttribute('aria-label', n > 0 ? label() + ' (' + n + ')' : label());
    }
    btn.addEventListener('click', function () {
      var open = root.classList.toggle('pf-open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (open) {
        // put the first filter row in view so it is reachable one-handed
        try { btn.scrollIntoView({block: 'start'}); } catch (e) { }
      }
      sync();
    });
    ['click', 'input', 'change'].forEach(function (ev) {
      root.addEventListener(ev, function () { setTimeout(sync, 0); }, true);
    });
    sync();
    return true;
  }
  function start() {
    if (build()) return;
    var tries = 0;
    var t = setInterval(function () {
      tries++;
      if (build() || tries > 40) clearInterval(t);
    }, 100);
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();
