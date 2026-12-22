// Languages of the site (i18next). Interface texts: the English one is the key and es.ts has the Spanish one. Longer content
// lives in src/data with both languages side by side (`Text`) and goes through `localize`.
import i18next from 'i18next';
import { initReactI18next } from 'react-i18next';
import { isLegalPath, isPortfolioPath } from '../lib/routes';
import { es } from './es';

export type Language = 'es' | 'en';
/** An interface text, in English. One without its Spanish translation does not compile. */
export type TextKey = keyof typeof es;

/** Each one in its own language: whoever looks for it may not read the other. */
export const languages: readonly [Language, string][] = [
  ['es', 'Español'],
  ['en', 'English'],
];

const STORAGE_KEY = 'language';

function savedLanguage(): Language | null {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved === 'es' || saved === 'en' ? saved : null;
  } catch {
    return null;
  }
}

/**
 * The one the visitor chose, for the whole site. Until then, English in the portfolio and in Publisher's legal documents
 * (the networks' reviewers read them), and Spanish everywhere else.
 */
export const languageFor = (pathname: string): Language =>
  savedLanguage() ?? (isPortfolioPath(pathname) || isLegalPath(pathname) ? 'en' : 'es');

i18next.on('languageChanged', (language) => {
  if (typeof document !== 'undefined') document.documentElement.lang = language;
});
void i18next.use(initReactI18next).init({
  // Without a window it is the build, writing the legal documents (src/prerender.tsx).
  lng: typeof window === 'undefined' ? 'en' : languageFor(window.location.pathname),
  fallbackLng: false,
  initAsync: false,
  resources: { en: { translation: {} }, es: { translation: es } },
  // The keys are sentences: dots and colons are part of them.
  keySeparator: false,
  nsSeparator: false,
  // React already escapes.
  interpolation: { escapeValue: false },
});

export const currentLanguage = (): Language => (i18next.language === 'en' ? 'en' : 'es');

/**
 * An interface text in the current language, with its `{{values}}`. Call it while rendering, never in a module constant:
 * that one would keep the first language. App renders everything again on a change.
 */
export const t = (key: TextKey, values?: Record<string, string | number>): string => i18next.t(key, { ...values });

/** A message that comes from the backend in English: translated if it is known. */
export const translateMessage = (message: string): string => (i18next.exists(message) ? i18next.t(message) : message);

export function changeLanguage(language: Language): void {
  if (language !== i18next.language) void i18next.changeLanguage(language);
}

/** The visitor's choice: remembered, and applied to every screen. */
export function chooseLanguage(language: Language): void {
  try {
    localStorage.setItem(STORAGE_KEY, language);
  } catch {
    // Storage unavailable: the choice lasts until the next navigation.
  }
  changeLanguage(language);
}

/** A text of src/data in both languages. */
export interface Text {
  en: string;
  es: string;
}

/** Content whose texts may be in both languages. A plain string is the same in both: names, code, addresses. */
export type Localized<T> = T extends string ? T | Text : T extends object ? { [K in keyof T]: Localized<T[K]> } : T;

const isText = (value: object): value is Text => 'en' in value && 'es' in value;

/** The content in the current language. Like `t`, only while rendering. */
export function localize<T>(content: Localized<T>): T {
  const resolve = (value: unknown): unknown => {
    if (typeof value !== 'object' || value === null) return value;
    if (Array.isArray(value)) return value.map(resolve);
    if (isText(value)) return value[currentLanguage()];
    return Object.fromEntries(Object.entries(value).map(([key, entry]) => [key, resolve(entry)]));
  };
  return resolve(content) as T;
}
