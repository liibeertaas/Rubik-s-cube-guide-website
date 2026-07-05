import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useParams } from 'react-router-dom';
import type { Locale } from '@cubic/shared';
import { CubePlayer } from '@/components/cube/CubePlayer';
import { getCases, getStage, type LocalizedAlgCase, type LocalizedStage } from '@/lib/api';
import { useSeo } from '@/lib/useSeo';

function pickRandom<T>(items: T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

export function TrainerPage() {
  const { t } = useTranslation();
  const {
    locale = 'uk',
    methodSlug = '',
    stageSlug = '',
  } = useParams<{ locale: Locale; methodSlug: string; stageSlug: string }>();

  const [stage, setStage] = useState<LocalizedStage>();
  const [cases, setCases] = useState<LocalizedAlgCase[]>();
  const [current, setCurrent] = useState<LocalizedAlgCase>();
  const [seenIds, setSeenIds] = useState<Set<string>>(new Set());
  const [showHint, setShowHint] = useState(false);
  const [showAlgorithm, setShowAlgorithm] = useState(false);

  useEffect(() => {
    setCases(undefined);
    setCurrent(undefined);
    setSeenIds(new Set());
    getStage(methodSlug, stageSlug, locale).then(setStage);
    getCases({ method: methodSlug, stage: stageSlug, lang: locale, limit: 100 }).then((res) => setCases(res.data));
  }, [locale, methodSlug, stageSlug]);

  useEffect(() => {
    if (cases && cases.length > 0 && !current) {
      const first = pickRandom(cases);
      setCurrent(first);
      setSeenIds(new Set([first.caseId]));
    }
  }, [cases, current]);

  useSeo(`${t('trainer.title')}${stage ? `: ${stage.title}` : ''} — ${t('site.title')}`);

  function next() {
    if (!cases || cases.length === 0) return;
    const remaining = cases.filter((c) => !seenIds.has(c.caseId));
    const pool = remaining.length > 0 ? remaining : cases;
    const nextCase = pickRandom(pool);
    const nextSeen = remaining.length > 0 ? new Set(seenIds).add(nextCase.caseId) : new Set([nextCase.caseId]);
    setCurrent(nextCase);
    setSeenIds(nextSeen);
    setShowHint(false);
    setShowAlgorithm(false);
  }

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.code === 'Space') {
        e.preventDefault(); // keep the page from scrolling
        if (!showHint && !showAlgorithm) setShowHint(true);
        else if (!showAlgorithm) setShowAlgorithm(true);
      } else if (e.key === 'Enter' && showAlgorithm) {
        next();
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
    // `next` reads all the state it needs at call time; re-binding on these
    // two flags keeps the closure fresh without an extra useCallback dance.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [showHint, showAlgorithm, cases, seenIds]);

  const recommended = current?.algs.find((a) => a.isRecommended) ?? current?.algs[0];

  return (
    <section className="flex flex-col items-center gap-6 py-8">
      <div className="flex w-full max-w-md items-center justify-between text-sm">
        <Link to={`/${locale}/3x3/${methodSlug}/${stageSlug}`} className="text-muted hover:text-text">
          {t('trainer.back')}
        </Link>
        {cases && cases.length > 0 && (
          <span className="text-muted">{t('trainer.progress', { seen: seenIds.size, total: cases.length })}</span>
        )}
      </div>

      <h1 className="font-heading text-2xl font-semibold">
        {t('trainer.title')}
        {stage ? `: ${stage.title}` : ''}
      </h1>

      {cases && cases.length === 0 && <p className="text-muted">{t('trainer.noCases')}</p>}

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

          <div className="flex gap-3">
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
            {showAlgorithm && (
              <button
                type="button"
                onClick={next}
                className="rounded-full px-4 py-2 text-sm font-semibold transition-opacity hover:opacity-90"
                style={{ background: 'var(--accent)', color: 'var(--accent-contrast)' }}
              >
                {t('trainer.next')}
              </button>
            )}
          </div>
        </div>
      )}

      {cases && seenIds.size === cases.length && cases.length > 0 && (
        <p className="text-sm text-muted">{t('trainer.allSeen')}</p>
      )}

      <p className="hidden text-xs text-muted sm:block">{t('trainer.shortcutsHint')}</p>
    </section>
  );
}
