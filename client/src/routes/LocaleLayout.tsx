import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Navigate, Outlet, useParams } from 'react-router-dom';
import { DEFAULT_LOCALE, isLocale } from '@cubic/shared';
import { AppLayout } from '@/components/layout/AppLayout';

const STORAGE_KEY = 'cubic:locale';

export function LocaleLayout() {
  const { locale } = useParams<{ locale: string }>();
  const { i18n } = useTranslation();

  const valid = !!locale && isLocale(locale);

  useEffect(() => {
    if (!valid || !locale) return;
    i18n.changeLanguage(locale);
    document.documentElement.lang = locale;
    localStorage.setItem(STORAGE_KEY, locale);
  }, [valid, locale, i18n]);

  if (!valid) {
    return <Navigate to={`/${DEFAULT_LOCALE}`} replace />;
  }

  return (
    <AppLayout>
      <Outlet />
    </AppLayout>
  );
}
