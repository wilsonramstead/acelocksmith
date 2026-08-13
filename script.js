/* Ace Locksmith — scroll reveals + small niceties */
(function () {
  var yr = document.getElementById('yr');
  if (yr) yr.textContent = new Date().getFullYear();

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var items = [].slice.call(document.querySelectorAll('.reveal'));

  if (reduce || !('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('in'); });
    return;
  }

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0, rootMargin: '0px 0px 12% 0px' });

  items.forEach(function (el) { io.observe(el); });

  // Momentum-scroll safety sweep: reveal anything already in view on load.
  function sweep() {
    var vh = window.innerHeight || document.documentElement.clientHeight;
    items.forEach(function (el) {
      if (el.classList.contains('in')) return;
      var r = el.getBoundingClientRect();
      if (r.top < vh * 1.12 && r.bottom > 0) { el.classList.add('in'); io.unobserve(el); }
    });
  }
  window.addEventListener('load', sweep);
  setTimeout(sweep, 400);
})();
