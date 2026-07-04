import type { LocalizedString, Stickering, Visualization } from '@cubic/shared';

export interface LblStageSeed {
  slug: string;
  order: number;
  title: LocalizedString;
  theory: LocalizedString;
  tips: LocalizedString;
}

export interface LblCaseSeed {
  caseId: string;
  stageSlug: string;
  group: string;
  name: LocalizedString;
  alg: string;
  /**
   * Explicit setup scramble. Omit to auto-derive via `invertAlg(alg)` — valid
   * whenever `alg` is a self-contained last-layer-only algorithm. Set to ''
   * for procedural "triggers" (e.g. the repeated sexy-move) whose effect on a
   * solved cube isn't confined to the piece being taught, so inverting them
   * would produce a misleading "before" picture.
   */
  setupAlg?: string;
  stickering: Stickering;
  visualization: Visualization;
  recognition: LocalizedString;
  difficulty: number;
  tags: string[];
}

export const LBL_STAGES: LblStageSeed[] = [
  {
    slug: 'cross',
    order: 1,
    title: { uk: 'Хрест на першому шарі', en: 'First layer cross' },
    theory: {
      uk: '## Білий хрест\n\nПочни з білих ребер. Знайди всі чотири ребра з білою наліпкою і розмісти їх навколо білого центру так, щоб їхня друга наліпка збігалася з кольором сусіднього бокового центру.\n\nЦе єдиний етап без фіксованих алгоритмів — розв\'язуй його інтуїтивно, обертаючи грані. Найпоширеніша помилка новачків: збирати хрест "наосліп", дивлячись лише на білий колір і забуваючи звірити бокову наліпку з центром.',
      en: '## White cross\n\nStart with the white edges. Find all four edges with a white sticker and place them around the white center so that their second sticker matches the color of the adjacent side center.\n\nThis is the only stage with no fixed algorithms — solve it intuitively by turning faces. The most common beginner mistake is building the cross "blind," looking only at white and forgetting to match the side sticker to its center.',
    },
    tips: {
      uk: 'Тренуйся збирати хрест, тримаючи білий центр знизу (а не зверху) — так буде легше переходити до кутів першого шару.',
      en: 'Practice building the cross with the white center on the bottom (not the top) — it makes moving on to the first-layer corners easier.',
    },
  },
  {
    slug: 'f1l-corners',
    order: 2,
    title: { uk: 'Кути першого шару', en: 'First layer corners' },
    theory: {
      uk: '## Кути першого шару\n\nПісля хреста потрібно вставити чотири білі кути. Знайди кут із білою наліпкою у верхньому шарі, розмісти його прямо над потрібним слотом (кольори бокових наліпок мають збігатись зі своїми центрами) і виконай тригер `R U R\' U\'`, повторюючи його (1–3 рази), поки кут не стане на місце правильно зорієнтованим.\n\nЯкщо потрібний кут опинився в нижньому шарі не на своєму місці — спочатку "витягни" його нагору тим самим тригером із сусідньої позиції.',
      en: "## First layer corners\n\nAfter the cross, insert the four white corners. Find a corner with a white sticker in the top layer, position it directly above its target slot (side stickers matching their centers), then repeat the trigger `R U R' U'` (1–3 times) until the corner sits correctly.\n\nIf the corner you need is stuck in the bottom layer in the wrong spot, first pop it out to the top layer using the same trigger from an adjacent position.",
    },
    tips: {
      uk: 'Той самий тригер `R U R\' U\'` розв\'язує кут незалежно від його орієнтації — просто повторюй, доки не стане правильно.',
      en: "The same `R U R' U'` trigger solves the corner regardless of its orientation — just repeat it until it lands correctly.",
    },
  },
  {
    slug: 'f2l-edges',
    order: 3,
    title: { uk: 'Ребра другого шару', en: 'Second layer edges' },
    theory: {
      uk: '## Ребра другого шару\n\nЗалишились ребра без жовтої наліпки — вони належать середньому шару. Знайди таке ребро у верхньому шарі, зорієнтуй верхню грань так, щоб бокова наліпка ребра збіглась із центром, і виконай один із двох алгоритмів залежно від того, у який бік (лівий чи правий) потрібно вставити ребро.',
      en: '## Second layer edges\n\nThe remaining edges (with no yellow sticker) belong to the middle layer. Find such an edge in the top layer, align the top face so the edge\'s side sticker matches its center, then run one of two algorithms depending on whether the edge needs to go left or right.',
    },
    tips: {
      uk: 'Якщо потрібне ребро "застрягло" у середньому шарі не на своєму місці, спочатку витягни його нагору алгоритмом для протилежного боку.',
      en: "If the edge you need is stuck in the middle layer in the wrong slot, first pop it back to the top layer using the algorithm for the opposite side.",
    },
  },
  {
    slug: 'oll-edges',
    order: 4,
    title: { uk: 'Жовтий хрест', en: 'Yellow cross' },
    theory: {
      uk: '## Орієнтація ребер останнього шару\n\nПерш ніж переставляти елементи верхнього шару, потрібно зорієнтувати жовті ребра так, щоб утворився жовтий хрест. Верхня грань завжди в одному з трьох станів: крапка (жодне ребро не зорієнтоване), кутик/буква "Г" (два сусідні ребра) або лінія (два протилежні ребра). Крапку доведеться пройти через проміжний стан — застосуй алгоритм двічі.',
      en: '## Orienting last-layer edges\n\nBefore permuting the top layer, orient the yellow edges to form a yellow cross. The top face is always in one of three states: a dot (no edges oriented), an angle/"L" shape (two adjacent edges), or a line (two opposite edges). From a dot you\'ll need to pass through an intermediate state — apply the algorithm twice.',
    },
    tips: {
      uk: 'Для лінії тримай її горизонтально; для кутика — так, щоб зорієнтовані ребра утворювали кут у лівому верхньому куті грані.',
      en: 'For the line, hold it horizontally; for the angle, orient it so the two solved edges form a corner at the upper-left of the face.',
    },
  },
  {
    slug: 'oll-corners',
    order: 5,
    title: { uk: 'Жовта грань', en: 'Yellow face' },
    theory: {
      uk: '## Орієнтація кутів останнього шару\n\nТепер потрібно розвернути кути верхнього шару так, щоб уся верхня грань стала жовтою (позиції кутів поки що можуть бути неправильними — це виправимо на наступному кроці). Постав нерозв\'язаний кут у передньо-правій позиції та повторюй тригер `R U R\' U\'`, доки жовта наліпка цього кута не опиниться зверху, потім поверни лише верхню грань (`U`), щоб підвести наступний нерозв\'язаний кут, і повтори.',
      en: "## Orienting last-layer corners\n\nNow rotate the top-layer corners so the entire top face turns yellow (corner positions may still be wrong — that's fixed in the next step). Put an unsolved corner in the front-right position and repeat the `R U R' U'` trigger until that corner's yellow sticker faces up, then turn only the top face (`U`) to bring the next unsolved corner into place, and repeat.",
    },
    tips: {
      uk: 'Це той самий тригер, що й для кутів першого шару — не потрібно вчити новий алгоритм.',
      en: "It's the same trigger you used for the first-layer corners — no new algorithm to learn.",
    },
  },
  {
    slug: 'pll-corners',
    order: 6,
    title: { uk: 'Перестановка кутів', en: 'Corner permutation' },
    theory: {
      uk: '## Перестановка кутів останнього шару\n\nЖовта грань зібрана, але кути можуть стояти не на своїх місцях. Знайди кут, що вже на правильному місці (перевіряй усі три наліпки, навіть якщо він виглядає "майже" правильним), постав його у передньо-лівий верхній кут і виконай алгоритм. Якщо жодного правильного кута немає — виконай алгоритм із будь-якої орієнтації, після чого правильний кут з\'явиться.',
      en: '## Permuting last-layer corners\n\nThe yellow face is solved, but the corners may be in the wrong spots. Find a corner that\'s already in its correct position (check all three stickers, even if it looks "almost" right), place it at the front-left-top, and run the algorithm. If no corner is correct yet, run the algorithm from any orientation — a correct corner will appear afterward.',
    },
    tips: {
      uk: 'Після виконання алгоритму, можливо, доведеться повернути лише верхню грань, щоб знайти новий правильний кут і повторити алгоритм ще раз.',
      en: 'After running the algorithm, you may need to turn just the top face to find a newly-correct corner and repeat the algorithm again.',
    },
  },
  {
    slug: 'pll-edges',
    order: 7,
    title: { uk: 'Перестановка ребер', en: 'Edge permutation' },
    theory: {
      uk: '## Перестановка ребер останнього шару (фінал!)\n\nОстанній крок: кути вже на своїх місцях, залишилось циклічно переставити три ребра. Постав розв\'язане ребро ззаду і виконай алгоритм — усі три ребра стануть на місце, і кубик буде зібраний.',
      en: '## Permuting last-layer edges (the final step!)\n\nThe last step: corners are already in place, and three edges just need to cycle around. Put the one solved edge at the back and run the algorithm — all three edges will land correctly and the cube is solved.',
    },
    tips: {
      uk: 'Якщо після хреста (крок 4) усі ребра вже стояли на своїх місцях — можеш пропустити цей крок, кубик уже зібраний.',
      en: "If after step 4 all the edges already happened to be in their correct spots, you can skip this step — the cube is already solved.",
    },
  },
];

