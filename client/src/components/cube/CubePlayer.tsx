import { useEffect, useRef, useState } from 'react';
import type { TwistyPlayer as TwistyPlayerInstance } from 'cubing/twisty';

export type CubeStickering = 'OLL' | 'PLL' | 'F2L' | 'LS' | 'Cross' | 'full';
export type CubeVisualization = '3D' | '2D-LL';
export type CubeSetupAnchor = 'start' | 'end';
export type CubeBackView = 'none' | 'top-right' | 'side-by-side';
export type CubeHintFacelets = 'floating' | 'none';

export interface CubePlayerProps {
  /** Algorithm to play, in WCA notation (e.g. "R U R' U R U2' R'"). */
  alg: string;
  /** Scramble applied before `alg` to reach the case's starting state. */
  setupAlg?: string;
  /** Where the setup lands on the playback timeline. Defaults to 'end'. */
  setupAnchor?: CubeSetupAnchor;
  /** Highlights only the facelets relevant to this case group. */
  stickering?: CubeStickering;
  /** '3D' for the interactive cube, '2D-LL' for a flat last-layer diagram. */
  visualization?: CubeVisualization;
  /** Square size in pixels. */
  size?: number;
  /** Show play/pause/scrubber controls. */
  controls?: boolean;
  hintFacelets?: CubeHintFacelets;
  backView?: CubeBackView;
  className?: string;
}

const VISUALIZATION_MAP: Record<CubeVisualization, '3D' | 'experimental-2D-LL'> = {
  '3D': '3D',
  '2D-LL': 'experimental-2D-LL',
};

export function CubePlayer({
  alg,
  setupAlg,
  setupAnchor = 'end',
  stickering,
  visualization = '3D',
  size = 280,
  controls = true,
  hintFacelets = 'floating',
  backView = 'none',
  className,
}: CubePlayerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<TwistyPlayerInstance | null>(null);
  const [ready, setReady] = useState(false);
  const [inView, setInView] = useState(false);

  // Grids can list dozens of cases at once; browsers cap concurrent WebGL
  // contexts (~16), so only mount the real player once its card is
  // actually scrolled into view instead of all at once.
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: '200px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;
    let cancelled = false;

    import('cubing/twisty').then(({ TwistyPlayer }) => {
      if (cancelled || !containerRef.current) return;

      const player = new TwistyPlayer({
        puzzle: '3x3x3',
        alg,
        experimentalSetupAlg: setupAlg,
        experimentalSetupAnchor: setupAnchor,
        experimentalStickering: stickering ?? null,
        visualization: VISUALIZATION_MAP[visualization],
        background: 'none',
        controlPanel: controls ? 'bottom-row' : 'none',
        hintFacelets,
        backView,
      });
      player.style.width = '100%';
      player.style.height = '100%';

      containerRef.current.appendChild(player);
      playerRef.current = player;
      setReady(true);
    });

    return () => {
      cancelled = true;
      playerRef.current?.remove();
      playerRef.current = null;
      setReady(false);
    };
    // Player is created once `inView` flips true; prop changes after that are
    // pushed via the setters below instead of tearing down the WebGL context.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView]);

  useEffect(() => {
    if (playerRef.current) playerRef.current.alg = alg;
  }, [alg, ready]);

  useEffect(() => {
    if (playerRef.current) playerRef.current.experimentalSetupAlg = setupAlg ?? '';
  }, [setupAlg, ready]);

  useEffect(() => {
    if (playerRef.current) playerRef.current.experimentalSetupAnchor = setupAnchor;
  }, [setupAnchor, ready]);

  useEffect(() => {
    if (playerRef.current) playerRef.current.experimentalStickering = stickering ?? 'full';
  }, [stickering, ready]);

  useEffect(() => {
    if (playerRef.current) playerRef.current.visualization = VISUALIZATION_MAP[visualization];
  }, [visualization, ready]);

  useEffect(() => {
    if (playerRef.current) playerRef.current.hintFacelets = hintFacelets;
  }, [hintFacelets, ready]);

  useEffect(() => {
    if (playerRef.current) playerRef.current.backView = backView;
  }, [backView, ready]);

  return (
    <div
      ref={containerRef}
      className={className}
      style={{ width: size, height: size, position: 'relative' }}
      aria-busy={!ready}
    >
      {!ready && (
        <div
          className="absolute inset-0 animate-pulse rounded-lg border border-border"
          style={{ background: 'var(--surface-raised)' }}
        />
      )}
    </div>
  );
}
