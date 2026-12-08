# How to put this app in the App Store and Google Play

Read this when you are ready. It costs money, so you do not have to do it now.

The good news: your site is already an app. Anyone can install it today for free
(tap **Add to Home Screen**). The steps below are only for the two big shops.

---

## 1. What you must pay

| Shop | Cost | How often |
|---|---|---|
| Apple App Store | **$99** (about ₹8,300) | every year |
| Google Play | **$25** (about ₹2,100) | one time only |

You cannot skip this. Both shops check who you are before they let you publish.

---

## 2. What you must have ready

1. **A live web address.** You have one:
   `https://aishift-test.github.io/it2-s010/my-project/`
2. **A developer account** at each shop (step 3 below).
3. **A privacy policy page.** Both shops ask for a link to one. We do not have
   one yet. Ask me and I will add it — it is one short page.
4. **Pictures of the app** for the shop page: 3 to 8 phone screenshots.
   Take them on your own phone after you install the app.
5. **A Mac computer** for Apple, or a cloud build service (see step 5).
   Google Play does not need a Mac.

---

## 3. Make the accounts

**Google Play**
1. Go to <https://play.google.com/console> and sign in with a Google account.
2. Pay the one-time $25.
3. Google will ask for your name, address and a phone number. They check it.
   This can take a few days.
4. **Heads up:** if you make a *personal* account (not a company one), Google now
   makes you run a test first: 12 people must use your app for 14 days before you
   can publish it to everyone. Start this early if you want to publish.

**Apple App Store**
1. Go to <https://developer.apple.com/programs/> and sign in with an Apple ID.
2. Pay the $99 for one year.
3. Apple checks your identity. This can take a few days.

---

## 4. Turn the website into an app file

You do **not** write a new app. You wrap the site you already have. The free tool
for this is **PWABuilder**, made by Microsoft:

1. Go to <https://www.pwabuilder.com>.
2. Type your live address: `https://aishift-test.github.io/it2-s010/my-project/`
3. It reads your `manifest.webmanifest` and your `sw.js` — the two files I added —
   and gives you a score. Everything it needs is already there.
4. Click **Package for stores**.
   - **Android** → download the `.aab` file. This is what Google Play wants.
   - **iOS** → download the Xcode project. This is what Apple wants.

---

## 5. Send the app to the shops

**Google Play**
1. Go to the Play Console → **Create app**.
2. Fill in the name, the short description and the long description.
3. Upload the `.aab` file from PWABuilder.
4. Upload the screenshots and the app icon (we already have `img/icon-512.png`).
5. Add your privacy policy link.
6. Send it for review. It usually takes **1 to 7 days**.

**Apple App Store**
1. Open the Xcode project from PWABuilder. You need a Mac for this step.
   No Mac? Use a cloud builder such as **Codemagic** or **EAS Build**.
   Both have a free plan for small projects.
2. In Xcode: set the app name, the bundle id, and your team (your Apple account).
3. Build and upload to **App Store Connect**.
4. Fill in the name, the description, the screenshots and the privacy policy link.
5. Send it for review. It usually takes **1 to 3 days**.

---

## 6. The part nobody tells you

Apple often **says no** to an app that is only a website in a box. Their rule 4.2
says an app must do something a website cannot. A wrapped site is exactly what
they reject.

So if you go the Apple way, add something a browser cannot do. For example:

- **Save a bike** and get a phone notification when its price drops.
- **Take a photo** of your bike inside the app and put it straight on a listing.
- Work **offline** with your saved bikes. (You already have this — it helps.)

Google Play is much more relaxed about wrapped sites.

---

## 7. My honest advice

For a college project, do **not** pay the $99 and $25 yet.

The free app you have now already does the job: your own icon on the home screen,
full screen, works with no internet, on both iPhone and Android. Show that in your
demo. Then say the words *"and it can go to the App Store and Google Play — here is
what that needs"* and show this page. That is a stronger answer than a paid account.

Do the paid route when the site is real and has real bikes on it.
