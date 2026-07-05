import { useEffect } from 'react';
import { useLocation, useParams } from 'react-router-dom';
import { SUPPORTED_LOCALES } from '@cubic/shared';

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let tag = document.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.content = content;
}

function upsertLink(hreflang: string, href: string) {
  let link = document.querySelector(`link[rel="alternate"][hreflang="${hreflang}"]`) as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement('link');
    link.rel = 'alternate';
    link.hreflang = hreflang;
    document.head.appendChild(link);
  }
  link.href = href;
}

/** First plain-text sentence or so of a markdown string, for a meta description. */
export function excerptFromMarkdown(markdown: string, maxLength = 160): string {
  const plain = markdown
    .replace(/^#+\s*/gm, '')
    .replace(/[*_`]/g, '')
    .replace(/\n+/g, ' ')
    .trim();
  return plain.length > maxLength ? `${plain.slice(0, maxLength - 1)}…` : plain;
}

export function useSeo(title: string, description?: string) {
  const location = useLocation();
  const { locale } = useParams<{ locale: string }>();

  useEffect(() => {
    document.title = title;

    if (description) {
      upsertMeta('name', 'description', description);
      upsertMeta('property', 'og:description', description);
    }
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:type', 'website');
    upsertMeta('property', 'og:locale', locale === 'en' ? 'en_US' : 'uk_UA');

    const pathWithoutLocale = location.pathname.replace(/^\/[a-z]{2}/, '') || '/';
    for (const code of SUPPORTED_LOCALES) {
      upsertLink(code, `${window.location.origin}/${code}${pathWithoutLocale}`);
    }
    upsertLink('x-default', `${window.location.origin}/uk${pathWithoutLocale}`);
  }, [title, description, location.pathname, locale]);
}
