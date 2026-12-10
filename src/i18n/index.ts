import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import tr from './locales/tr.json';
import en from './locales/en.json';
import ar from './locales/ar.json';

export type SupportedLang = 'tr' | 'en' | 'ar';

export const SUPPORTED_LANGUAGES: {
  code: SupportedLang;
  shortLabel: string;
  nativeName: string;
  dir: 'ltr' | 'rtl';
}[] = [
  { code: 'tr', shortLabel: 'TR', nativeName: 'Türkçe', dir: 'ltr' },
  { code: 'en', shortLabel: 'EN', nativeName: 'English', dir: 'ltr' },
  { code: 'ar', shortLabel: 'AR', nativeName: 'العربية', dir: 'rtl' },
];

export const LANGUAGE_STORAGE_KEY = 'beyazdent_lang';

function isSupportedLang(value: string | null | undefined): value is SupportedLang {
  return value === 'tr' || value === 'en' || value === 'ar';
}

function detectInitialLanguage(): SupportedLang {
  if (typeof window === 'undefined') return 'tr';

  // 1. URL prefix check (/tr, /en, /ar)
  const pathSegment = window.location.pathname.split('/').filter(Boolean)[0]?.toLowerCase();
  if (isSupportedLang(pathSegment)) {
    return pathSegment;
  }

  // 2. localStorage persistence check
  try {
    const saved = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (isSupportedLang(saved)) {
      return saved;
    }
  } catch {
    // ignore storage access restrictions
  }

  // 3. Default language: Turkish
  return 'tr';
}

export function syncDocumentAndSeo(lang: SupportedLang): void {
  if (typeof document === 'undefined') return;

  const dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.documentElement.lang = lang;
  document.documentElement.dir = dir;

  const t = i18n.getFixedT(lang);
  const seoTitle = t('seo.title');
  const seoDesc = t('seo.description');
  const ogTitle = t('seo.ogTitle');
  const ogDesc = t('seo.ogDescription');

  document.title = seoTitle;

  const setMeta = (selector: string, content: string) => {
    const el = document.querySelector<HTMLMetaElement>(selector);
    if (el) el.setAttribute('content', content);
  };

  setMeta('meta[name="description"]', seoDesc);
  setMeta('meta[property="og:title"]', ogTitle);
  setMeta('meta[property="og:description"]', ogDesc);
  setMeta('meta[name="twitter:title"]', ogTitle);
  setMeta('meta[name="twitter:description"]', ogDesc);

  const ogLocale = lang === 'ar' ? 'ar_AR' : lang === 'en' ? 'en_US' : 'tr_TR';
  setMeta('meta[property="og:locale"]', ogLocale);

  // Sync hreflang links with current origin
  const origin = window.location.origin;
  const updateHreflang = (hreflang: string, path: string) => {
    const link = document.querySelector<HTMLLinkElement>(`link[rel="alternate"][hreflang="${hreflang}"]`);
    if (link) link.setAttribute('href', `${origin}${path}`);
  };
  updateHreflang('tr', '/tr');
  updateHreflang('en', '/en');
  updateHreflang('ar', '/ar');
  updateHreflang('x-default', '/tr');
}

export function changeAppLanguage(lang: SupportedLang): void {
  i18n.changeLanguage(lang);

  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
    } catch {
      // ignore storage access restrictions
    }

    try {
      const currentPath = window.location.pathname;
      const cleanRootPaths = ['/', '/tr', '/en', '/ar', '/tr/', '/en/', '/ar/'];
      if (cleanRootPaths.includes(currentPath)) {
        const nextUrl = `/${lang}${window.location.hash || ''}`;
        window.history.replaceState(null, '', nextUrl);
      }
    } catch {
      // ignore history restrictions
    }
  }

  syncDocumentAndSeo(lang);
}

const initialLanguage = detectInitialLanguage();

i18n.use(initReactI18next).init({
  resources: {
    tr: { translation: tr },
    en: { translation: en },
    ar: { translation: ar },
  },
  lng: initialLanguage,
  fallbackLng: 'tr',
  interpolation: {
    escapeValue: false,
  },
});

// Apply initial direction, lang attribute, and SEO metadata immediately
syncDocumentAndSeo(initialLanguage);

export default i18n;
