import type { Locale } from '@cubic/shared';
import type { CubeSetupAnchor, CubeStickering, CubeVisualization } from '@/components/cube/CubePlayer';

// Same-origin '/api' works when the client is served behind the same
// reverse proxy as the API (the dev server proxies it; see vite.config.ts).
// Set VITE_API_BASE_URL at build time if the API lives on a different origin.
const API_BASE = import.meta.env.VITE_API_BASE_URL ?? '/api';

export interface LocalizedAlgVariant {
  notation: string;
  comment?: string;
  isRecommended: boolean;
}

export interface LocalizedAlgCase {
  methodSlug: string;
  stageSlug: string;
  group: string;
  caseId: string;
  name: string;
  order: number;
  algs: LocalizedAlgVariant[];
  setupAlg: string;
  setupAnchor: CubeSetupAnchor;
  stickering: CubeStickering;
  visualization: CubeVisualization;
  imageFallbackUrl?: string;
  recognition: string;
  difficulty: number;
  tags: string[];
}

export interface LocalizedStage {
  methodSlug: string;
  slug: string;
  title: string;
  order: number;
  theory: string;
  tips: string;
}

export interface LocalizedMethod {
  slug: string;
  name: string;
  summary: string;
  order: number;
  prerequisiteSlug?: string;
}

export interface CasesResponse {
  data: LocalizedAlgCase[];
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

async function getJson<T>(path: string): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`);
  if (!res.ok) {
    throw new Error(`API request failed (${res.status}): ${path}`);
  }
  return res.json();
}

export function getMethod(methodSlug: string, lang: Locale) {
  return getJson<LocalizedMethod>(`/methods/${methodSlug}?lang=${lang}`);
}

export function getMethodStages(methodSlug: string, lang: Locale) {
  return getJson<LocalizedStage[]>(`/methods/${methodSlug}/stages?lang=${lang}`);
}

export function getStage(methodSlug: string, stageSlug: string, lang: Locale) {
  return getJson<LocalizedStage>(`/stages/${methodSlug}/${stageSlug}?lang=${lang}`);
}

export function getCases(params: {
  method?: string;
  stage?: string;
  group?: string;
  lang: Locale;
  limit?: number;
}) {
  const query = new URLSearchParams({ lang: params.lang });
  if (params.method) query.set('method', params.method);
  if (params.stage) query.set('stage', params.stage);
  if (params.group) query.set('group', params.group);
  if (params.limit) query.set('limit', String(params.limit));
  return getJson<CasesResponse>(`/cases?${query.toString()}`);
}
