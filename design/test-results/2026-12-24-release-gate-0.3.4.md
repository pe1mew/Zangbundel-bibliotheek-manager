# Release gate for 0.3.4 (2026-12-24)

| | |
|---|---|
| **Release** | `v0.3.4` of the manager, with the wiki, for `test.zangbundel.nl` first and then `zangbundel.nl` (SR-84) |
| **Gate** | `design/securityAssessment.md` section 8, SC-01 to SC-13 (TD-18) |
| **Why now** | The owner's decision (2026-12-24), after trial `0.3.4-dev.1`: the Zangbundel app is in F-Droid, so its badge is a link (webappGUI GD-49, amended in draft 0.45). |
| **What changed since `v0.3.3`** | The panel (`panels.js`), the texts, the CSS, F-Droid's badge files in nl, en and de (unaltered), the privacy statement's line on links (nl, en, de, also in `maintenance/`), the wiki's home and *Aan de slag* §8, and the tests. No change to the library engine, the workers, the server, the vendored libraries or the build tools. |
| **Run by** | The agent; the items marked *owner* are the owner's |

## Before the tag

These checks ran on the working tree with `version.js` at `0.3.4`. The browser check ran on the trial build `dist/manager-0.3.4-dev.1` (38 files), whose source differs from the release only in the version string. The release build from the signed tag follows below.

| Check | Result | How |
|---|---|---|
| SC-02 TLS | **Passed.** Both hosts refuse TLS 1.0 and 1.1 and accept 1.2 (`ECDHE-ECDSA-AES256-GCM-SHA384`) and 1.3 (`TLS_AES_256_GCM_SHA384`). The Let's Encrypt certificates are valid until 2027-02-05. HSTS is `max-age=2592000; includeSubDomains` (ramp step 3). | Python `ssl`, one connection per version |
| SC-03 CSP | **Passed in Edge and Firefox** on `0.3.4-dev.1`: no violation through the whole key and signing cycle. | `drive.mjs all dist/manager-0.3.4-dev.1` |
| SC-04 test libraries | **Passed.** 418 of 418 unit and conformance tests, with all 60 test libraries. The bundled engine equals the native engine on 60 of 60. | `node --test webapp/tests/`; `test_engine_bundle.py` |
| SC-05 crypto self-test | **Passed in Edge and Firefox** on `0.3.4-dev.1`. Safari: accepted as untested (the owner, 2026-11-12). | `drive.mjs all` |
| SC-06 storage | **Passed in Edge and Firefox.** Local storage held only `zbm.lang` and `zbm.bars`. | `drive.mjs all` |
| SC-07 network | **Carried over from the dry run** (`2026-11-11-pre-gate-0.3.0-dev.4.md`). The diff since `v0.3.3` adds no request: no `fetch`, XHR, socket, beacon or dynamic import. The new F-Droid link opens only on the user's click, without a referrer (SR-21, SR-53). | Review of the diff |
| SC-10 advisories | **Passed.** fflate 0.8.3: GHSA-px8p-9vwx-vf98 affects only versions below 0.8.3, and no unreviewed advisory is listed. @noble/ed25519: none. `vendor.py check`: all files match `VENDOR.md`. | `gh api advisories`, reviewed and unreviewed |
| SC-11 fuzz | **Passed.** 20,000 libraries and 2,000 ChordPro songs, 0 failures. The slowest input took 227 ms and memory peaked at 349 MB. | `node webapp/tests/fuzz.mjs --iterations 20000` |
| SC-12 DNS | **Passed, with the same leftover as for 0.3.3 (C4).** All answers are DNSSEC-validated (`AD`). CAA allows Let's Encrypt only, with `accounturi`, `issuewild ";"` and `iodef`. SPF is `-all`, DMARC `reject`, and there is no MX. The CAA record still also allows the Let's Encrypt **staging** account. | `dns.google` with `do=1` |
| SC-13 `security.txt`, privacy | **Passed.** Both hosts serve it, and it expires 2027-11-01. The privacy statement names F-Droid beside GitHub, the App Store and Google Play (SR-52); no logging change. | HTTPS fetch |
| Build and server | **Passed.** `test_build.py`, `test_bundle.py`, `test_vendor.py`: all OK. The container test was not run: Docker Desktop was not running, and the server has not changed since the last gate. | — |
| Wiki | **Passed.** nl, en and de, 17 help links, and no drift from a fresh build. | `wiki.py check --need-hugo` (Hugo v0.169.0) |
| Trial | **Passed.** `0.3.4-dev.1` on `test.zangbundel.nl`: `zbm-release verify` ok (38 files); SC-01 27 of 27 (the owner). | 2026-12-24 |

## After the tag

| Check | Result | How |
|---|---|---|
| Release build | *To do.* | `build.py build --src webapp/src --name manager --version 0.3.4`, with no `--allow-dirty`, twice |
| SC-08 SRI | *To do.* | Recomputed from `dist/manager-0.3.4` |
| SC-03, SC-05, SC-06 on the release | *To do.* | `drive.mjs all dist/manager-0.3.4` |
| SC-09 manifest | *To do.* | `zbm-release verify` on contabo6 |
| SC-01 headers | *To do.* | `check_headers.py test.zangbundel.nl --auth remko --app --hsts-min 2592000`; `check_headers.py zangbundel.nl --app --hsts-min 2592000` |
