/**
 * Throwaway verification tool (not part of the production seed pipeline).
 *
 * The one check that's actually meaningful for both OLL and PLL: does the
 * algorithm leave every piece OUTSIDE the last layer (and all centers)
 * completely untouched? That's the real definition of "this is a legitimate
 * last-layer-only algorithm" — if it reaches into F2L, something's wrong.
 *
 * What's NOT checked (deliberately): last-layer permutation for OLL. OLL
 * algorithms routinely cycle last-layer corners/edges among themselves while
 * reorienting them — that's normal and expected (the "OLL" stickering mask
 * hides side facelets specifically so this doesn't matter visually). Only
 * PLL is expected to preserve last-layer orientation while permuting.
 *
 * Algorithms containing a whole-cube rotation (x/y/z) are skipped for the
 * orbit-level check, since a rotation legitimately reindexes every piece
 * (including centers) — only the round-trip check applies to those.
 *
 * Run with: npx tsx src/seed/verifyAlgs.ts
 */
import { Alg } from 'cubing/alg';
import { cube3x3x3 } from 'cubing/puzzles';
import { OLL_CASES } from './ollData.js';
import { PLL_CASES } from './pllData.js';

const HAS_ROTATION = /(^|\s)[xyz]([2']?)(\s|$)/;

async function main() {
  const kpuzzle = await cube3x3x3.kpuzzle();
  const solved = kpuzzle.defaultPattern();
  const solvedData = solved.patternData;

  const afterU = solved.applyAlg('U');
  const lastLayerIndex: Record<string, Set<number>> = { CORNERS: new Set(), EDGES: new Set() };
  for (const name of ['CORNERS', 'EDGES']) {
    const before = solvedData[name].pieces;
    const after = afterU.patternData[name].pieces;
    before.forEach((_, i) => {
      if (before[i] !== after[i]) lastLayerIndex[name].add(i);
    });
  }
  console.log('Last-layer indices:', {
    CORNERS: [...lastLayerIndex.CORNERS],
    EDGES: [...lastLayerIndex.EDGES],
  });
  console.log();

  function check(caseId: string, alg: string): string {
    const hasRotation = HAS_ROTATION.test(alg);
    const setupAlg = Alg.fromString(alg).invert().toString();
    const casePattern = solved.applyAlg(setupAlg);
    const caseData = casePattern.patternData;
    const problems: string[] = [];

    if (!hasRotation) {
      for (const name of ['CENTERS', 'CORNERS', 'EDGES']) {
        const solvedOrbit = solvedData[name];
        const testOrbit = caseData[name];
        for (let i = 0; i < solvedOrbit.pieces.length; i++) {
          const isLastLayer = name !== 'CENTERS' && lastLayerIndex[name].has(i);
          if (isLastLayer) continue; // last-layer pieces may freely move/reorient

          const permChanged = testOrbit.pieces[i] !== solvedOrbit.pieces[i];
          const oriChanged = testOrbit.orientation[i] !== solvedOrbit.orientation[i];
          if (permChanged || oriChanged) {
            problems.push(`${name}[${i}] outside the last layer was disturbed`);
          }
        }
      }
    }

    // Confirm the setup actually produces a non-trivial (unsolved) state —
    // otherwise the "case" is a no-op and something is very wrong.
    if (casePattern.isIdentical(solved)) {
      problems.push('setup is a no-op (alg has no effect on a solved cube)');
    }

    const roundTrip = casePattern.applyAlg(alg).isIdentical(solved);
    if (!roundTrip) problems.push('round-trip did not return to solved');

    if (problems.length === 0) return `${caseId.padEnd(8)} OK${hasRotation ? '  (rotation, orbit check skipped)' : ''}`;
    return `${caseId.padEnd(8)} CHECK: ${problems.slice(0, 4).join('; ')}${problems.length > 4 ? ` (+${problems.length - 4} more)` : ''}`;
  }

  console.log(`--- OLL (${OLL_CASES.length} cases) ---`);
  let ollFlagged = 0;
  for (const c of OLL_CASES) {
    const line = check(c.caseId, c.alg);
    console.log(line);
    if (line.includes('CHECK')) ollFlagged++;
  }
  console.log(`\n${OLL_CASES.length} OLL cases checked, ${ollFlagged} flagged.\n`);

  console.log(`--- PLL (${PLL_CASES.length} cases, re-verifying Phase 2 data) ---`);
  let pllFlagged = 0;
  for (const c of PLL_CASES) {
    const line = check(c.caseId, c.alg);
    console.log(line);
    if (line.includes('CHECK')) pllFlagged++;
  }
  console.log(`\n${PLL_CASES.length} PLL cases checked, ${pllFlagged} flagged.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
