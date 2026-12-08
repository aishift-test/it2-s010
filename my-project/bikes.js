/* ============================================================
   The Superbike Standard — the bike list
   ------------------------------------------------------------
   This is the only file you edit to add a bike.
   Copy one block, change the words and the numbers.
   Keep the comma at the end of each block.
   ============================================================ */

var BIKES = [

  {
    id: 'ducati-panigale-v4-s-2024',
    brand: 'Ducati',
    model: 'Panigale V4 S',
    year: 2024,
    category: 'Sports',
    price: 3250000,
    km: 3200,
    engine: '1103 cc',
    power: '215 bhp',
    owners: '1st owner',
    colour: 'Ducati Red',
    reg: 'MH-02',
    location: 'Mumbai, MH',
    seller: 'dealer',
    image: 'img/ducati-panigale-v4.png',
    featured: true,
    note: 'Top of the range V4 S. Ohlins suspension, full service history, both keys.'
  },

  {
    id: 'ducati-panigale-v4-s-2022',
    brand: 'Ducati',
    model: 'Panigale V4 S',
    year: 2022,
    category: 'Sports',
    price: 2475000,
    km: 9800,
    engine: '1103 cc',
    power: '215 bhp',
    owners: '2nd owner',
    colour: 'Ducati Red',
    reg: 'MH-12',
    location: 'Pune, MH',
    seller: 'private',
    image: 'img/ducati-panigale-v4.png',
    featured: false,
    note: 'Garage kept, never tracked. New tyres fitted this year.'
  },

  {
    id: 'bmw-s1000rr-2024',
    brand: 'BMW',
    model: 'S 1000 RR',
    year: 2024,
    category: 'Sports',
    price: 2290000,
    km: 2100,
    engine: '999 cc',
    power: '210 bhp',
    owners: '1st owner',
    colour: 'M Sport',
    reg: 'KA-01',
    location: 'Bangalore, KA',
    seller: 'dealer',
    image: 'img/bmw-s1000rr.png',
    featured: true,
    note: 'M Sport colours with the M package. Still under factory warranty.'
  },

  {
    id: 'bmw-s1000rr-2021',
    brand: 'BMW',
    model: 'S 1000 RR',
    year: 2021,
    category: 'Sports',
    price: 1640000,
    km: 14500,
    engine: '999 cc',
    power: '210 bhp',
    owners: '2nd owner',
    colour: 'Racing Red',
    reg: 'MH-01',
    location: 'Mumbai, MH',
    seller: 'private',
    image: 'img/bmw-s1000rr.png',
    featured: false,
    note: 'Well used and well looked after. All services done at the BMW dealer.'
  },

  {
    id: 'kawasaki-ninja-zx10rr-2023',
    brand: 'Kawasaki',
    model: 'Ninja ZX-10RR',
    year: 2023,
    category: 'Sports',
    price: 2175000,
    km: 5600,
    engine: '998 cc',
    power: '203 bhp',
    owners: '1st owner',
    colour: 'Racing Green',
    reg: 'UP-16',
    location: 'Greater Noida, UP',
    seller: 'dealer',
    image: 'img/kawasaki-zx10rr.png',
    featured: true,
    note: 'The limited RR with forged wheels and race kit. Only a few in the country.'
  },

  {
    id: 'kawasaki-ninja-zx10r-2020',
    brand: 'Kawasaki',
    model: 'Ninja ZX-10R',
    year: 2020,
    category: 'Sports',
    price: 1290000,
    km: 18200,
    engine: '998 cc',
    power: '203 bhp',
    owners: '2nd owner',
    colour: 'Metallic Black',
    reg: 'MH-14',
    location: 'Pune, MH',
    seller: 'private',
    image: 'img/kawasaki-zx10rr.png',
    featured: false,
    note: 'Honest bike at an honest price. A few small marks on the right fairing.'
  },

  {
    id: 'yamaha-mt10-sp-2023',
    brand: 'Yamaha',
    model: 'MT-10 SP',
    year: 2023,
    category: 'Street/Naked',
    price: 1750000,
    km: 6400,
    engine: '998 cc',
    power: '165 bhp',
    owners: '1st owner',
    colour: 'Icon Blue',
    reg: 'KA-05',
    location: 'Bangalore, KA',
    seller: 'dealer',
    image: 'img/yamaha-mt10-sp.png',
    featured: true,
    note: 'The SP with electronic Ohlins suspension. Great for the city and the hills.'
  },

  {
    id: 'yamaha-mt10-2021',
    brand: 'Yamaha',
    model: 'MT-10',
    year: 2021,
    category: 'Street/Naked',
    price: 1180000,
    km: 13700,
    engine: '998 cc',
    power: '165 bhp',
    owners: '2nd owner',
    colour: 'Tech Black',
    reg: 'MH-04',
    location: 'Mumbai, MH',
    seller: 'private',
    image: 'img/yamaha-mt10-sp.png',
    featured: false,
    note: 'Crossplane engine, loud in the best way. Akrapovic slip-on included.'
  },

  {
    id: 'aprilia-tuono-v4-factory-2024',
    brand: 'Aprilia',
    model: 'Tuono V4 Factory',
    year: 2024,
    category: 'Street/Naked',
    price: 2340000,
    km: 1900,
    engine: '1077 cc',
    power: '175 bhp',
    owners: '1st owner',
    colour: 'Aprilia Black',
    reg: 'MH-12',
    location: 'Pune, MH',
    seller: 'dealer',
    image: 'img/aprilia-tuono-v4.png',
    featured: true,
    note: 'Nearly new Factory with the full electronics pack. First service done.'
  },

  {
    id: 'aprilia-tuono-v4-factory-2022',
    brand: 'Aprilia',
    model: 'Tuono V4 Factory',
    year: 2022,
    category: 'Street/Naked',
    price: 1795000,
    km: 8300,
    engine: '1077 cc',
    power: '175 bhp',
    owners: '1st owner',
    colour: 'Aprilia Black',
    reg: 'UP-16',
    location: 'Greater Noida, UP',
    seller: 'private',
    image: 'img/aprilia-tuono-v4.png',
    featured: false,
    note: 'The V4 sound is the reason to buy this bike. Crash bungs fitted from day one.'
  },

  {
    id: 'triumph-daytona-moto2-765-2023',
    brand: 'Triumph',
    model: 'Daytona Moto2 765',
    year: 2023,
    category: 'Sports',
    price: 1560000,
    km: 4100,
    engine: '765 cc',
    power: '130 bhp',
    owners: '1st owner',
    colour: 'Crystal White',
    reg: 'KA-03',
    location: 'Bangalore, KA',
    seller: 'dealer',
    image: 'img/triumph-daytona.png',
    featured: false,
    note: 'A rare track focused triple. Numbered limited edition, with the certificate.'
  },

  {
    id: 'triumph-daytona-moto2-765-2021',
    brand: 'Triumph',
    model: 'Daytona Moto2 765',
    year: 2021,
    category: 'Sports',
    price: 1120000,
    km: 11200,
    engine: '765 cc',
    power: '130 bhp',
    owners: '2nd owner',
    colour: 'Carbon Black',
    reg: 'MH-02',
    location: 'Mumbai, MH',
    seller: 'private',
    image: 'img/triumph-daytona.png',
    featured: false,
    note: 'Light, sharp and easy to live with. New battery and chain this year.'
  }

];

/* The brand list and the category list are built from the bikes above,
   so they always match. Nothing to edit here. */
var BRANDS = [];
var CATEGORIES = [];

BIKES.forEach(function (bike) {
  if (BRANDS.indexOf(bike.brand) === -1) BRANDS.push(bike.brand);
  if (CATEGORIES.indexOf(bike.category) === -1) CATEGORIES.push(bike.category);
});

BRANDS.sort();
CATEGORIES.sort();

/* The four budget groups, in rupees. */
var BUDGETS = [
  { label: 'Under ₹15 lakh',  max: 1500000 },
  { label: '₹15 - 20 lakh',   min: 1500000, max: 2000000 },
  { label: '₹20 - 25 lakh',   min: 2000000, max: 2500000 },
  { label: 'Above ₹25 lakh',  min: 2500000 }
];
