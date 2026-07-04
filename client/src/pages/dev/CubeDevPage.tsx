import { useEffect, useState, type ReactNode } from 'react';
import type { AlgCaseDTO } from '@cubic/shared';
import { CubeDiagram } from '@/components/cube/CubeDiagram';
import { CubePlayer, type CubeStickering } from '@/components/cube/CubePlayer';
import { invertAlg } from '@/lib/cubeAlg';

const SUNE = "R U R' U R U2' R'";
const T_PERM = "R U R' U' R' F R2 U' R' U' R U R' F'";
const F2L_PAIR = "U R U' R'";
const CROSS_SCRAMBLE = "F2 R2 D' R2 D F2";

function DemoCard({ title, description, children }: { title: string; description: string; children: ReactNode }) {
  return (
    <div className="rounded-xl border border-border bg-surface p-5">
      <h3 className="font-heading text-lg font-semibold">{title}</h3>
      <p className="mt-1 text-sm text-muted">{description}</p>
      <div className="mt-4 flex justify-center">{children}</div>
    </div>
  );
}

function useInverted(alg: string): string | undefined {
  const [inverted, setInverted] = useState<string>();
  useEffect(() => {
    let cancelled = false;
    invertAlg(alg).then((value) => {
      if (!cancelled) setInverted(value);
    });
    return () => {
      cancelled = true;
    };
  }, [alg]);
  return inverted;
}

function StickeringDemo({ label, stickering, alg }: { label: string; stickering: CubeStickering; alg: string }) {
  const setupAlg = useInverted(alg);
  return (
    <DemoCard title={label} description={`stickering="${stickering}"`}>
      {setupAlg !== undefined ? (
        <CubePlayer alg={alg} setupAlg={setupAlg} stickering={stickering} size={200} controls={false} />
      ) : (
        <div style={{ width: 200, height: 200 }} />
      )}
    </DemoCard>
  );
}

function ScrambleDemo() {
  const [scramble, setScramble] = useState<string>();

  const generate = () => {
    import('cubing/scramble').then(({ randomScrambleForEvent }) => {
      randomScrambleForEvent('333').then((alg) => setScramble(alg.toString()));
    });
  };

  useEffect(generate, []);

  return (
    <DemoCard title="Випадковий скремб" description="cubing/scramble → randomScrambleForEvent('333')">
      <div className="flex flex-col items-center gap-3">
        {scramble !== undefined ? (
          <CubePlayer alg={scramble} size={220} controls />
        ) : (
          <div style={{ width: 220, height: 220 }} />
        )}
        <p className="alg-notation max-w-xs break-words text-center text-xs text-muted">{scramble}</p>
        <button
          type="button"
          onClick={generate}
          className="rounded-full border border-border px-3 py-1 text-xs font-medium hover:bg-bg"
        >
          Новий скремб
        </button>
      </div>
    </DemoCard>
  );
}

function LivePllCases() {
  const [cases, setCases] = useState<AlgCaseDTO[]>();
  const [error, setError] = useState<string>();

  useEffect(() => {
    fetch('/api/cases?method=cfop&stage=pll&group=PLL&lang=uk&limit=21')
      .then((r) => r.json())
      .then((body) => setCases(body.data))
      .catch((err) => setError(String(err)));
  }, []);

  if (error) return <p className="text-sm text-red-500">Failed to load: {error}</p>;

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-7">
      {cases?.map((c) => (
        <div key={c.caseId} className="rounded-lg border border-border bg-surface p-3 text-center">
          <p className="alg-notation text-xs font-semibold">{c.caseId.replace('PLL-', '')}</p>
          <div className="mt-2 flex justify-center">
            <CubePlayer
              alg={c.algs[0].notation}
              setupAlg={c.setupAlg}
              setupAnchor={c.setupAnchor}
              stickering={c.stickering}
              visualization="3D"
              size={100}
              controls={false}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

export function CubeDevPage() {
  const suneSetup = useInverted(SUNE);

  return (
    <section className="flex flex-col gap-8 py-8">
      <header>
        <h1 className="font-heading text-3xl font-semibold">/dev/cube — CubePlayer demo</h1>
        <p className="mt-2 max-w-2xl text-muted">
          Внутрішня сторінка для перевірки обгортки над <code className="alg-notation">cubing.js</code>: усі режими
          візуалізації, стикеринги, setup-алгоритми та lazy-load.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <DemoCard title="3D, з контролами" description={`alg="${SUNE}"`}>
          <CubePlayer alg={SUNE} size={220} controls />
        </DemoCard>

        <DemoCard title="3D, без контролів" description="controls={false}">
          <CubePlayer alg={SUNE} size={220} controls={false} />
        </DemoCard>

        <DemoCard
          title="Case view (setup + anchor=end)"
          description="experimentalSetupAlg = invert(alg), грає від кейсу до розв'язаного стану"
        >
          {suneSetup !== undefined ? (
            <CubePlayer alg={SUNE} setupAlg={suneSetup} setupAnchor="end" size={220} controls />
          ) : (
            <div style={{ width: 220, height: 220 }} />
          )}
        </DemoCard>

        <DemoCard title="2D-LL (flat)" description='visualization="2D-LL"'>
          {suneSetup !== undefined ? (
            <CubePlayer
              alg={SUNE}
              setupAlg={suneSetup}
              setupAnchor="end"
              visualization="2D-LL"
              size={200}
              controls={false}
            />
          ) : (
            <div style={{ width: 200, height: 200 }} />
          )}
        </DemoCard>

        <StickeringDemo label="OLL stickering" stickering="OLL" alg={SUNE} />
        <StickeringDemo label="PLL stickering" stickering="PLL" alg={T_PERM} />
        <StickeringDemo label="F2L stickering" stickering="F2L" alg={F2L_PAIR} />

        <DemoCard title="Cross stickering" description={`setupAlg="${CROSS_SCRAMBLE}"`}>
          <CubePlayer alg="" setupAlg={CROSS_SCRAMBLE} stickering="Cross" size={200} controls={false} />
        </DemoCard>

        <DemoCard title="CubeDiagram (табличний прев'ю)" description="controls вимкнено за замовчуванням">
          <CubeDiagram alg={SUNE} setupAlg={suneSetup} size={140} />
        </DemoCard>

        <DemoCard title="backView=side-by-side" description="для перевірки задньої грані">
          <CubePlayer alg={SUNE} backView="side-by-side" size={260} controls={false} />
        </DemoCard>

        <ScrambleDemo />
      </div>

      <div>
        <h2 className="font-heading text-2xl font-semibold">21 PLL cases (з API/БД)</h2>
        <p className="mt-1 text-sm text-muted">
          Живі дані з <code className="alg-notation">GET /api/cases</code> — перевірка, що seed-скрипт коректно
          згенерував <code className="alg-notation">setupAlg</code> для кожного кейсу.
        </p>
        <div className="mt-4">
          <LivePllCases />
        </div>
      </div>
    </section>
  );
}
