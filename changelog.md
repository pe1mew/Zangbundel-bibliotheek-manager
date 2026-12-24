# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/), and this project adheres to [Semantic Versioning](https://semver.org/). The design documents carry their own document versions in their headers.

## [Unreleased]

## [0.3.4] - 2026-12-24

A small release of the manager on `zangbundel.nl`: the Zangbundel app is in F-Droid, so its badge in the *Zangbundel-app* panel is a link like the other two (webappGUI GD-49), and the wiki and the privacy statement name F-Droid. Tried as `0.3.4-dev.1` on the test instance. The gate is in `design/test-results/2026-12-24-release-gate-0.3.4.md`.

### Changed
- **Version `0.3.4`.**
- **Version `0.3.4-dev.1`** for the first trial towards 0.3.4 on the test instance: F-Droid's badge as a link (GD-49).
- **F-Droid's badge is a link** (webappGUI draft 0.45, GD-49 amended): the Zangbundel app is in F-Droid (0.7.0, since 2026-12-23), so the third badge of the *Zangbundel-app* panel is no longer greyed with *binnenkort*. It comes in the interface language, from F-Droid's current files (the Dutch one now reads *Ontdek het op F-Droid*), and the panel credits it (F-Droid, CC BY-SA 3.0). The mock follows; `license.md` and `NOTICE` list the files.
- **The wiki and the privacy statement name F-Droid** (nl, en, de; the statement also in `maintenance/`).

### Fixed
- The space above the panel's trademark lines, which the dialog's own paragraph rule took away.

## [0.3.3] - 2026-12-14

A release of the manager on `zangbundel.nl` now that the Zangbundel app is public on the App Store and Google Play, tried as `0.3.3-dev.1` on the test instance. The *Zangbundel-app* panel shows both stores' badges and says which app imports libraries (webappGUI GD-49); the wiki and the privacy statement name both stores. The gate is in `design/test-results/2026-12-14-release-gate-0.3.3.md`.

### Changed
- **Version `0.3.3`.**
- **Version `0.3.3-dev.1`** for the first trial towards 0.3.3 on the test instance: the store badges (GD-49) and the wiki's store links.

### Added
- **C11 done:** the app is public on Google Play and the App Store (checked 2026-12-14); M7's exit waits for C2, C4 and C10.
- **The app's store badges** (webappGUI draft 0.44, GD-49): the Zangbundel app is on the App Store (iPhone) and Google Play (Android).
  - **The panel:** the bottom-bar button *Android-app* is now *Zangbundel-app*. Its panel, also on the narrow page, shows Apple's black *Download in de App Store* badge first, then the *Google Play* badge, both in the interface language and linking to the stores. F-Droid's badge is still greyed.
  - **The text:** a line says that libraries are imported in the Android app and that the iPhone app only sings along, and the panel ends with Apple's and Google's trademark lines.
  - **The files:** the badges are Apple's and Google's, unaltered, served by the site and shown at 44 px high. `license.md` and `NOTICE` list them.
  - **The privacy statement** (nl, en, de, also in `maintenance/`) names the two stores beside GitHub.
- **The wiki names both stores** (nl, en, de): *Handleiding* and *Aan de slag* §8 link to Google Play, the App Store and the APK on GitHub, and say that only the Android app imports libraries. A Hugo link hook gives links to other sites `rel="noopener noreferrer"` (SR-53).

## [0.3.2] - 2026-11-17

