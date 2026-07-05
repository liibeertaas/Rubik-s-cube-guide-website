import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useLocation, useParams } from 'react-router-dom';
import { SUPPORTED_LOCALES, type Locale } from '@cubic/shared';
import { useAuth } from '@/lib/auth';
import { useTheme } from '@/lib/theme';

function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z" />
    </svg>
  );
}

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
      {open ? (
        <path d="M6 6l12 12M18 6L6 18" />
      ) : (
        <path d="M4 7h16M4 12h16M4 17h16" />
      )}
    </svg>
  );
}

export function Header() {
  const { t } = useTranslation();
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  const { locale = 'uk' } = useParams<{ locale: Locale }>();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const pathWithoutLocale = location.pathname.replace(/^\/[a-z]{2}/, '') || '/';

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const navLinks = (
    <>
      <Link to={`/${locale}/3x3/lbl`} className="hover:text-text">
        {t('nav.lbl')}
      </Link>
      <Link to={`/${locale}/3x3/cfop`} className="hover:text-text">
        {t('nav.cfop')}
      </Link>
    </>
  );

  const authLinks = user ? (
    <>
      <Link to={`/${locale}/progress`} className="hover:text-text">
        {t('auth.progressLink')}
      </Link>
      <button
        type="button"
        onClick={() => {
          // Logging out doesn't navigate, so the pathname-based auto-close
          // never fires — close the mobile menu explicitly.
          setMenuOpen(false);
          logout();
        }}
        className="text-left hover:text-text"
      >
        {t('auth.logoutCta')}
      </button>
    </>
  ) : (
    <>
      <Link to={`/${locale}/login`} className="hover:text-text">
        {t('auth.loginCta')}
      </Link>
      <Link to={`/${locale}/register`} className="hover:text-text">
        {t('auth.registerCta')}
      </Link>
    </>
  );

  return (
    <header className="border-b border-border bg-surface">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link to={`/${locale}`} className="flex items-center gap-2">
          <span
            aria-hidden
            className="grid h-7 w-7 grid-cols-2 grid-rows-2 gap-0.5 rounded-md p-0.5"
            style={{ background: 'var(--border)' }}
          >
            <span className="rounded-[2px]" style={{ background: 'var(--cube-orange)' }} />
            <span className="rounded-[2px]" style={{ background: 'var(--cube-blue)' }} />
            <span className="rounded-[2px]" style={{ background: 'var(--cube-yellow)' }} />
            <span className="rounded-[2px]" style={{ background: 'var(--cube-green)' }} />
          </span>
          <span className="font-heading text-lg font-semibold tracking-tight">{t('site.title')}</span>
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium text-muted sm:flex">
          {navLinks}
          <span className="h-4 w-px" style={{ background: 'var(--border)' }} aria-hidden />
          {authLinks}
        </nav>

        <div className="flex items-center gap-2">
          <div className="flex overflow-hidden rounded-full border border-border text-xs font-medium">
            {SUPPORTED_LOCALES.map((code) => (
              <Link
                key={code}
                to={`/${code}${pathWithoutLocale}`}
                aria-current={code === locale ? 'true' : undefined}
                className="px-2.5 py-1 transition-colors"
                style={
                  code === locale
                    ? { background: 'var(--accent)', color: 'var(--accent-contrast)' }
                    : { color: 'var(--muted)' }
                }
              >
                {code.toUpperCase()}
              </Link>
            ))}
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'light' ? t('theme.toggleToDark') : t('theme.toggleToLight')}
            className="grid h-8 w-8 place-items-center rounded-full border border-border text-text transition-colors hover:bg-bg"
          >
            {theme === 'light' ? <MoonIcon /> : <SunIcon />}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={t('nav.menu')}
            aria-expanded={menuOpen}
            className="grid h-8 w-8 place-items-center rounded-full border border-border text-text transition-colors hover:bg-bg sm:hidden"
          >
            <MenuIcon open={menuOpen} />
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="flex flex-col gap-1 border-t border-border px-4 py-3 text-sm font-medium text-muted sm:hidden">
          {navLinks}
          <span className="my-1 h-px w-full" style={{ background: 'var(--border)' }} aria-hidden />
          {authLinks}
        </nav>
      )}
    </header>
  );
}
