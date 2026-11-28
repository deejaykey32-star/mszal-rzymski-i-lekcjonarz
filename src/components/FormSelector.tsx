interface FormOptionItem {
  id: string;
  shortLabel: string;
  label?: string;
}

interface FormSelectorProps {
  title: string;
  options: FormOptionItem[];
  selectedId: string;
  onChange: (id: string) => void;
  variant?: 'segmented' | 'select';
}

export function FormSelector({
  title,
  options,
  selectedId,
  onChange,
  variant = 'segmented',
}: FormSelectorProps) {
  if (variant === 'select') {
    return (
      <div className="my-3 flex flex-col sm:flex-row sm:items-center gap-2 py-2.5 px-3 rounded-md border border-stone-200 dark:border-stone-800 bg-[var(--missal-surface)]/50 no-print">
        <label className="text-xs font-semibold text-stone-600 dark:text-stone-300 shrink-0">
          {title}:
        </label>
        <select
          value={selectedId}
          onChange={(e) => onChange(e.target.value)}
          className="flex-1 min-w-0 bg-[var(--missal-paper)] border border-stone-300 dark:border-stone-700 rounded px-2.5 py-1.5 text-xs sm:text-sm text-stone-900 dark:text-stone-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-800 cursor-pointer"
        >
          {options.map((opt) => (
            <option key={opt.id} value={opt.id}>
              {opt.label || opt.shortLabel}
            </option>
          ))}
        </select>
      </div>
    );
  }

  return (
    <div className="my-3 py-2 px-2.5 rounded-md border border-stone-200 dark:border-stone-800 bg-[var(--missal-surface)]/45 no-print">
      <div className="text-xs font-semibold text-stone-500 dark:text-stone-400 mb-1.5">
        {title}
      </div>
      <div className="flex flex-wrap items-center gap-1">
        {options.map((opt) => {
          const active = opt.id === selectedId;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => onChange(opt.id)}
              title={opt.label || opt.shortLabel}
              className={`px-2.5 py-1.5 rounded text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                active
                  ? 'bg-red-800 text-white dark:bg-red-700'
                  : 'text-stone-700 dark:text-stone-300 hover:bg-stone-200/70 dark:hover:bg-stone-800'
              }`}
            >
              {opt.shortLabel}
            </button>
          );
        })}
      </div>
    </div>
  );
}
