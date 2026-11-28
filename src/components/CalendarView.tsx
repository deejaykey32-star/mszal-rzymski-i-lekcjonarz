import { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Search } from 'lucide-react';
import {
  getLiturgicalYearKeyDates,
  getMonthLiturgicalDays,
} from '../lib/liturgicalCalendar';
import { LiturgicalColor, LiturgicalDay } from '../types/liturgy';

interface CalendarViewProps {
  selectedDateIso: string;
  onSelectDate: (iso: string) => void;
}

const MONTH_NAMES_PL = [
  'Styczeń',
  'Luty',
  'Marzec',
  'Kwiecień',
  'Maj',
  'Czerwiec',
  'Lipiec',
  'Sierpień',
  'Wrzesień',
  'Październik',
  'Listopad',
  'Grudzień',
];

const SHORT_WEEKDAYS_PL = ['Pn', 'Wt', 'Śr', 'Cz', 'Pt', 'Sb', 'Nd'];

const COLOR_BAR: Record<LiturgicalColor, string> = {
  green: 'bg-emerald-700',
  purple: 'bg-purple-800',
  white: 'bg-amber-400',
  red: 'bg-red-800',
  rose: 'bg-pink-700',
  black: 'bg-stone-900',
};

export function CalendarView({
  selectedDateIso,
  onSelectDate,
}: CalendarViewProps) {
  const initialDate = useMemo(() => {
    const [y, m] = selectedDateIso.split('-').map(Number);
    return { year: y, month: m };
  }, [selectedDateIso]);

  const [viewYear, setViewYear] = useState(initialDate.year);
  const [viewMonth, setViewMonth] = useState(initialDate.month);
  const [searchQuery, setSearchQuery] = useState('');

  const monthDays = useMemo(
    () => getMonthLiturgicalDays(viewYear, viewMonth),
    [viewYear, viewMonth]
  );

  const keyMovableDates = useMemo(
    () => getLiturgicalYearKeyDates(viewYear),
    [viewYear]
  );

  // Monday-first grid offset (Monday = 0 .. Sunday = 6)
  const leadingEmptyCells = useMemo(() => {
    if (monthDays.length === 0) return 0;
    const dow = monthDays[0].dayOfWeek; // 0=Sun..6=Sat
    return dow === 0 ? 6 : dow - 1;
  }, [monthDays]);

  const filteredKeyDates = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return keyMovableDates;
    return keyMovableDates.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.day.title.toLowerCase().includes(q) ||
        item.day.seasonNamePl.toLowerCase().includes(q)
    );
  }, [keyMovableDates, searchQuery]);

  const goPrevMonth = () => {
    if (viewMonth === 1) {
      setViewYear((y) => y - 1);
      setViewMonth(12);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const goNextMonth = () => {
    if (viewMonth === 12) {
      setViewYear((y) => y + 1);
      setViewMonth(1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const renderCell = (d: LiturgicalDay) => {
    const isSelected = d.dateIso === selectedDateIso;
    const isSunday = d.dayOfWeek === 0;
    return (
      <button
        key={d.dateIso}
        type="button"
        onClick={() => onSelectDate(d.dateIso)}
        className={`text-left p-2 sm:p-2.5 min-h-[88px] rounded-md border transition-colors flex flex-col justify-between cursor-pointer ${
          isSelected
            ? 'border-red-800 bg-red-800/10 dark:border-red-500 dark:bg-red-950/30'
            : 'border-stone-200 dark:border-stone-800 hover:bg-stone-200/50 dark:hover:bg-stone-800/50 bg-[var(--missal-paper)]'
        }`}
      >
        <div className="flex items-center justify-between gap-1 w-full">
          <span
            className={`text-sm font-semibold tabular-nums ${
              isSunday || d.rank === 'SOLEMNITY'
                ? 'rubric'
                : 'text-stone-900 dark:text-stone-100'
            }`}
          >
            {d.day}
          </span>
          <span
            title={`Kolor ${d.colorNamePl}`}
            className={`w-2.5 h-2.5 rounded-xs shrink-0 ${COLOR_BAR[d.color]}`}
          />
        </div>

        <div className="mt-1.5 space-y-0.5">
          <p className="text-[11px] leading-snug text-stone-800 dark:text-stone-200 line-clamp-2 font-medium">
            {d.title}
          </p>
          <p className="text-[10px] text-stone-500 dark:text-stone-400 truncate">
            {d.rankNamePl}
          </p>
        </div>
      </button>
    );
  };

  return (
    <div className="space-y-8 pb-16">
      <header className="pb-4 border-b border-stone-200 dark:border-stone-800 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="font-ui text-xs font-semibold rubric">
            Kalendarz Liturgiczny Diecezji Polskich
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-stone-900 dark:text-stone-100 mt-1">
            {MONTH_NAMES_PL[viewMonth - 1]} {viewYear}
          </h1>
          <p className="text-xs text-stone-500 dark:text-stone-400 mt-1">
            Automatyczne obliczanie dat ruchomych, cyklu czytań A/B/C oraz I/II i wspomnień w Polsce
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={goPrevMonth}
            aria-label="Poprzedni miesiąc"
            className="p-2 rounded border border-stone-300 dark:border-stone-700 hover:bg-stone-200/60 dark:hover:bg-stone-800 cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <select
            aria-label="Wybierz rok"
            value={viewYear}
            onChange={(e) => setViewYear(Number(e.target.value))}
            className="px-3 py-1.5 rounded border border-stone-300 dark:border-stone-700 bg-[var(--missal-paper)] text-sm font-medium tabular-nums cursor-pointer"
          >
            {[2024, 2025, 2026, 2027, 2028, 2029, 2030].map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={goNextMonth}
            aria-label="Następny miesiąc"
            className="p-2 rounded border border-stone-300 dark:border-stone-700 hover:bg-stone-200/60 dark:hover:bg-stone-800 cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Monthly Grid */}
      <div>
        <div className="grid grid-cols-7 gap-1.5 mb-1.5">
          {SHORT_WEEKDAYS_PL.map((wd, idx) => (
            <div
              key={wd}
              className={`text-center text-xs font-semibold py-1 ${
                idx === 6 ? 'rubric' : 'text-stone-500 dark:text-stone-400'
              }`}
            >
              {wd}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-1.5">
          {Array.from({ length: leadingEmptyCells }).map((_, idx) => (
            <div
              key={`empty-${idx}`}
              className="hidden md:block min-h-[88px] rounded-md bg-[var(--missal-surface)]/30"
            />
          ))}
          {monthDays.map(renderCell)}
        </div>
      </div>

      {/* Movable Feasts & Key Solemnities of the Year */}
      <section className="pt-4 border-t border-stone-200 dark:border-stone-800 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-semibold text-stone-900 dark:text-stone-100">
              Główne uroczystości i daty ruchome ({viewYear})
            </h2>
            <p className="text-xs text-stone-500 dark:text-stone-400">
              Kliknij dowolną uroczystość, aby otworzyć jej pełne czytania i formularz mszalny.
            </p>
          </div>
          <div className="relative w-full sm:w-64">
            <Search
              className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Szukaj święta lub okresu..."
              className="w-full pl-9 pr-3 py-1.5 text-sm rounded border border-stone-300 dark:border-stone-700 bg-[var(--missal-paper)] text-stone-900 dark:text-stone-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-800"
            />
          </div>
        </div>

        <div className="divide-y divide-stone-200 dark:divide-stone-800 border border-stone-200 dark:border-stone-800 rounded-lg">
          {filteredKeyDates.length === 0 ? (
            <p className="p-4 text-sm text-stone-500 dark:text-stone-400">
              Brak pasujących uroczystości w roku {viewYear}.
            </p>
          ) : (
            filteredKeyDates.map(({ label, day }) => (
              <button
                key={`${label}-${day.dateIso}`}
                type="button"
                onClick={() => onSelectDate(day.dateIso)}
                className="w-full text-left px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-stone-200/45 dark:hover:bg-stone-800/45 transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className={`w-2.5 h-2.5 rounded-xs shrink-0 ${COLOR_BAR[day.color]}`}
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-stone-900 dark:text-stone-100 truncate">
                      {label}
                    </p>
                    <p className="text-xs text-stone-500 dark:text-stone-400 truncate">
                      {day.seasonNamePl} · Cykl {day.sundayCycle} · Kolor {day.colorNamePl}
                    </p>
                  </div>
                </div>
                <span className="text-xs font-medium tabular-nums text-stone-700 dark:text-stone-300 shrink-0">
                  {day.formattedDatePl} ({day.weekdayNamePl})
                </span>
              </button>
            ))
          )}
        </div>
      </section>
    </div>
  );
}
