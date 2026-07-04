import { lazy, Suspense } from 'react';
import { useTranslation } from 'react-i18next';
import { Navigate, Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import { HomePage } from '@/pages/HomePage';
import { MethodPlaceholderPage } from '@/pages/MethodPlaceholderPage';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { LocaleLayout } from '@/routes/LocaleLayout';
import { LocaleRedirect } from '@/routes/LocaleRedirect';

const LblOverviewPage = lazy(() =>
  import('@/pages/LblOverviewPage').then((m) => ({ default: m.LblOverviewPage })),
);
const LblStagePage = lazy(() => import('@/pages/LblStagePage').then((m) => ({ default: m.LblStagePage })));
const CubeDevPage = lazy(() => import('@/pages/dev/CubeDevPage').then((m) => ({ default: m.CubeDevPage })));

function CfopPlaceholder() {
  const { t } = useTranslation();
  return <MethodPlaceholderPage title={t('nav.cfop')} />;
}

export function App() {
  return (
    <Router>
      <Suspense fallback={null}>
        <Routes>
          <Route path="/" element={<LocaleRedirect />} />
          <Route path="/:locale" element={<LocaleLayout />}>
            <Route index element={<HomePage />} />
            <Route path="3x3/lbl" element={<LblOverviewPage />} />
            <Route path="3x3/lbl/:stageSlug" element={<LblStagePage />} />
            <Route path="3x3/cfop" element={<CfopPlaceholder />} />
            <Route path="dev/cube" element={<CubeDevPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </Router>
  );
}
