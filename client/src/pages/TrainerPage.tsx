import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useParams } from 'react-router-dom';
import type { Locale, ReviewGrade, ReviewStateDTO } from '@cubic/shared';
import { CubePlayer } from '@/components/cube/CubePlayer';
import {
  getCases,
  getProgress,
  getReviews,
  getStage,
  submitReview,
  type LocalizedAlgCase,
  type LocalizedStage,
} from '@/lib/api';
import { useAuth } from '@/lib/auth';
import { useSeo } from '@/lib/useSeo';

type TrainerMode = 'all' | 'unlearned' | 'due';

function pickRandom<T>(items: T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

function isDue(review: ReviewStateDTO): boolean {
  return new Date(review.dueAt).getTime() <= Date.now();
}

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
  const [current, setCurrent] = useState<LocalizedAlgCase>();
  const [seenIds, setSeenIds] = useState<Set<string>>(new Set());
  const [showHint, setShowHint] = useState(false);
  const [showAlgorithm, setShowAlgorithm] = useState(false);

  useEffect(() => {
    setCases(undefined);
    setCurrent(undefined);
    setSeenIds(new Set());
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

  // The pool the trainer draws from, per mode. 'due' ignores seenIds on
  // purpose: a card graded "again" stays due and should come back this session.
  const pool = useMemo(() => {
    if (!cases) return [];
    if (mode === 'unlearned') return cases.filter((c) => !learnedIds.has(c.caseId));
    if (mode === 'due') {
      return cases.filter((c) => {
        const review = reviews.get(c.caseId);
        return review !== undefined && isDue(review);
      });
    }
    return cases;
  }, [cases, mode, learnedIds, reviews]);

  const dueCount = useMemo(
    () => (cases ?? []).filter((c) => reviews.has(c.caseId) && isDue(reviews.get(c.caseId)!)).length,
    [cases, reviews],
  );

  const nextDueAt = useMemo(() => {
    const upcoming = (cases ?? [])
      .map((c) => reviews.get(c.caseId))
      .filter((r): r is ReviewStateDTO => r !== undefined && !isDue(r))
      .map((r) => new Date(r.dueAt).getTime());
    return upcoming.length > 0 ? new Date(Math.min(...upcoming)) : undefined;
  }, [cases, reviews]);

  useEffect(() => {
    if (pool.length > 0 && !current) {
      const first = pickRandom(pool);
      setCurrent(first);
      setSeenIds(new Set([first.caseId]));
    }
  }, [pool, current]);

  useSeo(`${t('trainer.title')}${stage ? `: ${stage.title}` : ''} — ${t('site.title')}`);

  function switchMode(nextMode: TrainerMode) {
    setMode(nextMode);
    setCurrent(undefined);
    setSeenIds(new Set());
    setShowHint(false);
    setShowAlgorithm(false);
  }

  function advance(fromPool: LocalizedAlgCase[]) {
    if (fromPool.length === 0) {
      setCurrent(undefined);
      setSeenIds(new Set());
      setShowHint(false);
      setShowAlgorithm(false);
      return;
    }
    // Avoid immediately repeating the same card when there's a choice.
    const candidates = fromPool.length > 1 ? fromPool.filter((c) => c.caseId !== current?.caseId) : fromPool;
    const remaining = candidates.filter((c) => !seenIds.has(c.caseId));
    const nextCase = pickRandom(remaining.length > 0 ? remaining : candidates);
    setCurrent(nextCase);
    setSeenIds((prev) => (remaining.length > 0 ? new Set(prev).add(nextCase.caseId) : new Set([nextCase.caseId])));
    setShowHint(false);
    setShowAlgorithm(false);
  }

  function next() {
    advance(pool);
  }

  function grade(g: ReviewGrade) {
    if (!current) return;
    const caseId = current.caseId;
    submitReview(caseId, g).then((state) => {
      setReviews((prev) => new Map(prev).set(caseId, state));
    });
    // Advance against a locally-updated pool so a card graded >= 'hard' in
    // 'due' mode leaves the pool immediately instead of after the response.
    if (mode === 'due' && g !== 'again') {
      advance(pool.filter((c) => c.caseId !== caseId));
    } else {
      advance(pool);
    }
  }

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.code === 'Space') {
        e.preventDefault(); // keep the page from scrolling
        if (!showHint && !showAlgorithm) setShowHint(true);
        else if (!showAlgorithm) setShowAlgorithm(true);
      } else if (!showAlgorithm) {
        return;
      } else if (user) {
        if (e.key === '1') grade('again');
        else if (e.key === '2') grade('hard');
        else if (e.key === '3' || e.key === 'Enter') grade('good');
      } else if (e.key === 'Enter') {
        next();
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
    // Handlers read current state at call time; re-binding on these deps keeps
    // the closures fresh without an extra useCallback dance.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [showHint, showAlgorithm, user, pool, seenIds, current, mode]);

  const recommended = current?.algs.find((a) => a.isRecommended) ?? current?.algs[0];

  const modeChip = (value: TrainerMode, label: string) => (
    <button
      key={value}
      type="button"
      onClick={() => switchMode(value)}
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
      <div className="flex w-full max-w-md items-center justify-between text-sm">
        <Link to={`/${locale}/3x3/${methodSlug}/${stageSlug}`} className="text-muted hover:text-text">
          {t('trainer.back')}
        </Link>
        {pool.length > 0 && (
          <span className="text-muted">{t('trainer.progress', { seen: seenIds.size, total: pool.length })}</span>
        )}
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

      {current && (
        <div className="flex flex-col items-center gap-5 rounded-2xl border border-border bg-surface p-6">
          <CubePlayer
            alg={recommended!.notation}
            setupAlg={current.setupAlg}
            setupAnchor={current.setupAnchor}
            stickering={current.stickering}
            visualization={current.visualization}
            size={240}
            controls={showAlgorithm}
          />

          <div className="min-h-[3.5rem] max-w-sm text-center text-sm text-muted">
            {(showHint || showAlgorithm) && <p>{current.recognition}</p>}
          </div>

          {showAlgorithm && (
            <div className="text-center">
              <p className="font-heading text-lg font-semibold">{current.name}</p>
              <p className="alg-notation mt-1 text-sm text-muted">{recommended!.notation}</p>
            </div>
          )}

          <div className="flex flex-wrap justify-center gap-3">
            {!showHint && !showAlgorithm && (
              <button
                type="button"
                onClick={() => setShowHint(true)}
                className="rounded-full border border-border px-4 py-2 text-sm font-medium hover:bg-bg"
              >
                {t('trainer.showHint')}
              </button>
            )}
            {!showAlgorithm && (
              <button
                type="button"
                onClick={() => setShowAlgorithm(true)}
                className="rounded-full border border-border px-4 py-2 text-sm font-medium hover:bg-bg"
              >
                {t('trainer.showAlgorithm')}
              </button>
            )}
            {showAlgorithm && !user && (
              <button
                type="button"
                onClick={next}
                className="rounded-full px-4 py-2 text-sm font-semibold transition-opacity hover:opacity-90"
                style={{ background: 'var(--accent)', color: 'var(--accent-contrast)' }}
              >
                {t('trainer.next')}
              </button>
            )}
            {showAlgorithm && user && (
              <>
                <button
                  type="button"
                  onClick={() => grade('again')}
                  className="rounded-full border px-4 py-2 text-sm font-medium hover:bg-bg"
                  style={{ borderColor: 'var(--danger)', color: 'var(--danger)' }}
                >
                  {t('trainer.gradeAgain')}
                </button>
                <button
                  type="button"
                  onClick={() => grade('hard')}
                  className="rounded-full border border-border px-4 py-2 text-sm font-medium hover:bg-bg"
                >
                  {t('trainer.gradeHard')}
                </button>
                <button
                  type="button"
                  onClick={() => grade('good')}
                  className="rounded-full px-4 py-2 text-sm font-semibold transition-opacity hover:opacity-90"
                  style={{ background: 'var(--accent)', color: 'var(--accent-contrast)' }}
                >
                  {t('trainer.gradeGood')}
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {pool.length > 0 && seenIds.size === pool.length && mode !== 'due' && (
        <p className="text-sm text-muted">{t('trainer.allSeen')}</p>
      )}

      <p className="hidden text-xs text-muted sm:block">
        {user ? t('trainer.shortcutsHintSrs') : t('trainer.shortcutsHint')}
      </p>
    </section>
  );
}
