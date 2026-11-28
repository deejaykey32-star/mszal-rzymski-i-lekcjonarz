import { ActiveSectionTab } from '../types/liturgy';

interface TopBarProps {
  activeTab: ActiveSectionTab;
  onSelectTab: (tab: ActiveSectionTab) => void;
  onGoToToday: () => void;
}

const NAV_LINKS: Array<{ tab: ActiveSectionTab; label: string }> = [
  { tab: 'FULL_MASS', label: 'Pełny Mszał' },
  { tab: 'READINGS', label: 'Czytania' },
  { tab: 'CALENDAR', label: 'Kalendarz' },
  { tab: 'FAVORITES', label: 'Ulubione' },
];

export function TopBar({ activeTab, onSelectTab, onGoToToday }: TopBarProps) {
  return (
    <header className="border-b border-stone-200 dark:border-stone-800 bg-[var(--missal-paper)] no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        <button
          type="button"
          onClick={() => onSelectTab('FULL_MASS')}
          className="font-display text-2xl font-semibold tracking-tight text-stone-900 dark:text-stone-100 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-800 rounded"
        >
          Mszał Rzymski
        </button>

        <nav
          aria-label="Nawigacja główna"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-stone-600 dark:text-stone-400"
        >
          {NAV_LINKS.map((item) => {
            const isActive = activeTab === item.tab;
            return (
              <button
                key={item.tab}
                type="button"
                onClick={() => onSelectTab(item.tab)}
                className={`py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
                  isActive
                    ? 'border-red-800 dark:border-red-400 text-stone-900 dark:text-stone-100 font-semibold'
                    : 'border-transparent hover:text-stone-900 dark:hover:text-stone-100'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onGoToToday}
            className="px-4 py-2 text-xs font-semibold text-white bg-red-800 hover:bg-red-900 dark:bg-red-700 dark:hover:bg-red-600 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-red-800"
          >
            Dzisiejsza Msza
          </button>
        </div>
      </div>
    </header>
  );
}
