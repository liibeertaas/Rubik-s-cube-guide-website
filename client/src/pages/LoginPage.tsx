import { useTranslation } from 'react-i18next';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { AuthForm } from '@/components/auth/AuthForm';
import { useSeo } from '@/lib/useSeo';

export function LoginPage() {
  const { t } = useTranslation();
  const { locale = 'uk' } = useParams();
  const navigate = useNavigate();

  useSeo(`${t('auth.loginCta')} — ${t('site.title')}`);

  return (
    <section className="flex flex-col items-start gap-6 py-8">
      <h1 className="font-heading text-3xl font-semibold">{t('auth.loginCta')}</h1>
      <AuthForm mode="login" onSuccess={() => navigate(`/${locale}`)} />
      <p className="text-sm text-muted">
        {t('auth.noAccount')}{' '}
        <Link to={`/${locale}/register`} className="font-medium hover:text-text" style={{ color: 'var(--accent)' }}>
          {t('auth.registerCta')}
        </Link>
      </p>
    </section>
  );
}
