import { useTranslation } from 'react-i18next';
import { Navigate, Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import { CubeDevPage } from '@/pages/dev/CubeDevPage';
import { HomePage } from '@/pages/HomePage';
import { MethodPlaceholderPage } from '@/pages/MethodPlaceholderPage';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { LocaleLayout } from '@/routes/LocaleLayout';
import { LocaleRedirect } from '@/routes/LocaleRedirect';

function LblPlaceholder() {
  const { t } = useTranslation();
  return <MethodPlaceholderPage title={t('nav.lbl')} />;
}

function CfopPlaceholder() {
  const { t } = useTranslation();
  return <MethodPlaceholderPage title={t('nav.cfop')} />;
}

export function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LocaleRedirect />} />
        <Route path="/:locale" element={<LocaleLayout />}>
          <Route index element={<HomePage />} />
          <Route path="3x3/lbl" element={<LblPlaceholder />} />
          <Route path="3x3/cfop" element={<CfopPlaceholder />} />
          <Route path="dev/cube" element={<CubeDevPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}
