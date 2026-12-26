YEAR ONE WORKOUT TRACKER — INSTALLABLE PWA PACKAGE

This version adds the web app manifest, app icons and service worker for offline use.
The existing workout tracker design, storage key and saved-data format are unchanged.

IMPORTANT: Android Chrome cannot install a PWA directly from a ZIP or a local index.html file.
The folder must first be published to a secure HTTPS web address. After that:
1. Open that HTTPS address in Chrome on Android.
2. Open Chrome's three-dot menu.
3. Choose Install app (or Add to Home screen, depending on Chrome version).
4. Confirm the name Workout Tracker.

After the first successful load, the service worker caches the app for offline use.
Keep exporting JSON backups before replacing/updating the app.
