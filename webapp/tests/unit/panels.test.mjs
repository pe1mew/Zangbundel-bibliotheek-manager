// SPDX-License-Identifier: Apache-2.0
// Unit tests of webapp/src/app/panels.js and i18n.js tParts (webappGUI GD-14, GD-15, GD-35, GD-49;
// securityAssessment SR-52; implementationPlan M4.4), with a stand-in document as in dom.test.mjs.
// The dialogs themselves (<dialog>, showModal) are checked in the browser. Run: node --test webapp/tests/
import { test } from 'node:test';
import assert from 'node:assert/strict';

class FakeNode {
  constructor(tag, ns) { Object.assign(this, { tag, ns, attrs: {}, children: [], listeners: {} }); }
  setAttribute(n, v) { this.attrs[n] = v; }
  append(...c) { this.children.push(...c); }
  addEventListener(t, f) { this.listeners[t] = f; }
}
globalThis.document = {
  createElement: (t) => new FakeNode(t),
  createElementNS: (ns, t) => new FakeNode(t, ns),
  createTextNode: (s) => ({ text: s }),
};
const { androidContent, bottomBar, LINKS, privacyUrl } = await import('../../src/app/panels.js');
const { extLink } = await import('../../src/app/dom.js');
const { tParts, LANGUAGES } = await import('../../src/app/i18n.js');

/** Every node of a tree, depth first. */
function* walk(node) {
  if (!node || typeof node !== 'object') return;
  yield node;
  for (const c of node.children || []) yield* walk(c);
}
const textOf = (node) => [...walk(node)].map((n) => n.text || '').join('');

test('tParts puts elements in place of placeholders, and keeps the rest as text', () => {
  const a = { tag: 'a' };
  assert.deepEqual(tParts('nl', 'apkLine', { link: a }), ['Of download de ondertekende APK voor Android van ', a, '.']);
  assert.deepEqual(tParts('en', 'appName'), ['Zangbundel library manager']);
  assert.throws(() => tParts('nl', 'noSuchKey'), /no text/);
});

