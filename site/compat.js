window.PNGS = ["badge-1","badge-2","badge-3","badge-4","badge-5","badge-6","icons","21910","21911","21916","21920","21939","21940","21941","21942","21943","21944","21945","21946","21952","21953","21954"];
window.RATIOS = [[".film",1],[".films:has(.big) .film:not(.big)",3],["#cardView",1],[".screen",0.5625],[".dots span",1],[".hero .vista",1],[".floaters .fl",0.86],[".cta .arr",1],[".fl",1],[".prod .pic",1],[".shelf img",1],[".vista",1.5],[".emblem",1]];
// For old phones (iPhone 5s and 6 on iOS 12, Android 7 with an old browser): it runs first, in the oldest language,
// and only adds what is missing. A new phone leaves here after a few quick questions. The style rules that go with
// the classes set here are made by build.js.
(function () {
  var root = document.documentElement;
  function lacks(owner, name, value) { if (owner && !owner[name]) owner[name] = value; }
  function css(name, value) { return !!(window.CSS && CSS.supports && CSS.supports(name, value)); }

  // ---------- small missing words ----------
  function replaceChildren() {
    while (this.lastChild) this.removeChild(this.lastChild);
    this.append.apply(this, arguments);
  }
  lacks(Element.prototype, 'replaceChildren', replaceChildren);
  lacks(DocumentFragment.prototype, 'replaceChildren', replaceChildren);
  lacks(Object, 'fromEntries', function (pairs) { var out = {}; Array.from(pairs).forEach(function (p) { out[p[0]] = p[1]; }); return out; });
  lacks(Object, 'hasOwn', function (o, k) { return Object.prototype.hasOwnProperty.call(o, k); });
  lacks(Array.prototype, 'at', function (i) { return this[i < 0 ? this.length + i : i]; });
  lacks(Array.prototype, 'flat', function () { return [].concat.apply([], this); });
  lacks(Array.prototype, 'flatMap', function (f, self) { return this.map(f, self).flat(); });
  lacks(window.Blob && Blob.prototype, 'arrayBuffer', function () {
    var blob = this;
    return new Promise(function (ok, no) { var r = new FileReader(); r.onload = function () { ok(r.result); }; r.onerror = no; r.readAsArrayBuffer(blob); });
  });
  lacks(window, 'IntersectionObserver', function (seen) { this.observe = function (el) { seen([{ isIntersecting: true, target: el, intersectionRatio: 1 }], this); }; this.unobserve = this.disconnect = function () {}; });
  lacks(window, 'ResizeObserver', function (changed) { this.observe = function (el) { addEventListener('resize', function () { changed([{ target: el }]); }); }; this.unobserve = this.disconnect = function () {}; });

  lacks(window.CanvasRenderingContext2D && CanvasRenderingContext2D.prototype, 'roundRect', function (x, y, w, h, radii) {
    var r = [].concat(radii === undefined ? 0 : radii);
    var limit = Math.min(Math.abs(w), Math.abs(h)) / 2;
    r = [r[0], r.length > 1 ? r[1] : r[0], r.length > 2 ? r[2] : r[0], r.length > 3 ? r[3] : r.length > 1 ? r[1] : r[0]].map(function (n) { return Math.min(n || 0, limit); });
    this.moveTo(x + r[0], y);
    this.arcTo(x + w, y, x + w, y + h, r[1]);
    this.arcTo(x + w, y + h, x, y + h, r[2]);
    this.arcTo(x, y + h, x, y, r[3]);
    this.arcTo(x, y, x + w, y, r[0]);
    this.closePath();
  });

  // ---------- windows over the page ----------
  if (!window.HTMLDialogElement || !HTMLDialogElement.prototype.showModal) {
    root.classList.add('nodialog');
    lacks(Element.prototype, 'showModal', function () { this.setAttribute('open', ''); });
    lacks(HTMLElement.prototype, 'close', function () { if (this.localName === 'dialog') { this.removeAttribute('open'); this.dispatchEvent(new Event('close')); } });
    Object.defineProperty(window.HTMLDialogElement ? HTMLDialogElement.prototype : HTMLElement.prototype, 'open', {
      configurable: true,
      get: function () { return this.hasAttribute('open'); },
      set: function (on) { if (on) this.setAttribute('open', ''); else this.removeAttribute('open'); }
    });
  }

  // ---------- a finger without pointer events (iOS 12) ----------
  if (!window.PointerEvent) {
    var held = null; // the element that keeps the finger
    lacks(Element.prototype, 'setPointerCapture', function () { held = this; });
    lacks(Element.prototype, 'releasePointerCapture', function () { held = null; });
    lacks(Element.prototype, 'hasPointerCapture', function () { return held === this; });
    [['touchstart', 'pointerdown'], ['touchmove', 'pointermove'], ['touchend', 'pointerup'], ['touchcancel', 'pointercancel']].forEach(function (pair) {
      document.addEventListener(pair[0], function (e) {
        var t = e.changedTouches[0];
        if (e.touches.length > 1) return;
        if (pair[0] === 'touchstart') held = null;
        var to = held || e.target;
        var event = new Event(pair[1], { bubbles: true, cancelable: true });
        ['clientX', 'clientY', 'pageX', 'pageY'].forEach(function (k) { event[k] = t[k]; });
        event.pointerId = 1; event.pointerType = 'touch'; event.isPrimary = true; event.button = 0; event.buttons = 1;
        for (var el = to; el && el !== document; el = el.parentNode) if (typeof el['on' + pair[1]] === 'function') { el['on' + pair[1]](event); break; }
        to.dispatchEvent(event);
        if (held && pair[0] === 'touchmove' && e.cancelable) e.preventDefault(); // the page stays while something is dragged
        if (pair[0] === 'touchend' || pair[0] === 'touchcancel') held = null;
      }, { passive: false, capture: true });
    });
  }

  // ---------- layout ----------
  var box = document.createElement('div');
  box.style.cssText = 'display:flex;flex-direction:column;row-gap:1px;position:absolute;visibility:hidden';
  box.appendChild(document.createElement('div'));
  box.appendChild(document.createElement('div'));
  root.appendChild(box);
  if (box.scrollHeight !== 1) root.classList.add('nogap');
  root.removeChild(box);

  var jobs = [];
  if (!css('aspect-ratio', '1')) {
    var ratios = (window.RATIOS || []).filter(function (r) { try { document.querySelector(r[0]); return true; } catch (e) { return false; } }); // from build.js; it may know selectors this phone does not
    jobs.push(function () {
      ratios.forEach(function (r) {
        var all = document.querySelectorAll(r[0]);
        for (var i = 0; i < all.length; i++) {
          var h = Math.round(all[i].offsetWidth / r[1]) + 'px';
          if (all[i].offsetWidth && all[i].style.height !== h) all[i].style.height = h;
        }
      });
    });
  }

  // ---------- pictures: WebP is unknown before iOS 14 ----------
  window.otherPicture = function (src) { // its twin from twins.py
    var name = /([^/]+)\.webp$/.exec(src);
    return name ? src.replace(/webp$/, (window.PNGS || []).indexOf(name[1]) < 0 ? 'jpg' : 'png') : '';
  };
  var probe = new Image();
  probe.onload = function () { if (!probe.width) old(); };
  probe.onerror = old;
  probe.src = 'data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA';
  function old() {
    root.classList.add('nowebp');
    jobs.push(function () {
      var films = document.querySelectorAll('video[poster$=".webp"]');
      for (var i = 0; i < films.length; i++) films[i].poster = films[i].poster.replace(/\.webp$/, '.jpg');
      var broken = document.images;
      for (var j = 0; j < broken.length; j++) if (broken[j].complete && !broken[j].naturalWidth) swap(broken[j]);
    });
    start();
  }
  function swap(img) { var next = window.otherPicture(img.src); if (next) img.src = next; }
  document.addEventListener('error', function (e) { if (e.target && e.target.localName === 'img' && root.classList.contains('nowebp')) swap(e.target); }, true);

  var on = false;
  var asked = false;
  function run() { asked = false; jobs.forEach(function (job) { job(); }); }
  function soon() { if (!asked) { asked = true; requestAnimationFrame(run); } }
  function start() {
    if (on || !jobs.length) return on ? soon() : undefined;
    on = true;
    new MutationObserver(soon).observe(root, { childList: true, subtree: true, attributes: true, attributeFilter: ['hidden', 'class', 'open'] });
    addEventListener('resize', soon);
    addEventListener('load', soon);
    soon();
  }
  start();
})();
