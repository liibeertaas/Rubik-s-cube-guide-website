/**
 * Throwaway verification tool (not part of the production seed pipeline).
 * For each candidate F2L algorithm, applies its inverse to a solved cube and
 * reports exactly which pieces differ from solved. A well-formed F2L
 * algorithm should disturb exactly one corner and one edge (the pair going
 * into a single slot) — anything else means the algorithm leaks into other
 * slots/layers and is very likely wrong or mis-transcribed.
 *
 * Run with: npx tsx src/seed/verifyF2L.ts
 */
import { Alg } from 'cubing/alg';
import { cube3x3x3 } from 'cubing/puzzles';
import { F2L_CASES } from './f2lData.js';

interface Candidate {
  caseId: string;
  alg: string;
}

const CANDIDATES: Candidate[] = F2L_CASES.map((c) => ({ caseId: c.caseId, alg: c.alg }));

function diffOrbit(name: string, solved: number[], solvedOri: number[], test: number[], testOri: number[]) {
  const disturbedIndices: number[] = [];
  for (let i = 0; i < solved.length; i++) {
    if (test[i] !== solved[i] || testOri[i] !== solvedOri[i]) {
      disturbedIndices.push(i);
    }
  }
  return { name, disturbedIndices };
}

async function main() {
  const kpuzzle = await cube3x3x3.kpuzzle();
  const solved = kpuzzle.defaultPattern();
  const solvedData = solved.patternData;

  console.log('Orbits:', Object.keys(solvedData));
  for (const [name, orbit] of Object.entries(solvedData)) {
    console.log(`  ${name}: ${orbit.pieces.length} pieces`);
  }
  console.log();

  const rows: string[] = [];
  let failures = 0;

  for (const { caseId, alg } of CANDIDATES) {
    try {
      const setupAlg = Alg.fromString(alg).invert().toString();
      const casePattern = solved.applyAlg(setupAlg);
      const caseData = casePattern.patternData;

      const counts: string[] = [];
      let centersTouched = 0;
      for (const [name, orbit] of Object.entries(solvedData)) {
        const testOrbit = caseData[name];
        const { disturbedIndices } = diffOrbit(
          name,
          orbit.pieces,
          orbit.orientation,
          testOrbit.pieces,
          testOrbit.orientation,
        );
        if (name === 'CENTERS') centersTouched = disturbedIndices.length;
        counts.push(`${name}=${disturbedIndices.length}`);
      }

      const roundTrip = casePattern.applyAlg(alg).isIdentical(solved);
      const flag = centersTouched > 0 || !roundTrip ? '  <-- CHECK' : '';
      rows.push(`${caseId.padEnd(8)} ${counts.join(' ')}  roundTrip=${roundTrip}${flag}`);
      if (centersTouched > 0 || !roundTrip) failures++;
    } catch (err) {
      rows.push(`${caseId.padEnd(8)} PARSE/APPLY ERROR: ${(err as Error).message}  <-- CHECK`);
      failures++;
    }
  }

  console.log(rows.join('\n'));
  console.log(`\n${CANDIDATES.length} cases checked, ${failures} flagged for review.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
