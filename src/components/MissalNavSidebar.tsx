import {
  BookOpen,
  Bookmark,
  CalendarDays,
  Heart,
  Sparkles,
  ScrollText,
  X,
} from 'lucide-react';
import {
  ActiveSectionTab,
  LiturgicalDay,
  MissalRibbon,
} from '../types/liturgy';

interface MissalNavSidebarProps {
  activeTab: ActiveSectionTab;
  onSelectTab: (tab: ActiveSectionTab) => void;
  onScrollToAnchor: (anchorId: string, targetTab?: ActiveSectionTab) => void;
  ribbons: MissalRibbon[];
  onActivateRibbon: (ribbon: MissalRibbon) => void;
  onRemoveRibbon: (id: string) => void;
  favoritesCount: number;
  liturgicalDay: LiturgicalDay;
}

const SECTION_ITEMS: Array<{
  tab: ActiveSectionTab;
  label: string;
  description: string;
  icon: typeof BookOpen;
}> = [
  {
    tab: 'FULL_MASS',
    label: 'Obrzędy Mszy Świętej',
    description: 'Pełny porządek i czytania',
    icon: ScrollText,
  },
  {
    tab: 'READINGS',
    label: 'Liturgia Słowa',
    description: 'Czytania, psalm i Ewangelia',
    icon: BookOpen,
  },
  {
    tab: 'EUCHARISTIC_LITURGY',
    label: 'Liturgia Eucharystyczna',
    description: 'Prefacje, Modlitwy I–V, Komunia',
    icon: Sparkles,
  },
  {
    tab: 'ADDITIONAL_PRAYERS',
    label: 'Dodatkowe modlitwy',
    description: 'Przygotowanie, dziękczynienie, hymny',
    icon: Heart,
  },
  {
    tab: 'CALENDAR',
    label: 'Kalendarz liturgiczny',
    description: 'Daty ruchome i święta w Polsce',
    icon: CalendarDays,
  },
  {
    tab: 'FAVORITES',
    label: 'Ulubione i zakładki',
    description: 'Zapisane teksty i wstążki',
    icon: Bookmark,
  },
];

const MASS_OUTLINE = [
  { id: 'obrzedy-wstepne', index: '01.', label: 'Obrzędy wstępne', tab: 'FULL_MASS' as ActiveSectionTab },
  { id: 'liturgia-slowa', index: '02.', label: 'Liturgia Słowa', tab: 'READINGS' as ActiveSectionTab },
  { id: 'przygotowanie-darow', index: '03.', label: 'Przygotowanie darów i Prefacja', tab: 'EUCHARISTIC_LITURGY' as ActiveSectionTab },
  { id: 'modlitwa-eucharystyczna', index: '04.', label: 'Modlitwa Eucharystyczna', tab: 'EUCHARISTIC_LITURGY' as ActiveSectionTab },
  { id: 'obrzedy-komunii', index: '05.', label: 'Obrzędy Komunii', tab: 'EUCHARISTIC_LITURGY' as ActiveSectionTab },
  { id: 'obrzedy-zakonczenia', index: '06.', label: 'Obrzędy zakończenia', tab: 'FULL_MASS' as ActiveSectionTab },
];

const RIBBON_DOT_STYLES: Record<MissalRibbon['color'], string> = {
  crimson: 'bg-red-800 dark:bg-red-500',
  gold: 'bg-amber-600 dark:bg-amber-400',
  green: 'bg-emerald-700 dark:bg-emerald-500',
  purple: 'bg-purple-800 dark:bg-purple-400',
};

