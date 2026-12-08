/* ============================================================
   The Superbike Standard — "install this app" helper
   ------------------------------------------------------------
   This file does two jobs:

   1. It starts the service worker (sw.js), which keeps the pages
      and the pictures on the phone so the app works offline.

   2. It shows a small bar at the bottom of the page that says
      "Install the app". On Android the button does the install
      for you. On iPhone the browser does not allow that, so we
      show the two taps the person must do instead.

   Both jobs are free. No shop, no account, no money.
   ============================================================ */

(function () {

  /* ---------- 1. Start the service worker ----------
     Only on a real web address. It cannot run from a file on
     your computer, so we skip it there. */
  if ('serviceWorker' in navigator && location.protocol.indexOf('http') === 0) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').catch(function () {});
    });
  }

  /* ---------- 2. The install bar ---------- */

  /* Already installed? Then never show the bar. */
  var standalone = window.matchMedia('(display-mode: standalone)').matches ||
                   window.navigator.standalone === true;
  if (standalone) return;

  /* Did the person close the bar before? Then leave them alone. */
  try {
    if (localStorage.getItem('sbs-install-hide') === 'yes') return;
  } catch (e) {}

  /* iPhone and iPad never fire the install event, so we look for them. */
  var ua = navigator.userAgent;
  var isiOS = /iPad|iPhone|iPod/.test(ua) ||
              (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

  var deferred = null;

  window.addEventListener('appinstalled', function () {
    hide(true);
  });

  if (isiOS) {
    /* On iPhone and iPad the browser never offers a button. There is
       nothing we can click for the person, so we tell them the two
       taps they must do themselves. */
    setTimeout(function () { show('ios'); }, 2500);
  } else {
    /* On Android and on a computer, Chrome tells us when the app can
       be installed. Then we show a real button. */
    window.addEventListener('beforeinstallprompt', function (event) {
      event.preventDefault();
      deferred = event;
      show('button');
    });
  }

  var bar = null;

  function show(mode) {
    if (bar) return;

    bar = document.createElement('div');
    bar.className = 'install-bar';
    bar.innerHTML = '' +
      '<span class="install-icon" aria-hidden="true">' +
        '<svg viewBox="0 0 24 24"><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/></svg>' +
      '</span>' +
      '<div class="install-text">' +
        '<strong>Get the app</strong>' +
        (mode === 'ios'
          ? '<span>Tap <b>Share</b>, then <b>Add to Home Screen</b>.</span>'
          : '<span>Free. Works offline. No shop needed.</span>') +
      '</div>' +
      (mode === 'button'
        ? '<button class="install-go" type="button">Install</button>'
        : '') +
      '<button class="install-x" type="button" aria-label="Close">' +
        '<svg viewBox="0 0 24 24"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>' +
      '</button>';

    document.body.appendChild(bar);
    requestAnimationFrame(function () { bar.classList.add('in'); });

    bar.querySelector('.install-x').addEventListener('click', function () { hide(true); });

    var go = bar.querySelector('.install-go');
    if (go) {
      go.addEventListener('click', function () {
        if (!deferred) return;
        deferred.prompt();
        deferred.userChoice.then(function () { deferred = null; hide(false); });
      });
    }
  }

  function hide(remember) {
    if (!bar) return;
    var el = bar;
    bar = null;
    el.classList.remove('in');
    setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 300);
    if (remember) {
      try { localStorage.setItem('sbs-install-hide', 'yes'); } catch (e) {}
    }
  }

})();
