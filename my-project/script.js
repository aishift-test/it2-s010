/* ============================================================
   The Superbike Standard — what the pages do
   ------------------------------------------------------------
   One file for every page. Each part starts with a check like
     if (document.getElementById('...'))
   so it only runs on the page that has that box.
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

function bikeById(id) {
  return BIKES.filter(function (bike) { return bike.id === id; })[0];
}

function sellerText(bike) {
  return bike.seller === 'dealer' ? 'Verified Dealer' : 'Private Seller';
}

/* SBS-001, SBS-002 ... */
function stockNo(bike) {
  return 'SBS-' + String(BIKES.indexOf(bike) + 1).padStart(3, '0');
}

function specCell(key, value) {
  return '<div class="spec-cell">' +
           '<span class="spec-key">' + key + '</span>' +
           '<span class="spec-val">' + value + '</span>' +
         '</div>';
}

/* ---------- The photos of one bike ----------
   Every bike has a list of photos. The first one is the card photo.
   If a bike is written the old way, with one photo, we still work. */

function photosOf(bike) {
  if (bike.images && bike.images.length) return bike.images;
  return bike.image ? [bike.image] : [];
}

/* ---------- One bike card (used on the home page and the Bikes page) ---------- */

function cardHTML(bike) {
  var isDealer = bike.seller === 'dealer';
  var photos = photosOf(bike);

  return '' +
    '<article class="bike">' +
      '<a class="bike-photo" href="bike.html?id=' + bike.id + '">' +
        '<img src="' + photos[0] + '" alt="' + bike.brand + ' ' + bike.model + '" loading="lazy">' +
        '<span class="bike-tag' + (isDealer ? '' : ' private') + '">' +
          icon(isDealer ? 'i-shield' : 'i-user') + sellerText(bike) +
        '</span>' +
      '</a>' +
      '<div class="bike-body">' +
        '<div>' +
          '<p class="bike-brand">' + bike.brand + '</p>' +
          '<h3 class="bike-model"><a href="bike.html?id=' + bike.id + '">' + bike.model + '</a></h3>' +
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
          '<a class="view-btn" href="bike.html?id=' + bike.id + '">View' + icon('i-arrow') + '</a>' +
        '</div>' +
      '</div>' +
    '</article>';
}

/* ============================================================
   1. The home page
   ============================================================ */

var featuredGrid = document.getElementById('featuredGrid');

if (featuredGrid) {
  var featured = BIKES.filter(function (bike) { return bike.featured; }).slice(0, 8);
  if (featured.length === 0) featured = BIKES.slice(0, 8);

  featuredGrid.innerHTML = featured.map(cardHTML).join('');

  var statBikes = document.getElementById('statBikes');
  var statBrands = document.getElementById('statBrands');
  if (statBikes) statBikes.textContent = BIKES.length;
  if (statBrands) statBrands.textContent = BRANDS.length;

  var brandTiles = document.getElementById('brandTiles');
  if (brandTiles) {
    brandTiles.innerHTML = BRANDS.map(function (brand) {
      var count = BIKES.filter(function (b) { return b.brand === brand; }).length;
      return '<a class="tile" href="bikes.html?brand=' + encodeURIComponent(brand) + '">' +
               icon('i-bike') +
               '<span class="tile-name">' + brand + '</span>' +
               '<span class="tile-count">' + count + (count === 1 ? ' bike' : ' bikes') + '</span>' +
             '</a>';
    }).join('');
  }

  /* The search box sends the visitor to the Bikes page with the choice in the address. */
  var homeSearch = document.getElementById('homeSearch');
  var heroBrand = document.getElementById('heroBrand');

  /* fill the brand menu from the bike list */
  if (heroBrand) {
    BRANDS.forEach(function (brand) {
      var option = document.createElement('option');
      option.value = brand;
      option.textContent = brand;
      heroBrand.appendChild(option);
    });
  }

  if (homeSearch) {
    homeSearch.addEventListener('submit', function (event) {
      event.preventDefault();

      var brand = document.getElementById('heroBrand').value;
      var min = document.getElementById('heroMin').value.trim();
      var max = document.getElementById('heroMax').value.trim();

      var query = [];
      if (brand !== 'all') query.push('brand=' + encodeURIComponent(brand));
      if (min !== '') query.push('min=' + encodeURIComponent(min));
      if (max !== '') query.push('max=' + encodeURIComponent(max));

      window.location.href = 'bikes.html' + (query.length ? '?' + query.join('&') : '');
    });
  }
}

/* ============================================================
   2. The Bikes page (browse, filter, sort)
   ============================================================ */

var bikeGrid = document.getElementById('bikeGrid');

