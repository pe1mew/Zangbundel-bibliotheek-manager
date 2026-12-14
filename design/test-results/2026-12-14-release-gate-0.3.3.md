# Release gate for 0.3.3 (2026-12-14)

| | |
|---|---|
| **Release** | `v0.3.3` of the manager, with the wiki, for `test.zangbundel.nl` first and then `zangbundel.nl` (SR-84) |
| **Gate** | `design/securityAssessment.md` section 8, SC-01 to SC-13 (TD-18) |
| **Why now** | The owner's decision (2026-12-14), after trial `0.3.3-dev.1`: the Zangbundel app is public on the App Store and Google Play, and the *Zangbundel-app* panel shows both stores' badges (webappGUI GD-49). |
| **What changed since `v0.3.2`** | The panel (`panels.js`), the texts, the CSS, six badge files from Apple and Google (unaltered), the privacy statement's line on links (nl, en, de, also in `maintenance/`), the wiki's home and *Aan de slag* §8 with a Hugo link hook (SR-53), and the tests. No change to the library engine, the workers, the server, the vendored libraries or the build tools. |
| **Run by** | The agent; the items marked *owner* are the owner's |

## Before the tag

These checks ran on the working tree with `version.js` at `0.3.3`. The browser check ran on the trial build `dist/manager-0.3.3-dev.1` (`--allow-dirty`, 36 files), which differs from the release only in its version string. The release build from the signed tag follows below.

| Check | Result | How |
|---|---|---|
| SC-02 TLS | **Passed.** Both hosts refuse TLS 1.0 and 1.1 and accept 1.2 (`ECDHE-ECDSA-AES256-GCM-SHA384`) and 1.3 (`TLS_AES_256_GCM_SHA384`). The Let's Encrypt chains are valid until 2027-02-05. HSTS is `max-age=2592000; includeSubDomains` (ramp step 3). | Python `ssl`, one connection per version, 2026-12-14 |
| SC-03 CSP | **Passed in Edge and Firefox** on `0.3.3-dev.1`. No `securitypolicyviolation` through the whole key and signing cycle; the badges are CSS backgrounds from the site's own files. | `drive.mjs all dist/manager-0.3.3-dev.1` |
| SC-04 test libraries | **Passed.** 418 of 418 unit and conformance tests, with all 60 test libraries. The bundled engine equals the native engine on 60 of 60. | `node --test webapp/tests/`; `test_engine_bundle.py` |
| SC-05 crypto self-test | **Passed in Edge and Firefox** on `0.3.3-dev.1`: a key was made, so the self-test passed. Safari: accepted as untested (the owner, 2026-11-12). | `drive.mjs all` |
| SC-06 storage | **Passed in Edge and Firefox.** Local storage held only `zbm.lang` and `zbm.bars`. | `drive.mjs all` |
| SC-07 network | **Carried over from the dry run** (`2026-11-11-pre-gate-0.3.0-dev.4.md`). The diff `v0.3.2..HEAD` adds no request: no `fetch`, XHR, socket, beacon or dynamic import. The store badges are links that the user clicks, without a referrer (SR-21, SR-53). | Review of the diff |
| SC-10 advisories | **Passed.** fflate 0.8.3: GHSA-px8p-9vwx-vf98 affects only versions below 0.8.3, and no unreviewed advisory is listed. @noble/ed25519: none. `vendor.py check`: all files match `VENDOR.md`. | `gh api advisories`, reviewed and unreviewed, 2026-12-14 |
| SC-11 fuzz | **Passed.** 20,000 libraries and 2,000 ChordPro songs, 0 failures, run twice. The slowest input took 197 ms and memory peaked at 362 MB. No reader changed; run because a release is cut. | `node webapp/tests/fuzz.mjs --iterations 20000`, 2026-12-14 |
| SC-12 DNS | **Passed, with the same leftover as for 0.3.2 (C4).** All answers are DNSSEC-validated (`AD`). CAA allows Let's Encrypt only, with `accounturi`, `issuewild ";"` and `iodef`. SPF is `-all`, DMARC `reject`, and there is no MX. The CAA record still also allows the Let's Encrypt **staging** account. | `dns.google` with `do=1` |
| SC-13 `security.txt`, privacy | **Passed.** Both hosts serve it, and it expires 2027-11-01. The privacy statement names the App Store and Google Play beside GitHub (SR-52); no logging change. | HTTPS fetch |
| Build and server | **Passed.** `test_build.py`, `test_bundle.py`, `test_vendor.py`: all OK. No server change since the last gate, so the container test was not rerun (Docker Desktop was not running). | — |
| Wiki | **Passed.** nl, en and de, 17 help links, and no drift from a fresh build. The links to other sites carry `rel="noopener noreferrer"`. | `wiki.py check --need-hugo` (Hugo v0.169.0) |
| Trial | **Passed.** `0.3.3-dev.1` on `test.zangbundel.nl`: `zbm-release verify` ok (36 files); SC-01 25 of 25 with the six badges (the owner); looked at by the owner. | 2026-12-14 |

## After the tag

| Check | Result | How |
|---|---|---|
| Release build | **Passed.** `dist/manager-0.3.3`, 36 files, from commit `0f9619d` with the signed tag `v0.3.3` (good signature). `source_dirty: false`. Built twice: every file was byte-identical (SR-10). The bundle is `assets/main.ff43574dab7d.js`. | `build.py build --src webapp/src --name manager --version 0.3.3`, with no `--allow-dirty`, twice |
| SC-08 SRI | **Passed.** 21 integrity attributes in the release's pages, all matching their files. | Recomputed from `dist/manager-0.3.3` |
| SC-03, SC-05, SC-06 on the release | **Passed in Edge and Firefox,** every step in both. | `drive.mjs all dist/manager-0.3.3` |
| SC-09 manifest | **Passed.** `zbm-release verify` gives `ok` for `test.zangbundel.nl manager-0.3.3 (36 files)` and `zangbundel.nl manager-0.3.3 (36 files)`. Both hosts run the one upload, `upload-20261214T183627Z-2939931.tar`, whose SHA-256 `b78c4479…401f` equals the pack's; `zbm-release` reported "built from tag v0.3.3". | `zbm-release verify` on contabo6 |
| SC-01 headers | **Passed on both hosts,** with `--hsts-min 2592000`. Test instance: 25 of 25 (the owner, 2026-12-14). Production: 27 of 27 (the agent, 2026-12-14); the six new rows are the badges. Production serves `assets/main.ff43574dab7d.js`, the release's bundle. `/wiki/nl/`, `/wiki/en/getting-started/` and `/nl/privacy.html` answer 200; the wiki's store links carry `rel="noopener noreferrer"`, and the privacy statement names both stores. | `check_headers.py test.zangbundel.nl --auth remko --app --hsts-min 2592000`; `check_headers.py zangbundel.nl --app --hsts-min 2592000` |

**Released 2026-12-14, as SR-84 says:** the owner activated the upload on `test.zangbundel.nl` first, and after its checks activated the same upload on `zangbundel.nl`. To go back: `zbm-release switch zangbundel.nl manager-0.3.2`.
