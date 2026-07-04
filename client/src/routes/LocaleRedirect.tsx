import { Navigate } from 'react-router-dom';
import { DEFAULT_LOCALE, isLocale, type Locale } from '@cubic/shared';

const STORAGE_KEY = 'cubic:locale';

function detectLocale(): Locale {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored && isLocale(stored)) return stored;

  for (const lang of navigator.languages ?? [navigator.language]) {
    const primary = lang.slice(0, 2).toLowerCase();
    if (isLocale(primary)) return primary;
  }

  return DEFAULT_LOCALE;
}

export function LocaleRedirect() {
  return <Navigate to={`/${detectLocale()}`} replace />;
}
