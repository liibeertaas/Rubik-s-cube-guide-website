import type { LocalizedString } from '@cubic/shared';

export interface CfopStageSeed {
  slug: string;
  order: number;
  title: LocalizedString;
  theory: LocalizedString;
  tips: LocalizedString;
}

export const CFOP_STAGES: CfopStageSeed[] = [
  {
    slug: 'cross',
    order: 1,
    title: { uk: 'Хрест', en: 'Cross' },
    theory: {
      uk: '## Cross у CFOP\n\nНа відміну від пошарового методу, у CFOP хрест розв\'язують під час інспекції (перших ~15 секунд, поки таймер ще не запущений) і виконують "наосліп" — без обертання кубика для пошуку кожного ребра. Це єдиний етап CFOP без фіксованих алгоритмів: тут працює планування й інтуїція, а не запам\'ятовування.\n\nЦіль — розв\'язати хрест за 8 рухів або менше, одразу тримаючи в голові, як перші пари F2L розташовані відносно кутів хреста. Досвідчені спідкуберы часто планують хрест і першу пару F2L одночасно.\n\nБагато хто також практикує "колірну нейтральність" — уміння почати хрест із будь-якого кольору, а не завжди з білого, щоб обирати найкоротше розв\'язання серед усіх шести можливих хрестів.',
      en: '## Cross in CFOP\n\nUnlike the layer-by-layer method, CFOP solves the cross during inspection (the ~15 seconds before the timer starts) and executes it "blindfolded" — without rotating the cube to hunt for each edge one at a time. This is the only CFOP stage with no fixed algorithms: it relies on planning and intuition, not memorization.\n\nThe goal is to solve the cross in 8 moves or fewer, while already anticipating how the first F2L pairs sit relative to the cross corners. Experienced speedcubers often plan the cross and the first F2L pair simultaneously during inspection.\n\nMany cubers also practice "color neutrality" — being comfortable starting the cross on any color, not just white, so they can pick the shortest solution among all six possible crosses.',
    },
    tips: {
      uk: 'Тренуй планування хреста окремо: скремблюй кубик, зупинись через 15 секунд і перевір, чи розв\'язав би ти хрест без подальшого підглядання.',
      en: 'Practice cross planning in isolation: scramble the cube, stop after 15 seconds, and check whether you could execute the cross from memory alone.',
    },
  },
  {
    slug: 'f2l',
    order: 2,
    title: { uk: 'F2L — перші два шари', en: 'F2L — First Two Layers' },
    theory: {
      uk: '## F2L\n\nПісля хреста CFOP розв\'язує перші два шари одночасно, парами "кут+ребро", замість окремо кутів і ребер, як у пошаровому методі. Кожна пара з\'єднується у верхньому шарі й вставляється в потрібний слот однією безперервною послідовністю рухів — без пауз між "з\'єднати" й "вставити".\n\nІснує 41 стандартний випадок F2L залежно від того, де саме перебувають кут і ребро та як вони зорієнтовані. Нижче — повний набір: базові кейси (пара вже з\'єднана) простіші за просунуті (деталь застрягла не в тому слоті).\n\nГоловний навик F2L — "look-ahead": ще розв\'язуючи поточну пару, шукати очима наступну, щоб не зупинятися між парами.',
      en: '## F2L\n\nAfter the cross, CFOP solves the first two layers simultaneously, as corner+edge pairs, instead of corners and edges separately like the layer-by-layer method. Each pair connects in the top layer and drops into its slot with one continuous sequence of moves — no pause between "pairing" and "inserting".\n\nThere are 41 standard F2L cases depending on exactly where the corner and edge sit and how they\'re oriented. Below is the full set: basic cases (the pair is already connected) are easier than the advanced ones (a piece is stuck in the wrong slot).\n\nThe key F2L skill is "look-ahead": scanning for the next pair while still solving the current one, so you never pause between pairs.',
    },
    tips: {
      uk: 'Спочатку вивчи 4 базові кейси (пара вже з\'єднана) — вони покривають значну частину реальних скремблів. Просунуті кейси додавай поступово.',
      en: 'Learn the 4 basic cases first (pair already connected) — they cover a large share of real scrambles. Add the advanced cases gradually.',
    },
  },
];