A feature release of the manager on `zangbundel.nl`, from a reviewer's points on the test instance, tried there as `0.3.2-dev.1` and `-dev.2`. The language button keeps its place in every language (issue #1), and a song's ID can be made again from its title until the library is first downloaded with the song (issue #5, FDS draft 0.14). HSTS went to one month on both hosts the same day. The gate is in `design/test-results/2026-11-17-release-gate-0.3.2.md`.

### Changed
- **Version `0.3.2`.**
- **HSTS ramp step 3** (securityAssessment draft 0.20, SR-02): `max-age` one month (2592000) instead of one week, on both hosts. Step 4, one year, from 2026-12-17.
- **Version `0.3.2-dev.2`** for the second trial towards 0.3.2 on the test instance: the language button keeps its place (issue #1).
- **Version `0.3.2-dev.1`** for the first trial towards 0.3.2 on the test instance: *Maak uit titel* (issue #5).

### Added
- ***Maak uit titel* at the song ID** (issue #5; FDS draft 0.14: EDT-36, D-48; webappGUI draft 0.40, GD-47): in the editor's song data, a button makes the song ID again from the title, while the ID is the manager's own proposal (a new, imported or converted song) and the library has not yet been downloaded with the song. *Toepassen* writes it as `{meta: id}` and renames the song in its sets; after a download the ID is fixed, as before. The ⓘ help and the wiki (*Liedgegevens*, *Goede gewoonten*) say so in nl, en and de.
- **The mock** got the same button first (webappGUI draft 0.39, GQ-22).
- **The language button keeps its place** (issue #1; webappGUI draft 0.42, GD-48): it is the last control of the bottom bar, at its right end with a fixed width, and stays at the window's edge when the bar scrolls; its menu opens right-aligned above it. Before, it moved by up to 76 px between Dutch, English and German, and its menu with it. The mock got it first (draft 0.41, GQ-23).

## [0.3.1] - 2026-11-16

A bug-fix release of the manager on `zangbundel.nl`, tried on `test.zangbundel.nl` as `0.3.1-dev.1`. The song editor follows a language change (issue #3), the label explanation is no longer cut off (issue #2), and chorus repeats are bounded as the app bounds them (FDS SNG-19), so the manager and the app read a nested `{chorus}` the same way again (D-47). The gate is in `design/test-results/2026-11-16-release-gate-0.3.1.md`.

### Changed
- **Version `0.3.1`.**
- **Version `0.3.1-dev.1`** for the first trial towards 0.3.1 on the test instance: the editor follows a language change (#3), labels fit (#2), and chorus repeats are bounded (SNG-19).

### Fixed
- **A language change reaches the open song editor** (issue #3, webappGUI GD-17, draft 0.38): before, it changed only after the song was applied. The editor is now drawn again in the new language with everything typed, in *Blokken* and in the code mode.
- **A block's label explanation is no longer cut off** (issue #2): the label field grows with the free space, so "Bezeichnung (leer: automatisch)" and the other languages show whole. The Dutch placeholder of a song's licence is shortened to fit. Measured at 1024 and 1400 px in nl, en and de: no placeholder is cut off.
- **Chorus repeats can no longer blow up a song** (FDS draft 0.13: SNG-19, M-76, D-47; song format v0.29, the app's S013; its assessment SP-41). The canonical line list is at most 32 768 lines, checked before each repeat is copied, so a song of a few kilobytes whose choruses repeat each other is refused at once. A `{chorus}` inside a chorus definition is now part of that chorus, as the app reads it, in the line list and in the song view.
- **A shared test library for SNG-19,** `song-chorus-repeat-bound`, so there are 60 (FDS O-04). The independent checker `check_test_libraries.py` now counts the line list with its chorus repeats. All 60 pass in the checker, in the library repository's `release.py verify` for format 1.1, and in the manager's engine.
- **The browser check sets Edge's window size itself:** headless Edge began to ignore `--window-size` and showed the narrow layout. `drive.mjs` now uses the DevTools Protocol for it, and its first step checks for 1400 × 900.

## [0.3.0] - 2026-11-12

The second publication of the manager on `zangbundel.nl`, tried on `test.zangbundel.nl` in five trial releases (`0.3.0-dev.1` to `-dev.5`). New: the manual as a wiki at `/wiki/<lang>/` in nl, en and de, sets that can be reordered again (EDT-31), the accessibility pass (keyboard, screen reader, F1 help), and *Over* naming the only address. Checked in Chromium, Edge and Firefox; Safari is accepted as untested. Released at the owner's decision with C2, C4, C10 and the app's public 0.5.0 release still open (completion plan C12).

### Changed
- **Version `0.3.0`.**
- **C5 closed:** Safari is accepted as untested (the owner, 2026-11-12).
- **C11, the app's import:** the app imports both libraries made by the manager. The signed one shows the test key's fingerprint `21FE-31DF-A154-A261`; the unsigned one gets W013. Left: the app's public 0.5.0 release.
- **The browser check is in the repository**, `webapp/tests/browsers/`: `node webapp/tests/browsers/drive.mjs all <release dir>` runs the key and signing cycle in headless Edge and Firefox with fresh profiles, using the CSP from `conf.d/zangbundel.conf`.
- **C5, the browser matrix:** the full key and signing cycle, F1, storage and CSP pass in Edge 157 and Firefox 159 (`design/test-results/2026-11-11-c5-browsers.md`). Safari is not tested.
- **Version `0.3.0-dev.5`** for the fifth trial towards 0.3.0 on the test instance: disabled round buttons look disabled.
- **Disabled round buttons look disabled** (the bins of a read-only library, *Omhoog* at the top): dimmed, with no hover highlight. Found by the owner on a manager-made signed library.
- **A dry run of the release gate for 0.3.0 on trial dev.4:** every check the agent can run passed (`design/test-results/2026-11-11-pre-gate-0.3.0-dev.4.md`).
- **Version `0.3.0-dev.4`** for the fourth trial towards 0.3.0 on the test instance: the accessibility fixes of the second walk.
- **Accessibility, second walk (M7.3):**
  - The buttons of a set's songs name the song, and the focus stays with the moved song.
  - A button that becomes disabled passes the focus beside it.
  - The *Sleutel maken* note is read with the name field.
- **Version `0.3.0-dev.3`** for the third trial towards 0.3.0 on the test instance: the wiki's *Goede gewoonten* page.
- **The wiki has *Goede gewoonten*** (good practice: the file, song IDs, tags, sets, versions, keys) in nl, en and de.
- **A tester guide** in Dutch, `docs/tester-guide.md` (M7.5, C10): test files only, what to try, how to report.
- **Version `0.3.0-dev.2`** for the second trial towards 0.3.0 on the test instance: the wiki (M7.6), reordering sets (EDT-31) and the help links.
- **The manual is a wiki on `zangbundel.nl`** (M7.6, C9; webappTDS TD-24):
  - The Markdown is in `wiki/`, built with the pinned Hugo v0.169.0 by `webapp/tools/wiki.py` into `webapp/src/wiki/`, and served at `/wiki/<lang>/`. It is in nl, en and de: home, getting started, song details and library details.
  - Each field's explanation links to its page, and the Android panel links to the wiki instead of a GitHub wiki.
  - `wiki.py check` and the container test (102 checks) guard it.
- **Sets can be reordered again** (FDS EDT-31, GD-21): each set in the *Sets* tab has a drag handle, and Alt+↑/↓ move a set from the keyboard.
- **The CSP drops the unused Trusted Types policy `zbm-download`** (securityAssessment SF-25, draft 0.18; webappTDS TD-23, draft 0.15). It takes effect on both hosts once `conf.d/zangbundel.conf` is installed.
- **Version `0.3.0-dev.1`** for the first trial towards 0.3.0 on the test instance: the accessibility pass (GD-46, F1 help) and the address in *Over* (GD-45).
- **HSTS ramp, step 2:** `max-age` goes from 300 s to one week (`webapp/server/README.md` step 9), in effect once installed on contabo6.
- **The runbook's monitoring and gate commands** follow the manager on `zangbundel.nl`: the outside monitor watches `/`, and SC-01 uses `--app`.
- **The implementation plan has a completion plan** (C1 to C12) for what is left after going live.

### Added
- **Accessibility pass (M7.3, GD-46):**
  - The keyboard keeps its place when part of the screen is redrawn (`app/focus.js`), and opening the editor moves the focus to its heading.
  - Notices are read out through one status region.
  - The side-bar tabs name their panels.
  - Placeholders are `#8F8F8F`, and the editor's block-type select has the usual focus ring.
  - The ⓘ help works from the keyboard (GD-44): a screen reader reads each field's explanation, and F1 opens it.
  - Results: `design/test-results/2026-11-10-accessibility-m7.3.md`.
- ***Over* names the only address** (GD-45, SR-08): *Alleen https://zangbundel.nl is de bibliotheek-manager.*, in nl, en and de. The README's status is brought up to date.
- **A maintenance page and an incident runbook** (SR-63, SR-93): `webapp/maintenance/`, and `webapp/server/README.md` step 11. The container test switches to the maintenance page and back (100 checks).
- **Release order** (SR-84): every release goes to the test instance first, then the same upload to production (runbook step 7).
- **Security re-assessment of the implementation** (SR-91, M7.4): `design/test-results/2026-11-10-sr-reassessment.md`. securityAssessment draft 0.17 adds findings SF-21 to SF-25.
- **SR-75:** the live server files are copied into `../contabo-vps-6/zangbundel/`, with a readme.

## [0.2.1] - 2026-11-10

A fix release for `zangbundel.nl`.

### Fixed
- **The narrow page on a phone** (GD-32) cut off its top: the box overflowed above the screen, where it could not be scrolled to. It is now centred by its own margins, and starts at the top when the screen is lower than the box (webappGUI draft 0.34). Checked at 375 × 812 and 375 × 560.

## [0.2.0] - 2026-11-09

The first publication of the manager on `zangbundel.nl`, replacing the placeholder: the web app of milestones M1 to M6 as tried on `test.zangbundel.nl` in seven trial releases (`0.2.0-dev.1` to `-dev.7`). The release gate's first part is in `design/test-results/2026-11-09-release-gate-0.2.0.md`. Not yet done: the rest of M7 (browser matrix, accessibility pass, testers), reordering sets (FDS EDT-31) and the manual (F9).

### Added
- **Production on `zangbundel.nl`:** the manager replaces the placeholder.
  - **The privacy statement** (nl, en, de) moves into the manager's own site, in the present tense.
  - **The server:** `zangbundel.nl` gets the CSP of SR-20, as the test instance has, and loses the placeholder's front-door redirect.
  - **`check_headers.py --app`** checks the manager's page and privacy pages on `zangbundel.nl`.
  - **The container test** builds the manager from a signed tag and puts it live on `zangbundel.nl`.
  - **Security:** securityAssessment draft 0.16 rechecks it (SR-91).
- **Help for each song-data field** (webappGUI draft 0.25, GD-44; the owner's M5 review, F8).
  - **What it does:** an ⓘ beside each field opens a short explanation under it, in nl, en and de; a second click closes it. It works in view mode and in the editor.
  - **Code:** `app/fieldhelp.js`. The mock got it first.
- **Help for each of the library's fields** (webappGUI draft 0.27, GD-44; the owner's second look, F11).
  - **What it does:** the same ⓘ on title, description, licence, SPDX code, summary, licence text, maintainer and contact, also in a read-only library.

### Changed
- **`check_headers.py --auth <user>` asks for the password** instead of taking it on the command line, where it lands in shell history. `user:password` still works for the container test.
- ***Toepassen* refuses a song with an Error** (no title, no language, …). It says why and goes to the field; warnings do not stop it (webappGUI draft 0.33, GD-20; the owner's look at dev.6).
- **Every empty recommended field is advised in the editor at once:** words or music, copyright, licence, source, tag (GD-05).
- **A library field's mark goes as soon as that field is right**, checked on leaving it (GD-22).
- **The ⓘ buttons are out of the tab order**, so Tab goes from input to input (GD-44).
- ***Ga naar* opens the left bar on the right tab**; *no songs* leads to *Lied toevoegen* (GD-20).
- **No *Omhoog* and *Omlaag* in the *Sets* tab** (webappGUI draft 0.32, GD-21; the owner's choice). The order of the sets cannot be changed for now; FDS EDT-31's reorder of sets is open.
- ***Bewerken* in a song row is a pen icon** (webappGUI draft 0.31, GD-13; the owner's look at dev.5).
- **The left bar has the tabs *Liedgegevens* and *Bibliotheek*** (webappGUI draft 0.26, GD-22; the owner's second look, F12). The library's fields are now one click away, also while a song is shown or edited. The left strip of a folded bar offers both.
- **A read-only library shows its fields as values**, as a song's data does, not as greyed-out inputs (F13).
- **Version `0.2.0-dev.7`** for the seventh trial on the test instance (the fixes from the owner's look at dev.6).
- **Version `0.2.0-dev.6`** for the sixth trial on the test instance (the lock and the pen).
- **Version `0.2.0-dev.5`** for the fifth trial on the test instance (the photograph centred).
- **Version `0.2.0-dev.4`** for the fourth trial on the test instance (the photograph fixed to the window).
- **Version `0.2.0-dev.3`** for the third trial on the test instance (F11 to F13 of the owner's second look).
- **Version `0.2.0-dev.2`** for the second trial on the test instance (F1 to F8 and F10 of the owner's M5 review).
- **A folded side bar keeps a strip of icons** (webappGUI draft 0.24, GD-43; the owner's M5 review, F6).
  - **Right bar:** *Liedjes* and *Sets*. **Left bar:** the song's data or the library's fields.
  - **A click:** opens the bar at that part, and it stays open.
  - **Code:** `setStrip` in `app/layout.js`.
- **The campfire photograph is behind the centre** (GD-30; F10). The home screen, a song, the editor and a set sit on a box above it.
- **Reordering slides** (webappGUI draft 0.23, GD-08, GD-21, GD-33; the owner's M5 review, F5 and F7).
  - **Dragging:** dragging a song in a set or a block in the editor makes the others slide aside, opening a gap where it will land. On release it slides into the gap; this replaces the drop line.
  - **Buttons:** *Omhoog* and *Omlaag* slide the same way.
  - **Reduced motion:** nothing slides when *reduce motion* is set.
  - **Code:** `shiftPlan` and `slideMove` in `app/drag.js`. The mock got it first.
- **The language button opens a menu** (webappGUI draft 0.22, GD-17; the owner's M5 review, F4).
  - **Before:** it went to the next language.
  - **Now:** it shows every language in its own name with the current one checked. A choice applies at once and closes the menu; Escape or a click outside closes it unchanged. This is as the mock already had it.
  - **Code:** `app/langmenu.js`; `i18n.next()` is removed.
- **The filter chips have triangles instead of a scrollbar** (GD-13; F1). While chips are hidden on a side, a triangle there shows it, and a click brings the next hidden chip into view. It was added to the mock first.
- **Implementation plan draft 0.18:** M5.6 lists the owner's ten observations from the first trial release (F1 to F10), with their causes, the work and three decisions, all accepted by the owner: SNG-10 compares title, subtitle and language (R1); an ⓘ per song-data field (R2); Hugo for the wiki (R3). M7.6 moves the manual to a wiki on `zangbundel.nl`, in every interface language.

### Fixed
- **The lock beside a signed library's title** showed also with its key loaded, when the library can be edited. It now shows only while the library is read-only (webappGUI draft 0.30, GD-24).
- **The centre's photograph no longer moves with the side bars:** it is fixed to the window, centred in it, and as high as the window above the bottom bar, so the children's book stays in view (webappGUI drafts 0.28 and 0.29, GD-30; the owner's third and fourth looks).
- **`zbm-release` and a mistyped upload name:** it now refuses plainly and lists the uploads waiting in staging, where it used to stop with a Python traceback. The same goes for a file that is not a tar and for a path that is not a regular file. securityAssessment draft 0.15 (SR-91); container test 85 of 85. It takes effect once it is installed on the server.
- **A song's head in a narrow centre:** at 1024 px with both bars open the title broke one letter per line, because *Verwijderen* and *Bewerken* took the room. The buttons now go under the title when it does not fit.
- **SNG-10, the duplicate-title warning (FDS draft 0.12, D-46):** songs are reported only when they share title, subtitle and language. Three *Alouette* songs in three languages are no longer a duplicate; the Drasva library goes from 11 such warnings to none. M-59 reworded; test library `song-title-duplicate` adjusted and `song-title-other-language` added (59 cases); the app repository told.
- ***Ga naar* on the duplicate-title warning** did nothing. It now shows just those songs in the song list, with a chip *Zelfde titel* that takes the filter away, and unfolds the right bar if needed. A structure message on a song's folder opens that song (webappGUI draft 0.21, GD-13, GD-20).
- **Stale *Komt in een volgende testversie*:** the *Bibliotheek bewerken* tile no longer says it, and *Bewerken* on a song that is not text gives the real reason. Seen in the first trial release on the test instance.

### Added
- **Controle's *Ga naar*** (EDT-41): a message now takes you where it can be fixed.
  - **Song lines:** a song's line opens in the code mode with that line selected.
  - **Fields:** a missing field opens the song with that field focused; library messages focus their library field.
  - **Sets:** set messages open the set.
  - **Code:** `app/goto.js`.
  - **Tests:** `goto.test.mjs`; `node --test` 374 of 374. Checked in Chromium.
- **M5.5: sets** (`design/implementationPlan.md`).
  - **The right bar** has the tabs *Liedjes* and *Sets*.
  - **Sets:** add, rename, reorder and delete them.
  - **An open set** shows its songs in the centre: reorder them by dragging or with the buttons, or take one out of the set. Add songs with *+* in the song list.
  - **Code:** `app/sets.js`; `app/drag.js` (shared with the editor); `session.updateSets`.
  - **Tests:** `sets.test.mjs`; `node --test` 371 of 371. Checked in Chromium.
- **M5.3e: dragging blocks** (`design/implementationPlan.md`).
  - **Dragging:** a block moves by its handle and lands where the line shows.
  - **Auto-scroll:** near the top or bottom of the song, the song scrolls along.
  - **Tests:** `node --test` 367 of 367. The drop was checked in Chromium; the auto-scroll only by unit test, as the browser pane was hidden.
- **M5.3d: adding and importing songs** (`design/implementationPlan.md`).
  - ***Lied toevoegen*** opens the editor on an empty song; on *Toepassen* it gets an ID from its title, unique in the library.
  - ***Lied importeren*** takes in a `.cho` file at once.
  - **Filters:** a new song that the search or filters would hide clears them.
  - **Tests:** `addsong.test.mjs`; `syntax.test.mjs` checks that every module parses. `node --test` 365 of 365. Checked in Chromium.
- **M5.3c: the song's fields** (`design/implementationPlan.md`).
  - **The left bar** shows title, language, words, music, copyright, licence, source and tags while you edit a song in *Blokken*.
  - **Writing:** each field writes its line in the song.
  - **Marks:** a missing title or language, or an invalid tag, is marked at once.
  - **Code:** `app/songfields.js`; `core/blockmeta.js`.
  - **Tests:** `songfields.test.mjs`; `node --test` 359 of 359. Checked in Chromium.
- **M5.3b: the *Code (ChordPro)* mode** (`design/implementationPlan.md`).
  - **Bewerken als:** switch between *Blokken* and *Code (ChordPro)* at any moment; changes come along, and switching without a change leaves the song as it was.
  - **Checks while typing:** the code mode checks the song as you type, with the same messages and lines as Controle.
  - ***Toepassen*** works in either mode; applying an unchanged song changes nothing.
  - **Tests:** `editor.test.mjs`; `node --test` 355 of 355. Checked in Chromium.
- **M5.3a: editing a song in blocks** (`design/implementationPlan.md`).
  - ***Bewerken*** opens the song's verses, choruses and bridges as blocks, each with its kind and label.
  - **Blocks:** move them up and down, delete them, add new ones; remarks and notes stay locked in their place.
  - ***Toepassen*** applies the song (also with an Error) and shows it; *Annuleren* throws the changes away.
  - **Leaving the editor** by another action asks first, naming the song (GD-36).
  - **Code:** `app/editor.js`; `session.updateSong`.
  - **Tests:** `editor.test.mjs`; `node --test` 351 of 351. Checked in Chromium.

### Changed
- **The block form keeps a section editable around a remark** (webappGUI draft 0.20, GD-19 clarified by the owner): a `{comment}`, `#` note or unknown directive inside a verse, chorus or bridge stays in its place as a locked line, instead of locking the whole section.

### Added
- **M2.3: the block form of a song** (`core/blocks.js`), for the section editor of M5.3.
  - **Blocks:** a song becomes sections, chorus repeats, metadata lines and locked blocks, and back to text.
  - **Nothing lost:** unchanged blocks come back byte for byte, for all 401 songs of the test libraries; locked blocks are never rewritten.
  - **Edits:** changed blocks are written in canonical form; typed lines that would turn into directives or comments are refused.
  - **Tests:** `blocks.test.mjs`; the fuzz now also covers the song view and the block round trip. `node --test` 343 of 343.
- **M5.2: the song view** (`design/implementationPlan.md`).
  - **The centre:** a selected song shows with its labels, chords, repeated choruses and remarks, as the app shows it; *Verwijderen* works there too.
  - **The left bar:** the song's data, read-only for now.
  - **Library home:** without a song selected, the centre shows the library's title.
  - **Engine:** `chordpro.js` `songView` and `lineSegments`; the worker's `song` op. Over all 401 songs of the test libraries the view shows exactly the canonical line list.
  - **Tests:** `songview.test.mjs`; `node --test` 334 of 334. Checked in Chromium.
- **M5.1: the song list** (`design/implementationPlan.md`).
  - **Finding songs:** search, *Ook in de tekst*, A–Z/Z–A, and language and tag chips, as in the app's songbook; *Wis filters*.
  - **Rows:** each shows the song's worst finding, its language and lyricist.
  - **Selecting and deleting:** a click selects a song; the bin deletes it after M-62, also from every set.
  - **Code:** `app/songlist.js`; the worker's song summary now also gives sort title, language, lyricist, tags and lyrics.
  - **Tests:** `songlist.test.mjs`; `node --test` 324 of 324. Checked in Chromium.

### Fixed
- ***Openen* and *Nieuw* with changes not yet downloaded** now ask M-60 first, as *Sluiten* does (EDT-03).
- **Closing the page with work that would be lost** (changes or a new key not yet downloaded) now gives the browser's question (webappGUI draft 0.19, GD-42; `app/leave-guard.js`).
- **M5.4: the library's fields** (`design/implementationPlan.md`).
  - **The left bar** shows title, description, licence and maintainer while a library is open; a new library can now be completed and downloaded.
  - **Licence:** five common licences with their summary, any other SPDX identifier, and an optional full text.
  - **Maintainer:** a name and one field for an e-mail address or a website, as in the mock.
  - **Errors:** the check's findings mark the fields with the FDS messages.
  - **Signed libraries:** their fields are locked until the library's own key is loaded; edits are then checked before saving.
  - **Tests:** `library-form.test.mjs`; `node --test` 314 of 314. Checked in Chromium.
  - **Docs:** webappGUI draft 0.18 records the contact field as built and *Andere licentie*, beyond the mock.
- **M6.4: the key group** (`design/implementationPlan.md`).
  - ***Sleutel maken*:** a new key in the browser; its file `sleutel-<name>.zbkey` downloads once, after the M-64 tick. Until then the key cannot sign.
  - ***Sleutel vergeten*:** removes the key at once; the library stays. A key not yet downloaded is asked about first.
  - **Inactivity:** after 30 minutes without input, a 60-second warning, then the key is forgotten. A key not yet downloaded is never forgotten by itself.
  - **Code:** `app/idle.js`; key dialogs in `library-ui.js`; `toast()` in `dialog.js`.
  - **Tests:** `idle.test.mjs`; `node --test` 304 of 304; container 81 of 81. Checked in Chromium.
  - **Docs:** webappGUI draft 0.17 (GD-14), securityAssessment draft 0.14 (SR-41).
- **FDS draft 0.11:** a signing key may stay in memory across library sessions until the Editor closes (EDT-02, EDT-64; D-45). No format or validation rule changed.

### Fixed
- **The signing tests on Node 18:** they used the global `File`, which Node 18 lacks, so the container test failed for the committed M6.3. They now import it from `node:buffer`.
- **M6.3: signing, read-only signed libraries, *Opslaan als kopie*** (`design/implementationPlan.md`).
  - ***Sleutel laden*:** loads a `.zbkey` into the crypto worker, which reads the file itself; the page never holds its bytes. With a signed library open, only its author's key is accepted (M-30).
  - **Read-only:** a signed library without its key shows its author and fingerprint, and downloads only unchanged.
  - **Signing:** a tick in the download dialog signs an unsigned library (version + 1); a signed library with its key is always signed again.
  - ***Opslaan als kopie*:** a new library with a new ID, version 1, no author, under a title of your choice.
  - **Tests:** `tests/unit/signing-session.test.mjs`; `node --test` 293 of 293. Checked in Chromium.
- **M6.2: *Downloaden*** (`design/implementationPlan.md`).
  - **The dialog:** the file name and version; a change note when the version goes up; with errors it shows *Controle openen* instead of a download (M-63).
  - **Manifest differences:** a library whose files differ from its manifest is saved anew after M-61.
  - **The download:** a `blob:` link with the library MIME type, revoked afterwards, followed by the size and, above 16 MB, M-08.
  - **Unchanged:** an unchanged library downloads byte for byte as opened.
  - **Code:** `app/download.js`; `session.preview()` and `save()`.
  - **Tests:** `node --test` 287 of 287. Checked in the browser.
- **M6.1: opening, starting and closing a library** (`design/implementationPlan.md`).
  - ***Openen*:** reads a `.zbl` or ZIP in the library worker. A file it refuses gets the reason in the FDS's messages; a converted ZIP gets its report (M-41, M-42).
  - ***Nieuw*:** starts an empty library. ***Sluiten*** asks first when there are changes (M-60).
  - **On screen:** the right bar shows the open library and its songs; *Controle* shows its findings.
  - **Code:** `app/session.js`, `app/library-ui.js`; the worker gained `check` and a song summary.
  - **Tests:** `tests/unit/session.test.mjs` has 5 tests; `node --test` 284 of 284. Checked in the browser with real test libraries.
  - **Container test:** its release check now accepts worker bundles next to `main` (hashed names in `assets/` only); 81 of 81.
- **M4.5: *Controle*, the validation panel** (`design/implementationPlan.md`).
  - **The panel:** findings grouped by severity with counts, each with its song and line and its message; a click goes there (EDT-40, EDT-41; GD-20, GD-29).
  - **Messages:** `app/messages.js` holds the 53 rule messages of FDS section 9. The English is verbatim from the FDS; Dutch and German are translations for review.
  - **Engine:** `validate.js` and `chordpro.js` now give each finding the details of its message, such as line, directive, chord, value, field or count. Conformance is unchanged.
  - **Tests:** `tests/unit/check.test.mjs` has 4 tests; `node --test` 279 of 279. The container test copies `design/FDS.md` for them.
- **M4.4: the bottom bar, the *Android-app* panel and *Over*** (`design/implementationPlan.md`).
  - **Bottom bar:** every group is drawn; the library and key buttons wait, disabled, for M5 and M6.
  - ***Android-app* panel:** F-Droid's badge greyed with *binnenkort*, and links to the APK, the manuals and the sources, opening in a new tab without a referrer.
  - ***Over*:** the privacy statement (SR-52), which the narrow page now links as well.
  - **Dialogs:** on the browser's own `<dialog>` (`app/dialog.js`).
  - **Tests:** `tests/unit/panels.test.mjs` has 4 tests; `node --test` 275 of 275. Checked in the browser.
- **M4.3: the main screen's layout** (`design/implementationPlan.md`).
  - **Four areas:** left bar, centre, right bar and bottom bar.
  - **Splash:** in the centre with the photograph, the bars greyed meanwhile.
  - **Home screen:** the primary actions, which wait for M5 and M6.
  - **Side bars:** resized by pointer or arrow keys and folded by their tabs, all remembered on this computer (`app/layout.js`, `app/bars.js`; GD-03, GD-04, GD-10, GD-34).
  - **Narrow page:** below 980 px (GD-32).
  - **Tests:** `tests/unit/bars.test.mjs` has 6 tests; `node --test` 271 of 271. Checked in the browser.
  - **The centre keeps at least 360 px** (webappGUI draft 0.16, GD-41, the owner's answer to GQ-21). In a narrow window the bars give way, the right first, and come back when it is wider; a drag stops there.
- **M4.2: the interface in Dutch, English and German** (`design/implementationPlan.md`).
  - **`app/texts.js`** holds the mock's 242 texts in all three languages; the mock-only texts and the Google Play notice are left out.
  - **`app/i18n.js`** opens in the language remembered on this computer, else the browser's, else English, and switches at once (GD-17, GD-34).
  - **`app/storage.js`** is the only module that may touch browser storage, and only `zbm.lang` and `zbm.bars`; the build refuses storage APIs anywhere else (SR-42).
  - **Tests:** `tests/unit/i18n.test.mjs` has 6 tests and `test_build.py` 3 new cases; `node --test` 265 of 265. Checked in the browser.
- **M4.1: the element builder and a build check against HTML sinks** (`design/implementationPlan.md`).
  - **`app/dom.js`** builds elements from an allow-list of attributes, takes event handlers through `on`, refuses `javascript:` and `data:` links, and draws the Material icons of the new `app/icons.js` as SVG.
  - **`build.py` fails the build** on `innerHTML`, `outerHTML`, `insertAdjacentHTML`, `document.write`, `eval`, `new Function`, `setAttribute('style' | 'on…')` and assigning `element.style` in any bundled module (SR-24, SR-32).
  - **Tests:** `test_build.py` has 10 new cases and `tests/unit/dom.test.mjs` 4 tests; `node --test` 264 of 264. The built app shows no CSP or Trusted Types violation in the browser.
- **M3: keys and signing** (`design/implementationPlan.md` draft 0.17).
  - **`core/keyfile.js`** reads and writes `.zbkey` files (FDS 5.3). A damaged or DER-wrapped key is M-31.
  - **`core/ed25519.js`** signs with Web Crypto and a non-extractable key where the browser has Ed25519, and with `@noble/ed25519` elsewhere. Its known-answer self-test also cross-checks the two (SR-15, SR-16).
  - **The crypto worker** (`workers/crypto-handler.js`, `crypto-worker.js`) and its client (`app/crypto-client.js`) keep the private key in the worker only (SR-40) and overwrite it on `forget` and `pagehide` (SR-41). A new key signs only after its key file has been exported, with M-64 acknowledged (EDT-61).
  - **A signed save** gets its signature from the crypto worker over a `MessagePort` (SG-02, EDT-60, EDT-62).
  - **Tests:** the RFC 8032 test key reproduces `valid-signed.zbl`'s signature. `tests/unit/crypto.test.mjs` adds 11 tests; `node --test` 260 of 260, container 81 of 81.
  - **Browser check:** passed once in the browser pane (Chromium) under the SR-20 CSP; Firefox and Safari are still to run.
- **Tag labels in the manifest** (FDS draft 0.10, D-44; song format v0.26, decided by the owner). The optional manifest field `tags` holds a label per language for each tag of the songs; MAN-02 checks it.
  - **The engine** keeps the labels through open, save and Save as copy. It writes them into the manifest only, never into the 1.1 view, because current apps refuse an extra view field.
  - **Conversion** carries them over from `zangbundel.json` and lists what it leaves out (EDT-26).
  - **Test libraries** `tag-labels` and `tag-label-invalid`: 58 cases, all conformant. `tests/unit/tags.test.mjs` adds 5 tests; `node --test` 249 of 249, container 81 of 81, the long fuzz on the 58 libraries 0 failures.
  - **webappGUI draft 0.13** asks where the labels are edited (GQ-20).
- **M2.7: conversion** (`design/implementationPlan.md` draft 0.15). `webapp/src/core/convert.js` opens a ZIP without `manifest.json` as a new, unsigned library (EDT-21).
  - **Release archives and snapshots** keep their song IDs, title, description, licence and maintainer; setlists become sets, and entries of other libraries are reported (EDT-26).
  - **Plain ZIPs** of `<set>/<song>/<file>.cho` folders become sets, with a song of identical text stored once (EDT-25).
  - **Song IDs** are proposed from the title and made unique (EDT-36); other files are left out and listed (M-42).
  - **Tests:** `tests/unit/convert.test.mjs`, 5 tests; `node --test` 231 of 231; container 81 of 81.
  - **Fuzzing:** `fuzz.mjs` now counts the inputs it opened through conversion; the long run converted 101 of 20,000, with 0 failures.
- **M2.8: the library worker** (`design/implementationPlan.md` draft 0.14). Every library byte is now read in a Web Worker, which returns structured data only (SR-30).
  - **`src/workers/library-handler.js` and `library-worker.js`:** validate, open, save, copy and new.
  - **`src/app/library-client.js`** starts the worker through the Trusted Types policy `zbm-worker` (`src/app/trusted.js`, TD-23). After 20 s it ends the worker with PKG-02 (M-02), and the next request starts a new one (SR-31).
  - **Tested** with the real handler behind a fake worker. In the browser pane, a scratch page under the full CSP ran the bundled worker through the policy, and a raw `new Worker()` was refused.
- **M2.9: fuzzing of the ZIP and ChordPro readers** (SR-35, SC-11). `webapp/tests/fuzz.mjs` mutates the test libraries; every input must give findings, never throw, within 2 s.
  - **Long run:** 20,000 libraries and 2,000 songs with 0 failures, slowest 577 ms, at most 296 MB.
  - **Short run:** every `node --test` runs a short version.
- **M2: writing and saving a library** (`design/implementationPlan.md` draft 0.12).
  - **New core modules:** `webapp/src/core/zip.js` writes ZIPs deterministically; `view.js` writes the 1.1 view; `library.js` opens a library into the Editor's model and saves it.
  - **Unchanged:** saved byte for byte as opened, signature included (EDT-51).
  - **Changed:** version + 1, `modified`, an optional `changes` note, canonical songs, a new view and manifest, and the signature of the library's own key (EDT-52 to EDT-58, EDT-60, EDT-62, EDT-63).
  - **Save as copy** gets a new ID, version 1, and no author (EDT-71).
  - **Every save runs the rules on its own output** and is refused on an Error (EDT-50). PKG-09, the sharing warning, is added.
  - **Tests:** `tests/unit/library.test.mjs`, 10 tests; `node --test` 201 of 201, container 81 of 81.
- **M2: every validation rule of FDS section 6, SC-04 met.** `webapp/src/core/chordpro.js` reads a song as the ChordPro profile of the app's song format defines it: canonical form, metadata, environments, chorus repeats and the canonical line list. It reproduces the worked example of song format §9.3.
  - **`validate.js`** adds the song rules (SNG-01 to SNG-18), the set rules (SET-01 to SET-05) and the view checks (VIEW-01 to VIEW-03, with the exact PF-42/PF-43 bytes).
  - **SC-04:** all 56 test libraries give exactly their expected Editor findings, with no to-dos left. Five seeded defects turn cases red.
  - **The bundled engine gives the same findings** as the native modules on every library (`webapp/tests/test_engine_bundle.py`); `tests/unit/chordpro.test.mjs` covers the parser.
  - **Container test:** 81 of 81. `design/implementationPlan.md` draft 0.11 lists the readings made beyond the corpus and what is left of M2.
- **M2 started: the library engine** in `webapp/src/core/` (`design/implementationPlan.md` draft 0.10).
  - **`zip.js`** reads the ZIP as untrusted input. It checks the central directory and every limit before inflating, then inflates each entry into a buffer of exactly its declared size and checks the CRC-32, so a ZIP bomb cannot allocate more than the limits.
  - **`names.js`, `manifest.js` and `fingerprint.js`** cover the name rules, the manifest and `manifest.sig`, and SG-20.
  - **`validate.js`** applies the PKG, STR, MAN and SIG rules with the readings of FDS O-11, verifying signatures with the vendored `@noble/ed25519`.
  - **Conformance:** for these four families all 56 test libraries give exactly their expected findings. Song, set and view rules are listed as to-dos (49).
  - **Unit tests** (`tests/unit/zip.test.mjs`) cover the PKG forms the corpus cannot hold and a ZIP bomb that lies about its size.
  - **The container test** runs the engine under Node 18 with `--experimental-global-webcrypto`: 80 of 80.
- **M1.2, vendoring.** `webapp/tools/vendor.py` vendored `fflate` 0.8.3 and `@noble/ed25519` 3.2.0 into `webapp/vendor/`, with their MIT licences and `VENDOR.md`.
  - **Checks run:** the tarball SHA-512 against the registry's `dist.integrity`, the registry signatures, provenance, and `npm audit` with no advisories.
  - **fflate 0.8.3 publishes no provenance attestation.** It is vendored with `--accept-missing-provenance` and recorded as such. noble's SLSA provenance verified.
  - **`build.py` re-checks** every vendored file against `VENDOR.md` when it bundles one.
  - **`.gitattributes`** keeps `webapp/vendor/` byte-exact (`-text`), as it does `test-libraries/`.
  - **`webapp/tests/test_vendor.py`** bundles both and runs them in Node: same exports and ZIP bytes as the native modules, and RFC 8032 test 1.
  - `NOTICE`, `license.md`, `design/securityAssessment.md` draft 0.11 (7.4) and `design/webappTDS.md` draft 0.14 (TD-17) record the result.
- **M1.3, test runner.** `node --test webapp/tests/` (`webapp/package.json` marks the folder as ES modules for Node; no dependencies) runs:
  - unit tests of `i18n.js`;
  - `conformance.test.mjs` over the 56 test libraries. It checks each `.zbl` against its recorded SHA-256 and each `expected.json`'s form now, and lists the Editor comparison (SC-04) as a to-do until the library engine exists (M2).
  - The container test runs all of these: 80 of 80. `design/implementationPlan.md` draft 0.9.
- Milestone M1, first part (`design/webappTDS.md` draft 0.11, `design/securityAssessment.md` draft 0.8, `design/implementationPlan.md` draft 0.6):
  - **TD-22, the owner's choice: the build bundles the JavaScript itself.** `Integrity-Policy` refuses modules imported without integrity, so `webapp/tools/bundle.py` joins each entry point (main thread, each worker) into one file with SRI. It works from a subset of ES modules, read with a lexer that skips comments, strings, templates and regexes. The bundler refuses default exports, re-exports, dynamic `import()`, bare specifiers and cycles.
  - **Tests.** `webapp/tests/test_bundle.py` runs bundles in Node: 20 checks. fflate 0.8.3 and @noble/ed25519 3.2.0, bundled from their npm packages in a scratch test, behave as natively, including an RFC 8032 signature.
  - **The minimal manager (M1.4)** in `webapp/src/`: the splash with the app's photograph (GD-27, GD-30) in nl/en/de, the TESTVERSIE banner on the test instance (SR-81), then a card saying what this build is. It renders through `dom.js` without `innerHTML` or style attributes, and has its own `security.txt`.
    - In the browser pane, under the SR-20 CSP and `Integrity-Policy`, it ran with no console report.
    - Copies with a missing or wrong script integrity were refused.
  - **The test instance's CSP is now the SR-20 policy** (M1.5, configuration part).
  - **The container test** builds, signs and activates the manager on the test instance: 74 of 74 checks pass.
  - **Node.js LTS 26.13.0** is installed on the development machine (TD-21).
- Milestone M0, the repository part (`design/implementationPlan.md` draft 0.3, `design/securityAssessment.md` draft 0.5):
  - **Placeholder for `zangbundel.nl`** in `webapp/placeholder/`: static pages in Dutch, English and German, a privacy statement in each language and `security.txt`. No script, no inline style.
  - **Holding page** for `test.zangbundel.nl` in `webapp/test-holding/`.
  - **nginx configuration** for both hosts in `webapp/server/nginx/`: security headers on every response, per-host CSP, basic auth and `noindex` on the test instance, GET/HEAD only, rate limits, shortened addresses in the access log, `certbot certonly --webroot`.
  - **Release chain:** `webapp/tools/build.py` (hashed asset names, SRI, `release-manifest.json`, identical rebuilds) and `sign-release.sh` (ssh-keygen signature). On the server, `zbm-receive` is the deploy user's forced command and `zbm-release` activates and checks releases; an hourly `zbm-verify` timer pushes to Uptime Kuma.
  - **SC-01 header check:** `webapp/tools/check_headers.py`.
  - **Runbook** for the owner's steps (DNS, registrar lock, keys, install, certificates, monitoring, HSTS ramp, release gate): `webapp/server/README.md`.
  - **Testing.** Tested in an Ubuntu 24.04 container with nginx 1.24.0: install, upload, activation, eight refused uploads, integrity check, and SC-01 for both hosts, 31 of 31 passed. The test is kept in `webapp/server/test/` and can be rerun. Nothing is installed on contabo6 yet.
- `design/implementationPlan.md` draft 0.1: the plan for implementing the manager on `test.zangbundel.nl` with a static placeholder on `zangbundel.nl` (webappTDS draft 0.9, TD-20). Repository layout, threads and tools; milestones M0 (infrastructure and placeholder) to M7 (hardening and test release) with their work, requirements and exit checks; testing, release procedure, risks and six open questions (among them `test.zangbundel.net` versus `.nl`, and Node.js as a development tool).
- `design/securityAssessment.md` draft 0.1: a security and privacy assessment of the web app's design. It names the assets, attackers and 20 findings (among them: the site's code as the root of trust, the shared host with end-of-life PHP sites, CVE-2026-45820 in `fflate` before 0.8.3, the unaudited `@noble/ed25519` v3, DOM injection from library content, missing security headers, no CAA, registrar lock, SPF or DMARC on the new domain), and specifies 67 binding requirements (SR-01 to SR-93), the nginx, DNS, application and release implementation, a release gate of 13 checks, accepted risks and eight open questions. webappTDS draft 0.6 makes it binding (TD-18).

### Changed
- **First releases live (runbook step 7, M0.8).** `placeholder-0.1.0` runs on https://zangbundel.nl and `test-holding-0.1.0` on the test instance. Both were built from the signed tag `placeholder-0.1.0`, signed with the release key, uploaded with the deploy key and verified on activation. SC-01: 25 of 25 for zangbundel.nl, 16 of 16 for the test instance.
- **Placeholder without the Google Play badge** (webappGUI draft 0.14, GD-35 amended by the owner). Google's badge guidelines allow the badge only unaltered, so it is left out until the app is on Google Play. The trademark notice and the privacy pages' mention of Google Play and F-Droid links go with it: the page links only to GitHub.
- **Both HTTPS sites enabled (runbook step 6):** a tester password on `test.zangbundel.nl`. TLS 1.2 and 1.3 only, and the full header set, checked from outside. The sites answer 404 until the first releases (step 7).
- **Certificates for both names (runbook step 5, M0.3):** issued with `certonly --webroot` and renewed by the host's certbot timer. CAA is bound to certbot's production and staging accounts (SR-03); the runbook now names both records and Openprovider's form, which takes no space after the `;`.
- **contabo6 set up through runbook step 4** (M0.4 to M0.7, apart from git tag signing). Files, users and the port-80 vhost are installed; the release key is the only trusted signer; the deploy key reaches only `zbm-receive`, tested from outside. `webapp/tools/release-key.pub` added.
  - **Runbook fix:** the deploy user's password field is now `*`, set with `usermod -p '*'`, instead of `passwd -l`. sshd on contabo6 refused the locked account, keys included (securityAssessment 7.4).
- **DNS set (M0.1, M0.2) with two accepted deviations** (`design/securityAssessment.md` draft 0.13).
  - **No MX record:** Openprovider refuses the null MX, so the domain publishes no MX, and port 25 on contabo6 is closed (SR-07).
  - **No transfer lock:** `.nl` has none, so two-factor authentication on the registrar account protects the domain (SR-05).
  - **Runbook step 1** also deletes the parked `mail`, `ftp`, `webmail` and `www` records.
- **Whitespace is spaces and tabs only** (FDS draft 0.9, O-11; song format v0.24, approved by the owner). The engine no longer trims a no-break space or U+FEFF from directive names, values, the `meta` split or setlist lines, and a set name may begin or end with one. `tests/unit/whitespace.test.mjs` adds 4 tests.
- **Comments and display text as the app reads them** (song format v0.25, approved by the owner). An indented `#` line is a lyric line, and the display text drops trailing Unicode spaces, the no-break space included, so the line list matches app 0.4.0. The app's vectors `comment-indented` and `nbsp-display` are tested; `node --test` 238 of 238, container 81 of 81, the long fuzz 0 failures.
- **Review of M2** (`/review-changes`, three lenses on 0f87a7e..8c22e37), with fixes (`design/implementationPlan.md` draft 0.13, FDS draft 0.8 O-11). Each fix has a regression test that fails on the reviewed code (`node --test` 220 of 220).
  - **Inflation stops at the declared size.** fflate with a fixed buffer bounded memory but decoded the whole stream: minutes of CPU for a ZIP within every limit, and silent truncation (SR-31).
  - **Signatures are verified by strict RFC 8032.** noble's ZIP-215 default accepted a forged signature under a small-order key.
  - **ZIP structure:**
    - local headers must agree with the central directory (a streaming unpacker reads the local name);
    - overlapping entries, empty and `.` path segments, and a file and folder of one name are refused.
  - **Hostile manifests no longer make the engine throw.** Trimming is linear (SR-33).
  - **Song readings:** C1 controls are SNG-01; braces inside a directive are SNG-04; `{chorus: label}` takes the most recent chorus with that label.
  - **Saving:**
    - an unchanged library with an Error is not saved (EDT-50 before EDT-51);
    - set names that would inject setlist lines are MAN-02, and MAN-02 carries its reasons;
    - copies share nothing with the original, and copy titles fit 80 characters;
    - files left out on save are reported;
    - non-UTF-8 songs are kept as found, so the message is SNG-01;
    - an author without a signature is dropped (SG-04);
    - `__proto__` fields are kept;
    - file names lose bidirectional controls (SR-36).
  - **Recorded:** the readings in FDS O-11 for the app to confirm, and the independent checker's differences from the song format in `test-libraries/README.md`.
- **Shared test libraries follow song format v0.23** (requested by the library repository's session, approved by the owner with the app's proposal on shared test libraries, 3.7 and O-11 f):
  - **`song-two-files`:** a format 1.1 app now skips only the bad copy (S004), and the song itself imports, so S005 and SL101 are gone. The `.zbl` is unchanged.
  - **FDS draft 0.8:** O-11's PKG-02 ratio reading is settled as the ZIP file size.
- The owner keeps `fflate` 0.8.3 although it publishes no provenance attestation: an accepted risk in `design/securityAssessment.md` draft 0.12, section 9.
- **The owner's decision on TQ-08: workers start through a second Trusted Types policy, `zbm-worker`** (`design/webappTDS.md` draft 0.13, TD-23; `design/securityAssessment.md` draft 0.10; `design/implementationPlan.md` draft 0.8). SR-20's CSP now lists `trusted-types zbm-download zbm-worker`, also in the test instance's nginx config and in `check_headers.py`. The policy accepts only `/assets/library-worker.<hash>.js` and `/assets/crypto-worker.<hash>.js`, and it comes with the first worker (M2.8). In a scratch check in the browser pane under the new CSP, a bundled worker started through such a policy, the policy refused a foreign URL, and Trusted Types blocked a raw `new Worker(url)`.
- Review of M1 part 1 (`/review-changes`, four lenses on 13f7776), with fixes (`design/webappTDS.md` draft 0.12, `design/securityAssessment.md` draft 0.9, `design/implementationPlan.md` draft 0.7):
  - **The bundler no longer makes silently wrong bundles.** A removed `import` or `export` line becomes `;`, so the line before it can't run on into the next one. A `/` after `if (…)` is read as a regex, and after `x++` as division.
  - **The build checks every bundle with `node --check`,** which also refuses a top-level `await`. The test image now has Node.
  - **Newly refused:** `export { a as default }`, string export names, non-ASCII identifiers and NUL bytes.
  - **No longer refused:** keys, class fields and methods named `import` or `export`.
  - **Every bundle starts with `'use strict'`.** A worker is any `new URL('./x.js', import.meta.url)`, so the code can pass it through a Trusted Types policy (open question TQ-08).
  - **The version check reads tokens,** so a comment can't fool it.
  - **The renamed-asset check looks at string literals only,** with no false hit on prose.
  - **The test banner is SR-81's fixed Dutch text in every language.**
  - **`test_bundle.py`** compares bundles with the native modules in Node: 33 checks.
  - **`run.sh`** checks that two builds are identical, that `live` really is the manager, and the hourly check with the manager live: 77 of 77.
  - **Documentation:** the plan separates repository tests from one-off and manual checks. The assessment records SR-27's one differing header until go-live and how SR-12 and SR-13 apply to bundles.
- Second review round of M0 (`/review-changes`, three lenses on f089ab0), with fixes (`design/securityAssessment.md` draft 0.7, `design/implementationPlan.md` draft 0.5):
  - **Logs.** They move to `/var/log/nginx/zangbundel/` with their own logrotate stanza (`webapp/server/logrotate/zangbundel`), because Ubuntu's `notifempty` kept quiet logs, full addresses and all, indefinitely. Retention is again 14 days.
  - **Byte ranges off.** A 416 answer doubled every header.
  - **Build.** It refuses markup that Python's parser reads differently from a browser (CDATA, abrupt comments, odd end tags), plus frames, `<base>`, `<meta http-equiv>`, external resources and SVG script. It refuses JavaScript and web manifests until M1.1, and checks `webapp/tools/` and `main` as well. Former false positives (`./`, `../`, `data-src`, CSS comments) now build. The cases are kept as `webapp/tests/test_build.py`.
  - **`zbm-receive`.** It refuses root, compressed uploads and tars without an end marker, counts the upload itself in the 200 MB, and opens its lock without truncating.
  - **Activation** works whatever root's umask.
  - **`sign-release.sh`** finds Python before asking for the passphrase.
  - **Privacy statements** name unknown-user logins too.
  - **Container test:** 68 of 68.
- Review of M0 (`/review-changes`, four lenses), with fixes (`design/securityAssessment.md` draft 0.6, `design/implementationPlan.md` draft 0.4):
  - **Hourly integrity check.** It no longer passes when files hide in a directory it cannot read. It also checks every file's owner and mode, and runs as its own `zbm-verify` user, not a dynamic one, whose uid ssh-keygen could not resolve.
  - **Build.** It checks the HTML with a parser; the regexes could be evaded. It verifies that every reference resolves and carries the right SRI, keeps fragments, and refuses `@import` and ignored files. A release build needs a signed tag (SR-10, SR-90); trial builds go only to the test instance.
  - **`zbm-receive`.** One upload at a time, a 200 MB staging quota, and incomplete tars refused.
  - **nginx.** Its own error pages carry the CSP, COOP and COEP. IPv6 addresses are shortened correctly when compressed. The comments on TLS and HTTP/2 now match contabo6.
  - **Privacy statements.** They name failed test logins in the error log and state retention as at most 15 days.
  - **Container test.** It counts every check: 55 of 55 pass.
  - **Runbook.** Corrections: snippet count, SR labels, tag signing, the `zbm-verify` user, `apache2-utils`, and the Kuma heartbeat.
- `design/implementationPlan.md` draft 0.2, the owner's decisions: the test instance is `test.zangbundel.nl`; Node.js LTS is a development-only tool (webappTDS draft 0.10, TD-21); browser checks start as a written checklist; the first test release is `v0.2.0`; testers are the requester and two or three leaders, with GitHub issues; the placeholder names no date.
- SQ-01 decided: the host nginx on contabo6 serves `zangbundel.nl` and its test instance natively, each from its own read-only release directory, without a container (`design/securityAssessment.md` draft 0.4, SR-70, SR-83; `design/webappTDS.md` draft 0.8, TD-19). All security questions are now decided.
- The owner's security decisions (`design/securityAssessment.md` draft 0.3): HSTS preload after three months (SQ-03); no passphrases on key files, the risk accepted (SQ-04); Ed25519 from the browser's Web Crypto with non-extractable keys where available and `@noble/ed25519` elsewhere (SQ-05; webappTDS draft 0.7, TD-17); no offline package (SQ-07, SR-64 withdrawn); forgetting the key on request and after 30 minutes without input (SQ-08). `design/webappGUI.md` draft 0.12 adds *Sleutel vergeten* (GD-39) and the inactivity warning (GD-40), and the mock shows both. SQ-01 (native or container) is still open.
- `design/securityAssessment.md` draft 0.2, the owner's answers: SF-02 and SR-71 withdrawn (the legacy sites on contabo6 run in their own containers behind the host nginx); two-factor authentication is on at the DNS provider; the domain has no mail, so a null MX, SPF `-all` and DMARC `reject` (SR-07). Section 10 compares native nginx with a container for SQ-01 (equal for security; native is simpler, the container consistent with the other sites) and works out SQ-03, SQ-04, SQ-05 (now a hybrid: non-extractable Web Crypto keys where the browser has Ed25519), SQ-07 (an offline package needs a local web server) and SQ-08.
- `design/webappGUI.md` draft 0.11 and the mock: while editing a song, *Bewerken als* offers two named modes, *Blokken* and *Code (ChordPro)*, as a segmented control instead of a switch; the user can change mode at any moment without losing changes (GD-38).

## [0.1.0] - 2026-11-06

The first version: the functional design specification (FDS draft 0.7), the GUI and technical design of the web app (webappGUI draft 0.10, webappTDS draft 0.5), the clickable mock in `webapp/mock/`, and the shared test libraries. There is no web app code yet.

### Changed
- The mock is version 0.1.0 and lives in `webapp/mock/` as static files (webappTDS draft 0.5, TD-16). The ZIP and Ed25519 libraries for the web app are chosen: `fflate` 0.8.3 and `@noble/ed25519` 3.2.0, both MIT, with SHA-256 and SHA-512 from the browser (TD-17). Both web documents depend on FDS draft 0.6; the mock and webappGUI draft 0.10 follow it: the maintainer is required (M-39), the title at most 80 characters, and the terms are *signed by* and *not signed* (GD-37).
- The F-Droid badge's licence is checked: CC BY-SA 3.0, credit F-Droid (`license.md`, `NOTICE`).
- FDS draft 0.7: open item O-04 records that every rule of section 6 has a test library except PKG-09, and new open item O-11 lists the readings the test libraries had to make where the rules leave room.
- Mock: a block in the section editor has equal spacing below the text and at its sides (12 px); the empty hint line no longer takes space (webappGUI section 2.2).
- `design/webappGUI.md` draft 0.9 and the mock: leaving the song editor (for example adding a song to a set) no longer shows *Pas eerst toe of annuleer* but a dialog that names the song and offers *Wijzigingen in "<titel>" toepassen*, *… weggooien* or *Verder bewerken*; after applying or discarding, the click is carried out (GD-36).
- The mock follows the walk-through decisions (webappGUI draft 0.8): Dutch, English and German, taken from the browser and switched from the bottom bar, remembered with the bar widths; sections with verse, chorus, bridge, chorus repeat, labels and locked blocks, and a ChordPro text view that round-trips exactly; *Toepassen* always applies, problems marked in the song list and listed in the *Controle* panel; sets as a tab with ordering; library fields in the left bar; *Downloaden* keeps the library open, *Sluiten* separate, *Opslaan als kopie*; signing in the download dialog and a signed example library that is read-only until its key is loaded; the splash with the app's photograph for 3 seconds; severity icons; the narrow-window page; *binnenkort* badges. The app's background photograph is named in `NOTICE` and `license.md`.
- Walk-through of all open questions with the owner. `design/webappGUI.md` draft 0.7 (section 3.6, GD-16 to GD-35): deleting a song, with a bin on each row; the interface follows the browser's language and switches from the bottom bar; sections plus a ChordPro text view; verse, chorus, bridge, chorus repeat and labels, with everything else kept as locked blocks; *Toepassen* always applies and a *Controle* panel lists the problems; sets as a tab in the right bar; library fields in the left bar; *Downloaden* keeps the library open and *Sluiten* is separate; signing in the download dialog and read-only signed libraries; name, 3-second splash with the app's photograph, *Bibliotheek openen*, severity icons, system font, desktop only; widths and language remembered; *binnenkort* badges. `design/webappTDS.md` draft 0.4 (TD-11 to TD-15): the domain for the manager only, static files first, `test.zangbundel.nl` behind a password, browser APIs first, browsers up to about three years old. The mock shows deleting a song; the other decisions are not in the mock yet.
- `design/webappGUI.md` draft 0.6 and the mock: the bottom bar has an identity group, *Sleutel maken*, *Sleutel laden* and *Sleutel downloaden*, with the author's name and fingerprint, notice M-64 to acknowledge before the key file is saved, and a dot while a new key is not yet downloaded (GD-14). An *Android-app* button shows the official Google Play and F-Droid badges, the GitHub APK, the source code of the app and the manager, and the manuals of both (GD-15). Open: signing the library with the key (GQ-18), and the badges while the app is not yet public and the manager's manual (GQ-19). The two badges are named in `NOTICE` and `license.md`.
- `design/webappGUI.md` draft 0.5 and the mock: the song list has no *Bekijken* button any more, a click on a song shows it; above the list are search (*Zoeken*, with *Ook in de tekst*), the *A–Z* / *Z–A* order, filter chips for language and tag, and *Wis filters*, all as in the app's songbook (GD-13). Open question GQ-17: a new song hidden by the filter.
- `design/webappGUI.md` draft 0.4 and the mock, after the owner's feedback on the mock: the side bars can be resized and folded, with a tab in the middle of each inner edge (GD-10); the song scrolls along while a verse or chorus is dragged, keeping it in view (GD-11); the colours are now the app's night theme as its screens show it (black, dark grey `#121212`, white, grey labels, orange), instead of its night-blue configuration scheme (GD-12). Open question GQ-16: remembering bar widths between visits.
- `design/webappTDS.md` draft 0.3: the library manager gets the domain `zangbundel.nl` (TD-09), hosted on the owner's VPS contabo6, which also runs a test instance (TD-10). contabo6 runs nginx, Let's Encrypt and PHP 8.3 (section 2.1). Open: the test instance's address, access and the deployment (TQ-04), and whether the app's public pages move to the domain too (TQ-07).
- The first clickable mock of the web app in `webapp/mock/` (webappGUI draft 0.3, section 3.5). It covers the splash, the main page with the four primary actions, the four-area main screen with song list, song fields and view mode, the section editor with drag reordering, and the check on apply. Assumptions on open questions are marked with GQ badges. Preview server `webapp-mock` in `.claude/launch.json`. The app icon (CC BY-SA 4.0) and Material Icons path data (Apache 2.0) are named in `NOTICE` and `license.md`.
- FDS draft 0.6, from the app session:
  - New APP-06: a release archive, snapshot or `zangbundel.json` library with the ID of a library in this format is an unsigned copy of it. The app asks M-71 (without the version sentence) or M-72, never replaces it silently, and on accept records it as unsigned (D-41, the owner's decision on the app's assessment SP-39). A sentence below the §8.3 table points to it.
  - New M-75: how the app words a MAN-08 failure (D-42).
  - The fixed terms are *signed by* and *not signed*, as in the app's glossary (EDT-83, APP-21, APP-22, D-43).
  - O-04: the first six test libraries exist. The app's package reader is the first implementation to run them, and passes all six on both sides.
  - After that run, PF-42 is byte-exact (trailing LFs removed, exactly one added). §6.2 gains an *Archive* column that maps PKG-01 to PKG-09 to the archive checks the app's ZIP reader shares. A library in this format is reported with FDS codes.
- FDS draft 0.5: libraries that Songbook apps from before this format can read, from the app repository's proposal `design/proposals/2026-11-06-backward-compatible-packages.md`, approved by the owner on 2026-11-06 (D-34 to D-39).
  - Every library carries a format 1.1 view (new §3.7, PF-40 to PF-46): `zangbundel.json`, `LICENSE` and `setlists/set-<n>.zbs`, generated on every save (EDT-52) and listed in the manifest.
  - Songs move under `songs/` (§3.2, PF-10, PF-12, STR-01, new STR-11).
  - New view rules VIEW-01 to VIEW-03 (§6.8, M-36 to M-38) catch a view that disagrees with the manifest.
  - `maintainer` is required (MAN-08, M-39, EDT-14), and `title` is at most 80 characters.
  - An unsigned library gets the app's warning W013 (APP-22).
  - Limitation 9: older apps get the view without protection.
  - Keys are raw Ed25519 keys (new SG-05, D-40). The `author.publicKey` example was an X.509 wrapper whose fingerprint differs from the raw key's; it is now the RFC 8032 test key. The app's implementation found this.
  - D-29, D-31 and D-32 are superseded in part.
- `design/webappGUI.md` draft 0.2, the owner's GUI notes: startup like the Songbook app's (GD-03); one main screen with a bottom navigation bar, the song list on the right, the song's fields on the left and the song in the centre (GD-04, GD-05); songs edited as verse and chorus sections, each with a small WYSIWYG editor, reordered by dragging (GD-06 to GD-08); a check before a change is applied and a view after it (GD-09). Open questions GQ-06 to GQ-15 for what the notes leave open or where they meet the FDS, among them the plain-text ChordPro editing of EDT-33 (GQ-14) and the profile parts beyond verse and chorus (GQ-13).
- `design/webappTDS.md` draft 0.2: libraries and keys are processed in the browser (TD-06, resolves TQ-01). PHP has no part in library handling (TD-07), and a Content Security Policy keeps every request on the app's own server (TD-08). New open question TQ-06 on supported browsers.
- FDS draft 0.4, after the app repository's proposal on O-09 and O-10 (`design/proposals/2026-11-04-library-package-id-and-file-type.md` there), approved by the owner:
  - The app uses `libraryId` unchanged; its pattern is now exact (D-29).
  - Saved libraries have the MIME type `application/vnd.zangbundel.library+zip`; the app registers for Share and Open (PF-04, EDT-59, D-30).
  - The same-title check also covers release archives and snapshots, set names are at most 60 characters, and a set of more than 200 songs gets a warning (SET-05).
  - The manifest carries the collection's licence (`license`, required) and an optional `maintainer`, as the app's FR-LIB-05 and FR-LIB-21 ask (D-31, D-32).
  - A library in this format is accepted whole or not at all (D-33).
  - Still to be made in the app's FRD: FR-LIB-05 (contact optional, `formatVersion` as the minimum app version) and FR-LIB-07 (skipping songs only for release archives and snapshots).
- FDS draft 0.3, the owner's decisions on the open items (D-22 to D-28):
  - A set is a setlist in the manifest; each song is stored once, in a folder named after its song ID (O-03).
  - The Songbook app keeps reading release archives and snapshots, and the Editor converts them and plain ZIPs of folders (EDT-25, EDT-26; O-05).
  - Format version 1 has no attachments (O-02), and a library is saved as `.zbl`, recognised by content (O-07).
  - Song rules and limits follow the app's ChordPro profile and release archive (§6.6, §3.5; O-01, O-06); the sharing threshold is now 16 MiB.
  - A version can carry a change note (`changes`; O-08).
  - Still open: the test libraries (O-04), and for the app repository how songs of this format are referred to (O-09) and registering `.zbl` (O-10).
- FDS draft 0.2, after the requester's answers on pe1mew/Zangbundel-bibliotheek#1:
  - Libraries are identified by their library ID. The app asks when a new library has the title of an installed one (M-73).
  - The import compares versions in every case and names a downgrade, also when the key changes (M-74, `{versionNote}`). It asks at most one question and warns rather than refuses (D-17, D-19).
  - The Editor warns when a saved ZIP is larger than 20 MB, since messaging apps and e-mail may not send it (PKG-09, M-08).
  - The Editor and its messages come in Dutch, English and German (section 7.9).
  - New open items: the file extension (O-07) and a "what changed" note (O-08). O-03 now asks whether a set is a setlist, and O-05 whether the hand-zipped route stays.

### Added
- `test-libraries/`: 50 more cases, 56 in all: an invalid library for every rule of FDS section 6 except PKG-09 (a ZIP over 16 MiB is too large for the repository) and some forms of PKG-02 and PKG-03, listed in the README. `check_test_libraries.py`, a checker that shares no code with the generator and verifies signatures with `cryptography`, gives every case exactly its expected findings (56 cases, 0 failed); the generator's output is byte-identical on a second run; the library repository's `release.py` gives the expected format 1.1 verdict for every case. The new test songs are two-line songs written for the tests (CC0).
- `test-libraries/`: the first shared test libraries of FDS open item O-04, in the format of FDS draft 0.5. There are six cases:
  - `valid-signed` and `valid-unsigned`;
  - `view-missing` (VIEW-01) and `view-mismatch` (VIEW-02);
  - `signature-invalid` (SIG-03) and `key-wrapped` (SG-05).

  Each has an `expected.json` with the verdict for the app, the Editor and an app that reads only format 1.1. They are built by `make_test_libraries.py` (standard library only, deterministic, Ed25519 after RFC 8032, checked against the RFC's test vector) from four CC0 songs. They are signed with the published RFC 8032 test key, which is included as `test-key-rfc8032.zbkey` and marked as not for real use.

  An independent check found every case failing exactly its expected rule, with signatures verified by the `cryptography` package. The library repository's `release.py` accepts all six as format 1.1 snapshots. No Editor or app implementation has run them yet.
- `design/webappTDS.md`, the technical design of the web app, draft 0.1: the Editor is a web app (TD-01) in `webapp/` (TD-02), running on nginx or Apache with PHP (TD-03), every design verified in a mock before it goes to a test server (TD-04), HTTPS (TD-05). Open questions TQ-01 to TQ-05, first among them whether libraries are processed in the browser or on the server.
- `design/webappGUI.md`, the GUI design of the web app, draft 0.1: screens and their behaviour (GD-02), with the colours, buttons and icons of the Zangbundel app (GD-01). Open questions GQ-01 to GQ-05.
- `design/FDS.md`, the functional design specification, draft 0.1 (2026-11-04): the library package format (ZIP, manifest with SHA-256 hashes, optional Ed25519 signature), the validation rules shared with the Zangbundel app, the Editor's behaviour, the app's import, and the user messages.
- The repository set up like the other Zangbundel repositories: `README.md`, `contributing.md`, `code_of_conduct.md`, `license.md`, `LICENSE` (Apache 2.0), `NOTICE`, `changelog.md`, `.editorconfig`, `.gitattributes`, `.gitignore`, and for AI coding agents `CLAUDE.md`, `memory/` and `.claude/review-profile.md`.