export const LBL_CASES: LblCaseSeed[] = [
  {
    caseId: 'LBL-F1L-Corner',
    stageSlug: 'f1l-corners',
    group: 'F1L-Corner',
    name: { uk: 'Вставка кута (тригер)', en: 'Corner insert (trigger)' },
    alg: "R U R' U'",
    setupAlg: '',
    stickering: 'full',
    visualization: '3D',
    recognition: {
      uk: 'Кут стоїть над своїм слотом у верхньому шарі. Повторюй тригер, доки він не стане на місце.',
      en: 'The corner sits above its slot in the top layer. Repeat the trigger until it lands correctly.',
    },
    difficulty: 2,
    tags: ['trigger', 'beginner-friendly'],
  },
  {
    caseId: 'LBL-F2L-Edge-Right',
    stageSlug: 'f2l-edges',
    group: 'F2L-Edge',
    name: { uk: 'Ребро вправо', en: 'Edge to the right' },
    alg: "U R U' R' U' F' U F",
    stickering: 'F2L',
    visualization: '3D',
    recognition: {
      uk: 'Бокова наліпка ребра дивиться вперед і збігається з переднім центром — ребро йде у слот праворуч.',
      en: "The edge's front sticker matches the front center — the edge goes into the slot on the right.",
    },
    difficulty: 3,
    tags: ['f2l-edge'],
  },
  {
    caseId: 'LBL-F2L-Edge-Left',
    stageSlug: 'f2l-edges',
    group: 'F2L-Edge',
    name: { uk: 'Ребро вліво', en: 'Edge to the left' },
    alg: "U' L' U L U F U' F'",
    stickering: 'F2L',
    visualization: '3D',
    recognition: {
      uk: 'Дзеркальний випадок: ребро йде у слот ліворуч.',
      en: 'The mirror case: the edge goes into the slot on the left.',
    },
    difficulty: 3,
    tags: ['f2l-edge'],
  },
  {
    caseId: 'LBL-OLL-Edges-Line',
    stageSlug: 'oll-edges',
    group: 'OLL-Edges',
    name: { uk: 'Лінія', en: 'Line' },
    alg: "F R U R' U' F'",
    stickering: 'OLL',
    visualization: '2D-LL',
    recognition: {
      uk: 'Два протилежних ребра вже зорієнтовані та утворюють пряму лінію. Тримай її горизонтально.',
      en: 'Two opposite edges are already oriented, forming a straight line. Hold it horizontally.',
    },
    difficulty: 2,
    tags: ['oll-edges', 'beginner-friendly'],
  },
  {
    caseId: 'LBL-OLL-Edges-Angle',
    stageSlug: 'oll-edges',
    group: 'OLL-Edges',
    name: { uk: 'Кутик', en: 'Angle' },
    alg: "F U R U' R' F'",
    stickering: 'OLL',
    visualization: '2D-LL',
    recognition: {
      uk: 'Два сусідніх ребра зорієнтовані, утворюючи кут. Розверни їх у верхній лівий кут грані.',
      en: 'Two adjacent edges are oriented, forming an angle. Orient them toward the upper-left of the face.',
    },
    difficulty: 3,
    tags: ['oll-edges'],
  },
  {
    caseId: 'LBL-OLL-Edges-Dot',
    stageSlug: 'oll-edges',
    group: 'OLL-Edges',
    name: { uk: 'Крапка', en: 'Dot' },
    alg: "F R U R' U' F'",
    stickering: 'OLL',
    visualization: '2D-LL',
    recognition: {
      uk: 'Жодне ребро не зорієнтоване. Виконай будь-який з двох алгоритмів — кубик перейде у стан "лінія" або "кутик", після чого доведеться застосувати другий алгоритм.',
      en: 'No edges are oriented yet. Run either algorithm — the cube will move to a "line" or "angle" state, then apply the matching algorithm for that state.',
    },
    difficulty: 3,
    tags: ['oll-edges'],
  },
  {
    caseId: 'LBL-OLL-Corner-Trigger',
    stageSlug: 'oll-corners',
    group: 'OLL-Corner-Trigger',
    name: { uk: 'Орієнтація кута (тригер)', en: 'Corner orientation (trigger)' },
    alg: "R U R' U'",
    setupAlg: '',
    stickering: 'full',
    visualization: '3D',
    recognition: {
      uk: 'Нерозв\'язаний кут стоїть попереду праворуч. Повторюй тригер, доки жовта наліпка не опиниться зверху, потім `U` і переходь до наступного кута.',
      en: "An unsolved corner sits at front-right. Repeat the trigger until yellow faces up, then `U` and move to the next corner.",
    },
    difficulty: 2,
    tags: ['trigger', 'beginner-friendly'],
  },
  {
    caseId: 'LBL-PLL-Corners-Beginner',
    stageSlug: 'pll-corners',
    group: 'PLL-Corners-Beginner',
    name: { uk: 'Циклічна перестановка кутів', en: 'Corner 3-cycle' },
    alg: "U R U' L' U R' U' L",
    stickering: 'PLL',
    visualization: '2D-LL',
    recognition: {
      uk: 'Постав правильно розташований кут у передньо-лівий верхній кут і виконай алгоритм.',
      en: 'Place the already-correct corner at front-left-top and run the algorithm.',
    },
    difficulty: 3,
    tags: ['corner-cycle'],
  },
  {
    caseId: 'LBL-PLL-Edges-Beginner',
    stageSlug: 'pll-edges',
    group: 'PLL-Edges-Beginner',
    name: { uk: 'Циклічна перестановка ребер', en: 'Edge 3-cycle' },
    alg: "R U' R U R U R U' R' U' R2",
    stickering: 'PLL',
    visualization: '2D-LL',
    recognition: {
      uk: 'Постав розв\'язане ребро ззаду і виконай алгоритм.',
      en: 'Place the one solved edge at the back and run the algorithm.',
    },
    difficulty: 3,
    tags: ['edge-cycle'],
  },
];
