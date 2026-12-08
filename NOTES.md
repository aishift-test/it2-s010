# My project notes

- What: my own project — "The Superbike Standard", a site to buy and sell pre-owned superbikes. Folder: `my-project/`. It is also an **installable app** now (see below).
- Done: eight pages — `index.html` (home, moving-bike video behind the words), `bikes.html` (browse by brand, category, budget + sort), `bike.html` (one bike's own page), `sell.html`, `about.html`, `contact.html`, `credits.html` (photo credits). Menu and footer come from `layout.js`.
- Done: **41 bikes** from 8 brands (Aprilia, BMW, Ducati, KTM, Kawasaki, Suzuki, Triumph, Yamaha) and 5 categories (Adventure, Cruiser, Retro, Sports, Street/Naked). Budget groups: Under ₹8 lakh, ₹8-12, ₹12-18, ₹18-25, Above ₹25 lakh. Every bike has **3 photos** in `img/bikes/` (96 photos, about 7 MB). The bike page shows a big photo with 3 small ones under it.
- Done: the site is an **app**. `manifest.webmanifest` + `sw.js` + `pwa.js` + the icons in `img/icon-*.png` make it installable on iPhone and Android for free — own icon, full screen, works with no internet. A "Get the app" bar shows on every page — at the **top** on an iPhone (so it never covers the Share button), at the bottom on Android and desktop. `STORE-STEPS.md` has the paid App Store / Google Play steps for later.
- Next: more bikes, a "save this bike" list, and a privacy policy page (the two shops both ask for one).
- **Careful when editing:** if you change `styles.css` or a `.js` file, bump BOTH the `?v=` number in the `.html` files AND `VERSION` in `sw.js`. Otherwise phones keep showing the old copy.
- Note: photos come from Wikimedia Commons (free to reuse). Each one is listed in `credits.html` with the photographer and the licence. They are not photos of the exact bikes for sale, so swap in your own before using the site for real. Contact details on the contact page are fake demo details.
- Note: the Day 1 landing page is finished and saved in `landing-page/`, still live at https://aishift-test.github.io/it2-s010/landing-page/
