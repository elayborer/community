# Where we stopped (10.12.2026)

## Done
- Live site: https://community-tlv.web.app (Wolt-style home, big category cards, search, filters, evening suggestion popup, new photos).
- Previous design is saved on the branch `design-v1` (the owner is still choosing between the two).
- Blocking users (event page, chat, profile list) + report to the team.
- Android app (Capacitor, `app/android`), native Google sign-in, share, back button, icon + splash.
  Built by `.github/workflows/android.yml`; the Android app is registered in Firebase automatically.

## Next
1. Signing key for Android: create an upload key and store it as GitHub secrets
   `ANDROID_KEYSTORE` (base64) + `ANDROID_KEYSTORE_PASS` (waiting for the owner's OK).
   Without it: no Play upload, and Google sign-in inside the app won't work (email works).
2. Owner: open a Google Play Console account (personal, developer name "community"), collect 12 Android testers.
3. iPhone: needs a company (בע"מ) so the owner's name won't show; until then use "Add to Home Screen".
4. Push notifications (needs Firebase Blaze plan), Sign in with Apple (after an Apple account).
5. Show the old design on a separate link to compare.
6. Growth: "publish for them" claim links, message templates, Instagram/TikTok videos.
