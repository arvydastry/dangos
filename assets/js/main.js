// Meniu telefone, fasadų nuotraukų perjungimas ir elementų išnirimas slenkant.
(function () {
  var btn = document.querySelector('.meniu-btn'), meniu = document.getElementById('meniu');
  function uzdaryti(fokusas) {
    document.body.classList.remove('meniu-atv');
    btn.setAttribute('aria-expanded', 'false');
    if (fokusas) btn.focus();
  }
  btn.addEventListener('click', function () {
    var atv = document.body.classList.toggle('meniu-atv');
    btn.setAttribute('aria-expanded', String(atv));
  });
  meniu.addEventListener('click', function (e) { if (e.target.closest('a')) uzdaryti(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && document.body.classList.contains('meniu-atv')) uzdaryti(true);
  });

  var virsus = document.querySelector('.virsus');
  virsus.addEventListener('focusout', function (e) {
    if (e.relatedTarget && !virsus.contains(e.relatedTarget)) uzdaryti(false);
  });
  document.addEventListener('click', function (e) { if (!virsus.contains(e.target)) uzdaryti(false); });

  var fas = document.querySelector('[data-fas]');
  if (fas) {
    var dalys = [].slice.call(fas.children);
    var rodyti = function (el) { dalys.forEach(function (d) { d.classList.toggle('yra', d === el); }); };
    dalys.forEach(function (d) {
      d.addEventListener('pointermove', function (e) { if (e.pointerType === 'mouse' && !d.classList.contains('yra')) rodyti(d); });
      d.addEventListener('focusin', function () { rodyti(d); });
      d.addEventListener('click', function () { rodyti(d); });
    });
  }

  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var io = new IntersectionObserver(function (irasai) {
    irasai.forEach(function (i) {
      if (!i.isIntersecting) return;
      i.target.classList.remove('laukia');
      io.unobserve(i.target);
    });
  }, { rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.lakstai li, .kitos article, .kiemas img, .metai div').forEach(function (el) {
    if (el.getBoundingClientRect().top < innerHeight) return; // jau matomų neslepiame
    el.classList.add('laukia');
    io.observe(el);
  });
})();
