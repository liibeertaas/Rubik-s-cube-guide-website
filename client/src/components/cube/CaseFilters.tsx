import { useTranslation } from 'react-i18next';
import type { LocalizedAlgCase } from '@/lib/api';

/** Internal/QA tags that shouldn't be exposed as a user-facing filter. */
const HIDDEN_TAGS = new Set(['needs-review']);

export function getFilterableTags(cases: LocalizedAlgCase[]): string[] {
  const tags = new Set<string>();
  for (const c of cases) {
    for (const tag of c.tags) {
      if (!HIDDEN_TAGS.has(tag)) tags.add(tag);
    }
  }
  return [...tags].sort();
}

export function filterCasesByTags(cases: LocalizedAlgCase[], selected: string[]): LocalizedAlgCase[] {
  if (selected.length === 0) return cases;
  return cases.filter((c) => c.tags.some((tag) => selected.includes(tag)));
}

export function CaseFilters({
  tags,
  selected,
  onChange,
}: {
  tags: string[];
  selected: string[];
  onChange: (tags: string[]) => void;
}) {
  const { t } = useTranslation();

  function toggle(tag: string) {
    onChange(selected.includes(tag) ? selected.filter((x) => x !== tag) : [...selected, tag]);
  }

  return (
    <div className="flex flex-wrap gap-2">
      <button
        type="button"
        onClick={() => onChange([])}
        aria-pressed={selected.length === 0}
        className="rounded-full border px-3 py-1 text-xs font-medium transition-colors"
        style={
          selected.length === 0
            ? { background: 'var(--accent)', color: 'var(--accent-contrast)', borderColor: 'var(--accent)' }
            : { borderColor: 'var(--border)', color: 'var(--muted)' }
        }
      >
        {t('stage.filtersAll')}
      </button>
      {tags.map((tag) => (
        <button
          key={tag}
          type="button"
          onClick={() => toggle(tag)}
          aria-pressed={selected.includes(tag)}
          className="rounded-full border px-3 py-1 text-xs font-medium transition-colors"
          style={
            selected.includes(tag)
              ? { background: 'var(--accent)', color: 'var(--accent-contrast)', borderColor: 'var(--accent)' }
              : { borderColor: 'var(--border)', color: 'var(--muted)' }
          }
        >
          {tag}
        </button>
      ))}
    </div>
  );
}
