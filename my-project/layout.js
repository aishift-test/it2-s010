/* ============================================================
   The Superbike Standard — the top bar and the bottom bar
   ------------------------------------------------------------
   Every page has two empty boxes:
     <div id="siteHeader"></div>   ... <div id="siteFooter"></div>
   This file fills them in, so the menu is written only once.
   It also draws the icons (the <symbol> list).
   ============================================================ */

var SPRITE = '' +
'<svg class="sprite" aria-hidden="true" focusable="false">' +
  '<symbol id="i-bike" viewBox="0 0 24 24"><circle cx="5.5" cy="16.5" r="3.5"/><circle cx="18.5" cy="16.5" r="3.5"/><path d="M9 16.5h6"/><path d="M15 16.5l-2.2-7H10"/><path d="M12.8 9.5h3.4l2.3 7"/><path d="M10 9.5 8 13"/><path d="M13.5 6.5h3"/></symbol>' +
  '<symbol id="i-search" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></symbol>' +
  '<symbol id="i-shield" viewBox="0 0 24 24"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></symbol>' +
  '<symbol id="i-wrench" viewBox="0 0 24 24"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></symbol>' +
  '<symbol id="i-tag" viewBox="0 0 24 24"><path d="M12.59 2.59A2 2 0 0 0 11.17 2H4a2 2 0 0 0-2 2v7.17a2 2 0 0 0 .59 1.42l8.7 8.7a2.43 2.43 0 0 0 3.42 0l6.58-6.58a2.43 2.43 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r="1"/></symbol>' +
  '<symbol id="i-gauge" viewBox="0 0 24 24"><path d="m12 14 4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/></symbol>' +
  '<symbol id="i-pin" viewBox="0 0 24 24"><path d="M20 10c0 5-5.54 10.19-7.4 11.8a1 1 0 0 1-1.2 0C9.54 20.19 4 15 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/></symbol>' +
  '<symbol id="i-calendar" viewBox="0 0 24 24"><path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/></symbol>' +
  '<symbol id="i-user" viewBox="0 0 24 24"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></symbol>' +
  '<symbol id="i-bolt" viewBox="0 0 24 24"><path d="M13 2 4 14h7l-1 8 9-12h-7z"/></symbol>' +
  '<symbol id="i-check" viewBox="0 0 24 24"><path d="M20 6 9 17l-5-5"/></symbol>' +
  '<symbol id="i-x" viewBox="0 0 24 24"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></symbol>' +
  '<symbol id="i-arrow" viewBox="0 0 24 24"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></symbol>' +
  '<symbol id="i-back" viewBox="0 0 24 24"><path d="M19 12H5"/><path d="m12 19-7-7 7-7"/></symbol>' +
  '<symbol id="i-message" viewBox="0 0 24 24"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22z"/></symbol>' +
  '<symbol id="i-sliders" viewBox="0 0 24 24"><path d="M21 4h-7"/><path d="M10 4H3"/><path d="M21 12h-9"/><path d="M8 12H3"/><path d="M21 20h-5"/><path d="M12 20H3"/><path d="M14 2v4"/><path d="M8 10v4"/><path d="M16 18v4"/></symbol>' +
  '<symbol id="i-mail" viewBox="0 0 24 24"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></symbol>' +
  '<symbol id="i-phone" viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.2 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></symbol>' +
  '<symbol id="i-clock" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></symbol>' +
  '<symbol id="i-upload" viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5"/><path d="M12 3v12"/></symbol>' +
  '<symbol id="i-star" viewBox="0 0 24 24"><path d="M11.5 3.2a.6.6 0 0 1 1 0l2.3 4.7 5.2.7a.6.6 0 0 1 .3 1l-3.7 3.6.9 5.1a.6.6 0 0 1-.9.6L12 16.5l-4.6 2.4a.6.6 0 0 1-.9-.6l.9-5.1L3.7 9.6a.6.6 0 0 1 .3-1l5.2-.7z"/></symbol>' +
  '<symbol id="i-info" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></symbol>' +
'</svg>';

/* The menu. Add a line here and it shows on every page. */
var PAGES = [
  { href: 'index.html',   label: 'Home' },
  { href: 'bikes.html',   label: 'Bikes' },
  { href: 'sell.html',    label: 'Sell' },
  { href: 'about.html',   label: 'About' },
  { href: 'contact.html', label: 'Contact' }
];

function currentFile() {
  var file = window.location.pathname.split('/').pop();
  return file === '' ? 'index.html' : file;
}

function buildHeader() {
  var here = currentFile();
  if (here === 'bike.html') here = 'bikes.html';   /* the bike page lives under Bikes */

  var links = PAGES.map(function (page) {
    var on = page.href === here ? ' class="on"' : '';
    return '<a href="' + page.href + '"' + on + '>' + page.label + '</a>';
  }).join('');

  return '' +
  '<header class="site-header">' +
    '<div class="shell header-inner">' +
      '<a class="brand" href="index.html" aria-label="The Superbike Standard — home">' +
        '<img class="brand-logo" src="img/logo.png" alt="The Superbike Standard" width="724" height="147">' +
      '</a>' +
      '<button class="menu-btn" id="menuBtn" type="button" aria-expanded="false" aria-controls="siteNav" aria-label="Open menu">' +
        '<span></span><span></span><span></span>' +
      '</button>' +
      '<nav class="site-nav" id="siteNav">' +
        links +
        '<a class="nav-cta" href="sell.html">Sell Your Bike</a>' +
      '</nav>' +
    '</div>' +
  '</header>';
}

function buildFooter() {
  return '' +
  '<footer class="site-footer">' +
    '<div class="shell footer-inner">' +
      '<a class="brand footer-brand" href="index.html">' +
        '<img class="brand-logo footer-logo" src="img/logo.png" alt="The Superbike Standard" width="724" height="147">' +
      '</a>' +
      '<p class="footer-line">Buy and sell pre-owned superbikes.</p>' +
      '<nav class="footer-links">' +
        PAGES.map(function (p) { return '<a href="' + p.href + '">' + p.label + '</a>'; }).join('') +
        '<a href="credits.html">Photo Credits</a>' +
        '<a href="#" id="getAppLink">Get the app</a>' +
      '</nav>' +
      '<p class="footer-small">Demo site for a college project. The bikes are examples, not real bikes for sale.</p>' +
      '<p class="footer-small">Bike photos from Wikimedia Commons, free to reuse. See <a href="credits.html">Photo Credits</a>.</p>' +
      '<p class="footer-small">© 2026 The Superbike Standard</p>' +
    '</div>' +
  '</footer>';
}

document.body.insertAdjacentHTML('afterbegin', SPRITE);

var headerBox = document.getElementById('siteHeader');
var footerBox = document.getElementById('siteFooter');
if (headerBox) headerBox.outerHTML = buildHeader();
if (footerBox) footerBox.outerHTML = buildFooter();

/* The menu button, on a phone */
var menuBtn = document.getElementById('menuBtn');
var siteNav = document.getElementById('siteNav');

if (menuBtn && siteNav) {
  menuBtn.addEventListener('click', function () {
    var open = siteNav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
}
