import { useTranslation } from 'react-i18next';
import { Link, useParams } from 'react-router-dom';
import { useSeo } from '@/lib/useSeo';

export function HomePage() {
  const { t } = useTranslation();
  const { locale = 'uk' } = useParams();

  useSeo(`${t('site.title')} — ${t('home.heading')}`, t('home.subheading'));

  return (
    <section className="flex flex-col items-start gap-6 py-8 sm:py-16">
      <h1 className="max-w-2xl font-heading text-4xl font-semibold leading-tight sm:text-5xl">
        {t('home.heading')}
      </h1>
      <p className="max-w-xl text-lg text-muted">{t('home.subheading')}</p>
      <Link
        to={`/${locale}/3x3/lbl`}
        className="rounded-full px-5 py-2.5 text-sm font-semibold transition-opacity hover:opacity-90"
        style={{ background: 'var(--accent)', color: 'var(--accent-contrast)' }}
      >
        {t('home.cta')}
      </Link>
    </section>
  );
}
