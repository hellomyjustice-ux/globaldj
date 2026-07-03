import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { DEFAULT_LANG, dictionaries, isLangCode } from '../i18n';
import type { Dict, LangCode } from '../i18n';

const STORAGE_KEY = 'dgg_lang';

interface LanguageContextValue {
  lang: LangCode;
  setLang: (code: LangCode) => void;
  /** 현재 언어의 번역 사전 */
  t: Dict;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

function readInitialLang(): LangCode {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (isLangCode(saved)) return saved;
  } catch {
    /* localStorage unavailable */
  }
  return DEFAULT_LANG;
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<LangCode>(readInitialLang);

  const setLang = useCallback((code: LangCode) => {
    setLangState(code);
    try {
      localStorage.setItem(STORAGE_KEY, code);
    } catch {
      /* ignore */
    }
    try {
      document.documentElement.lang = code;
    } catch {
      /* ignore */
    }
  }, []);

  const value = useMemo<LanguageContextValue>(
    () => ({ lang, setLang, t: dictionaries[lang] }),
    [lang, setLang]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

/** 어디서든 현재 언어·사전·전환 함수를 가져오는 훅 */
export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within a <LanguageProvider>');
  return ctx;
}