if (bikeGrid) {

  var state = { brand: 'all', category: 'all', budget: 'all', sort: 'newest', min: '', max: '' };

  /* Read the choice that came from the home page search box. */
  var params = new URLSearchParams(window.location.search);
  if (params.get('brand')) state.brand = params.get('brand');
  if (params.get('category')) state.category = params.get('category');
  if (params.get('min')) state.min = params.get('min');
  if (params.get('max')) state.max = params.get('max');
  if (params.get('sort')) state.sort = params.get('sort');

  var brandChips = document.getElementById('brandChips');
  var categoryChips = document.getElementById('categoryChips');
  var budgetChips = document.getElementById('budgetChips');
  var clearBtn = document.getElementById('clearBtn');
  var emptyMsg = document.getElementById('emptyMsg');
  var listCount = document.getElementById('listCount');
  var sortBy = document.getElementById('sortBy');
  var pageTitle = document.getElementById('bikesTitle');
  var pageSub = document.getElementById('bikesSub');

  function makeChip(label, value, group) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'chip';
    b.textContent = label;
    b.dataset.group = group;
    b.dataset.value = value;
    b.addEventListener('click', function () {
      state[group] = value;
      if (group === 'brand') state.min = '', state.max = '';
      paintChips();
      draw();
    });
    return b;
  }

  function buildChips() {
    brandChips.appendChild(makeChip('All brands', 'all', 'brand'));
    BRANDS.forEach(function (brand) { brandChips.appendChild(makeChip(brand, brand, 'brand')); });

    categoryChips.appendChild(makeChip('All categories', 'all', 'category'));
    CATEGORIES.forEach(function (cat) { categoryChips.appendChild(makeChip(cat, cat, 'category')); });

    budgetChips.appendChild(makeChip('Any budget', 'all', 'budget'));
    BUDGETS.forEach(function (budget, i) {
      budgetChips.appendChild(makeChip(budget.label, String(i), 'budget'));
    });
  }

  function paintChips() {
    document.querySelectorAll('.chip').forEach(function (chip) {
      chip.classList.toggle('on', state[chip.dataset.group] === chip.dataset.value);
    });

    var anyFilter = state.brand !== 'all' || state.category !== 'all' ||
                    state.budget !== 'all' || state.min !== '' || state.max !== '';
    clearBtn.hidden = !anyFilter;

    if (pageTitle) {
      pageTitle.innerHTML = state.brand === 'all'
        ? 'Browse the <span class="gold">listings</span>'
        : state.brand + ' <span class="gold">listings</span>';
    }
    if (pageSub) {
      pageSub.textContent = state.brand === 'all'
        ? 'Pick a brand, a category or a budget. The list changes as you choose.'
        : 'Every ' + state.brand + ' we have in the garage right now.';
    }
  }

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
      return b.year - a.year;
    });

    return list;
  }

  function draw() {
    var list = chosenBikes();
    bikeGrid.innerHTML = list.map(cardHTML).join('');
    emptyMsg.hidden = list.length > 0;
    listCount.textContent = list.length === 1 ? '1 machine' : list.length + ' machines';
  }

  sortBy.value = state.sort;
  sortBy.addEventListener('change', function () { state.sort = sortBy.value; draw(); });

  clearBtn.addEventListener('click', function () {
    state.brand = 'all';
    state.category = 'all';
    state.budget = 'all';
    state.min = '';
    state.max = '';
    paintChips();
    draw();
    window.history.replaceState({}, '', 'bikes.html');
  });

  buildChips();
  paintChips();
  draw();
}

/* ============================================================
   3. One bike's own page  (bike.html?id=...)
   ============================================================ */

var detailBox = document.getElementById('bikeDetail');

