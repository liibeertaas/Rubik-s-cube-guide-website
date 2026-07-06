import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useParams } from 'react-router-dom';
import type { ProgressStatsDTO, ReviewStateDTO } from '@cubic/shared';
import { getProgressStats, getReviews } from '@/lib/api';
import { useAuth } from '@/lib/auth';
import { isReviewDue } from '@/lib/reviews';
import { useSeo } from '@/lib/useSeo';

function ProgressBar({ learned, total }: { learned: number; total: number }) {
  const pct = total > 0 ? Math.round((learned / total) * 100) : 0;
  return (
    <div className="flex items-center gap-3">
      <div className="h-2 flex-1 overflow-hidden rounded-full" style={{ background: 'var(--border)' }}>
        <div className="h-full rounded-full" style={{ width: `${pct}%`, background: 'var(--accent)' }} />
      </div>
      <span className="w-14 shrink-0 text-right text-sm text-muted">
        {learned}/{total}
      </span>
    </div>
  );
}

export function StatsPage() {
  const { t } = useTranslation();
  const { user, loading } = useAuth();
  const { locale = 'uk' } = useParams();
  const [stats, setStats] = useState<ProgressStatsDTO>();
  const [reviews, setReviews] = useState<ReviewStateDTO[]>();

  useSeo(`${t('stats.title')} — ${t('site.title')}`);

  useEffect(() => {
    if (user) {
      getProgressStats().then(setStats);
      getReviews().then((res) => setReviews(res.reviews));
    } else {
      // don't keep showing the previous user's data after logout
      setStats(undefined);
      setReviews(undefined);
    }
  }, [user]);

  const dueCount = (reviews ?? []).filter(isReviewDue).length;

  return (
    <section className="py-8">
      <h1 className="font-heading text-3xl font-semibold">{t('stats.title')}</h1>

      {!loading && !user && <p className="mt-4 text-muted">{t('stats.signInPrompt')}</p>}

      {stats && (
        <div className="mt-6 flex max-w-xl flex-col gap-8">
          <div className="flex flex-wrap items-center gap-3 rounded-xl border border-border bg-surface p-4">
            <p className="text-sm">{t('stats.dueLine', { count: dueCount })}</p>
            {dueCount > 0 && (
              <Link
                to={`/${locale}/review`}
                className="rounded-full px-4 py-1.5 text-sm font-semibold transition-opacity hover:opacity-90"
                style={{ background: 'var(--accent)', color: 'var(--accent-contrast)' }}
              >
                {t('stats.reviewCta')}
              </Link>
            )}
          </div>

          <div>
            <p className="mb-2 font-medium">{t('stats.overall', { learned: stats.totalLearned, total: stats.totalCases })}</p>
            <ProgressBar learned={stats.totalLearned} total={stats.totalCases} />
          </div>

          <div>
            <h2 className="mb-3 font-heading text-lg font-semibold">{t('stats.byMethod')}</h2>
            <div className="flex flex-col gap-3">
              {Object.entries(stats.byMethod).map(([method, s]) => (
                <div key={method}>
                  <p className="mb-1 text-sm text-muted">{method}</p>
                  <ProgressBar learned={s.learned} total={s.total} />
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="mb-3 font-heading text-lg font-semibold">{t('stats.byStage')}</h2>
            <div className="flex flex-col gap-3">
              {Object.entries(stats.byStage).map(([stage, s]) => (
                <div key={stage}>
                  <p className="mb-1 text-sm text-muted">{stage}</p>
                  <ProgressBar learned={s.learned} total={s.total} />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
