import type { LocalizedString } from './locale.js';

export type Stickering = 'OLL' | 'PLL' | 'F2L' | 'Cross' | 'full';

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
