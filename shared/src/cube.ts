import type { LocalizedString } from './locale.js';

/**
 * `F2L` shows all four F2L slots at full brightness (only the last layer is
 * hidden) — right for an "overview" shot of the first two layers, but wrong
 * for a single-pair case: inverting a pair's algorithm from a solved cube
 * disturbs other slots too, and `F2L` would show that as visible errors.
 * `LS` ("last slot") dims the rest of F2L and highlights only the
 * front-right slot, which is what individual F2L case cards should use.
 */
export type Stickering = 'OLL' | 'PLL' | 'F2L' | 'LS' | 'Cross' | 'full';

export type Visualization = '3D' | '2D-LL';

export type SetupAnchor = 'start' | 'end';

export interface AlgVariant {
  notation: string;
  comment?: LocalizedString;
  isRecommended: boolean;
}

export interface MethodDTO {
  slug: string;
  name: LocalizedString;
  summary: LocalizedString;
  order: number;
  prerequisiteSlug?: string;
}

export interface StageDTO {
  methodSlug: string;
  slug: string;
  title: LocalizedString;
  order: number;
  theory: LocalizedString;
  tips: LocalizedString;
}

export interface AlgCaseDTO {
  methodSlug: string;
  stageSlug: string;
  group: string;
  caseId: string;
  name: LocalizedString;
  order: number;
  algs: AlgVariant[];
  setupAlg: string;
  setupAnchor: SetupAnchor;
  stickering: Stickering;
  visualization: Visualization;
  imageFallbackUrl?: string;
  recognition: LocalizedString;
  difficulty: number;
  tags: string[];
}
