import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import type { ReviewGrade, ReviewStateDTO } from '@cubic/shared';
import { CubePlayer } from '@/components/cube/CubePlayer';
import { submitReview, type LocalizedAlgCase } from '@/lib/api';

export interface TrainerSessionProps {
  /** Cases to draw from. Recomputed by the parent as reviews change. */
  pool: LocalizedAlgCase[];
  /** Signed-in: grading buttons + 1/2/3 keys drive SM-2; otherwise a plain "next". */
  canGrade: boolean;
  /** Due-pool semantics: grading >= 'hard' removes the card from this session immediately. */
  dueMode?: boolean;
  /** Show which method/stage the case belongs to (useful when the pool spans stages). */
  showOrigin?: boolean;
  onReviewChange?: (state: ReviewStateDTO) => void;
}

function pickRandom<T>(items: T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

export function TrainerSession({ pool, canGrade, dueMode = false, showOrigin = false, onReviewChange }: TrainerSessionProps) {
  const { t } = useTranslation();
  const [current, setCurrent] = useState<LocalizedAlgCase>();
  const [seenIds, setSeenIds] = useState<Set<string>>(new Set());
  const [showHint, setShowHint] = useState(false);
  const [showAlgorithm, setShowAlgorithm] = useState(false);

  useEffect(() => {
    if (pool.length > 0 && !current) {
      const first = pickRandom(pool);
      setCurrent(first);
      setSeenIds(new Set([first.caseId]));
    }
  }, [pool, current]);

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
    submitReview(caseId, g).then((state) => onReviewChange?.(state));
    // Advance against a locally-updated pool so a card graded >= 'hard' in a
    // due-pool leaves the session immediately instead of after the response.
    if (dueMode && g !== 'again') {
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
      } else if (canGrade) {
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
  }, [showHint, showAlgorithm, canGrade, pool, seenIds, current, dueMode]);

  if (pool.length === 0) return null;

  const recommended = current?.algs.find((a) => a.isRecommended) ?? current?.algs[0];

  return (
    <>
      <p className="text-sm text-muted">{t('trainer.progress', { seen: seenIds.size, total: pool.length })}</p>

      {current && (
        <div className="flex flex-col items-center gap-5 rounded-2xl border border-border bg-surface p-6">
          {showOrigin && (
            <p className="alg-notation text-xs text-muted">
              {current.methodSlug} / {current.stageSlug}
            </p>
          )}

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
            {showAlgorithm && !canGrade && (
              <button
                type="button"
                onClick={next}
                className="rounded-full px-4 py-2 text-sm font-semibold transition-opacity hover:opacity-90"
                style={{ background: 'var(--accent)', color: 'var(--accent-contrast)' }}
              >
                {t('trainer.next')}
              </button>
            )}
            {showAlgorithm && canGrade && (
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

      {seenIds.size === pool.length && !dueMode && <p className="text-sm text-muted">{t('trainer.allSeen')}</p>}

      <p className="hidden text-xs text-muted sm:block">
        {canGrade ? t('trainer.shortcutsHintSrs') : t('trainer.shortcutsHint')}
      </p>
    </>
  );
}
