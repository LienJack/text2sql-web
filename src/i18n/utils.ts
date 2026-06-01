import { defaultLocale, locales, type Locale } from '@/i18n/config';

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export function getSafeLocale(value: string | undefined): Locale {
  if (value && isLocale(value)) {
    return value;
  }

  return defaultLocale;
}

export function localePath(locale: Locale): string {
  return `/${locale}/`;
}
