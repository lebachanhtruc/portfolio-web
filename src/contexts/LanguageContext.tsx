import React, { createContext, useState, useContext, useEffect } from 'react';
import en from '../locales/en.json';
import vi from '../locales/vi.json';
import fr from '../locales/fr.json';

type Language = 'en' | 'vi' | 'fr';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  translations: typeof en;
}

const translations = { en, vi, fr };

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const USER_LANG_STORAGE_KEY = 'tym_user_selected_lang';

function detectBrowserLanguage(): Language {
  if (typeof navigator === 'undefined') return 'en';
  const candidates =
    Array.isArray(navigator.languages) && navigator.languages.length > 0
      ? navigator.languages
      : navigator.language
        ? [navigator.language]
        : [];

  for (const raw of candidates) {
    if (!raw) continue;
    const base = raw.toLowerCase().split(/[-_]/)[0];
    if (base === 'vi' || base === 'fr' || base === 'en') {
      return base;
    }
  }
  return 'en';
}

function resolveInitialLanguage(): Language {
  if (typeof window !== 'undefined') {
    const params = new URLSearchParams(window.location.search);
    const urlLang = params.get('lang')?.toLowerCase() as Language | undefined;
    if (urlLang && ['en', 'vi', 'fr'].includes(urlLang)) {
      return urlLang;
    }
    try {
      localStorage.removeItem('app_language');
      const savedLang = localStorage.getItem(USER_LANG_STORAGE_KEY) as Language | null;
      if (savedLang && ['en', 'vi', 'fr'].includes(savedLang)) {
        return savedLang;
      }
    } catch {
      // Ignore storage access errors in private browsing modes
    }
    return detectBrowserLanguage();
  }
  return 'en';
}

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(resolveInitialLanguage);

  useEffect(() => {
    const handleLanguageChange = () => {
      const params = new URLSearchParams(window.location.search);
      if (params.has('lang')) return;
      try {
        localStorage.removeItem(USER_LANG_STORAGE_KEY);
      } catch {
        // Ignore storage errors
      }
      setLanguageState(detectBrowserLanguage());
    };
    window.addEventListener('languagechange', handleLanguageChange);
    return () => window.removeEventListener('languagechange', handleLanguageChange);
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    try {
      localStorage.setItem(USER_LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage errors
    }
  };

  const t = (key: string): string => {
    const keys = key.split('.');
    let result: any = translations[language];
    
    // Support default English fallback if key is missing in other languages
    let fallbackResult: any = translations['en'];

    for (const k of keys) {
      if (result !== undefined) result = result[k];
      if (fallbackResult !== undefined) fallbackResult = fallbackResult[k];
    }
    
    if (result !== undefined) return result;
    if (fallbackResult !== undefined) return fallbackResult;
    
    // If not found in any language, return the last part of the key (e.g. "Broadcast Vision" instead of "projects.titles.Broadcast Vision")
    return keys[keys.length - 1];
  };

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = language;
      const seoByLang: Record<Language, { title: string; desc: string }> = {
        en: {
          title: 'Ba Chanh Truc Le | Creative & AI Visual Lead — Montréal',
          desc: 'Ba Chanh Truc Le — Creative & AI Visual Lead in Montréal: Luxury Fashion, AI Video (Flow/VEO), Brand Identity, CMYK Pre-Press & Growth Web Systems.'
        },
        fr: {
          title: 'Ba Chanh Truc Le | Lead Créatif & Visuels IA — Montréal',
          desc: 'Lead Créatif & Visuels IA à Montréal (ex-Lead Photo LXR). Direction artistique luxe, films IA, prépresse CMJN, identité de marque et systèmes web CRO.'
        },
        vi: {
          title: 'Lê Bá Chánh Trực | Chỉ Đạo Hình Ảnh, In Ấn & AI',
          desc: 'Chuyên gia Chỉ Đạo Hình Ảnh & AI tại Montréal (cựu Photo Lead LXR). Ảnh studio luxury, phim AI, chế bản in CMYK, nhận diện thương hiệu & web CRO.'
        }
      };
      const meta = seoByLang[language];
      document.title = meta.title;
      const descEl = document.querySelector('meta[name="description"]');
      if (descEl) {
        descEl.setAttribute('content', meta.desc);
      }
    }
  }, [language]);

  return (
    <LanguageContext.Provider
      value={{ language, setLanguage, t, translations: translations[language] as typeof en }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
