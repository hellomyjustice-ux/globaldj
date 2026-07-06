import { ko } from './locales/ko';
import { en } from './locales/en';
import { zh } from './locales/zh';
import { ja } from './locales/ja';
import { vi } from './locales/vi';
import { uz } from './locales/uz';
import type { Dict, LangCode } from './types';

/** 코드 → 사전 */
export const dictionaries: Record<LangCode, Dict> = { ko, en, zh, ja, vi, uz };

/** 언어 선택 UI 목록 (표시 순서) */
export const languages: { code: LangCode; label: string }[] = [
  { code: 'ko', label: 'KOR' },
  { code: 'en', label: 'ENG' },
  { code: 'zh', label: '中文' },
  { code: 'ja', label: '日本語' },
  { code: 'vi', label: 'Tiếng Việt' },
  { code: 'uz', label: 'Oʻzbek' },
];

export const DEFAULT_LANG: LangCode = 'ko';

export function isLangCode(v: string | null | undefined): v is LangCode {
  return !!v && v in dictionaries;
}

export type { Dict, LangCode };
