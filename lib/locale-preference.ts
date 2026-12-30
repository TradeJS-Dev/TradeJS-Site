import type { Locale } from './i18n';

const localeKey = 'tradejs.locale';

function readLocale(): Locale {
  try {
    return window.localStorage.getItem(localeKey) === 'ru' ? 'ru' : 'en';
  } catch {
    return 'en';
  }
}

export function saveLocale(locale: Locale) {
  try {
    window.localStorage.setItem(localeKey, locale);
  } catch {
    // The provider still keeps the selection for this page when storage is blocked.
  }
}

export function subscribeToLocale(onChange: (locale: Locale) => void) {
  function handleStorage(event: StorageEvent) {
    if (event.key === localeKey || event.key === null) onChange(readLocale());
  }

  onChange(readLocale());
  window.addEventListener('storage', handleStorage);
  return () => window.removeEventListener('storage', handleStorage);
}
