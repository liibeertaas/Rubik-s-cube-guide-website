import { useTranslation } from 'react-i18next';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { AuthForm } from '@/components/auth/AuthForm';
import { useSeo } from '@/lib/useSeo';

export function RegisterPage() {
  const { t } = useTranslation();
  const { locale = 'uk' } = useParams();
  const navigate = useNavigate();

  useSeo(`${t('auth.registerCta')} — ${t('site.title')}`);

  return (
    <section className="flex flex-col items-start gap-6 py-8">
      <h1 className="font-heading text-3xl font-semibold">{t('auth.registerCta')}</h1>
      <AuthForm mode="register" onSuccess={() => navigate(`/${locale}`)} />
      <p className="text-sm text-muted">
        {t('auth.haveAccount')}{' '}
        <Link to={`/${locale}/login`} className="font-medium hover:text-text" style={{ color: 'var(--accent)' }}>
          {t('auth.loginCta')}
        </Link>
      </p>
    </section>
  );
}
