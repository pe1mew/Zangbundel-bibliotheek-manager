# License Information

Five kinds of material meet in this project, and each is licensed differently.

## Code license: Apache License 2.0

The code in this repository (the bibliotheek-manager in whichever form it is built: a web app, a native Windows or Linux app, or an Android app, and any scripts under `scripts/`) is licensed under the **Apache License 2.0**, without the Commons Clause, like the [Zangbundel app](https://github.com/pe1mew/Zangbundel). In short:

- **Use, modify and redistribute** the code, also commercially, under the terms of the Apache License 2.0.
- **Attribution**: keep the licence text, the [NOTICE](NOTICE) file and the copyright notices in any copy or derivative, and mark files you changed.
- **No warranty**: the code is provided as is.

The full text is in the [LICENSE file](LICENSE).

## Content license: Creative Commons BY-NC 4.0

The writing and other non-code content in this repository, including the design documents under `design/` and this documentation, are licensed under the **Creative Commons Attribution-NonCommercial 4.0 International License (CC BY-NC 4.0)**.

You may:

- **Share**: copy and redistribute the content in any medium or format for non-commercial purposes.
- **Adapt**: remix, transform and build upon the content for non-commercial purposes.

Under these conditions:

- **Attribution**: give appropriate credit, provide a link to the licence and indicate if changes were made, but not in any way that suggests the licensor endorses you or your use.
- **Non-commercial**: the content may not be used for commercial purposes.

Full text: https://creativecommons.org/licenses/by-nc/4.0/

## Artwork from the Zangbundel app: CC BY-SA 4.0 and Apache 2.0

The web app reuses the look of the Zangbundel app (`design/webappGUI.md` GD-01):

| File | What it is | Licence |
|---|---|---|
| `webapp/mock/img/zangbundel-icon.svg` | The Zangbundel app icon, copied unchanged from the app's `design/icon/zangbundel-icon.svg` | CC BY-SA 4.0, credit "Remko Welling, PE1MEW" |
| `webapp/mock/img/backdrop-3200x1440.webp` | The app's background photograph, landscape export, copied unchanged from the app's `design/gui/backdrop-3200x1440.webp`; taken by the owner (app guiDesign D-09) | CC BY-SA 4.0, credit "Remko Welling, PE1MEW" |
| The icon paths in `webapp/mock/mock.js` and `webapp/src/app/icons.js` (`ICONS`) | Google Material Icons path data, as the app uses them | Apache License 2.0 |

Copies of these in the web app carry the same licences. The app icon may be shared and adapted for any purpose, also commercially, with attribution and under the same licence (https://creativecommons.org/licenses/by-sa/4.0/). The Material Icons follow the Apache License 2.0 of the code, see [NOTICE](NOTICE).

## Third-party store badges

The *Zangbundel-app* panel (`design/webappGUI.md` GD-15, GQ-24; *Android-app* before 2026-12-14) shows official store badges, unchanged, as links to the app's pages in those stores, in the mock (`webapp/mock/img/`) and in the web app (`webapp/src/assets/`). They are not covered by this project's licences:

| File | Source (downloaded 2026-11-06) | Terms |
|---|---|---|
| `webapp/mock/img/google-play-badge-nl.png` | `play.google.com/intl/en_us/badges/static/images/badges/nl_badge_web_generic.png` | Google's badge guidelines (`play.google.com/intl/en_us/badges/`): used unaltered, linking to the app on Google Play, with the notice "Google Play and the Google Play logo are trademarks of Google LLC." |
| `app-store-badge-nl.svg`, `-en.svg`, `-de.svg` | `toolbox.marketingtools.apple.com/api/badges/download-on-the-app-store/black/nl-nl` (and `en-us`, `de-de`), downloaded 2026-12-14 | Apple's App Store marketing guidelines (`developer.apple.com/app-store/marketing/guidelines/`): the artwork Apple provides, unaltered, the black badge, first among the badges, at least 40 px high, linking to the app on the App Store, with the credit "App Store and the Apple logo are trademarks of Apple Inc., registered in the U.S. and other countries." |
| `google-play-badge-en.png`, `-de.png` | `play.google.com/intl/en_us/badges/static/images/badges/en_badge_web_generic.png` (and `de_`), downloaded 2026-12-14; `-nl.png` as above | As the Dutch badge above; Google's rule that its badge is as large as the other stores' badges or larger. |
| `f-droid-badge-nl.png`, `-en.png`, `-de.png` | `fdroid.gitlab.io/artwork/badge/get-it-on-nl.png` (and `-en`, `-de`), downloaded 2026-12-24 | CC BY-SA 3.0, as F-Droid's badge page states (`f-droid.org/docs/Badges/`, checked 2026-11-06: "The badges are licensed CC-BY-SA-3.0 and the scripts GPL-3.0-or-later"); credit "F-Droid", shown in the panel. Used unaltered, linking to the app in F-Droid's main repository. |

The placeholder of `zangbundel.nl` (`webapp/placeholder/assets/`) uses F-Droid's Dutch badge, as downloaded on 2026-11-06, and the app icon, unchanged as files; the page shows the badge greyed with *binnenkort* and without a link (GD-35), and names the F-Droid licence in its footer. The test holding page (`webapp/test-holding/assets/`) uses the app icon. The web app (`webapp/src/assets/`) uses the app icon and the background photograph, unchanged, under CC BY-SA 4.0 as above.

## Third-party code in the web app: MIT

The web app bundles two libraries, vendored unchanged by `webapp/tools/vendor.py` (securityAssessment SR-12). Each keeps its own licence, which is next to it in `webapp/vendor/` and travels inside the bundle that contains it.

| File | Package | Licence |
|---|---|---|
| `webapp/vendor/fflate-0.8.3.js` | `fflate` 0.8.3, `esm/browser.js` | MIT, Copyright (c) Arjun Barrett (`fflate-0.8.3.LICENSE`) |
| `webapp/vendor/noble-ed25519-3.2.0.js` | `@noble/ed25519` 3.2.0, `index.js` | MIT, Copyright (c) 2019 Paul Miller (`noble-ed25519-3.2.0.LICENSE`) |

## Song lyrics: not in this repository

This repository contains **no song lyrics** and does not accept any. The bibliotheek-manager edits libraries that users open on their own device; their songs never become part of this project. Test libraries in this repository contain only songs that are public domain or written for the tests. The maintainers of a library are responsible for having the right to distribute its contents; this project's licences say nothing about the lyrics.

---

*By using this repository, you agree to comply with the licensing terms described above.*
