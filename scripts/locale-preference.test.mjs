import assert from 'node:assert/strict';
import test from 'node:test';
import { saveLocale, subscribeToLocale } from '../lib/locale-preference.ts';

function browser(t) {
  const values = new Map();
  globalThis.window = Object.assign(new EventTarget(), {
    localStorage: {
      getItem: key => values.get(key) ?? null,
      setItem: (key, value) => values.set(key, value),
    },
  });
  t.after(() => { delete globalThis.window; });
  return values;
}

test('remounting the site restores the last language selected by the visitor', t => {
  const values = browser(t);
  const seen = [];
  function loadPage() {
    const unsubscribe = subscribeToLocale(locale => seen.push(locale));
    unsubscribe();
  }

  loadPage();
  assert.equal(values.size, 0);
  saveLocale('ru');
  loadPage();
  saveLocale('en');
  loadPage();
  assert.deepEqual(seen, ['en', 'ru', 'en']);
});

test('other tabs follow language changes and reject invalid preferences', t => {
  const values = browser(t);
  saveLocale('ru');
  const [key] = values.keys();
  const seen = [];
  const unsubscribe = subscribeToLocale(locale => seen.push(locale));
  function change(key, value) {
    values.set(key, value);
    window.dispatchEvent(Object.assign(new Event('storage'), { key }));
  }
  change('other', 'en');
  change(key, 'invalid');
  unsubscribe();
  change(key, 'ru');
  assert.deepEqual(seen, ['ru', 'en']);
});

test('blocked browser storage does not break loading or selecting a language', t => {
  browser(t);
  Object.defineProperty(window, 'localStorage', { get() { throw new Error('Storage disabled'); } });
  const seen = [];
  const unsubscribe = subscribeToLocale(locale => seen.push(locale));
  saveLocale('ru');
  unsubscribe();
  assert.deepEqual(seen, ['en']);
});
