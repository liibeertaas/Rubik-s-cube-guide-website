import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import type { LocalizedAlgCase } from '@/lib/api';
import { CubePlayer } from './CubePlayer';

function DifficultyDots({ level }: { level: number }) {
  return (
    <span aria-label={`${level}/5`} className="text-xs tracking-wider" style={{ color: 'var(--accent)' }}>
      {'●'.repeat(level)}
      <span style={{ color: 'var(--border)' }}>{'●'.repeat(Math.max(0, 5 - level))}</span>
    </span>
  );
}

export interface CaseCardProps {
  algCase: LocalizedAlgCase;
  /** Omit entirely to hide the "learned" toggle (e.g. when signed out). */
  learned?: boolean;
  onToggleLearned?: () => void;
}

function CopyAlgButton({ notation }: { notation: string }) {
  const { t } = useTranslation();
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => () => clearTimeout(timerRef.current), []);

  function copy() {
    navigator.clipboard.writeText(notation).then(() => {
      setCopied(true);
      clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setCopied(false), 1500);
    });
  }

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={t('case.copy')}
      title={t('case.copy')}
      className="shrink-0 rounded px-1.5 py-0.5 text-xs text-muted transition-colors hover:text-text"
    >
      {copied ? t('case.copied') : '⧉'}
    </button>
  );
}

export function CaseCard({ algCase, learned, onToggleLearned }: CaseCardProps) {
  const { t } = useTranslation();
  const recommended = algCase.algs.find((a) => a.isRecommended) ?? algCase.algs[0];

  return (
    <div className="flex flex-col rounded-xl border border-border bg-surface p-4">
      <div className="flex justify-center">
        <CubePlayer
          alg={recommended.notation}
          setupAlg={algCase.setupAlg}
          setupAnchor={algCase.setupAnchor}
          stickering={algCase.stickering}
          visualization={algCase.visualization}
          size={150}
          controls={false}
        />
      </div>
      <div className="mt-3 flex items-center justify-between gap-2">
        <h3 className="font-heading text-base font-semibold">{algCase.name}</h3>
        <DifficultyDots level={algCase.difficulty} />
      </div>
      <div className="mt-1 flex items-start justify-between gap-1">
        <p className="alg-notation break-words text-sm text-muted">{recommended.notation}</p>
        <CopyAlgButton notation={recommended.notation} />
      </div>
      <p className="mt-2 text-sm text-muted">{algCase.recognition}</p>

      {onToggleLearned && (
        <button
          type="button"
          onClick={onToggleLearned}
          aria-pressed={!!learned}
          aria-label={t('auth.markLearnedAria')}
          className="mt-3 self-start rounded-full border px-3 py-1 text-xs font-medium transition-colors"
          style={
            learned
              ? { background: 'var(--accent)', color: 'var(--accent-contrast)', borderColor: 'var(--accent)' }
              : { borderColor: 'var(--border)', color: 'var(--muted)' }
          }
        >
          {learned ? `✓ ${t('auth.markLearned')}` : t('auth.markLearned')}
        </button>
      )}
    </div>
  );
}
