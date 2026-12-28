export const locales = ["en", "de"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export const localeLabels: Record<Locale, string> = {
  en: "English",
  de: "Deutsch",
};

export type LocaleAlternates = Partial<Record<Locale, string>>;

/**
 * Builds the `alternates.languages` map for a page and adds `x-default`
 * so search engines know which version to serve when no locale matches.
 */
export function languageAlternates(
  alternates: LocaleAlternates,
): Record<string, string> {
  const languages: Record<string, string> = {};

  for (const locale of locales) {
    const path = alternates[locale];
    if (path) languages[locale] = path;
  }

  const fallback = alternates[defaultLocale];
  if (fallback) languages["x-default"] = fallback;

  return languages;
}
