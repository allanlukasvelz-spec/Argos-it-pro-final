export const supportedLocales = ["es", "en", "ca", "fr", "de", "it", "pt"] as const;

export type Locale = (typeof supportedLocales)[number];

export const priorityLocales = ["es", "en", "ca"] as const;

export const selectableLocales: readonly Locale[] =
  process.env.NEXT_PUBLIC_ARGOS_LIMITED_LOCALES === "1" ? priorityLocales : supportedLocales;

export function getSelectableLocale(value: string | null | undefined): Locale | undefined {
  return selectableLocales.find((locale) => locale === value);
}

export const defaultLocale: Locale = "es";

export const localeStorageKey = "argos_locale";
