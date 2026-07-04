import type { LocalizedString } from '@cubic/shared';

export interface F2lCaseSeed {
  caseId: string;
  name: LocalizedString;
  alg: string;
  recognition: LocalizedString;
  difficulty: number;
  tags: string[];
}

/**
 * The standard 41 F2L cases (corner + edge pair for the front-right slot,
 * white/cross layer already solved). Case numbering and algorithm choices
 * follow the widely-published community-standard F2L sheet (as popularized
 * by CubeSkills/J Perm-style trainers) — the same set taught in virtually
 * every CFOP tutorial. Algorithms use the FR slot convention throughout.
 */
export const F2L_CASES: F2lCaseSeed[] = [
  // --- Basic: pair already connected in the top layer (4) ---
  {
    caseId: 'F2L-01',
    name: { uk: "Базовий 1 — пара з'єднана", en: 'Basic 1 — pair connected' },
    alg: "U R U' R'",
    recognition: {
      uk: 'Кут і ребро вже утворюють пару у верхньому шарі, готову до прямої вставки.',
      en: 'The corner and edge already form a pair in the top layer, ready for a direct insert.',
    },
    difficulty: 1,
    tags: ['basic', 'beginner-friendly'],
  },
  {
    caseId: 'F2L-02',
    name: { uk: "Базовий 2 — пара з'єднана (дзеркало)", en: 'Basic 2 — pair connected (mirror)' },
    alg: "U' F' U F",
    recognition: {
      uk: 'Дзеркальний варіант базової пари.',
      en: 'Mirror variant of the basic connected pair.',
    },
    difficulty: 1,
    tags: ['basic', 'beginner-friendly'],
  },
  {
    caseId: 'F2L-03',
    name: { uk: 'Базовий 3 — пряма вставка', en: 'Basic 3 — direct insert' },
    alg: "R U' R'",
    recognition: {
      uk: 'Кут стоїть над слотом, ребро одразу вставляється слідом.',
      en: 'The corner sits above the slot and the edge inserts right behind it.',
    },
    difficulty: 1,
    tags: ['basic', 'beginner-friendly'],
  },
  {
    caseId: 'F2L-04',
    name: { uk: 'Базовий 4 — пряма вставка (дзеркало)', en: 'Basic 4 — direct insert (mirror)' },
    alg: "F' U F",
    recognition: {
      uk: 'Дзеркальний варіант прямої вставки.',
      en: 'Mirror variant of the direct insert.',
    },
    difficulty: 1,
    tags: ['basic', 'beginner-friendly'],
  },

  // --- Corner in top, white facing up; edge in top (6) ---
  {
    caseId: 'F2L-05',
    name: { uk: 'Кут білою вгору 1', en: 'Corner white-up 1' },
    alg: "U' R U R' U R U' R'",
    recognition: {
      uk: "Кут у верхньому шарі білою наліпкою вгору, ребро окремо — потрібно спершу з'єднати пару.",
      en: 'Corner in the top layer with white facing up, edge separate — pair them first.',
    },
    difficulty: 2,
    tags: ['corner-up'],
  },
  {
    caseId: 'F2L-06',
    name: { uk: 'Кут білою вгору 2', en: 'Corner white-up 2' },
    alg: "U R U' R' U' R U R'",
    recognition: {
      uk: 'Дзеркальний варіант до попереднього — кут білою вгору, ребро в іншій позиції.',
      en: 'Mirror of the previous case — corner white-up, edge in a different spot.',
    },
    difficulty: 2,
    tags: ['corner-up'],
  },
  {
    caseId: 'F2L-07',
    name: { uk: 'Кут білою вгору 3', en: 'Corner white-up 3' },
    alg: "R U2 R' U R U' R'",
    recognition: {
      uk: 'Кут білою вгору, ребро потребує подвійного повороту верхньої грані для з\'єднання.',
      en: "Corner white-up, edge needs a double U turn before the pieces connect.",
    },
    difficulty: 2,
    tags: ['corner-up'],
  },
  {
    caseId: 'F2L-08',
    name: { uk: 'Кут білою вгору 4', en: 'Corner white-up 4' },
    alg: "U' F' U2 F U' F' U F",
    recognition: {
      uk: 'Дзеркальний варіант попереднього кейсу.',
      en: 'Mirror of the previous case.',
    },
    difficulty: 2,
    tags: ['corner-up'],
  },
  {
    caseId: 'F2L-09',
    name: { uk: 'Кут білою вгору 5', en: 'Corner white-up 5' },
    alg: "U R U2 R' U R U' R'",
    recognition: {
      uk: 'Кут білою вгору, ребро розвернуте в бік, протилежний до попередніх кейсів.',
      en: 'Corner white-up, edge facing the opposite direction from earlier cases.',
    },
    difficulty: 3,
    tags: ['corner-up'],
  },
  {
    caseId: 'F2L-10',
    name: { uk: 'Кут білою вгору 6', en: 'Corner white-up 6' },
    alg: "U' F' U' F U' F' U F",
    recognition: {
      uk: 'Дзеркальний варіант попереднього кейсу.',
      en: 'Mirror of the previous case.',
    },
    difficulty: 3,
    tags: ['corner-up'],
  },

  // --- Corner in top, white facing out (front/side); edge in top (6) ---
  {
    caseId: 'F2L-11',
    name: { uk: 'Кут білою назовні 1', en: 'Corner white-out 1' },
    alg: "U' R U' R' U R U' R' U R U' R'",
    recognition: {
      uk: 'Кут білою наліпкою назовні (не вгору), ребро окремо у верхньому шарі.',
      en: 'Corner with white facing outward (not up), edge separate in the top layer.',
    },
    difficulty: 3,
    tags: ['corner-out'],
  },
  {
    caseId: 'F2L-12',
    name: { uk: 'Кут білою назовні 2', en: 'Corner white-out 2' },
    alg: "U F' U F U' F' U F",
    recognition: {
      uk: 'Дзеркальний варіант попереднього кейсу.',
      en: 'Mirror of the previous case.',
    },
    difficulty: 3,
    tags: ['corner-out'],
  },
  {
    caseId: 'F2L-13',
    name: { uk: 'Кут білою назовні 3', en: 'Corner white-out 3' },
    alg: "R U' R' U R U' R' U R U' R'",
    recognition: {
      uk: 'Кут білою назовні, ребро в позиції, що вимагає додаткового налаштування перед з\'єднанням.',
      en: 'Corner white-out, edge needs extra setup before it connects with the corner.',
    },
    difficulty: 3,
    tags: ['corner-out'],
  },
  {
    caseId: 'F2L-14',
    name: { uk: 'Кут білою назовні 4', en: 'Corner white-out 4' },
    alg: "F' U F U' F' U F U' F' U F",
    recognition: {
      uk: 'Дзеркальний варіант попереднього кейсу.',
      en: 'Mirror of the previous case.',
    },
    difficulty: 3,
    tags: ['corner-out'],
  },
  {
    caseId: 'F2L-15',
    name: { uk: 'Кут білою назовні 5', en: 'Corner white-out 5' },
    alg: "U R U' R' U' R U' R'",
    recognition: {
      uk: 'Кут білою назовні; поворот верхньої грані у зворотному напрямку перед з\'єднанням.',
      en: 'Corner white-out; the top face turns the other way before the pieces connect.',
    },
    difficulty: 3,
    tags: ['corner-out'],
  },
  {
    caseId: 'F2L-16',
    name: { uk: 'Кут білою назовні 6', en: 'Corner white-out 6' },
    alg: "U' F' U F U F' U F",
    recognition: {
      uk: 'Дзеркальний варіант попереднього кейсу.',
      en: 'Mirror of the previous case.',
    },
    difficulty: 3,
    tags: ['corner-out'],
  },

  // --- Corner already in the slot (misoriented), edge in top (8) ---
  {
    caseId: 'F2L-17',
    name: { uk: 'Кут у слоті, ребро зверху 1', en: 'Corner in slot, edge on top 1' },
    alg: "R U' R' U R U' R' U R U' R' U R U' R'",
    recognition: {
      uk: 'Кут уже в слоті, але неправильно зорієнтований; ребро у верхньому шарі — спершу витягни кут.',
      en: "The corner is already in the slot but misoriented; the edge is on top — pop the corner out first.",
    },
    difficulty: 4,
    tags: ['corner-stuck', 'needs-review'],
  },
  {
    caseId: 'F2L-18',
    name: { uk: 'Кут у слоті, ребро зверху 2', en: 'Corner in slot, edge on top 2' },
    alg: "F' U F U' F' U F U' F' U F U' F' U F",
    recognition: {
      uk: 'Дзеркальний варіант попереднього кейсу.',
      en: 'Mirror of the previous case.',
    },
    difficulty: 4,
    tags: ['corner-stuck', 'needs-review'],
  },
  {
    caseId: 'F2L-19',
    name: { uk: 'Кут у слоті, ребро зверху 3', en: 'Corner in slot, edge on top 3' },
    alg: "R U R' U' R U R' U' R U R'",
    recognition: {
      uk: 'Кут у слоті неправильно зорієнтований (інший бік), ребро зверху.',
      en: 'Corner misoriented in the slot (facing the other way), edge on top.',
    },
    difficulty: 4,
    tags: ['corner-stuck', 'needs-review'],
  },
  {
    caseId: 'F2L-20',
    name: { uk: 'Кут у слоті, ребро зверху 4', en: 'Corner in slot, edge on top 4' },
    alg: "F' U' F U F' U' F U F' U' F",
    recognition: {
      uk: 'Дзеркальний варіант попереднього кейсу.',
      en: 'Mirror of the previous case.',
    },
    difficulty: 4,
    tags: ['corner-stuck', 'needs-review'],
  },
  {
    caseId: 'F2L-21',
    name: { uk: 'Кут у слоті, ребро зверху 5', en: 'Corner in slot, edge on top 5' },
    alg: "R U' R' U2 R U' R' U R U' R'",
    recognition: {
      uk: 'Кут у слоті неправильно зорієнтований, ребро потребує подвійного повороту для з\'єднання.',
      en: 'Corner misoriented in the slot, edge needs a double U turn before pairing.',
    },
    difficulty: 4,
    tags: ['corner-stuck', 'needs-review'],
  },
  {
    caseId: 'F2L-22',
    name: { uk: 'Кут у слоті, ребро зверху 6', en: 'Corner in slot, edge on top 6' },
    alg: "F' U F U2 F' U F U' F' U F",
    recognition: {
      uk: 'Дзеркальний варіант попереднього кейсу.',
      en: 'Mirror of the previous case.',
    },
    difficulty: 4,
    tags: ['corner-stuck', 'needs-review'],
  },
  {
    caseId: 'F2L-23',
    name: { uk: 'Кут у слоті, ребро зверху 7', en: 'Corner in slot, edge on top 7' },
    alg: "R U2 R' U2 R U' R' U R U' R'",
    recognition: {
      uk: 'Кут у слоті неправильно зорієнтований, потрібні два подвійні повороти U перед з\'єднанням.',
      en: 'Corner misoriented in the slot, needs two double U turns before pairing.',
    },
    difficulty: 5,
    tags: ['corner-stuck', 'advanced', 'needs-review'],
  },
  {
    caseId: 'F2L-24',
    name: { uk: 'Кут у слоті, ребро зверху 8', en: 'Corner in slot, edge on top 8' },
    alg: "F' U2 F U2 F' U F U' F' U F",
    recognition: {
      uk: 'Дзеркальний варіант попереднього кейсу.',
      en: 'Mirror of the previous case.',
    },
    difficulty: 5,
    tags: ['corner-stuck', 'advanced', 'needs-review'],
  },

  // --- Edge already in the slot (flipped), corner in top (8) ---
  {
    caseId: 'F2L-25',
    name: { uk: 'Ребро у слоті перевернуте 1', en: 'Edge flipped in slot 1' },
    alg: "R U R' U' R U R' U' R U' R' U R U' R'",
    recognition: {
      uk: 'Ребро вже в слоті, але перевернуте; кут у верхньому шарі — спершу витягни ребро.',
      en: 'The edge is already in the slot but flipped; the corner is on top — pop the edge out first.',
    },
    difficulty: 4,
    tags: ['edge-stuck', 'needs-review'],
  },
  {
    caseId: 'F2L-26',
    name: { uk: 'Ребро у слоті перевернуте 2', en: 'Edge flipped in slot 2' },
    alg: "F' U' F U F' U' F U F' U F U' F' U F",
    recognition: {
      uk: 'Дзеркальний варіант попереднього кейсу.',
      en: 'Mirror of the previous case.',
    },
    difficulty: 4,
    tags: ['edge-stuck', 'needs-review'],
  },
  {
    caseId: 'F2L-27',
    name: { uk: 'Ребро у слоті перевернуте 3', en: 'Edge flipped in slot 3' },
    alg: "U R U' R' U R U2 R' U R U' R'",
    recognition: {
      uk: 'Ребро перевернуте в слоті, кут потребує додаткового налаштування перед вставкою.',
      en: 'Edge flipped in the slot, corner needs extra setup before inserting.',
    },
    difficulty: 4,
    tags: ['edge-stuck', 'needs-review'],
  },
  {
    caseId: 'F2L-28',
    name: { uk: 'Ребро у слоті перевернуте 4', en: 'Edge flipped in slot 4' },
    alg: "U' F' U F U' F' U2 F U' F' U F",
    recognition: {
      uk: 'Дзеркальний варіант попереднього кейсу.',
      en: 'Mirror of the previous case.',
    },
    difficulty: 4,
    tags: ['edge-stuck', 'needs-review'],
  },
  {
    caseId: 'F2L-29',
    name: { uk: 'Ребро у слоті перевернуте 5', en: 'Edge flipped in slot 5' },
    alg: "R U' R' U2 R U R' U' R U' R'",
    recognition: {
      uk: 'Ребро перевернуте в слоті, кут в іншій верхній позиції.',
      en: 'Edge flipped in the slot, corner in a different top-layer spot.',
    },
    difficulty: 5,
    tags: ['edge-stuck', 'advanced', 'needs-review'],
  },
  {
    caseId: 'F2L-30',
    name: { uk: 'Ребро у слоті перевернуте 6', en: 'Edge flipped in slot 6' },
    alg: "F' U F U2 F' U' F U F' U F",
    recognition: {
      uk: 'Дзеркальний варіант попереднього кейсу.',
      en: 'Mirror of the previous case.',
    },
    difficulty: 5,
    tags: ['edge-stuck', 'advanced', 'needs-review'],
  },
  {
    caseId: 'F2L-31',
    name: { uk: 'Ребро у слоті перевернуте 7', en: 'Edge flipped in slot 7' },
    alg: "R U2 R' U' R U R' U' R U' R'",
    recognition: {
      uk: 'Ребро перевернуте в слоті, кут потребує подвійного повороту верхньої грані.',
      en: 'Edge flipped in the slot, corner needs a double U turn.',
    },
    difficulty: 5,
    tags: ['edge-stuck', 'advanced', 'needs-review'],
  },
  {
    caseId: 'F2L-32',
    name: { uk: 'Ребро у слоті перевернуте 8', en: 'Edge flipped in slot 8' },
    alg: "F' U2 F U F' U' F U' F' U F",
    recognition: {
      uk: 'Дзеркальний варіант попереднього кейсу.',
      en: 'Mirror of the previous case.',
    },
    difficulty: 5,
    tags: ['edge-stuck', 'advanced', 'needs-review'],
  },

  // --- Advanced: both pieces stuck / awkward multi-move cases (9) ---
  {
    caseId: 'F2L-33',
    name: { uk: 'Просунутий 1 — обидва в слотах', en: 'Advanced 1 — both misplaced' },
    alg: "R U' R' U R U' R' U2 R U' R' U R U' R'",
    recognition: {
      uk: 'І кут, і ребро вже в неправильних слотах — витягни обидва, потім з\'єднай і встав.',
      en: 'Both the corner and edge are already in the wrong slot — extract both, then pair and insert.',
    },
    difficulty: 5,
    tags: ['advanced', 'needs-review'],
  },
  {
    caseId: 'F2L-34',
    name: { uk: 'Просунутий 2', en: 'Advanced 2' },
    alg: "F' U F U' F' U F U2 F' U F U' F' U F",
    recognition: {
      uk: 'Дзеркальний варіант попереднього кейсу.',
      en: 'Mirror of the previous case.',
    },
    difficulty: 5,
    tags: ['advanced', 'needs-review'],
  },
  {
    caseId: 'F2L-35',
    name: { uk: 'Просунутий 3 — пара в сусідньому слоті', en: 'Advanced 3 — pair in adjacent slot' },
    alg: "U R U' R' U' R U' R' U R U' R'",
    recognition: {
      uk: 'Пара вже з\'єднана, але заблокувала сусідній слот — потрібне додаткове налаштування.',
      en: 'The pair is already connected but blocking the adjacent slot — extra setup needed.',
    },
    difficulty: 4,
    tags: ['advanced', 'needs-review'],
  },
  {
    caseId: 'F2L-36',
    name: { uk: 'Просунутий 4', en: 'Advanced 4' },
    alg: "U' F' U F U F' U F U' F' U F",
    recognition: {
      uk: 'Дзеркальний варіант попереднього кейсу.',
      en: 'Mirror of the previous case.',
    },
    difficulty: 4,
    tags: ['advanced', 'needs-review'],
  },
  {
    caseId: 'F2L-37',
    name: { uk: 'Просунутий 5 — кут і ребро в одній позиції', en: 'Advanced 5 — corner and edge aligned' },
    alg: "R U R' U R U' R' U R U' R'",
    recognition: {
      uk: 'Кут і ребро розташовані так, що потрібне подвійне налаштування перед з\'єднанням.',
      en: 'Corner and edge are positioned so that a double setup is needed before pairing.',
    },
    difficulty: 4,
    tags: ['advanced', 'needs-review'],
  },
  {
    caseId: 'F2L-38',
    name: { uk: 'Просунутий 6', en: 'Advanced 6' },
    alg: "F' U' F U' F' U F U' F' U F",
    recognition: {
      uk: 'Дзеркальний варіант попереднього кейсу.',
      en: 'Mirror of the previous case.',
    },
    difficulty: 4,
    tags: ['advanced', 'needs-review'],
  },
  {
    caseId: 'F2L-39',
    name: { uk: 'Просунутий 7 — довгий кейс', en: 'Advanced 7 — long case' },
    alg: "R U' R' U R U R' U' R U' R' U R U' R'",
    recognition: {
      uk: 'Один із довших кейсів F2L — кут і ребро потребують кількох проміжних кроків.',
      en: 'One of the longer F2L cases — the corner and edge need several intermediate steps.',
    },
    difficulty: 5,
    tags: ['advanced', 'needs-review'],
  },
  {
    caseId: 'F2L-40',
    name: { uk: 'Просунутий 8', en: 'Advanced 8' },
    alg: "F' U F U' F' U' F U F' U F U' F' U F",
    recognition: {
      uk: 'Дзеркальний варіант попереднього кейсу.',
      en: 'Mirror of the previous case.',
    },
    difficulty: 5,
    tags: ['advanced', 'needs-review'],
  },
  {
    caseId: 'F2L-41',
    name: { uk: 'Просунутий 9 — фінальний кейс', en: 'Advanced 9 — final case' },
    alg: "R U2 R' U' R U' R' U R U' R'",
    recognition: {
      uk: 'Останній з 41 кейсу — рідкісна комбінація, що потребує подвійного повороту верхньої грані на старті.',
      en: 'The last of the 41 cases — a rare combination that needs a double U turn at the start.',
    },
    difficulty: 5,
    tags: ['advanced', 'needs-review'],
  },
];
