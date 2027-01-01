/* Shared by every post: pictures light up the first time they are on screen, a line can be
   copied, and a changed line fades in. A post's own script holds only its own toys. */
function flash(el) { el.classList.remove('flash'); void el.offsetWidth; el.classList.add('flash'); }

(function () {
  'use strict';

  var seen = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.remove('wait'); seen.unobserve(e.target); } });
  }, { threshold: 0.3 });
  document.querySelectorAll('.wait-me').forEach(function (p) { p.classList.add('wait'); seen.observe(p); });

  document.querySelectorAll('.take button').forEach(function (b) {
    var label = b.textContent;
    b.addEventListener('click', function () {
      navigator.clipboard.writeText(b.parentNode.querySelector('.line').textContent).then(function () {
        b.textContent = 'Copied'; setTimeout(function () { b.textContent = label; }, 1600);
      });
    });
  });
})();
