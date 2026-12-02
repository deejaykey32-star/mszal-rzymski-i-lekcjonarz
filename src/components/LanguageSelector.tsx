import { useEffect, useMemo, useRef, useState } from 'react';
import { Check, ChevronDown, Languages, Loader2, RotateCcw, Search, X } from 'lucide-react';
import {
  findLanguageOption,
  LANGUAGES,
  LanguageOption,
} from '../lib/translation';

interface LanguageSelectorProps {
  currentLanguage: string;
  isTranslating: boolean;
  translationError: string | null;
  onSelectLanguage: (langCode: string) => void;
}

export function LanguageSelector({
  currentLanguage,
  isTranslating,
  translationError,
  onSelectLanguage,
}: LanguageSelectorProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const containerRef = useRef<HTMLDivElement | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  const activeOption = useMemo(
    () => findLanguageOption(currentLanguage),
    [currentLanguage]
  );

  const displayLabel = activeOption
    ? activeOption.code === 'pl'
      ? 'Polski'
      : activeOption.nativeName
    : currentLanguage.toUpperCase();

  useEffect(() => {
    if (!open) return;
    const timer = window.setTimeout(() => {
      searchInputRef.current?.focus();
    }, 30);

    const handleClickOutside = (ev: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(ev.target as Node)
      ) {
        setOpen(false);
      }
    };

    const handleKeyDown = (ev: KeyboardEvent) => {
      if (ev.key === 'Escape') {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  const trimmedQuery = query.trim().toLowerCase();

  const filtered = useMemo(() => {
    if (!trimmedQuery) return LANGUAGES;
    return LANGUAGES.filter(
      (l) =>
        l.nativeName.toLowerCase().includes(trimmedQuery) ||
        l.polishName.toLowerCase().includes(trimmedQuery) ||
        l.englishName.toLowerCase().includes(trimmedQuery) ||
        l.code.toLowerCase().includes(trimmedQuery)
    );
  }, [trimmedQuery]);

  const popularList = useMemo(
    () => (trimmedQuery ? [] : filtered.filter((l) => l.popular)),
    [filtered, trimmedQuery]
  );

  const otherList = useMemo(
    () => (trimmedQuery ? filtered : filtered.filter((l) => !l.popular)),
    [filtered, trimmedQuery]
  );

  const canUseCustomCode =
    trimmedQuery.length >= 2 &&
    trimmedQuery.length <= 10 &&
    /^[a-z]{2,3}(-[a-z]{2,4})?$/i.test(trimmedQuery) &&
    !LANGUAGES.some((l) => l.code.toLowerCase() === trimmedQuery);

  const handleChoose = (code: string) => {
    setOpen(false);
    setQuery('');
    onSelectLanguage(code);
  };

  const renderItem = (lang: LanguageOption) => {
    const isSelected = lang.code.toLowerCase() === currentLanguage.toLowerCase();
    return (
      <button
        key={lang.code}
        type="button"
        onClick={() => handleChoose(lang.code)}
        className={`w-full text-left px-3 py-2 text-xs flex items-center justify-between gap-2 transition-colors cursor-pointer ${
          isSelected
            ? 'bg-red-800/10 text-red-900 dark:bg-red-950/50 dark:text-red-200 font-semibold'
            : 'text-stone-800 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800/80'
        }`}
      >
        <div className="min-w-0 flex-1">
          <div className="truncate">{lang.nativeName}</div>
          <div className="text-[11px] text-stone-500 dark:text-stone-400 truncate">
            {lang.polishName} · {lang.englishName} ({lang.code})
          </div>
        </div>
        {isSelected && (
          <Check className="w-3.5 h-3.5 shrink-0 text-red-800 dark:text-red-400" />
        )}
      </button>
    );
  };

  return (
    <div
      ref={containerRef}
      translate="no"
      className="relative notranslate"
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label="Wybierz język tłumaczenia"
        title="Przetłumacz treść na dowolny język"
        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-medium border transition-colors cursor-pointer ${
          currentLanguage !== 'pl'
            ? 'border-red-800/40 bg-red-800/10 text-red-900 dark:border-red-500/40 dark:bg-red-950/40 dark:text-red-300'
            : 'border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-300 hover:bg-stone-200/60 dark:hover:bg-stone-800'
        }`}
      >
        {isTranslating ? (
          <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
        ) : (
          <Languages className="w-3.5 h-3.5" aria-hidden="true" />
        )}
        <span className="max-w-[92px] truncate">{displayLabel}</span>
        <ChevronDown
          className={`w-3 h-3 transition-transform ${open ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div
          role="dialog"
          aria-label="Wybór języka tłumaczenia"
          className="absolute right-0 mt-1.5 w-72 sm:w-80 rounded-lg border border-stone-200 dark:border-stone-700 bg-[var(--missal-paper)] shadow-xl z-50 overflow-hidden"
        >
          <div className="p-2.5 border-b border-stone-200 dark:border-stone-800 bg-[var(--missal-surface)]/60">
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="text-xs font-semibold text-stone-800 dark:text-stone-100">
                Język / Language
              </span>
              {currentLanguage !== 'pl' && (
                <button
                  type="button"
                  onClick={() => handleChoose('pl')}
                  className="inline-flex items-center gap-1 text-[11px] font-medium text-red-800 dark:text-red-400 hover:underline cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  Oryginał (PL)
                </button>
              )}
            </div>

            <div className="relative">
              <Search className="w-3.5 h-3.5 text-stone-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                ref={searchInputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Szukaj języka lub wpisz kod ISO (np. en, la, de)..."
                className="w-full pl-8 pr-7 py-1.5 text-xs rounded border border-stone-300 dark:border-stone-700 bg-[var(--missal-paper)] text-stone-900 dark:text-stone-100 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-red-800/40"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Wyczyść wyszukiwanie"
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {translationError && (
              <p className="mt-2 text-[11px] text-red-700 dark:text-red-400">
                {translationError}
              </p>
            )}
          </div>

          <div className="max-h-72 overflow-y-auto divide-y divide-stone-100 dark:divide-stone-800/70">
            {popularList.length > 0 && (
              <div>
                <div className="px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400 bg-stone-100/70 dark:bg-stone-900/50">
                  Popularne języki
                </div>
                <div className="divide-y divide-stone-100 dark:divide-stone-800/50">
                  {popularList.map(renderItem)}
                </div>
              </div>
            )}

            {otherList.length > 0 && (
              <div>
                {!trimmedQuery && (
                  <div className="px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400 bg-stone-100/70 dark:bg-stone-900/50">
                    Wszystkie języki ({otherList.length})
                  </div>
                )}
                <div className="divide-y divide-stone-100 dark:divide-stone-800/50">
                  {otherList.map(renderItem)}
                </div>
              </div>
            )}

            {canUseCustomCode && (
              <button
                type="button"
                onClick={() => handleChoose(trimmedQuery)}
                className="w-full text-left px-3 py-2.5 text-xs text-red-900 dark:text-red-300 hover:bg-red-800/10 cursor-pointer font-medium"
              >
                Przetłumacz na kod języka: <span className="font-mono uppercase">{trimmedQuery}</span>
              </button>
            )}

            {filtered.length === 0 && !canUseCustomCode && (
              <div className="px-3 py-6 text-center text-xs text-stone-500 dark:text-stone-400">
                Nie znaleziono języka „{query}”. Wpisz nazwę po polsku/angielsku lub kod ISO (np. <span className="font-mono">es</span>, <span className="font-mono">la</span>).
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
