# Chess Books

Read chess books and PGN files on a live board. A small Android app (Android 8 or newer) that works offline and needs no
server, no account and no Google Play services.

* Opens PGN, EPUB and PDF files, also from "Open with" and "Share" in other apps, or lists every PGN in a folder of the phone.
* Opens chess books scanned with Bookscan, as a .zip.
* Stockfish on several cores of the phone, variations, exercises and line drills. Optional: the analysis Lichess has stored
  for known positions, and any position on Lichess's own board.
* Your own notes: **Annotate** writes down the moves you play, with words between them, variations inside variations and a colour.
* Your opening repertoires, collected from your books, with daily training (FSRS), gaps, engine warnings and your own games.
* **Download all my books** makes one .zip of everything, which this app opens again on another device.
* Optional: a server on a NAS with a folder of PGN files, which also keeps repertoires in step between devices.

## In this repo

| | |
|---|---|
| `web/` | The app itself: plain ES modules and vendored libraries, no build step. `web/help/` is the tutorial, made by `tutorial/` |
| `android/chess` | The Android app around it |
| `android/board` | The WebView, native Stockfish and self-updating |
| `tests/` | `node --test tests/*.test.mjs` |
| `tutorial/` | Makes the tutorial's screenshots and pages |

To see it in a browser: `python3 -m http.server -d web 8000`, then open http://localhost:8000.

## Build

JDK 17 and the Android SDK (platform 35), then in `android/`:

    board/stockfish.sh           # once, needs an NDK: Stockfish for all cores (without it, the one inside the page is used)
    ./gradlew assembleRelease    # chess/build/outputs/apk/release/chess-release.apk

GitHub Actions does the same on every push to main and puts `ChessBooks.apk` and `chess-version.json` in the "latest"
release, where installed apps look for updates. It needs the repository secrets `ANDROID_KEYSTORE_B64` and
`ANDROID_KEYSTORE_PASSWORD`; without them the app is signed with a throwaway key and can't update an installed copy.

## Licences

Chess Books is free software under the GNU General Public License, version 3 or (at your option) any later version: see
[LICENSE](LICENSE). It comes without any warranty. Whoever passes on a changed version has to offer its source code too.

The libraries keep their own licences, which are in `web/licenses`. chessground and Stockfish are GPL-3.0.

Choosing the piece for a promoted pawn (`web/js/promote.js`) and the rules for misprinted moves (`cleanMoves` in
`web/js/parser.js`) come from [FolioChess](https://github.com/lbadessi/foliochess-org), GPL-3.0-or-later, changed for
this app in December 2026.
