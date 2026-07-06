import type { Locale, ProgressStatsDTO, ReviewGrade, ReviewStateDTO, UserDTO } from '@cubic/shared';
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

export class ApiError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    credentials: 'include',
    ...options,
    headers: { 'Content-Type': 'application/json', ...options?.headers },
  });

  if (!res.ok) {
    const body = await res.json().catch(() => null);
    const message = typeof body?.error === 'string' ? body.error : `Request failed (${res.status})`;
    throw new ApiError(res.status, message);
  }

  if (res.status === 204) return undefined as T;
  return res.json();
}

function getJson<T>(path: string): Promise<T> {
  return request<T>(path);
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
  /** Fetch exactly these caseIds (e.g. the globally-due review pool). */
  ids?: string[];
  lang: Locale;
  limit?: number;
}) {
  const query = new URLSearchParams({ lang: params.lang });
  if (params.method) query.set('method', params.method);
  if (params.stage) query.set('stage', params.stage);
  if (params.group) query.set('group', params.group);
  if (params.ids && params.ids.length > 0) query.set('ids', params.ids.join(','));
  if (params.limit) query.set('limit', String(params.limit));
  return getJson<CasesResponse>(`/cases?${query.toString()}`);
}

export function register(email: string, password: string) {
  return request<UserDTO>('/auth/register', { method: 'POST', body: JSON.stringify({ email, password }) });
}

export function login(email: string, password: string) {
  return request<UserDTO>('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) });
}

export function logout() {
  return request<void>('/auth/logout', { method: 'POST' });
}

export function getMe() {
  return request<UserDTO>('/auth/me');
}

export function getProgress() {
  return request<{ caseIds: string[] }>('/progress');
}

export function setCaseLearned(caseId: string, learned: boolean) {
  return request<void>(`/progress/${caseId}`, { method: 'PUT', body: JSON.stringify({ learned }) });
}

export function getProgressStats() {
  return request<ProgressStatsDTO>('/progress/stats');
}

export function getReviews() {
  return request<{ reviews: ReviewStateDTO[] }>('/progress/reviews');
}

export function submitReview(caseId: string, grade: ReviewGrade) {
  return request<ReviewStateDTO>(`/progress/${caseId}/review`, {
    method: 'POST',
    body: JSON.stringify({ grade }),
  });
}
