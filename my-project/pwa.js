/* ============================================================
   The Superbike Standard — "install this app" helper
   ------------------------------------------------------------
   This file does two jobs:

   1. It starts the service worker (sw.js), which keeps the pages
      and the pictures on the phone so the app works offline.

   2. It shows a bar at the bottom of the page that helps the
      person put the app on their phone.

   The bar must ALWAYS show something useful. Some browsers give
   us a real Install button. Many do not - an app's own browser
   (WhatsApp, Instagram) never does, and neither does an iPhone.
   In those cases we say exactly what the person must tap.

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

  /* ---------- 2. Work out where the person is ---------- */

  /* Already installed? Then never show the bar again. */
  var installed = window.matchMedia('(display-mode: standalone)').matches ||
                  window.navigator.standalone === true;

  var ua = navigator.userAgent;

  /* iPhone and iPad. Newer iPads pretend to be a Mac, so we check
     for a touch screen as well. */
  var isiOS = /iPad|iPhone|iPod/.test(ua) ||
              (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

  /* Opened inside another app (WhatsApp, Instagram, Facebook...).
     These browsers cannot install anything. The person must first
     open the page in the real Chrome or Safari. */
  var inApp = /(WhatsApp|Instagram|FBAN|FBAV|FB_IAB|FB4A|Messenger|Twitter|LinkedInApp|Snapchat|BytedanceWebview|musical_ly|TikTok|GSA\/|Line\/|Telegram|MicroMessenger|; wv\))/i.test(ua);

  /* On an iPhone only Safari can install. Chrome, Firefox and Edge
     on iPhone all use Safari underneath, but Apple hides the
     "Add to Home Screen" button from them. */
  var iosNotSafari = isiOS && /(CriOS|FxiOS|EdgiOS|OPiOS|Mercury|DuckDuckGo)/i.test(ua);

  /* A laptop or a desktop computer. */
  var isDesktop = !/Android|iPhone|iPad|iPod|Mobile|Silk/i.test(ua);

  var HELP_KEY = 'sbs-install-hide';

  /* The person pressed the X. We remember that, but the footer
     link "Get the app" brings the bar back. */
  var muted = false;
  try { muted = localStorage.getItem(HELP_KEY) === 'yes'; } catch (e) {}

  if (installed) {
    var link = document.getElementById('getAppLink');
    if (link) link.hidden = true;
    return;
  }

  var deferred = null;   /* the browser's own install event, if it gives us one */
  var manual = false;    /* true once we stop offering the button */
  var bar = null;

  window.addEventListener('appinstalled', function () {
    var l = document.getElementById('getAppLink');
    if (l) l.hidden = true;
    remove(true);
  });

  window.addEventListener('beforeinstallprompt', function (event) {
    event.preventDefault();
    deferred = event;
    manual = false;
    paint();             /* upgrade the bar to a real button */
    show();
  });

  /* Even if the browser never offers a button, the person still
     needs to know how. So we show the bar after a short pause. */
  setTimeout(show, 2500);

  /* The footer link on every page. */
  var footerLink = document.getElementById('getAppLink');
  if (footerLink) {
    footerLink.addEventListener('click', function (event) {
      event.preventDefault();
      muted = false;
      try { localStorage.removeItem(HELP_KEY); } catch (e) {}
      show();
    });
  }

  /* ---------- 3. The bar ---------- */

  function show() {
    if (muted) return;
    if (bar) { paint(); return; }

    bar = document.createElement('div');
    /* On an iPhone the Share button sits at the bottom of the screen,
       so a bar down there would cover it. Show the bar at the top. */
    bar.className = 'install-bar' + (isiOS ? ' top' : '');
    bar.setAttribute('role', 'region');
    bar.setAttribute('aria-label', 'Install this app');
    document.body.appendChild(bar);
    paint();
    requestAnimationFrame(function () { if (bar) bar.classList.add('in'); });
  }

  function remove(remember) {
    if (!bar) return;
    var el = bar;
    bar = null;
    el.classList.remove('in');
    setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 300);
    if (remember) {
      muted = true;
      try { localStorage.setItem(HELP_KEY, 'yes'); } catch (e) {}
    }
  }

  /* Draw the bar to match where the person is right now. */
  function paint() {
    if (!bar) return;

    var button = deferred && !manual;

    bar.innerHTML = '' +
      '<span class="install-icon" aria-hidden="true">' +
        '<svg viewBox="0 0 24 24"><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/></svg>' +
      '</span>' +
      '<div class="install-text">' + words(button) + '</div>' +
      (button ? '<button class="install-go" type="button">Install</button>' : '') +
      '<button class="install-x" type="button" aria-label="Close">' +
        '<svg viewBox="0 0 24 24"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>' +
      '</button>';

    bar.querySelector('.install-x').addEventListener('click', function () { remove(true); });

    var go = bar.querySelector('.install-go');
    if (go) go.addEventListener('click', onInstall);
  }

  /* The title and the line under it. */
  function words(button) {
    if (button) {
      return '<strong>Get the app</strong>' +
             '<span>Free. Works offline. No shop needed.</span>';
    }
    if (inApp) {
      return '<strong>Open in Chrome or Safari first</strong>' +
             '<span>You are inside another app, so it cannot install. Tap <b>&#8942;</b> ' +
             'and choose <b>Open in browser</b>, then try again.</span>';
    }
    if (iosNotSafari) {
      return '<strong>Use Safari on iPhone</strong>' +
             '<span>Only Safari can install apps on an iPhone. Copy the link and ' +
             'open it in <b>Safari</b>.</span>';
    }
    if (isiOS) {
      return '<strong>Add it to your Home Screen</strong>' +
             '<span>Tap <b>Share</b> (the box with the up arrow). In the list that ' +
             'opens, <b>scroll down</b>, then tap <b>Add to Home Screen</b>.</span>';
    }
    if (isDesktop) {
      return '<strong>Install the app</strong>' +
             '<span>Look for the install icon in the address bar, or open the ' +
             '<b>&#8942;</b> menu and choose <b>Install</b>.</span>';
    }
    return '<strong>Add it to your Home Screen</strong>' +
           '<span>Tap the <b>&#8942;</b> menu at the top, then <b>Install app</b> ' +
           'or <b>Add to Home screen</b>.</span>';
  }

  function onInstall() {
    /* No browser event? Then we cannot open the install box
       ourselves. Say the two taps instead of doing nothing. */
    if (!deferred) { manual = true; paint(); return; }

    /* The browser only lets us use the event once, so take it now. */
    var event = deferred;
    deferred = null;

    try {
      event.prompt();
    } catch (e) {
      manual = true;
      paint();
      return;
    }

    event.userChoice.then(function (choice) {
      if (choice && choice.outcome === 'accepted') {
        remove(true);
      } else {
        /* They said no, or closed the box. Do not just disappear -
           tell them how to do it by hand. */
        manual = true;
        paint();
      }
    }).catch(function () {
      manual = true;
      paint();
    });
  }

})();
