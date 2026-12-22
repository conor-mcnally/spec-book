# Spec Book

Conor's cocktail cheat sheet for No.55: the house menu plus the off-menu drinks people ask for. A web app that is saved to the phone's home screen and works offline.

- **Add or fix a drink:** edit `drinks.js`. The comment at the top explains the fields.
- **House drinks marked `check: true`** use standard measures from the menu's ingredient list (`white-horse-inn/content/no55_cocktails.json`), not the bar's real spec. Correct the numbers, then delete `check: true`.
- **After changing anything,** bump `CACHE` in `sw.js` (`spec-book-v2`, …) so phones fetch the new version. It shows up the second time the app is opened.

Preview locally: `python3 -m http.server 8765`, then open http://localhost:8765.
