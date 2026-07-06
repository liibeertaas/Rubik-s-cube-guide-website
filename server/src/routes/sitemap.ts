import { Router } from 'express';
import { SUPPORTED_LOCALES } from '@cubic/shared';
import { env } from '../config/env.js';
import { MethodModel } from '../models/Method.js';
import { StageModel } from '../models/Stage.js';

export const sitemapRouter = Router();

function escapeXml(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

sitemapRouter.get('/sitemap.xml', async (req, res) => {
  const siteUrl = `${req.protocol}://${req.get('host')}`;

  const [methods, stages] = await Promise.all([
    MethodModel.find().lean(),
    StageModel.find().lean(),
  ]);

  const paths = new Set<string>(['']);
  for (const method of methods) {
    paths.add(`/3x3/${method.slug}`);
  }
  for (const stage of stages) {
    paths.add(`/3x3/${stage.methodSlug}/${stage.slug}`);
  }

  const urls: string[] = [];
  for (const path of paths) {
    for (const locale of SUPPORTED_LOCALES) {
      const loc = escapeXml(`${siteUrl}/${locale}${path}`);
      const alternates = SUPPORTED_LOCALES.map(
        (altLocale) => `<xhtml:link rel="alternate" hreflang="${altLocale}" href="${escapeXml(`${siteUrl}/${altLocale}${path}`)}" />`,
      ).join('');
      urls.push(`<url><loc>${loc}</loc>${alternates}</url>`);
    }
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>`;

  res.type('application/xml').send(xml);
});

sitemapRouter.get('/robots.txt', (req, res) => {
  if (!env.sitePublic) {
    // Unlisted deployment: ask crawlers to stay away entirely.
    res.type('text/plain').send('User-agent: *\nDisallow: /\n');
    return;
  }
  // The Sitemap directive must be an absolute URL per the robots.txt spec.
  const siteUrl = `${req.protocol}://${req.get('host')}`;
  res.type('text/plain').send(`User-agent: *\nAllow: /\nSitemap: ${siteUrl}/sitemap.xml\n`);
});
