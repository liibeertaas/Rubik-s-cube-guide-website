import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useParams } from 'react-router-dom';
import type { Locale } from '@cubic/shared';
import { getMethodStages, type LocalizedStage } from '@/lib/api';

export function LblOverviewPage() {
  const { t } = useTranslation();
  const { locale = 'uk' } = useParams<{ locale: Locale }>();
  const [stages, setStages] = useState<LocalizedStage[]>();

  useEffect(() => {
    getMethodStages('lbl', locale).then(setStages);
  }, [locale]);

  return (
    <section className="py-8">
      <h1 className="font-heading text-3xl font-semibold">{t('nav.lbl')}</h1>
      <h2 className="mt-8 font-heading text-xl font-semibold">{t('method.stagesHeading')}</h2>

      <ol className="mt-4 flex flex-col gap-3">
        {stages?.map((stage) => (
          <li key={stage.slug}>
            <Link
              to={`/${locale}/3x3/lbl/${stage.slug}`}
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
