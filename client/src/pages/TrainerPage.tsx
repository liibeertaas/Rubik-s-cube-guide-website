import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useParams } from 'react-router-dom';
import type { Locale, ReviewStateDTO } from '@cubic/shared';
import { TrainerSession } from '@/components/trainer/TrainerSession';
import {
  getCases,
  getProgress,
  getReviews,
  getStage,
  type LocalizedAlgCase,
  type LocalizedStage,
} from '@/lib/api';
import { useAuth } from '@/lib/auth';
import { isReviewDue, nextDueDate } from '@/lib/reviews';
import { useSeo } from '@/lib/useSeo';

type TrainerMode = 'all' | 'unlearned' | 'due';

export function TrainerPage() {
  const { t, i18n } = useTranslation();
  const { user } = useAuth();
  const {
    locale = 'uk',
    methodSlug = '',
    stageSlug = '',
  } = useParams<{ locale: Locale; methodSlug: string; stageSlug: string }>();

  const [stage, setStage] = useState<LocalizedStage>();
  const [cases, setCases] = useState<LocalizedAlgCase[]>();
  const [mode, setMode] = useState<TrainerMode>('all');
  const [learnedIds, setLearnedIds] = useState<Set<string>>(new Set());
  const [reviews, setReviews] = useState<Map<string, ReviewStateDTO>>(new Map());

  useEffect(() => {
    setCases(undefined);
    setMode('all');
    getStage(methodSlug, stageSlug, locale).then(setStage);
    getCases({ method: methodSlug, stage: stageSlug, lang: locale, limit: 100 }).then((res) => setCases(res.data));
  }, [locale, methodSlug, stageSlug]);

  useEffect(() => {
    if (!user) {
      setLearnedIds(new Set());
      setReviews(new Map());
      return;
    }
    getProgress().then((res) => setLearnedIds(new Set(res.caseIds)));
    getReviews().then((res) => setReviews(new Map(res.reviews.map((r) => [r.caseId, r]))));
  }, [user, methodSlug, stageSlug]);

  // The pool the trainer draws from, per mode. 'due' ignores seen-tracking on
  // purpose: a card graded "again" stays due and should come back this session.
  const pool = useMemo(() => {
    if (!cases) return [];
    if (mode === 'unlearned') return cases.filter((c) => !learnedIds.has(c.caseId));
    if (mode === 'due') {
      return cases.filter((c) => {
        const review = reviews.get(c.caseId);
        return review !== undefined && isReviewDue(review);
      });
    }
    return cases;
  }, [cases, mode, learnedIds, reviews]);

  const dueCount = useMemo(
    () => (cases ?? []).filter((c) => reviews.has(c.caseId) && isReviewDue(reviews.get(c.caseId)!)).length,
    [cases, reviews],
  );

  const nextDueAt = useMemo(() => {
    const stageReviews = (cases ?? [])
      .map((c) => reviews.get(c.caseId))
      .filter((r): r is ReviewStateDTO => r !== undefined);
    return nextDueDate(stageReviews);
  }, [cases, reviews]);

  useSeo(`${t('trainer.title')}${stage ? `: ${stage.title}` : ''} — ${t('site.title')}`);

  const modeChip = (value: TrainerMode, label: string) => (
    <button
      key={value}
      type="button"
      onClick={() => setMode(value)}
      aria-pressed={mode === value}
      className="rounded-full border px-3 py-1 text-xs font-medium transition-colors"
      style={
        mode === value
          ? { background: 'var(--accent)', color: 'var(--accent-contrast)', borderColor: 'var(--accent)' }
          : { borderColor: 'var(--border)', color: 'var(--muted)' }
      }
    >
      {label}
    </button>
  );

  return (
    <section className="flex flex-col items-center gap-6 py-8">
      <div className="flex w-full max-w-md items-center justify-start text-sm">
        <Link to={`/${locale}/3x3/${methodSlug}/${stageSlug}`} className="text-muted hover:text-text">
          {t('trainer.back')}
        </Link>
      </div>

      <h1 className="font-heading text-2xl font-semibold">
        {t('trainer.title')}
        {stage ? `: ${stage.title}` : ''}
      </h1>

      {user ? (
        <div className="flex flex-wrap justify-center gap-2">
          {modeChip('all', t('trainer.modeAll'))}
          {modeChip('unlearned', t('trainer.modeUnlearned'))}
          {modeChip('due', `${t('trainer.modeDue')}${dueCount > 0 ? ` (${dueCount})` : ''}`)}
        </div>
      ) : (
        <p className="max-w-sm text-center text-xs text-muted">{t('trainer.signInForSrs')}</p>
      )}

      {cases && cases.length === 0 && <p className="text-muted">{t('trainer.noCases')}</p>}

      {cases && cases.length > 0 && pool.length === 0 && mode === 'unlearned' && (
        <p className="max-w-sm text-center text-sm text-muted">{t('trainer.allLearnedInStage')}</p>
      )}

      {cases && cases.length > 0 && pool.length === 0 && mode === 'due' && (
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
        key={`${stageSlug}-${mode}`}
        pool={pool}
        canGrade={!!user}
        dueMode={mode === 'due'}
        onReviewChange={(state) => setReviews((prev) => new Map(prev).set(state.caseId, state))}
      />
    </section>
  );
}
