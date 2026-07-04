import type { LocalizedString } from '@cubic/shared';

export interface PllCaseSeed {
  caseId: string;
  name: LocalizedString;
  alg: string;
  recognition: LocalizedString;
  difficulty: number;
  tags: string[];
}

export const PLL_CASES: PllCaseSeed[] = [
  {
    caseId: 'PLL-Aa',
    name: { uk: 'Aa-перестановка', en: 'Aa permutation' },
    alg: "x R' U R' D2 R U' R' D2 R2 x'",
    recognition: {
      uk: 'Лише кути: три кути циклічно переставлені проти годинникової стрілки, усі ребра на місці.',
      en: 'Corners only: three corners cycle counter-clockwise, all edges stay solved.',
    },
    difficulty: 3,
    tags: ['corners-only'],
  },
  {
    caseId: 'PLL-Ab',
    name: { uk: 'Ab-перестановка', en: 'Ab permutation' },
    alg: "x R2 D2 R U R' D2 R U' R x'",
    recognition: {
      uk: 'Лише кути: три кути циклічно переставлені за годинниковою стрілкою, усі ребра на місці.',
      en: 'Corners only: three corners cycle clockwise, all edges stay solved.',
    },
    difficulty: 3,
    tags: ['corners-only'],
  },
  {
    caseId: 'PLL-E',
    name: { uk: 'E-перестановка', en: 'E permutation' },
    alg: "x' R U' R' D R U R' D' R U R' D R U' R' D' x",
    recognition: {
      uk: 'Лише кути: обидві діагональні пари кутів поміняні місцями, ребра на місці.',
      en: 'Corners only: both diagonal corner pairs are swapped, edges stay solved.',
    },
    difficulty: 4,
    tags: ['corners-only', 'diagonal-swap'],
  },
  {
    caseId: 'PLL-F',
    name: { uk: 'F-перестановка', en: 'F permutation' },
    alg: "R' U' F' R U R' U' R' F R2 U' R' U' R U R' U R",
    recognition: {
      uk: 'Сусідня пара кутів спереду поміняна місцями разом із сусідньою парою ребер.',
      en: 'An adjacent corner pair up front is swapped along with an adjacent edge pair.',
    },
    difficulty: 4,
    tags: ['adjacent-swap'],
  },
  {
    caseId: 'PLL-Ga',
    name: { uk: 'Ga-перестановка', en: 'Ga permutation' },
    alg: "R2 U R' U R' U' R U' R2 U' D R' U R D'",
    recognition: {
      uk: 'G-перестановка: 3-цикл кутів і 3-цикл ребер без сусідніх пар — не плутати з A/T/Y/N.',
      en: 'G permutation: a 3-cycle of corners and a 3-cycle of edges with no adjacent pair — distinct from A/T/Y/N.',
    },
    difficulty: 4,
    tags: ['g-perm'],
  },
  {
    caseId: 'PLL-Gb',
    name: { uk: 'Gb-перестановка', en: 'Gb permutation' },
    alg: "R' U' R U D' R2 U R' U R U' R U' R2 D",
    recognition: {
      uk: 'G-перестановка, дзеркальний варіант Ga.',
      en: 'G permutation, mirror variant of Ga.',
    },
    difficulty: 4,
    tags: ['g-perm'],
  },
  {
    caseId: 'PLL-Gc',
    name: { uk: 'Gc-перестановка', en: 'Gc permutation' },
    alg: "R2 U' R U' R U R' U R2 U D' R U' R' D",
    recognition: {
      uk: 'G-перестановка, варіант оберненого напрямку до Ga.',
      en: 'G permutation, reversed-direction variant of Ga.',
    },
    difficulty: 4,
    tags: ['g-perm'],
  },
  {
    caseId: 'PLL-Gd',
    name: { uk: 'Gd-перестановка', en: 'Gd permutation' },
    alg: "R U R' U' D R2 U' R U' R' U R' U R2 D'",
    recognition: {
      uk: 'G-перестановка, дзеркальний варіант Gc.',
      en: 'G permutation, mirror variant of Gc.',
    },
    difficulty: 4,
    tags: ['g-perm'],
  },
  {
    caseId: 'PLL-H',
    name: { uk: 'H-перестановка', en: 'H permutation' },
    alg: 'M2 U M2 U2 M2 U M2',
    recognition: {
      uk: 'Лише ребра: обидві протилежні пари ребер поміняні місцями, кути на місці.',
      en: 'Edges only: both opposite edge pairs are swapped, corners stay solved.',
    },
    difficulty: 2,
    tags: ['edges-only'],
  },
  {
    caseId: 'PLL-Ja',
    name: { uk: 'Ja-перестановка', en: 'Ja permutation' },
    alg: "R' U L' U2 R U' R' U2 R L",
    recognition: {
      uk: 'Сусідня пара кутів зліва поміняна місцями разом із сусіднім ребром.',
      en: 'An adjacent corner pair on the left swaps along with an adjacent edge.',
    },
    difficulty: 3,
    tags: ['adjacent-swap'],
  },
  {
    caseId: 'PLL-Jb',
    name: { uk: 'Jb-перестановка', en: 'Jb permutation' },
    alg: "R U R' F' R U R' U' R' F R2 U' R'",
    recognition: {
      uk: 'Сусідня пара кутів справа поміняна місцями разом із сусіднім ребром.',
      en: 'An adjacent corner pair on the right swaps along with an adjacent edge.',
    },
    difficulty: 3,
    tags: ['adjacent-swap'],
  },
  {
    caseId: 'PLL-Na',
    name: { uk: 'Na-перестановка', en: 'Na permutation' },
    alg: "R U R' U R U R' F' R U R' U' R' F R2 U' R' U2 R U' R'",
    recognition: {
      uk: 'Кути й ребра на протилежних сторонах поміняні місцями (подвійний своп).',
      en: 'Corners and edges on opposite sides are swapped (a double swap).',
    },
    difficulty: 5,
    tags: ['diagonal-swap'],
  },
  {
    caseId: 'PLL-Nb',
    name: { uk: 'Nb-перестановка', en: 'Nb permutation' },
    alg: "R' U R U' R' F' U' F R U R' F R' F' R U' R",
    recognition: {
      uk: 'Дзеркальний варіант Na — подвійний своп кутів і ребер на протилежних сторонах.',
      en: 'Mirror variant of Na — a double swap of corners and edges on opposite sides.',
    },
    difficulty: 5,
    tags: ['diagonal-swap'],
  },
  {
    caseId: 'PLL-Ra',
    name: { uk: 'Ra-перестановка', en: 'Ra permutation' },
    alg: "R U' R' U' R U R D R' U' R D' R' U2 R'",
    recognition: {
      uk: '3-цикл кутів разом із сусіднім ребром, R-варіант.',
      en: 'A 3-cycle of corners together with an adjacent edge, R-variant.',
    },
    difficulty: 4,
    tags: ['adjacent-swap'],
  },
  {
    caseId: 'PLL-Rb',
    name: { uk: 'Rb-перестановка', en: 'Rb permutation' },
    alg: "R' U2 R U2 R' F R U R' U' R' F' R2",
    recognition: {
      uk: '3-цикл кутів разом із сусіднім ребром, дзеркальний варіант Ra.',
      en: 'A 3-cycle of corners together with an adjacent edge, mirror of Ra.',
    },
    difficulty: 4,
    tags: ['adjacent-swap'],
  },
  {
    caseId: 'PLL-T',
    name: { uk: 'T-перестановка', en: 'T permutation' },
    alg: "R U R' U' R' F R2 U' R' U' R U R' F'",
    recognition: {
      uk: 'Сусідня пара кутів спереду поміняна місцями разом із сусідньою парою ребер — базовий, найпоширеніший кейс.',
      en: 'An adjacent corner pair up front swaps with an adjacent edge pair — the most common beginner PLL case.',
    },
    difficulty: 2,
    tags: ['adjacent-swap', 'beginner-friendly'],
  },
  {
    caseId: 'PLL-Ua',
    name: { uk: 'Ua-перестановка', en: 'Ua permutation' },
    alg: "R U' R U R U R U' R' U' R2",
    recognition: {
      uk: 'Лише ребра: три ребра циклічно переставлені за годинниковою стрілкою.',
      en: 'Edges only: three edges cycle clockwise.',
    },
    difficulty: 2,
    tags: ['edges-only', 'beginner-friendly'],
  },
  {
    caseId: 'PLL-Ub',
    name: { uk: 'Ub-перестановка', en: 'Ub permutation' },
    alg: "R2 U R U R' U' R' U' R' U R'",
    recognition: {
      uk: 'Лише ребра: три ребра циклічно переставлені проти годинникової стрілки.',
      en: 'Edges only: three edges cycle counter-clockwise.',
    },
    difficulty: 2,
    tags: ['edges-only', 'beginner-friendly'],
  },
  {
    caseId: 'PLL-V',
    name: { uk: 'V-перестановка', en: 'V permutation' },
    alg: "R' U R' U' y R' F' R2 U' R' U R' F R F",
    recognition: {
      uk: 'Діагональна пара кутів поміняна місцями разом із сусідньою парою ребер.',
      en: 'A diagonal corner pair swaps along with an adjacent edge pair.',
    },
    difficulty: 4,
    tags: ['diagonal-swap'],
  },
  {
    caseId: 'PLL-Y',
    name: { uk: 'Y-перестановка', en: 'Y permutation' },
    alg: "F R U' R' U' R U R' F' R U R' U' R' F R F'",
    recognition: {
      uk: 'Діагональна пара кутів і діагональна пара ребер поміняні місцями.',
      en: 'A diagonal corner pair and a diagonal edge pair are both swapped.',
    },
    difficulty: 4,
    tags: ['diagonal-swap'],
  },
  {
    caseId: 'PLL-Z',
    name: { uk: 'Z-перестановка', en: 'Z permutation' },
    alg: "M2 U M2 U M' U2 M2 U2 M'",
    recognition: {
      uk: 'Лише ребра: дві сусідні пари ребер поміняні місцями, кути на місці.',
      en: 'Edges only: two adjacent edge pairs are swapped, corners stay solved.',
    },
    difficulty: 3,
    tags: ['edges-only'],
  },
];
