import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useParams } from 'react-router-dom';
import type { Locale } from '@cubic/shared';
import { getMethod, getMethodStages, type LocalizedMethod, type LocalizedStage } from '@/lib/api';
import { useSeo } from '@/lib/useSeo';
import { NotFoundPage } from '@/pages/NotFoundPage';

export function MethodOverviewPage() {
  const { t } = useTranslation();
  const { locale = 'uk', methodSlug = '' } = useParams<{ locale: Locale; methodSlug: string }>();
  const [method, setMethod] = useState<LocalizedMethod>();
  const [stages, setStages] = useState<LocalizedStage[]>();
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    setMethod(undefined);
    setStages(undefined);
    setNotFound(false);
    getMethod(methodSlug, locale).catch(() => setNotFound(true)).then((m) => m && setMethod(m));
    getMethodStages(methodSlug, locale).then(setStages);
  }, [locale, methodSlug]);

  useSeo(method ? `${method.name} — ${t('site.title')}` : t('site.title'), method?.summary);

  if (notFound) {
    return <NotFoundPage />;
  }

  return (
    <section className="py-8">
      <h1 className="font-heading text-3xl font-semibold">{method?.name}</h1>
      {method?.summary && <p className="mt-2 max-w-2xl text-muted">{method.summary}</p>}

      <h2 className="mt-8 font-heading text-xl font-semibold">{t('method.stagesHeading')}</h2>

      <ol className="mt-4 flex flex-col gap-3">
        {stages?.map((stage) => (
          <li key={stage.slug}>
            <Link
              to={`/${locale}/3x3/${methodSlug}/${stage.slug}`}
              className="flex items-center gap-4 rounded-xl border border-border bg-surface p-4 transition-colors hover:bg-bg"
            >
              <span
                className="grid h-9 w-9 shrink-0 place-items-center rounded-full font-heading text-sm font-semibold"
                style={{ background: 'var(--accent)', color: 'var(--accent-contrast)' }}
              >
                {stage.order}
              </span>
              <span className="font-medium">{stage.title}</span>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}
