/* ============================================================
   The Superbike Standard — the page behaviour
   Four jobs:
   1. the menu button on a phone
   2. the brand / category / budget filters
   3. drawing the bike cards
   4. the bike details pop-up
   ============================================================ */

/* ---------- Small helpers ---------- */

/* 3250000  ->  "₹32,50,000" */
function rupees(n) {
  return '₹' + Number(n).toLocaleString('en-IN');
}

/* 3200  ->  "3,200" */
function number(n) {
  return Number(n).toLocaleString('en-IN');
}

function icon(name) {
  return '<svg class="icon"><use href="#' + name + '"/></svg>';
}

/* ---------- What the visitor has chosen ---------- */

var state = {
  brand: 'all',
  category: 'all',
  budget: 'all',   /* 'all', or the number of the budget group */
  sort: 'newest',
  min: '',
  max: ''
};

/* ---------- 1. The menu button (phones only) ---------- */

var menuBtn = document.getElementById('menuBtn');
var siteNav = document.getElementById('siteNav');

menuBtn.addEventListener('click', function () {
  var open = siteNav.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
});

siteNav.addEventListener('click', function (event) {
  if (event.target.tagName === 'A') {
    siteNav.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
  }
});

/* ---------- 2. Building the filter buttons ---------- */

var brandChips = document.getElementById('brandChips');
var categoryChips = document.getElementById('categoryChips');
var budgetChips = document.getElementById('budgetChips');
var clearBtn = document.getElementById('clearBtn');

function makeChip(label, value, group) {
  var b = document.createElement('button');
  b.type = 'button';
  b.className = 'chip';
  b.textContent = label;
  b.dataset.group = group;
  b.dataset.value = value;
  b.addEventListener('click', function () {
    state[group] = value;
    paintChips();
    draw();
  });
  return b;
}

function buildChips() {
  brandChips.appendChild(makeChip('All brands', 'all', 'brand'));
  BRANDS.forEach(function (brand) {
    brandChips.appendChild(makeChip(brand, brand, 'brand'));
  });

  categoryChips.appendChild(makeChip('All categories', 'all', 'category'));
  CATEGORIES.forEach(function (cat) {
    categoryChips.appendChild(makeChip(cat, cat, 'category'));
  });

  budgetChips.appendChild(makeChip('Any budget', 'all', 'budget'));
  BUDGETS.forEach(function (budget, i) {
    budgetChips.appendChild(makeChip(budget.label, String(i), 'budget'));
  });
}

/* Put the "on" class on the chosen buttons. */
function paintChips() {
  document.querySelectorAll('.chip').forEach(function (chip) {
    var on = state[chip.dataset.group] === chip.dataset.value;
    chip.classList.toggle('on', on);
  });

  var anyFilter = state.brand !== 'all' || state.category !== 'all' ||
                  state.budget !== 'all' || state.min !== '' || state.max !== '';
  clearBtn.hidden = !anyFilter;
}

/* ---------- 3. Working out which bikes to show ---------- */

function chosenBikes() {
  var list = BIKES.filter(function (bike) {
    if (state.brand !== 'all' && bike.brand !== state.brand) return false;
    if (state.category !== 'all' && bike.category !== state.category) return false;

    if (state.budget !== 'all') {
      var group = BUDGETS[Number(state.budget)];
      if (group.min && bike.price < group.min) return false;
      if (group.max && bike.price >= group.max) return false;
    }

    if (state.min !== '' && bike.price < Number(state.min)) return false;
    if (state.max !== '' && bike.price > Number(state.max)) return false;

    return true;
  });

  list.sort(function (a, b) {
    if (state.sort === 'low') return a.price - b.price;
    if (state.sort === 'high') return b.price - a.price;
    return b.year - a.year;          /* newest first */
  });

  return list;
}

/* ---------- Drawing the cards ---------- */

var bikeGrid = document.getElementById('bikeGrid');
var emptyMsg = document.getElementById('emptyMsg');
var listCount = document.getElementById('listCount');

function cardHTML(bike) {
  var seller = bike.seller === 'dealer' ? 'Verified Dealer' : 'Private Seller';
  var tagClass = bike.seller === 'dealer' ? 'bike-tag' : 'bike-tag private';
  var tagIcon = bike.seller === 'dealer' ? 'i-shield' : 'i-user';

  return '' +
    '<article class="bike">' +
      '<div class="bike-photo">' +
        '<img src="' + bike.image + '" alt="' + bike.brand + ' ' + bike.model + '" loading="lazy">' +
        '<span class="' + tagClass + '">' + icon(tagIcon) + seller + '</span>' +
      '</div>' +
      '<div class="bike-body">' +
        '<div>' +
          '<p class="bike-brand">' + bike.brand + '</p>' +
          '<h3 class="bike-model">' + bike.model + '</h3>' +
          '<p class="bike-where">' + bike.year + ' · ' + bike.location + '</p>' +
        '</div>' +
        '<ul class="specs">' +
          '<li>' + icon('i-gauge') + number(bike.km) + ' km</li>' +
          '<li>' + icon('i-bolt') + bike.engine + '</li>' +
          '<li>' + icon('i-user') + bike.owners + '</li>' +
        '</ul>' +
        '<div class="bike-foot">' +
          '<div>' +
            '<p class="bike-price">' + rupees(bike.price) + '</p>' +
            '<span class="bike-price-note">Asking price</span>' +
          '</div>' +
          '<button class="view-btn" type="button" data-id="' + bike.id + '">' +
            'View' + icon('i-arrow') +
          '</button>' +
        '</div>' +
      '</div>' +
    '</article>';
}

