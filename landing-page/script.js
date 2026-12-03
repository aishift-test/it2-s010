/* ============================================================
   Breakthrough Author Live — page behaviour
   Four small jobs:
   1. Open and close the menu on a phone
   2. Open and close the FAQ answers
   3. Play the video when the gold button is clicked
   4. Show a small pop-up when a button is clicked
   ============================================================ */

/* ---------- 1. The menu ---------- */

var menuBtn = document.getElementById('menuBtn');
var siteNav = document.getElementById('siteNav');

menuBtn.addEventListener('click', function () {
  var isOpen = siteNav.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  menuBtn.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
});

/* When a link in the menu is clicked on a phone, close the menu. */
siteNav.addEventListener('click', function (event) {
  if (event.target.tagName === 'A') {
    siteNav.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
  }
});

/* ---------- 2. The FAQ answers ---------- */

var questions = document.querySelectorAll('.faq-q');

questions.forEach(function (button) {
  button.addEventListener('click', function () {
    var answer = button.nextElementSibling;
    var isOpen = button.getAttribute('aria-expanded') === 'true';

    if (isOpen) {
      button.setAttribute('aria-expanded', 'false');
      answer.style.maxHeight = null;
    } else {
      button.setAttribute('aria-expanded', 'true');
      answer.style.maxHeight = answer.scrollHeight + 'px';
    }
  });
});

/* ---------- 3. The video ---------- */

var promo = document.getElementById('promoVideo');
var videoCover = document.getElementById('videoPlay');

videoCover.addEventListener('click', function () {
  promo.play();
});

/* While the video plays, the gold button steps out of the way. */
promo.addEventListener('play', function () {
  videoCover.hidden = true;
});

/* When it ends, the button comes back so it can be watched again. */
promo.addEventListener('ended', function () {
  promo.currentTime = 0;
  videoCover.hidden = false;
});

/* ---------- 4. The pop-up ---------- */

var modal = document.getElementById('modal');
var modalText = document.getElementById('modalText');
var modalClose = document.getElementById('modalClose');

/* Any button or link with a data-message shows that message. */
var openers = document.querySelectorAll('[data-message]');

openers.forEach(function (opener) {
  opener.addEventListener('click', function (event) {
    event.preventDefault();
    modalText.textContent = opener.getAttribute('data-message');
    modal.hidden = false;
    modalClose.focus();
  });
});

function closeModal() {
  modal.hidden = true;
}

modalClose.addEventListener('click', closeModal);

/* Click the dark area around the box to close it too. */
modal.addEventListener('click', function (event) {
  if (event.target === modal) {
    closeModal();
  }
});

/* The Escape key closes it. */
document.addEventListener('keydown', function (event) {
  if (event.key === 'Escape' && !modal.hidden) {
    closeModal();
  }
});
