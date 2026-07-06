import { lazy, Suspense } from 'react';
import { Navigate, Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import { HomePage } from '@/pages/HomePage';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { LocaleLayout } from '@/routes/LocaleLayout';
import { LocaleRedirect } from '@/routes/LocaleRedirect';

const MethodOverviewPage = lazy(() =>
  import('@/pages/MethodOverviewPage').then((m) => ({ default: m.MethodOverviewPage })),
);
const StagePage = lazy(() => import('@/pages/StagePage').then((m) => ({ default: m.StagePage })));
const TrainerPage = lazy(() => import('@/pages/TrainerPage').then((m) => ({ default: m.TrainerPage })));
const CubeDevPage = lazy(() => import('@/pages/dev/CubeDevPage').then((m) => ({ default: m.CubeDevPage })));
const LoginPage = lazy(() => import('@/pages/LoginPage').then((m) => ({ default: m.LoginPage })));
const RegisterPage = lazy(() => import('@/pages/RegisterPage').then((m) => ({ default: m.RegisterPage })));
const StatsPage = lazy(() => import('@/pages/StatsPage').then((m) => ({ default: m.StatsPage })));
const ReviewPage = lazy(() => import('@/pages/ReviewPage').then((m) => ({ default: m.ReviewPage })));

export function App() {
  return (
    <Router>
      <Suspense fallback={null}>
        <Routes>
          <Route path="/" element={<LocaleRedirect />} />
          <Route path="/:locale" element={<LocaleLayout />}>
            <Route index element={<HomePage />} />
            <Route path="3x3/:methodSlug" element={<MethodOverviewPage />} />
            <Route path="3x3/:methodSlug/:stageSlug" element={<StagePage />} />
            <Route path="3x3/:methodSlug/:stageSlug/trainer" element={<TrainerPage />} />
            <Route path="dev/cube" element={<CubeDevPage />} />
            <Route path="login" element={<LoginPage />} />
            <Route path="register" element={<RegisterPage />} />
            <Route path="progress" element={<StatsPage />} />
            <Route path="review" element={<ReviewPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </Router>
  );
}