test('GD-15, GD-35, GD-49, M7.6: the app panel links other sites by https without a referrer, and the manager’s manual on this site; all in a new tab', () => {
  for (const lang of LANGUAGES) {
    const nodes = androidContent(lang).flatMap((n) => [...walk(n)]);
    const links = nodes.filter((n) => n.tag === 'a');
    assert.deepEqual(links.map((a) => a.attrs.href).sort(), [...Object.values(LINKS), `/wiki/${lang}/`].sort(), lang);
    for (const a of links) {
      assert.equal(a.attrs.target, '_blank');
      if (a.attrs.href.startsWith('/')) {
        assert.equal(a.attrs.rel, 'noopener');           // our own site: the manual
      } else {
        assert.match(a.attrs.href, /^https:\/\//);
        assert.equal(a.attrs.rel, 'noopener noreferrer');
      }
    }
    assert.ok(nodes.some((n) => n.attrs && n.attrs.class === 'fdroid' && n.attrs.role === 'img' && n.attrs['aria-label']));
    // GD-49: the App Store's badge first, then Google Play's, in the interface language, each a link with a name
    const badges = nodes.filter((n) => n.attrs && n.attrs.role === 'img');
    assert.deepEqual(badges.map((n) => n.attrs.class), [`storebadge as-${lang}`, `storebadge gp-${lang}`, 'fdroid'], lang);
    const stores = links.filter((a) => a.attrs.class === 'storelink');
    assert.deepEqual(stores.map((a) => a.attrs.href), [LINKS.appStore, LINKS.play]);
    for (const a of stores) assert.ok(a.children[0].attrs['aria-label'] && textOf(a).trim(), lang);
    const text = androidContent(lang).map(textOf).join(' ');
    assert.match(text, /Apple Inc\./);                       // the trademark lines
    assert.match(text, /Google LLC/);
    assert.match(text, /iPhone/);                            // which app imports libraries
  }
});

test('SR-52: the privacy statement in the interface language; extLink refuses anything but https', () => {
  assert.equal(privacyUrl('de'), 'https://zangbundel.nl/de/privacy.html');
  assert.throws(() => extLink('http://example.org/', 'x'), /https/);
  assert.throws(() => extLink('javascript:alert(1)', 'x'), /https/);
});

test('GD-04, GD-14: the bottom bar draws every group; buttons that wait for M5/M6 or a library are disabled and say why', () => {
  const calls = [];
  const items = bottomBar({ lang: 'nl', onLanguage: () => calls.push('lang'), onAndroid: () => calls.push('android'), onAbout: () => calls.push('about'),
    onOpen: () => calls.push('open'), onNew: () => calls.push('new'), onClose: () => calls.push('close') });
  const buttons = items.flatMap((n) => [...walk(n)]).filter((n) => n.tag === 'button');
  assert.equal(buttons.length, 13);                  // 5 library, Controle, 4 key, Android, Over, language
  const waiting = buttons.filter((b) => 'disabled' in b.attrs);
  assert.equal(waiting.length, 8);                  // edit, download and close (no library), Controle, 4 key buttons
  for (const b of waiting) assert.ok(b.attrs.title && b.attrs.title.includes(':'), b.attrs.title);
  const working = buttons.filter((b) => !('disabled' in b.attrs));
  working.forEach((b) => b.listeners.click());
  assert.deepEqual(calls, ['open', 'new', 'android', 'about', 'lang']);   // GD-48: the language button last
  assert.match(working[4].attrs['aria-label'], /^Taal: Nederlands/);
  assert.match(buttons[buttons.length - 1].attrs.class, /langbtn/);
  const open = bottomBar({ lang: 'nl', hasLibrary: true, findings: [], onClose: () => {}, onCheck: () => {} }).flatMap((n) => [...walk(n)]).filter((n) => n.tag === 'button');
  assert.equal(open.filter((b) => 'disabled' in b.attrs).length, 5);   // with a library: Downloaden, Sluiten and Controle work
  assert.ok(items.flatMap((n) => [...walk(n)]).some((n) => n.text === 'geen sleutel'));   // GD-14: no key yet
  // M6.3: Sleutel laden works once wired; the loaded key's name and fingerprint replace "geen sleutel"
  const loaded = [];
  const withKey = bottomBar({ lang: 'nl', onLoadKey: () => loaded.push('key'), key: { name: 'Leiding', fingerprint: '21FE-31DF-A154-A261' } })
    .flatMap((n) => [...walk(n)]);
  const load = withKey.filter((n) => n.tag === 'button').find((b) => b.attrs.title === 'Sleutel laden');
  assert.ok(load && !('disabled' in load.attrs));
  load.listeners.click();
  assert.deepEqual(loaded, ['key']);
  assert.ok(withKey.some((n) => n.text === 'Leiding · 21FE-31DF-A154-A261'));
});

test('GD-14, GD-39, M6.4: the key group; only a new key\'s file downloads, with a dot; forgetting needs a key', () => {
  const handlers = { onMakeKey() {}, onLoadKey() {}, onDownloadKey() {}, onForgetKey() {} };
  const keyButtons = (key) => bottomBar({ lang: 'nl', ...handlers, key }).flatMap((n) => [...walk(n)])
    .filter((n) => n.tag === 'button' && /^Sleutel /.test(n.attrs.title));
  const state = (bs) => bs.map((b) => [b.attrs.title, !('disabled' in b.attrs), /dirty/.test(b.attrs.class)]);
  assert.deepEqual(state(keyButtons(null)), [
    ['Sleutel maken', true, false], ['Sleutel laden', true, false],
    ['Sleutel downloaden: Maak of laad eerst een sleutel.', false, false], ['Sleutel vergeten: Maak of laad eerst een sleutel.', false, false]]);
  const fresh = { name: 'Leiding', fingerprint: 'AB12-CD34-EF56-7890', needsExport: true };
  assert.deepEqual(state(keyButtons(fresh)).slice(2), [['Sleutel downloaden', true, true], ['Sleutel vergeten', true, false]]);
  const saved = { ...fresh, needsExport: false };
  assert.deepEqual(state(keyButtons(saved)).slice(2), [
    ['Sleutel downloaden: Het sleutelbestand staat al op je computer.', false, false], ['Sleutel vergeten', true, false]]);
});
