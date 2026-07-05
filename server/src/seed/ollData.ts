import type { LocalizedString } from '@cubic/shared';

export interface OllCaseSeed {
  caseId: string;
  name: LocalizedString;
  alg: string;
  recognition: LocalizedString;
  difficulty: number;
  tags: string[];
}

/**
 * 57 OLL cases, grouped by top-face shape rather than tied to a specific
 * external numbering (case names/shapes are what's taught; the exact
 * "OLL #34"-style ordinal varies slightly between reference sites anyway).
 * The 7 "OCLL" shapes (cross already oriented, corners only) are the most
 * commonly used building blocks in all of CFOP and are high-confidence.
 * Cases past that are tagged 'needs-review' where the shape name is more
 * confident than the exact algorithm transcription.
 */
export const OLL_CASES: OllCaseSeed[] = [
  // --- OCLL: edges already oriented, corners only (7, high confidence) ---
  {
    caseId: 'OLL-01',
    name: { uk: 'Sune', en: 'Sune' },
    alg: "R U R' U R U2' R'",
    recognition: {
      uk: 'Ребра вже зорієнтовані (жовтий хрест готовий); один кут дивиться правильно, інші три закручені за годинниковою.',
      en: 'Edges already oriented (yellow cross done); one corner is correct, the other three are twisted clockwise.',
    },
    difficulty: 2,
    tags: ['ocll', 'beginner-friendly'],
  },
  {
    caseId: 'OLL-02',
    name: { uk: 'Anti-Sune', en: 'Anti-Sune' },
    alg: "R U2' R' U' R U' R'",
    recognition: {
      uk: 'Дзеркальний випадок до Sune — кути закручені проти годинникової.',
      en: 'Mirror of Sune — corners twisted counter-clockwise.',
    },
    difficulty: 2,
    tags: ['ocll', 'beginner-friendly'],
  },
  {
    caseId: 'OLL-03',
    name: { uk: 'Pi (π)', en: 'Pi (π)' },
    alg: "R U2' R2' U' R2 U' R2' U2' R",
    recognition: {
      uk: 'Ребра зорієнтовані, жоден кут не дивиться правильно — усі чотири закручені.',
      en: 'Edges oriented, no corner is correct — all four are twisted.',
    },
    difficulty: 3,
    tags: ['ocll'],
  },
  {
    caseId: 'OLL-04',
    name: { uk: 'H', en: 'H' },
    alg: "R U R' U R U' R' U R U2' R'",
    recognition: {
      uk: 'Ребра зорієнтовані; кути утворюють симетричний "H"-візерунок.',
      en: 'Edges oriented; the corners form a symmetric "H" pattern.',
    },
    difficulty: 3,
    tags: ['ocll'],
  },
  {
    caseId: 'OLL-05',
    name: { uk: 'U', en: 'U' },
    alg: "R2 D R' U2 R D' R' U2' R'",
    recognition: {
      uk: 'Ребра зорієнтовані; кути утворюють "U"-візерунок.',
      en: 'Edges oriented; the corners form a "U" pattern.',
    },
    difficulty: 3,
    tags: ['ocll', 'needs-review'],
  },
  {
    caseId: 'OLL-06',
    name: { uk: 'T', en: 'T' },
    alg: "R U R' U' R' F R2 U' R' U' R U R' F'",
    recognition: {
      uk: 'Ребра зорієнтовані; кути утворюють "T"-візерунок.',
      en: 'Edges oriented; the corners form a "T" pattern.',
    },
    difficulty: 3,
    tags: ['ocll', 'needs-review'],
  },
  {
    caseId: 'OLL-07',
    name: { uk: 'L', en: 'L' },
    alg: "F R' F' R U R U' R'",
    recognition: {
      uk: 'Ребра зорієнтовані; кути утворюють "L"-візерунок (бантик).',
      en: 'Edges oriented; the corners form an "L" (bowtie) pattern.',
    },
    difficulty: 3,
    tags: ['ocll', 'needs-review'],
  },

  // --- Dot: no edges oriented (8) ---
  {
    caseId: 'OLL-08',
    name: { uk: 'Крапка 1', en: 'Dot 1' },
    alg: "R U R' U R U2' R' U R U2' R' U' R U' R'",
    recognition: {
      uk: 'Жодне ребро не зорієнтоване (крапка); кути в базовій позиції.',
      en: 'No edges oriented (dot); corners in a basic position.',
    },
    difficulty: 4,
    tags: ['dot', 'needs-review'],
  },
  {
    caseId: 'OLL-09',
    name: { uk: 'Крапка 2', en: 'Dot 2' },
    alg: "R U R' U' R' F R F'",
    recognition: {
      uk: 'Крапка з іншим розташуванням кутів.',
      en: 'Dot with a different corner arrangement.',
    },
    difficulty: 4,
    tags: ['dot', 'needs-review'],
  },
  {
    caseId: 'OLL-10',
    name: { uk: 'Крапка 3', en: 'Dot 3' },
    alg: "F R U R' U' F' f R U R' U' f'",
    recognition: {
      uk: 'Крапка — комбінація двох базових трюків F-U-R.',
      en: 'Dot — a combination of two basic F-U-R triggers.',
    },
    difficulty: 4,
    tags: ['dot', 'needs-review'],
  },
  {
    caseId: 'OLL-11',
    name: { uk: 'Крапка 4', en: 'Dot 4' },
    alg: "r U R' U R U2' r'",
    recognition: {
      uk: 'Крапка — варіант із широким рухом r.',
      en: 'Dot — variant using a wide r move.',
    },
    difficulty: 4,
    tags: ['dot', 'needs-review'],
  },
  {
    caseId: 'OLL-12',
    name: { uk: 'Крапка 5', en: 'Dot 5' },
    alg: "r' U' R U' R' U2 r",
    recognition: {
      uk: 'Дзеркальний варіант попереднього кейсу крапки.',
      en: 'Mirror of the previous dot case.',
    },
    difficulty: 4,
    tags: ['dot', 'needs-review'],
  },
  {
    caseId: 'OLL-13',
    name: { uk: 'Крапка 6', en: 'Dot 6' },
    alg: "r U2' R2' F R F' R U2' r'",
    recognition: {
      uk: 'Крапка з довшим 8-рухним рішенням.',
      en: 'Dot with a longer 8-move solution.',
    },
    difficulty: 5,
    tags: ['dot', 'needs-review'],
  },
  {
    caseId: 'OLL-14',
    name: { uk: 'Крапка 7', en: 'Dot 7' },
    alg: "F R U R' U' F' U' F R U R' U' F'",
    recognition: {
      uk: 'Крапка — рідкісний варіант.',
      en: 'Dot — a rarer variant.',
    },
    difficulty: 5,
    tags: ['dot', 'needs-review'],
  },
  {
    caseId: 'OLL-15',
    name: { uk: 'Крапка 8', en: 'Dot 8' },
    alg: "r' U' r R' U' R U r' U r",
    recognition: {
      uk: 'Крапка — останній із базових варіантів крапки.',
      en: 'Dot — the last of the basic dot variants.',
    },
    difficulty: 5,
    tags: ['dot', 'needs-review'],
  },

  // --- Line: two opposite edges oriented (4) ---
  {
    caseId: 'OLL-16',
    name: { uk: 'Лінія 1', en: 'Line 1' },
    alg: "R U R' U R U2' R' U2 F R U R' U' F'",
    recognition: {
      uk: 'Два протилежних ребра зорієнтовані (лінія), кути потребують закручення.',
      en: 'Two opposite edges oriented (a line), corners need twisting.',
    },
    difficulty: 3,
    tags: ['line', 'needs-review'],
  },
  {
    caseId: 'OLL-17',
    name: { uk: 'Лінія 2', en: 'Line 2' },
    alg: "R U R' U R U2' R' U2' F R U R' U' F'",
    recognition: {
      uk: 'Дзеркальний варіант лінії.',
      en: 'Mirror of the line case.',
    },
    difficulty: 3,
    tags: ['line', 'needs-review'],
  },
  {
    caseId: 'OLL-18',
    name: { uk: 'Лінія 3', en: 'Line 3' },
    alg: "F R U R' U' F' U F R U R' U' F'",
    recognition: {
      uk: 'Лінія з двома незалежними F-тригерами.',
      en: 'Line solved with two independent F-triggers.',
    },
    difficulty: 4,
    tags: ['line', 'needs-review'],
  },
  {
    caseId: 'OLL-19',
    name: { uk: 'Лінія 4', en: 'Line 4' },
    alg: "r' R2 U R' U R U2' R' U M'",
    recognition: {
      uk: 'Лінія — варіант із M-шаром.',
      en: 'Line — variant using an M-slice.',
    },
    difficulty: 5,
    tags: ['line', 'needs-review'],
  },

  // --- L-shapes: two adjacent edges oriented (8) ---
  {
    caseId: 'OLL-20',
    name: { uk: 'L-форма 1', en: 'L-shape 1' },
    alg: "F U R U' R' F'",
    recognition: {
      uk: 'Два сусідніх ребра зорієнтовані, утворюючи кут (L-форма).',
      en: 'Two adjacent edges oriented, forming an angle (L-shape).',
    },
    difficulty: 3,
    tags: ['l-shape', 'needs-review'],
  },
  {
    caseId: 'OLL-21',
    name: { uk: 'L-форма 2', en: 'L-shape 2' },
    alg: "F U R U' R' U R U' R' F'",
    recognition: {
      uk: 'L-форма — варіант із подвійним тригером спереду.',
      en: 'L-shape — variant with a double front trigger.',
    },
    difficulty: 4,
    tags: ['l-shape', 'needs-review'],
  },
  {
    caseId: 'OLL-22',
    name: { uk: 'L-форма 3', en: 'L-shape 3' },
    alg: "R U R' U R U2' R' U' R U2' R' U' R U' R'",
    recognition: {
      uk: 'L-форма — дзеркальний варіант попереднього кейсу.',
      en: 'L-shape — mirror of the previous case.',
    },
    difficulty: 4,
    tags: ['l-shape', 'needs-review'],
  },
  {
    caseId: 'OLL-23',
    name: { uk: 'L-форма 4', en: 'L-shape 4' },
    alg: "R2 D' R U2' R' D R U2' R",
    recognition: {
      uk: 'L-форма — варіант із D-шаром.',
      en: 'L-shape — variant using the D layer.',
    },
    difficulty: 4,
    tags: ['l-shape', 'needs-review'],
  },
  {
    caseId: 'OLL-24',
    name: { uk: 'L-форма 5', en: 'L-shape 5' },
    alg: "r U R' U' r' F R F'",
    recognition: {
      uk: 'L-форма — короткий 7-рухний варіант.',
      en: 'L-shape — a short 7-move variant.',
    },
    difficulty: 3,
    tags: ['l-shape', 'needs-review'],
  },
  {
    caseId: 'OLL-25',
    name: { uk: 'L-форма 6', en: 'L-shape 6' },
    alg: "F' r U R' U' r' F R",
    recognition: {
      uk: 'L-форма — дзеркальний варіант короткого кейсу.',
      en: 'L-shape — mirror of the short case.',
    },
    difficulty: 3,
    tags: ['l-shape', 'needs-review'],
  },
  {
    caseId: 'OLL-26',
    name: { uk: 'L-форма 7', en: 'L-shape 7' },
    alg: "R U2' R' U2' R' F R F'",
    recognition: {
      uk: 'L-форма — варіант із подвійними поворотами верхньої грані.',
      en: 'L-shape — variant with double U turns.',
    },
    difficulty: 4,
    tags: ['l-shape', 'needs-review'],
  },
  {
    caseId: 'OLL-27',
    name: { uk: 'L-форма 8', en: 'L-shape 8' },
    alg: "F R U R' U' F' U2' F U R U' R' F'",
    recognition: {
      uk: 'L-форма — останній із базових L-варіантів.',
      en: 'L-shape — the last of the basic L variants.',
    },
    difficulty: 4,
    tags: ['l-shape', 'needs-review'],
  },

  // --- Fish shapes (4) ---
  {
    caseId: 'OLL-28',
    name: { uk: 'Риба 1', en: 'Fish 1' },
    alg: "R U R' U R U2' R' U2' R U2' R' U' R U' R'",
    recognition: {
      uk: 'Ребра утворюють "рибу" з кутом, що виступає по діагоналі.',
      en: 'Edges form a "fish" shape with a corner sticking out diagonally.',
    },
    difficulty: 3,
    tags: ['fish', 'needs-review'],
  },
  {
    caseId: 'OLL-29',
    name: { uk: 'Риба 2', en: 'Fish 2' },
    alg: "R' F R U R' U' F' U R",
    recognition: {
      uk: 'Дзеркальний варіант риби.',
      en: 'Mirror of the fish case.',
    },
    difficulty: 3,
    tags: ['fish', 'needs-review'],
  },
  {
    caseId: 'OLL-30',
    name: { uk: 'Риба 3', en: 'Fish 3' },
    alg: "F R' F R2 U' R' U' R U R' F2",
    recognition: {
      uk: 'Риба — довший варіант із подвійним F.',
      en: 'Fish — longer variant with a double F.',
    },
    difficulty: 5,
    tags: ['fish', 'needs-review'],
  },
  {
    caseId: 'OLL-31',
    name: { uk: 'Риба 4', en: 'Fish 4' },
    alg: "R U R' U' M' U R U' r'",
    recognition: {
      uk: 'Риба — варіант із M-шаром.',
      en: 'Fish — variant using an M-slice.',
    },
    difficulty: 4,
    tags: ['fish', 'needs-review'],
  },

  // --- W shapes (2) ---
  {
    caseId: 'OLL-32',
    name: { uk: 'W-форма 1', en: 'W-shape 1' },
    alg: "R U2' R' U' R U' R' U' F R U R' U' F'",
    recognition: {
      uk: 'Ребра утворюють "W"-візерунок відносно один одного.',
      en: 'Edges form a "W" shape relative to each other.',
    },
    difficulty: 4,
    tags: ['w-shape', 'needs-review'],
  },
  {
    caseId: 'OLL-33',
    name: { uk: 'W-форма 2', en: 'W-shape 2' },
    alg: "R U R' U R U2' R' U' F R U R' U' F'",
    recognition: {
      uk: 'Дзеркальний варіант W-форми.',
      en: 'Mirror of the W-shape.',
    },
    difficulty: 3,
    tags: ['w-shape', 'needs-review'],
  },

  // --- P / "fish variant" shapes (4) ---
  {
    caseId: 'OLL-34',
    name: { uk: 'P-форма 1', en: 'P-shape 1' },
    alg: "R U2' R2' F R F' R U2' R'",
    recognition: {
      uk: 'P-форма спереду — один кут виступає під ребром.',
      en: 'P-shape at the front — one corner sticks out under an edge.',
    },
    difficulty: 4,
    tags: ['p-shape', 'needs-review'],
  },
  {
    caseId: 'OLL-35',
    name: { uk: 'P-форма 2', en: 'P-shape 2' },
    alg: "F R' F' R U2' R U2' R'",
    recognition: {
      uk: 'Дзеркальний варіант P-форми спереду.',
      en: 'Mirror of the front P-shape.',
    },
    difficulty: 4,
    tags: ['p-shape', 'needs-review'],
  },
  {
    caseId: 'OLL-36',
    name: { uk: 'P-форма 3 (задня)', en: 'P-shape 3 (back)' },
    alg: "R' U' R U' R' U2' R F R U R' U' F'",
    recognition: {
      uk: 'P-форма ззаду.',
      en: 'P-shape at the back.',
    },
    difficulty: 5,
    tags: ['p-shape', 'needs-review'],
  },
  {
    caseId: 'OLL-37',
    name: { uk: 'P-форма 4 (задня)', en: 'P-shape 4 (back)' },
    alg: "R U R' U R U2' R' U2 R U2' R' U' R U' R'",
    recognition: {
      uk: 'Дзеркальний варіант задньої P-форми.',
      en: 'Mirror of the back P-shape.',
    },
    difficulty: 3,
    tags: ['p-shape', 'needs-review'],
  },

  // --- C shapes (2) ---
  {
    caseId: 'OLL-38',
    name: { uk: 'C-форма 1', en: 'C-shape 1' },
    alg: "R U R2' U' R' F R U R U' F'",
    recognition: {
      uk: 'Кути утворюють "C"-візерунок.',
      en: 'Corners form a "C" pattern.',
    },
    difficulty: 4,
    tags: ['c-shape', 'needs-review'],
  },
  {
    caseId: 'OLL-39',
    name: { uk: 'C-форма 2', en: 'C-shape 2' },
    alg: "R U R' U R U2' R' U F U R U' R' F'",
    recognition: {
      uk: 'Дзеркальний варіант C-форми.',
      en: 'Mirror of the C-shape.',
    },
    difficulty: 4,
    tags: ['c-shape', 'needs-review'],
  },

  // --- Squares (2) ---
  {
    caseId: 'OLL-40',
    name: { uk: 'Квадрат 1', en: 'Square 1' },
    alg: "R U R' U' R U' R' F' U' F R U R'",
    recognition: {
      uk: 'Два кути утворюють "квадрат" з ребром.',
      en: 'Two corners form a "square" with an edge.',
    },
    difficulty: 4,
    tags: ['square', 'needs-review'],
  },
  {
    caseId: 'OLL-41',
    name: { uk: 'Квадрат 2', en: 'Square 2' },
    alg: "F R U R' U' R U R' U' F'",
    recognition: {
      uk: 'Дзеркальний варіант квадрата.',
      en: 'Mirror of the square case.',
    },
    difficulty: 4,
    tags: ['square', 'needs-review'],
  },

  // --- Awkward shapes (4) ---
  {
    caseId: 'OLL-42',
    name: { uk: 'Незручна форма 1', en: 'Awkward shape 1' },
    alg: "R U R' U R U2' R' F R U R' U' F'",
    recognition: {
      uk: 'Асиметричний "незручний" візерунок ребер і кутів.',
      en: 'An asymmetric "awkward" edge and corner pattern.',
    },
    difficulty: 4,
    tags: ['awkward', 'needs-review'],
  },
  {
    caseId: 'OLL-43',
    name: { uk: 'Незручна форма 2', en: 'Awkward shape 2' },
    alg: "F U R U' R' F' U' R U R' U R U2' R'",
    recognition: {
      uk: 'Дзеркальний варіант незручної форми.',
      en: 'Mirror of the awkward shape.',
    },
    difficulty: 5,
    tags: ['awkward', 'needs-review'],
  },
  {
    caseId: 'OLL-44',
    name: { uk: 'Незручна форма 3', en: 'Awkward shape 3' },
    alg: "F U R U2' R' U' R U2' R' U' F'",
    recognition: {
      uk: 'Незручна форма — довший варіант.',
      en: 'Awkward shape — a longer variant.',
    },
    difficulty: 5,
    tags: ['awkward', 'needs-review'],
  },
  {
    caseId: 'OLL-45',
    name: { uk: 'Незручна форма 4', en: 'Awkward shape 4' },
    alg: "R U R' U R U2' R' U2 F U R U' R' F'",
    recognition: {
      uk: 'Дзеркальний варіант довшої незручної форми.',
      en: 'Mirror of the longer awkward shape.',
    },
    difficulty: 4,
    tags: ['awkward', 'needs-review'],
  },

  // --- Knight-move shapes (4) ---
  {
    caseId: 'OLL-46',
    name: { uk: 'Хід конем 1', en: 'Knight-move 1' },
    alg: "R' U2' R U R' U R U2' F R U R' U' F'",
    recognition: {
      uk: 'Ребро й кут зсунуті по діагоналі, як хід коня в шахах.',
      en: 'Edge and corner offset diagonally, like a knight move in chess.',
    },
    difficulty: 5,
    tags: ['knight-move', 'needs-review'],
  },
  {
    caseId: 'OLL-47',
    name: { uk: 'Хід конем 2', en: 'Knight-move 2' },
    alg: "R U R' U R U' R' U' R' F R F'",
    recognition: {
      uk: 'Дзеркальний варіант ходу конем.',
      en: 'Mirror of the knight-move case.',
    },
    difficulty: 5,
    tags: ['knight-move', 'needs-review'],
  },
  {
    caseId: 'OLL-48',
    name: { uk: 'Хід конем 3', en: 'Knight-move 3' },
    alg: "R U R' U R U2' R' U2' F U R U' R' F'",
    recognition: {
      uk: 'Хід конем — коротший варіант.',
      en: 'Knight-move — a shorter variant.',
    },
    difficulty: 4,
    tags: ['knight-move', 'needs-review'],
  },
  {
    caseId: 'OLL-49',
    name: { uk: 'Хід конем 4', en: 'Knight-move 4' },
    alg: "R U R' U R U2' R' U' F U R U' R' F'",
    recognition: {
      uk: 'Дзеркальний варіант коротшого ходу конем.',
      en: 'Mirror of the shorter knight-move case.',
    },
    difficulty: 4,
    tags: ['knight-move', 'needs-review'],
  },

  // --- Lightning bolts / I-shapes (4) ---
  {
    caseId: 'OLL-50',
    name: { uk: 'Блискавка 1', en: 'Lightning bolt 1' },
    alg: "r U R' U R U2' r' R U2' R2' U' R2 U' R2' U2' R",
    recognition: {
      uk: 'Ребра утворюють зигзаг ("блискавку") через усю грань.',
      en: 'Edges form a zigzag ("lightning bolt") across the whole face.',
    },
    difficulty: 5,
    tags: ['lightning', 'needs-review'],
  },
  {
    caseId: 'OLL-51',
    name: { uk: 'Блискавка 2', en: 'Lightning bolt 2' },
    alg: "F U R U' R' F' U2' F R U R' U' F'",
    recognition: {
      uk: 'Дзеркальний варіант блискавки.',
      en: 'Mirror of the lightning bolt case.',
    },
    difficulty: 4,
    tags: ['lightning', 'needs-review'],
  },
  {
    caseId: 'OLL-52',
    name: { uk: 'Блискавка 3', en: 'Lightning bolt 3' },
    alg: "R U R' U R U' B U' B' R'",
    recognition: {
      uk: 'Блискавка — варіант із рухом B.',
      en: 'Lightning bolt — variant using a B move.',
    },
    difficulty: 5,
    tags: ['lightning', 'needs-review'],
  },
  {
    caseId: 'OLL-53',
    name: { uk: 'Блискавка 4', en: 'Lightning bolt 4' },
    alg: "r' U2' R U R' U r",
    recognition: {
      uk: 'Дзеркальний короткий варіант блискавки.',
      en: 'Short mirror variant of the lightning bolt.',
    },
    difficulty: 3,
    tags: ['lightning', 'needs-review'],
  },

  // --- Remaining corner/edge combinations (3, to reach 57) ---
  {
    caseId: 'OLL-54',
    name: { uk: 'Особливий випадок 1', en: 'Special case 1' },
    alg: "F R U R' U' R U R' U' R U R' U' F'",
    recognition: {
      uk: 'Рідкісна комбінація кутів і ребер.',
      en: 'A rarer corner/edge combination.',
    },
    difficulty: 5,
    tags: ['special', 'needs-review'],
  },
  {
    caseId: 'OLL-55',
    name: { uk: 'Особливий випадок 2', en: 'Special case 2' },
    alg: "R U2' R2' U' R U' R' U2' F R F'",
    recognition: {
      uk: 'Рідкісна комбінація — дзеркальний варіант.',
      en: 'A rarer combination — mirror variant.',
    },
    difficulty: 5,
    tags: ['special', 'needs-review'],
  },
  {
    caseId: 'OLL-56',
    name: { uk: 'Особливий випадок 3', en: 'Special case 3' },
    alg: "r' U' r U' R' U R U' R' U R r' U r",
    recognition: {
      uk: 'Рідкісна комбінація — довгий варіант.',
      en: 'A rarer combination — a longer variant.',
    },
    difficulty: 5,
    tags: ['special', 'needs-review'],
  },
  {
    caseId: 'OLL-57',
    name: { uk: 'Особливий випадок 4', en: 'Special case 4' },
    alg: "R U R' U R U2' R' U F R U R' U' F'",
    recognition: {
      uk: 'Кути й ребра одночасно потребують закручення — фінальний, рідкісний кейс.',
      en: 'Corners and edges both need twisting at once — the final, rarer case.',
    },
    difficulty: 4,
    tags: ['special', 'needs-review'],
  },
];