function draw() {
  var list = chosenBikes();

  bikeGrid.innerHTML = list.map(cardHTML).join('');
  emptyMsg.hidden = list.length > 0;
  listCount.textContent = list.length === 1 ? '1 machine' : list.length + ' machines';

  /* every "View" button opens the pop-up */
  bikeGrid.querySelectorAll('.view-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      openBike(btn.dataset.id);
    });
  });
}

/* ---------- 4. The details pop-up ---------- */

var modal = document.getElementById('modal');
var modalBody = document.getElementById('modalBody');
var modalClose = document.getElementById('modalClose');
var lastFocused = null;

function row(key, value) {
  return '<div class="spec-cell">' +
           '<span class="spec-key">' + key + '</span>' +
           '<span class="spec-val">' + value + '</span>' +
         '</div>';
}

function openBike(id) {
  var bike = BIKES.filter(function (b) { return b.id === id; })[0];
  if (!bike) return;

  var seller = bike.seller === 'dealer' ? 'Verified Dealer' : 'Private Seller';
  var stock = 'SBS-' + String(BIKES.indexOf(bike) + 1).padStart(3, '0');

  modalBody.innerHTML = '' +
    '<div class="modal-photo">' +
      '<img src="' + bike.image + '" alt="' + bike.brand + ' ' + bike.model + '">' +
    '</div>' +
    '<div class="modal-body">' +
      '<p class="modal-brand">' + bike.brand + '</p>' +
      '<h2 class="modal-title" id="modalTitle">' + bike.model + '</h2>' +
      '<p class="modal-where">' + bike.year + ' · ' + bike.location + ' · ' + seller + '</p>' +

      '<p class="modal-price">' + rupees(bike.price) +
        '<small>Asking price · ' + bike.owners + '</small>' +
      '</p>' +

      '<div class="spec-grid">' +
        row('Year', bike.year) +
        row('Kilometres', number(bike.km) + ' km') +
        row('Engine', bike.engine) +
        row('Power', bike.power) +
        row('Category', bike.category) +
        row('Colour', bike.colour) +
        row('Registration', bike.reg) +
        row('Seller', seller) +
        row('Stock No.', stock) +
      '</div>' +

      '<p class="modal-note">' + bike.note + '</p>' +

      '<div class="modal-actions">' +
        '<a class="btn" href="#browse" id="modalContact">' + icon('i-message') + 'Contact Seller</a>' +
        '<button class="btn btn-line" type="button" id="modalSave">' + icon('i-check') + 'Save This Bike</button>' +
      '</div>' +
    '</div>';

  lastFocused = document.activeElement;
  modal.hidden = false;
  document.body.style.overflow = 'hidden';
  modalClose.focus();

  /* This is a demo, so the buttons only say thank you. */
  document.getElementById('modalContact').addEventListener('click', function (e) {
    e.preventDefault();
    this.innerHTML = icon('i-check') + 'Message Sent (demo)';
  });

  document.getElementById('modalSave').addEventListener('click', function () {
    this.innerHTML = icon('i-check') + 'Saved';
  });
}

function closeBike() {
  modal.hidden = true;
  document.body.style.overflow = '';
  if (lastFocused) lastFocused.focus();
}

modalClose.addEventListener('click', closeBike);

modal.addEventListener('click', function (event) {
  if (event.target === modal) closeBike();
});

document.addEventListener('keydown', function (event) {
  if (event.key === 'Escape' && !modal.hidden) closeBike();
});

/* ---------- 5. The search box and the sort menu ---------- */

var searchForm = document.getElementById('searchForm');
var heroBrand = document.getElementById('heroBrand');
var heroMin = document.getElementById('heroMin');
var heroMax = document.getElementById('heroMax');
var sortBy = document.getElementById('sortBy');

/* fill the brand menu from the bike list */
BRANDS.forEach(function (brand) {
  var option = document.createElement('option');
  option.value = brand;
  option.textContent = brand;
  heroBrand.appendChild(option);
});

searchForm.addEventListener('submit', function (event) {
  event.preventDefault();

  state.brand = heroBrand.value;
  state.min = heroMin.value.trim();
  state.max = heroMax.value.trim();
  state.budget = 'all';        /* the price boxes win over the budget buttons */
  state.category = 'all';

  paintChips();
  draw();

  document.getElementById('browse').scrollIntoView({ behavior: 'smooth' });
});

sortBy.addEventListener('change', function () {
  state.sort = sortBy.value;
  draw();
});

clearBtn.addEventListener('click', function () {
  state.brand = 'all';
  state.category = 'all';
  state.budget = 'all';
  state.min = '';
  state.max = '';
  heroBrand.value = 'all';
  heroMin.value = '';
  heroMax.value = '';
  paintChips();
  draw();
});

/* ---------- Start the page ---------- */

document.getElementById('statBikes').textContent = BIKES.length;
document.getElementById('statBrands').textContent = BRANDS.length;

buildChips();
paintChips();
draw();