export function MissalNavSidebar({
  activeTab,
  onSelectTab,
  onScrollToAnchor,
  ribbons,
  onActivateRibbon,
  onRemoveRibbon,
  favoritesCount,
  liturgicalDay,
}: MissalNavSidebarProps) {
  return (
    <>
      {/* Mobile / Tablet horizontal Tab Bar */}
      <div className="lg:hidden border-b border-stone-200 dark:border-stone-800 bg-[var(--missal-surface)]/70 no-print">
        <div className="max-w-7xl mx-auto px-4 py-2 flex items-center gap-1.5 overflow-x-auto">
          {SECTION_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.tab;
            return (
              <button
                key={item.tab}
                type="button"
                onClick={() => onSelectTab(item.tab)}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-stone-900 text-stone-50 dark:bg-stone-100 dark:text-stone-900'
                    : 'text-stone-700 dark:text-stone-300 hover:bg-stone-200/70 dark:hover:bg-stone-800'
                }`}
              >
                <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{item.label}</span>
                {item.tab === 'FAVORITES' && favoritesCount > 0 && (
                  <span className="tabular-nums opacity-75">({favoritesCount})</span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Desktop Left Missal Sidebar Rail */}
      <aside
        aria-label="Sekcje Mszału i zakładki"
        className="hidden lg:block w-72 shrink-0 no-print"
      >
        <div className="sticky top-6 space-y-6">
          {/* Primary Section Switcher */}
          <div className="border border-stone-200 dark:border-stone-800 rounded-lg bg-[var(--missal-surface)]/55 p-3">
            <p className="px-2 pb-2 text-xs font-semibold text-stone-500 dark:text-stone-400 tracking-wide">
              Sekcje Mszału
            </p>
            <nav className="space-y-1">
              {SECTION_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.tab;
                return (
                  <button
                    key={item.tab}
                    type="button"
                    onClick={() => onSelectTab(item.tab)}
                    className={`w-full text-left px-2.5 py-2 rounded-md transition-colors flex items-start gap-2.5 cursor-pointer ${
                      isActive
                        ? 'bg-stone-900 text-stone-50 dark:bg-stone-100 dark:text-stone-900'
                        : 'text-stone-800 dark:text-stone-200 hover:bg-stone-200/60 dark:hover:bg-stone-800/70'
                    }`}
                  >
                    <Icon
                      className={`w-4 h-4 mt-0.5 shrink-0 ${
                        isActive
                          ? 'text-red-300 dark:text-red-700'
                          : 'text-stone-500 dark:text-stone-400'
                      }`}
                      aria-hidden="true"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-medium leading-tight truncate">
                          {item.label}
                        </span>
                        {item.tab === 'FAVORITES' && favoritesCount > 0 && (
                          <span className="text-xs tabular-nums opacity-80">
                            {favoritesCount}
                          </span>
                        )}
                      </div>
                      <p
                        className={`text-xs mt-0.5 truncate ${
                          isActive
                            ? 'text-stone-300 dark:text-stone-600'
                            : 'text-stone-500 dark:text-stone-400'
                        }`}
                      >
                        {item.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Quick Outline of Mass Parts */}
          <div className="border border-stone-200 dark:border-stone-800 rounded-lg p-3">
            <p className="px-2 pb-2 text-xs font-semibold text-stone-500 dark:text-stone-400 tracking-wide">
              Porządek Mszy Świętej
            </p>
            <div className="space-y-0.5">
              {MASS_OUTLINE.map((part) => (
                <button
                  key={part.id}
                  type="button"
                  onClick={() =>
                    onScrollToAnchor(
                      part.id,
                      activeTab === 'FULL_MASS' ? 'FULL_MASS' : part.tab
                    )
                  }
                  className="w-full text-left px-2 py-1.5 rounded text-xs text-stone-700 dark:text-stone-300 hover:bg-stone-200/60 dark:hover:bg-stone-800/60 flex items-baseline gap-2 transition-colors cursor-pointer"
                >
                  <span className="tabular-nums font-medium rubric shrink-0">
                    {part.index}
                  </span>
                  <span className="truncate">{part.label}</span>
                </button>
              ))}
            </div>
            <div className="mt-3 pt-2.5 border-t border-stone-200 dark:border-stone-800 px-2 text-xs text-stone-500 dark:text-stone-400 space-y-1">
              <div className="flex justify-between">
                <span>Gloria:</span>
                <span className="font-medium text-stone-800 dark:text-stone-200">
                  {liturgicalDay.hasGloria ? 'Odmawia się' : 'Opuszcza się'}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Credo:</span>
                <span className="font-medium text-stone-800 dark:text-stone-200">
                  {liturgicalDay.hasCredo ? 'Odmawia się' : 'Opuszcza się'}
                </span>
              </div>
            </div>
          </div>

          {/* Wstążki mszalne (Missal Bookmark Ribbons) */}
          <div className="border border-stone-200 dark:border-stone-800 rounded-lg p-3">
            <div className="flex items-center justify-between px-2 pb-2">
              <p className="text-xs font-semibold text-stone-500 dark:text-stone-400 tracking-wide">
                Wstążki mszalne
              </p>
              <button
                type="button"
                onClick={() => onSelectTab('FAVORITES')}
                className="text-xs text-red-800 dark:text-red-400 hover:underline cursor-pointer"
              >
                Zarządzaj
              </button>
            </div>
            {ribbons.length === 0 ? (
              <p className="px-2 py-1 text-xs text-stone-500 dark:text-stone-400">
                Brak przypiętych wstążek.
              </p>
            ) : (
              <div className="space-y-1">
                {ribbons.map((ribbon) => (
                  <div
                    key={ribbon.id}
                    className="group flex items-center justify-between gap-1 rounded hover:bg-stone-200/60 dark:hover:bg-stone-800/60 px-2 py-1.5"
                  >
                    <button
                      type="button"
                      onClick={() => onActivateRibbon(ribbon)}
                      className="flex items-center gap-2 text-left min-w-0 flex-1 cursor-pointer"
                    >
                      <span
                        className={`w-2 h-2 rounded-xs shrink-0 ${RIBBON_DOT_STYLES[ribbon.color]}`}
                        aria-hidden="true"
                      />
                      <span className="text-xs font-medium text-stone-800 dark:text-stone-200 truncate">
                        {ribbon.label}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onRemoveRibbon(ribbon.id)}
                      aria-label={`Usuń zakładkę ${ribbon.label}`}
                      className="opacity-0 group-hover:opacity-100 p-0.5 text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 transition-opacity cursor-pointer"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </aside>
    </>
  );
}
