import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useParams } from 'react-router-dom';
import type { Locale, ReviewStateDTO } from '@cubic/shared';
import { TrainerSession } from '@/components/trainer/TrainerSession';
import { getCases, getReviews, type LocalizedAlgCase } from '@/lib/api';
import { useAuth } from '@/lib/auth';
import { isReviewDue, nextDueDate } from '@/lib/reviews';
import { useSeo } from '@/lib/useSeo';

/**
 * Global spaced-repetition session: one pool of every due case across all
 * methods and stages, so daily reviews don't require visiting each stage's
 * trainer separately.
 */
export function ReviewPage() {
  const { t, i18n } = useTranslation();
  const { user, loading } = useAuth();
  const { locale = 'uk' } = useParams<{ locale: Locale }>();

  const [reviews, setReviews] = useState<Map<string, ReviewStateDTO>>();
  const [cases, setCases] = useState<LocalizedAlgCase[]>();

  useSeo(`${t('review.title')} — ${t('site.title')}`);

  useEffect(() => {
    if (!user) {
      setReviews(undefined);
      setCases(undefined);
      return;
    }
    getReviews().then((res) => setReviews(new Map(res.reviews.map((r) => [r.caseId, r]))));
  }, [user, locale]);

  // Fetch the case content once, for whatever was due when the session
  // started. Cards graded 'again' stay in the pool via the reviews map; no
  // new cases become due mid-session (short of waiting out an interval).
  useEffect(() => {
    if (!reviews || cases) return;
    const dueIds = [...reviews.values()].filter(isReviewDue).map((r) => r.caseId);
    if (dueIds.length === 0) {
      setCases([]);
      return;
    }
    getCases({ ids: dueIds, lang: locale, limit: 200 }).then((res) => setCases(res.data));
  }, [reviews, cases, locale]);

  const pool = useMemo(() => {
    if (!cases || !reviews) return [];
    return cases.filter((c) => {
      const review = reviews.get(c.caseId);
      return review !== undefined && isReviewDue(review);
    });
  }, [cases, reviews]);

  const nextDueAt = useMemo(() => (reviews ? nextDueDate(reviews.values()) : undefined), [reviews]);

  return (
    <section className="flex flex-col items-center gap-6 py-8">
      <div className="flex w-full max-w-md items-center justify-start text-sm">
        <Link to={`/${locale}/progress`} className="text-muted hover:text-text">
          {t('review.backToProgress')}
        </Link>
      </div>

      <h1 className="font-heading text-2xl font-semibold">{t('review.title')}</h1>

      {!loading && !user && <p className="max-w-sm text-center text-sm text-muted">{t('trainer.signInForSrs')}</p>}

      {user && cases && pool.length === 0 && (
        <div className="max-w-sm text-center text-sm text-muted">
          <p>{t('trainer.noDue')}</p>
          {nextDueAt && (
            <p className="mt-2">
              {t('trainer.nextDueAt', {
                when: nextDueAt.toLocaleString(i18n.language === 'uk' ? 'uk-UA' : 'en-US', {
                  dateStyle: 'medium',
                  timeStyle: 'short',
                }),
              })}
            </p>
          )}
        </div>
      )}

      <TrainerSession
        pool={pool}
        canGrade
        dueMode
        showOrigin
        onReviewChange={(state) => setReviews((prev) => new Map(prev ?? []).set(state.caseId, state))}
      />
    </section>
  );
}
