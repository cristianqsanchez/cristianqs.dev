import spanish from './es.json';
import english from './en.json';

const LANGUAGES = {
  SPANISH: 'es',
  ENGLISH: 'en',
} as const;

export type Locale = (typeof LANGUAGES)[keyof typeof LANGUAGES];

export const getI18N = (locale: Locale | string | undefined) => {
  if (locale === LANGUAGES.ENGLISH) return english;
  return spanish;
};
