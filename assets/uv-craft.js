/* ==========================================================================
   uv-craft.js — kb13 detail layer runtime (loaded last, deferred)
   Three jobs only:
     1. the desktop nav dropdowns open from the keyboard (they were hover-only)
     2. the current page is marked in the mobile drawer, which site.js builds
        from the nav text and drops the classes from
     3. the breadcrumb's last item carries aria-current="page"
   Revert: delete this one <script> line. Nothing else depends on it.
   ========================================================================== */
(function () {
  'use strict';
  var here = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  var ar = document.documentElement.lang === 'ar';

  /* ---- 1. keyboard-operable dropdowns ---------------------------------- */
  function navKeys() {
    var groups = document.querySelectorAll('.mnav > div');
    Array.prototype.forEach.call(groups, function (g) {
      var trigger = g.querySelector(':scope > .nl');
      var panel = g.querySelector(':scope > .dd');
      if (!trigger || !panel) return;
      if (trigger.tagName !== 'A') {
        trigger.setAttribute('tabindex', '0');
        trigger.setAttribute('role', 'button');
      }
      trigger.setAttribute('aria-haspopup', 'true');
      trigger.setAttribute('aria-expanded', 'false');
      var open = function (on) {
        g.classList.toggle('open', on);
        trigger.setAttribute('aria-expanded', on ? 'true' : 'false');
      };
      trigger.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown') {
          e.preventDefault();
          open(true);
          var first = panel.querySelector('a');
          if (first) first.focus();
        } else if (e.key === 'Escape') {
          open(false);
          trigger.focus();
        }
      });
      g.addEventListener('focusout', function (e) {
        if (!g.contains(e.relatedTarget)) open(false);
      });
      g.addEventListener('mouseleave', function () { open(false); });
    });
  }

  /* ---- 2. current page in the mobile drawer ---------------------------- */
  function drawerCurrent() {
    var links = document.querySelectorAll('.md-b a, .md-util a, .mdrawer a');
    Array.prototype.forEach.call(links, function (a) {
      var href = (a.getAttribute('href') || '').split('#')[0].split('/').pop().toLowerCase();
      if (href && href === here) {
        a.setAttribute('aria-current', 'page');
        a.classList.add('on');
      }
    });
  }

  /* ---- 3. breadcrumb --------------------------------------------------- */
  function crumb() {
    var c = document.querySelector('.crumb');
    if (!c) return;
    var last = c.querySelector('b, strong, [aria-current]');
    if (last && !last.hasAttribute('aria-current')) last.setAttribute('aria-current', 'page');
    if (!c.hasAttribute('aria-label')) c.setAttribute('aria-label', ar ? 'مسار التنقل' : 'Breadcrumb');
  }

  function run() {
    try { navKeys(); } catch (e) {}
    try { crumb(); } catch (e) {}
    // site.js builds the drawer on DOMContentLoaded; give it a beat, then mark it
    setTimeout(function () { try { drawerCurrent(); } catch (e) {} }, 60);
    setTimeout(function () { try { drawerCurrent(); } catch (e) {} }, 600);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
  else run();
})();

/* v312 · motion: soft page transitions + a scroll progress hairline.
   Both are inert under prefers-reduced-motion, and both are additive: with
   this file absent the site behaves exactly as before. */
(function(){
  if (window.__uv312) return; window.__uv312 = 1;
  var root = document.documentElement;
  root.classList.add('uv-js');
  var mq = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  var RM = !!(mq && mq.matches);

  if (!RM) {
    document.addEventListener('click', function(e){
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
      if (!a || (a.target && a.target !== '_self') || a.hasAttribute('download')) return;
      var href = a.getAttribute('href');
      if (!href || href.charAt(0) === '#' || /^(mailto|tel|javascript):/i.test(href)) return;
      var u; try { u = new URL(a.href, location.href); } catch(err) { return; }
      if (u.origin !== location.origin) return;
      if (u.pathname === location.pathname) return;
      if (!/\.html?$/.test(u.pathname)) return;
      e.preventDefault();
      root.classList.add('uv-leaving');
      setTimeout(function(){ location.href = a.href; }, 165);
    }, true);
    window.addEventListener('pageshow', function(){ root.classList.remove('uv-leaving'); });
  }

  function start(){
    if (document.getElementById('uv-prog')) return;
    var bar = document.createElement('div');
    bar.id = 'uv-prog'; bar.setAttribute('aria-hidden','true');
    document.body.appendChild(bar);
    var raf = 0;
    function paint(){
      raf = 0;
      var doc = document.documentElement;
      var max = doc.scrollHeight - window.innerHeight;
      var y = window.scrollY || doc.scrollTop || 0;
      var p = max > 240 ? Math.min(1, Math.max(0, y / max)) : 0;
      bar.style.transform = 'scaleX(' + p.toFixed(4) + ')';
      bar.className = (y > 40 && max > 240) ? 'on' : '';
    }
    window.addEventListener('scroll', function(){ if (!raf) raf = requestAnimationFrame(paint); }, {passive:true});
    window.addEventListener('resize', function(){ if (!raf) raf = requestAnimationFrame(paint); }, {passive:true});
    paint();
  }
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();
