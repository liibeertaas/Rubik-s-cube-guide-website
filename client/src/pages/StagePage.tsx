import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import ReactMarkdown from 'react-markdown';
import { Link, useParams } from 'react-router-dom';
import type { Locale } from '@cubic/shared';
import { CaseCard } from '@/components/cube/CaseCard';
import { CaseFilters, filterCasesByTags, getFilterableTags } from '@/components/cube/CaseFilters';
import {
  getCases,
  getMethodStages,
  getProgress,
  getStage,
  setCaseLearned,
  type LocalizedAlgCase,
  type LocalizedStage,
} from '@/lib/api';
import { useAuth } from '@/lib/auth';
import { excerptFromMarkdown, useSeo } from '@/lib/useSeo';
import { NotFoundPage } from '@/pages/NotFoundPage';

export function StagePage() {
  const { t } = useTranslation();
  const {
    locale = 'uk',
    methodSlug = '',
    stageSlug = '',
  } = useParams<{ locale: Locale; methodSlug: string; stageSlug: string }>();

  const [stage, setStage] = useState<LocalizedStage>();
  const [allStages, setAllStages] = useState<LocalizedStage[]>();
  const [cases, setCases] = useState<LocalizedAlgCase[]>();
  const [notFound, setNotFound] = useState(false);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const { user } = useAuth();
  const [learnedIds, setLearnedIds] = useState<Set<string>>(new Set());

  useEffect(() => {
    setStage(undefined);
    setCases(undefined);
    setNotFound(false);
    setSelectedTags([]);
    getStage(methodSlug, stageSlug, locale)
      .catch(() => setNotFound(true))
      .then((s) => s && setStage(s));
    getCases({ method: methodSlug, stage: stageSlug, lang: locale, limit: 100 }).then((res) => setCases(res.data));
  }, [locale, methodSlug, stageSlug]);

  useEffect(() => {
    if (user) getProgress().then((res) => setLearnedIds(new Set(res.caseIds)));
    else setLearnedIds(new Set());
  }, [user, methodSlug, stageSlug]);

  function toggleLearned(caseId: string) {
    const next = !learnedIds.has(caseId);
    setLearnedIds((prev) => {
      const updated = new Set(prev);
      if (next) updated.add(caseId);
      else updated.delete(caseId);
      return updated;
    });
    setCaseLearned(caseId, next).catch(() => {
      // Revert on failure so the UI doesn't lie about saved state.
      setLearnedIds((prev) => {
        const reverted = new Set(prev);
        if (next) reverted.delete(caseId);
        else reverted.add(caseId);
        return reverted;
      });
    });
  }

  useEffect(() => {
    getMethodStages(methodSlug, locale).then(setAllStages);
  }, [locale, methodSlug]);

  const filterableTags = useMemo(() => getFilterableTags(cases ?? []), [cases]);
  const filteredCases = useMemo(() => filterCasesByTags(cases ?? [], selectedTags), [cases, selectedTags]);

  useSeo(
    stage ? `${stage.title} — ${t('site.title')}` : t('site.title'),
    stage ? excerptFromMarkdown(stage.theory) : undefined,
  );

  if (notFound) {
    return <NotFoundPage />;
  }

  if (!stage) {
    return <p className="py-8 text-muted">{t('stage.loading')}</p>;
  }

  const index = allStages?.findIndex((s) => s.slug === stageSlug) ?? -1;
  const prevStage = index > 0 ? allStages?.[index - 1] : undefined;
  const nextStage = index >= 0 && allStages && index < allStages.length - 1 ? allStages[index + 1] : undefined;

  return (
    <section className="py-8">
      <Link to={`/${locale}/3x3/${methodSlug}`} className="text-sm text-muted hover:text-text">
        ← {t('stage.back')}
      </Link>

      <h1 className="mt-3 font-heading text-3xl font-semibold">
        {t('method.step', { order: stage.order })}: {stage.title}
      </h1>

      <div className="prose-cubic mt-6 max-w-2xl">
        <ReactMarkdown>{stage.theory}</ReactMarkdown>
      </div>

      <div
        className="mt-6 max-w-2xl rounded-lg border border-border p-4 text-sm"
        style={{ background: 'var(--surface-raised)' }}
      >
        <span className="font-semibold">{t('stage.tips')}: </span>
        {stage.tips}
      </div>

      <div className="mt-10 flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-heading text-xl font-semibold">{t('stage.practice')}</h2>
        {cases && cases.length > 0 && (
          <Link
            to={`/${locale}/3x3/${methodSlug}/${stageSlug}/trainer`}
            className="rounded-full px-4 py-1.5 text-sm font-semibold transition-opacity hover:opacity-90"
            style={{ background: 'var(--accent)', color: 'var(--accent-contrast)' }}
          >
            {t('stage.trainerCta')}
          </Link>
        )}
      </div>

      {cases && cases.length === 0 && <p className="mt-3 text-muted">{t('stage.noCases')}</p>}

      {cases && cases.length > 0 && (
        <>
          {filterableTags.length > 0 && (
            <div className="mt-4">
              <CaseFilters tags={filterableTags} selected={selectedTags} onChange={setSelectedTags} />
            </div>
          )}
          <p className="mt-3 text-sm text-muted">{t('stage.caseCount', { count: filteredCases.length })}</p>
          <div className="mt-2 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredCases.map((c) => (
              <CaseCard
                key={c.caseId}
                algCase={c}
                learned={user ? learnedIds.has(c.caseId) : undefined}
                onToggleLearned={user ? () => toggleLearned(c.caseId) : undefined}
              />
            ))}
          </div>
        </>
      )}

      <div className="mt-10 flex items-center justify-between border-t border-border pt-6 text-sm">
        {prevStage ? (
          <Link to={`/${locale}/3x3/${methodSlug}/${prevStage.slug}`} className="text-muted hover:text-text">
            ← {t('stage.prev')}: {prevStage.title}
          </Link>
        ) : (
          <span />
        )}
        {nextStage && (
          <Link to={`/${locale}/3x3/${methodSlug}/${nextStage.slug}`} className="text-right text-muted hover:text-text">
            {t('stage.next')}: {nextStage.title} →
          </Link>
        )}
      </div>
    </section>
  );
}
