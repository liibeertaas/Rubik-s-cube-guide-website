import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import ReactMarkdown from 'react-markdown';
import { Link, useParams } from 'react-router-dom';
import type { Locale } from '@cubic/shared';
import { CaseCard } from '@/components/cube/CaseCard';
import { getCases, getMethodStages, getStage, type LocalizedAlgCase, type LocalizedStage } from '@/lib/api';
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

  useEffect(() => {
    setStage(undefined);
    setCases(undefined);
    setNotFound(false);
    getStage(methodSlug, stageSlug, locale)
      .catch(() => setNotFound(true))
      .then((s) => s && setStage(s));
    getCases({ method: methodSlug, stage: stageSlug, lang: locale, limit: 50 }).then((res) => setCases(res.data));
  }, [locale, methodSlug, stageSlug]);

  useEffect(() => {
    getMethodStages(methodSlug, locale).then(setAllStages);
  }, [locale, methodSlug]);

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

      <h2 className="mt-10 font-heading text-xl font-semibold">{t('stage.practice')}</h2>

      {cases && cases.length === 0 && <p className="mt-3 text-muted">{t('stage.noCases')}</p>}

      {cases && cases.length > 0 && (
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {cases.map((c) => (
            <CaseCard key={c.caseId} algCase={c} />
          ))}
        </div>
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
