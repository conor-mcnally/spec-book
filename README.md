# Spec Book

Conor's cocktail cheat sheet for No.55: the house menu plus the off-menu drinks people ask for. A web app that is saved to the phone's home screen and works offline.

- **Add or fix a drink:** edit `drinks.js`. The comment at the top explains the fields, including each drink's tile (`emoji` + `color`).
- **House rule:** never more than 50 ml of alcohol in a drink (usually 35/15, sometimes 25/25 or 40/10; single-spirit drinks 50). Prosecco top-ups aren't counted.
- **House drinks marked `check: true`** use standard measures from the menu's ingredient list (`white-horse-inn/content/no55_cocktails.json`), not the bar's real spec. Correct the numbers, then delete `check: true`.
- **After changing anything,** bump `CACHE` in `sw.js` (`spec-book-v2`, …) so phones fetch the new version. Phones pick it up the next time the app is opened (with signal).

Preview locally: `python3 -m http.server 8765`, then open http://localhost:8765.

## To do

- [ ] Plain Margarita spec (the only drink still marked `check: true`)
- [ ] Bar stock list, to drop the off-menu drinks the bar can't make
