# Accounts

Visitors can use the whole site as a guest, or sign in to save their progress: guides they saved or finished, quiz scores, solved tools, and both games. Sign-in uses Firebase Authentication and Cloud Firestore in the `understand-av` project.

- `public/account.js` is the sign-in window and the saving. It loads on every page for the Sign in button in the header, but contacts Google only after a click. On the game pages and inside the games, it also saves for people who are signed in.
- `public/keep.js` holds the saved and finished guides and the two buttons on each guide. `public/profile.js` fills in the My Profile page, which stays out of search engines and shows no ads. On other pages, a signed-in reader’s save goes out only after they change something.
- `account/into-games.mjs` runs at the end of `npm run build`. It adds sign-in to the built copy of each game, so the game files in `public` stay exactly as their maker sent them. Drop in a new version and build. If a start screen changes its name, the build stops and says so.
- `public/account-sdk.js` is Google's Firebase code, bundled from `account/sdk.js` so the site serves its own copy. The browser fetches it only when someone opens the sign-in window or has signed in before.
- `account/firestore.rules` is the text to paste into Firebase, under Firestore, then Rules. People can reach only their own save.

To update the bundle, run this in an empty folder that holds a copy of `sdk.js`, then copy the result into `public`:

    npm install firebase@13.5.1 esbuild@0.28.2
    npx esbuild sdk.js --bundle --minify --format=esm --target=es2020 --legal-comments=none --outfile=account-sdk.js

`QA/account-test.py` runs against the Firebase emulators, never the live project. See the top of that file.

## Keep me signed in

Ticked, Firebase keeps the sign-in on the device. Unticked, a cookie that ends with the browser (uav_visit) marks the visit, and uav.account.short remembers the choice. When the cookie is gone, finish() in public/account.js saves anything new, clears the device, and signs out. Test it with QA/account-test.py stay.

Accounts are for ages 13 and up, and the sign-in window says so. The site is for a general audience. If it’s ever aimed at children, bring back an age question first.
