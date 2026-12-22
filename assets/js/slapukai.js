// Slapukų sutikimas. Statistika kraunama tik lankytojui sutikus.
(function () {
  var GA_ID = ''; // „Google Analytics“ kodas, pvz., 'G-XXXXXXXXXX'. Kol tuščia, statistika nerenkama.

  var PAV = 'slapukai', MEN6 = 60 * 60 * 24 * 182;
  var kelias = new URL('.', location.href).pathname;
  var juosta = document.getElementById('slapukai'), nustatymai = document.getElementById('slapuku-nustatymai');
  var isPorastes = false;

  function skaityti() {
    var m = document.cookie.match(/(?:^|; )slapukai=(visi|butini)(?:;|$)/);
    return m && m[1];
  }
  function irasyti(verte) {
    document.cookie = PAV + '=' + verte + '; max-age=' + MEN6 + '; path=' + kelias + '; samesite=lax' + (location.protocol === 'https:' ? '; secure' : '');
  }
  function ijungtiStatistika() {
    if (!GA_ID) return;
    window['ga-disable-' + GA_ID] = false;
    if (document.getElementById('ga')) return;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', GA_ID);
    var s = document.createElement('script');
    s.id = 'ga'; s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(s);
  }
  function isjungtiStatistika() {
    if (!GA_ID) return; // svetimų „_ga“ slapukų tame pačiame domene neliečiame
    window['ga-disable-' + GA_ID] = true;
    var dalys = location.hostname.split('.');
    document.cookie.split('; ').forEach(function (c) {
      var p = c.split('=')[0];
      if (!/^_ga(_|$)/.test(p)) return;
      document.cookie = p + '=; max-age=0; path=/';
      for (var i = 0; i < dalys.length - 1; i++) document.cookie = p + '=; max-age=0; path=/; domain=.' + dalys.slice(i).join('.');
    });
  }
  function rinktis(verte) {
    irasyti(verte);
    if (verte === 'visi') ijungtiStatistika(); else isjungtiStatistika();
    juosta.hidden = true;
    if (isPorastes) nustatymai.focus();
  }

  juosta.addEventListener('click', function (e) {
    var b = e.target.closest('[data-slapukai]');
    if (b) rinktis(b.getAttribute('data-slapukai'));
  });
  nustatymai.hidden = false;
  nustatymai.addEventListener('click', function () {
    isPorastes = true;
    juosta.hidden = false;
    juosta.querySelector('h2').focus();
  });

  var buvo = skaityti();
  if (buvo === 'visi') ijungtiStatistika();
  if (!buvo) juosta.hidden = false;
})();
