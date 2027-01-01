export const locales = ['ar', 'fr', 'en'] as const;
export const defaultLocale = 'ar' as const;

export type Locale = (typeof locales)[number];
