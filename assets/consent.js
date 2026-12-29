/* Cerez tercihi: Google Analytics yalnizca "Kabul et" / "Accept" sonrasinda yuklenir. */
(function () {
  var KEY = 'nm_cerez', GA = 'G-K09JLJC75L';
  var running = false, bar = document.getElementById('cookie-bar');

  function read() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function save(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  function start() {
    if (running) return;
    running = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'granted' });
    window.gtag('js', new Date());
    window.gtag('config', GA);
    var s = document.createElement('script');
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA; s.async = true;
    document.head.appendChild(s);
  }

  /* Izin yoksa veya geri alinirsa onceden birakilmis kayitlar silinir. */
  function clear() {
    window['ga-disable-' + GA] = true;
    var host = location.hostname, past = '=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';
    document.cookie.split(';').forEach(function (c) {
      var n = c.split('=')[0].trim();
      if (!n) return;
      document.cookie = n + past;
      document.cookie = n + past + '; domain=' + host;
      document.cookie = n + past + '; domain=.' + host.replace(/^www\./, '');
    });
    try {
      Object.keys(localStorage).forEach(function (k) { if (k !== KEY) localStorage.removeItem(k); });
    } catch (e) {}
  }

  var choice = read();
  if (choice === 'granted') start();
  else if (!choice) { clear(); bar.hidden = false; }

  bar.addEventListener('click', function (e) {
    var c = e.target.getAttribute('data-c');
    if (!c) return;
    save(c);
    bar.hidden = true;
    if (c === 'granted') { window['ga-disable-' + GA] = false; start(); }
    else { clear(); if (running) location.reload(); }
  });

  document.addEventListener('click', function (e) {
    if (!e.target.closest('[data-cookie-settings]')) return;
    bar.hidden = false;
    bar.querySelector('button').focus();
  });
})();