if (detailBox) {
  var wanted = new URLSearchParams(window.location.search).get('id');
  var bike = bikeById(wanted);

  if (!bike) {
    detailBox.innerHTML = '' +
      '<p class="empty">' + icon('i-info') +
        'We could not find that bike. <a href="bikes.html" style="color:var(--gold)">See all bikes</a>' +
      '</p>';
  } else {
    document.title = bike.brand + ' ' + bike.model + ' — The Superbike Standard';

    var photos = photosOf(bike);

    var similar = BIKES.filter(function (b) {
      return b.id !== bike.id && (b.brand === bike.brand || b.category === bike.category);
    }).slice(0, 4);

    detailBox.innerHTML = '' +
      '<p class="crumbs">' +
        '<a href="index.html">Home</a><span>/</span>' +
        '<a href="bikes.html">Bikes</a><span>/</span>' +
        '<a href="bikes.html?brand=' + encodeURIComponent(bike.brand) + '">' + bike.brand + '</a>' +
        '<span>/</span>' + bike.model +
      '</p>' +

      '<div class="detail-grid">' +
        '<div>' +
          '<div class="detail-photo">' +
            '<img id="galleryMain" src="' + photos[0] + '" alt="' + bike.brand + ' ' + bike.model + '">' +
          '</div>' +
          (photos.length > 1 ? '' +
            '<div class="thumbs" id="galleryThumbs">' +
              photos.map(function (src, i) {
                return '<button class="thumb' + (i === 0 ? ' on' : '') + '" type="button" data-src="' + src + '"' +
                         ' aria-label="Show photo ' + (i + 1) + '">' +
                         '<img src="' + src + '" alt="" loading="lazy">' +
                       '</button>';
              }).join('') +
            '</div>'
          : '') +
          '<p class="detail-note" style="margin-top:22px">' + bike.note + '</p>' +
        '</div>' +

        '<aside class="detail-side">' +
          '<p class="detail-brand">' + bike.brand + '</p>' +
          '<h1 class="detail-title">' + bike.model + '</h1>' +
          '<p class="detail-where">' + bike.year + ' · ' + bike.location + ' · ' + sellerText(bike) + '</p>' +

          '<div class="price-panel">' +
            '<p class="price-big">' + rupees(bike.price) + '</p>' +
            '<span class="price-small">Asking price · ' + bike.owners + '</span>' +
          '</div>' +

          '<div class="spec-grid">' +
            specCell('Year', bike.year) +
            specCell('Kilometres', number(bike.km) + ' km') +
            specCell('Engine', bike.engine) +
            specCell('Power', bike.power) +
            specCell('Category', bike.category) +
            specCell('Colour', bike.colour) +
            specCell('Registration', bike.reg) +
            specCell('Stock No.', stockNo(bike)) +
          '</div>' +

          '<div class="detail-actions">' +
            '<a class="btn" href="contact.html?bike=' + encodeURIComponent(bike.brand + ' ' + bike.model) + '">' +
              icon('i-message') + 'Contact Seller</a>' +
            '<a class="btn btn-line" href="sell.html">' + icon('i-tag') + 'Sell Yours</a>' +
          '</div>' +

          '<p class="seller-line">' + icon('i-shield') + 'Checked by The Superbike Standard</p>' +
        '</aside>' +
      '</div>' +

      (similar.length ? '' +
        '<div class="section" style="padding-bottom:0">' +
          '<div class="head-row">' +
            '<div>' +
              '<p class="eyebrow">' + icon('i-bike') + 'You may also like</p>' +
              '<h2 class="section-title" style="font-size:clamp(22px,5vw,34px)">Similar <span class="gold">machines</span></h2>' +
            '</div>' +
            '<a class="btn btn-line" href="bikes.html">See all bikes' + icon('i-arrow') + '</a>' +
          '</div>' +
          '<div class="grid">' + similar.map(cardHTML).join('') + '</div>' +
        '</div>'
      : '');

    wireGallery();
  }
}

/* Tap a small photo and it becomes the big one. */
function wireGallery() {
  var main = document.getElementById('galleryMain');
  var thumbs = document.getElementById('galleryThumbs');
  if (!main || !thumbs) return;

  thumbs.addEventListener('click', function (event) {
    var btn = event.target.closest('.thumb');
    if (!btn) return;
    main.src = btn.getAttribute('data-src');
    Array.prototype.forEach.call(thumbs.children, function (b) {
      b.classList.toggle('on', b === btn);
    });
  });
}

/* ============================================================
   4. The two forms (sell a bike, contact us)
   ------------------------------------------------------------
   There is no server, so the form does not really send anything.
   It only shows a thank-you message. Say so on the page.
   ============================================================ */

function wireForm(formId, boxId) {
  var form = document.getElementById(formId);
  var box = document.getElementById(boxId);
  if (!form || !box) return;

  form.addEventListener('submit', function (event) {
    event.preventDefault();

    var name = (document.getElementById(formId + 'Name') || {}).value || 'there';

    box.innerHTML = '' +
      '<span class="icon">' + icon('i-check') + '</span>' +
      '<h3>Thank you, ' + name.trim().split(' ')[0] + '!</h3>' +
      '<p>This is a demo site, so nothing was really sent. Your details stayed in this page only.</p>';

    box.hidden = false;
    form.hidden = true;
    box.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
}

wireForm('sellForm', 'sellSent');
wireForm('contactForm', 'contactSent');

/* If the visitor came from a bike page, put that bike in the message box. */
var contactBike = document.getElementById('contactBike');
if (contactBike) {
  var asked = new URLSearchParams(window.location.search).get('bike');
  if (asked) contactBike.value = 'I am asking about the ' + asked + '.';
}
