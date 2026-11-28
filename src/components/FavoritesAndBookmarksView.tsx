import { useState } from 'react';
import { ArrowUpRight, Bookmark, Heart, Plus, Trash2 } from 'lucide-react';
import {
  ActiveSectionTab,
  FavoriteCategory,
  FavoriteItem,
  MissalRibbon,
} from '../types/liturgy';

interface FavoritesAndBookmarksViewProps {
  favorites: FavoriteItem[];
  onRemoveFavorite: (item: FavoriteItem) => void;
  onUpdateFavoriteNote: (id: string, note: string) => void;
  onOpenFavorite: (item: FavoriteItem) => void;
  ribbons: MissalRibbon[];
  onActivateRibbon: (ribbon: MissalRibbon) => void;
  onAddRibbon: (ribbon: MissalRibbon) => void;
  onRemoveRibbon: (id: string) => void;
}

const FILTER_OPTIONS: Array<{ id: 'ALL' | FavoriteCategory; label: string }> = [
  { id: 'ALL', label: 'Wszystkie' },
  { id: 'DAY', label: 'Dni liturgiczne' },
  { id: 'READING', label: 'Czytania' },
  { id: 'EUCHARISTIC_FORM', label: 'Liturgia Eucharystyczna' },
  { id: 'PRAYER', label: 'Dodatkowe modlitwy' },
];

const RIBBON_DOT_STYLES: Record<MissalRibbon['color'], string> = {
  crimson: 'bg-red-800 dark:bg-red-500',
  gold: 'bg-amber-600 dark:bg-amber-400',
  green: 'bg-emerald-700 dark:bg-emerald-500',
  purple: 'bg-purple-800 dark:bg-purple-400',
};

export function FavoritesAndBookmarksView({
  favorites,
  onRemoveFavorite,
  onUpdateFavoriteNote,
  onOpenFavorite,
  ribbons,
  onActivateRibbon,
  onAddRibbon,
  onRemoveRibbon,
}: FavoritesAndBookmarksViewProps) {
  const [filter, setFilter] = useState<'ALL' | FavoriteCategory>('ALL');
  const [newRibbonLabel, setNewRibbonLabel] = useState('');
  const [newRibbonTarget, setNewRibbonTarget] = useState<ActiveSectionTab>('READINGS');
  const [newRibbonColor, setNewRibbonColor] = useState<MissalRibbon['color']>('crimson');

  const filteredFavorites =
    filter === 'ALL'
      ? favorites
      : favorites.filter((f) => f.category === filter);

  const handleCreateRibbon = (e: React.FormEvent) => {
    e.preventDefault();
    const label = newRibbonLabel.trim();
    if (!label) return;
    onAddRibbon({
      id: `ribbon-${Date.now()}`,
      label,
      color: newRibbonColor,
      targetTab: newRibbonTarget,
      targetAnchor:
        newRibbonTarget === 'READINGS'
          ? 'liturgia-slowa'
          : newRibbonTarget === 'EUCHARISTIC_LITURGY'
            ? 'modlitwa-eucharystyczna'
            : undefined,
    });
    setNewRibbonLabel('');
  };

  return (
    <div className="max-w-3xl space-y-10 pb-20">
      <header className="pb-5 border-b border-stone-200 dark:border-stone-800">
        <p className="font-ui text-xs font-semibold rubric">
          Osobista przestrzeń liturgiczna
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-stone-900 dark:text-stone-100 mt-1">
          Ulubione i wstążki mszalne
        </h1>
        <p className="text-sm text-stone-600 dark:text-stone-400 mt-1.5">
          Zapisuj wybrane dni, czytania, modlitwy eucharystyczne i hymny oraz korzystaj ze wstążek szybkiego przełączania między częściami liturgii.
        </p>
      </header>

      {/* Wstążki mszalne */}
      <section className="space-y-4">
        <div>
          <h2 className="font-display text-2xl font-semibold text-stone-900 dark:text-stone-100">
            Wstążki mszalne (Zakładki szybkiego dostępu)
          </h2>
          <p className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">
            Działają jak jedwabne wstążki w mszale — pozwalają jednym kliknięciem przeskoczyć między czytaniami, kanonem i modlitwami dodatkowymi.
          </p>
        </div>

        <div className="divide-y divide-stone-200 dark:divide-stone-800 border border-stone-200 dark:border-stone-800 rounded-lg">
          {ribbons.length === 0 ? (
            <p className="p-4 text-sm text-stone-500 dark:text-stone-400">
              Brak wstążek. Dodaj pierwszą poniżej, aby szybko wracać do wybranych części Mszału.
            </p>
          ) : (
            ribbons.map((ribbon) => (
              <div
                key={ribbon.id}
                className="px-4 py-3 flex items-center justify-between gap-3"
              >
                <button
                  type="button"
                  onClick={() => onActivateRibbon(ribbon)}
                  className="flex items-center gap-3 text-left min-w-0 flex-1 group cursor-pointer"
                >
                  <span
                    className={`w-3 h-3 rounded-xs shrink-0 ${RIBBON_DOT_STYLES[ribbon.color]}`}
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-stone-900 dark:text-stone-100 group-hover:underline truncate">
                      {ribbon.label}
                    </p>
                    <p className="text-xs text-stone-500 dark:text-stone-400">
                      {ribbon.targetTab === 'READINGS'
                        ? 'Liturgia Słowa'
                        : ribbon.targetTab === 'EUCHARISTIC_LITURGY'
                          ? 'Liturgia Eucharystyczna'
                          : ribbon.targetTab === 'ADDITIONAL_PRAYERS'
                            ? 'Dodatkowe modlitwy'
                            : 'Pełny Mszał'}
                      {ribbon.dateIso ? ` · ${ribbon.dateIso}` : ''}
                    </p>
                  </div>
                </button>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => onActivateRibbon(ribbon)}
                    className="px-2.5 py-1 text-xs font-medium text-red-800 dark:text-red-400 hover:bg-stone-200/60 dark:hover:bg-stone-800 rounded cursor-pointer"
                  >
                    Otwórz
                  </button>
                  <button
                    type="button"
                    onClick={() => onRemoveRibbon(ribbon.id)}
                    aria-label={`Usuń wstążkę ${ribbon.label}`}
                    className="p-1.5 text-stone-400 hover:text-red-700 dark:hover:text-red-400 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Form to add a new custom ribbon */}
        <form
          onSubmit={handleCreateRibbon}
          className="p-4 rounded-lg border border-stone-200 dark:border-stone-800 bg-[var(--missal-surface)]/45 space-y-3"
        >
          <p className="text-xs font-semibold text-stone-700 dark:text-stone-300">
            Dodaj nową wstążkę mszalną
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-2">
            <input
              type="text"
              value={newRibbonLabel}
              onChange={(e) => setNewRibbonLabel(e.target.value)}
              placeholder="Np. Niedziela Adwentu — Czytania"
              className="sm:col-span-5 px-3 py-1.5 text-sm rounded border border-stone-300 dark:border-stone-700 bg-[var(--missal-paper)] text-stone-900 dark:text-stone-100"
            />
            <select
              value={newRibbonTarget}
              onChange={(e) => setNewRibbonTarget(e.target.value as ActiveSectionTab)}
              className="sm:col-span-4 px-2.5 py-1.5 text-sm rounded border border-stone-300 dark:border-stone-700 bg-[var(--missal-paper)] text-stone-900 dark:text-stone-100 cursor-pointer"
            >
              <option value="READINGS">Liturgia Słowa</option>
              <option value="EUCHARISTIC_LITURGY">Liturgia Eucharystyczna</option>
              <option value="ADDITIONAL_PRAYERS">Dodatkowe modlitwy</option>
              <option value="FULL_MASS">Pełny Mszał</option>
            </select>
            <select
              value={newRibbonColor}
              onChange={(e) => setNewRibbonColor(e.target.value as MissalRibbon['color'])}
              className="sm:col-span-3 px-2.5 py-1.5 text-sm rounded border border-stone-300 dark:border-stone-700 bg-[var(--missal-paper)] text-stone-900 dark:text-stone-100 cursor-pointer"
            >
              <option value="crimson">Czerwona</option>
              <option value="gold">Złota</option>
              <option value="green">Zielona</option>
              <option value="purple">Fioletowa</option>
            </select>
          </div>
          <button
            type="submit"
            disabled={!newRibbonLabel.trim()}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded text-xs font-semibold bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 disabled:opacity-50 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Przypnij wstążkę</span>
          </button>
        </form>
      </section>

      {/* Zapisane Ulubione */}
      <section className="space-y-4 pt-4 border-t border-stone-200 dark:border-stone-800">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h2 className="font-display text-2xl font-semibold text-stone-900 dark:text-stone-100">
            Zapisane ulubione ({favorites.length})
          </h2>
          <div className="flex flex-wrap gap-1">
            {FILTER_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setFilter(opt.id)}
                className={`px-2.5 py-1 rounded text-xs font-medium transition-colors cursor-pointer ${
                  filter === opt.id
                    ? 'bg-red-800 text-white dark:bg-red-700'
                    : 'text-stone-700 dark:text-stone-300 hover:bg-stone-200/60 dark:hover:bg-stone-800'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {filteredFavorites.length === 0 ? (
          <div className="p-6 rounded-lg border border-stone-200 dark:border-stone-800 text-center space-y-2">
            <Heart className="w-5 h-5 mx-auto text-stone-400" aria-hidden="true" />
            <p className="text-sm font-medium text-stone-700 dark:text-stone-300">
              Brak zapisanych pozycji w tej kategorii
            </p>
            <p className="text-xs text-stone-500 dark:text-stone-400">
              Kliknij ikonę serca przy dowolnym dniu liturgicznym, czytaniu, Modlitwie Eucharystycznej lub modlitwie dodatkowej, aby dodać ją tutaj.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredFavorites.map((fav) => (
              <div
                key={fav.id}
                className="p-4 rounded-lg border border-stone-200 dark:border-stone-800 bg-[var(--missal-paper)] space-y-2.5"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-xs font-medium rubric">
                      {fav.subtitle}
                    </p>
                    <h3 className="font-display text-xl font-semibold text-stone-900 dark:text-stone-100 mt-0.5">
                      {fav.title}
                    </h3>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => onOpenFavorite(fav)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded text-xs font-medium bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 cursor-pointer"
                    >
                      <span>Otwórz</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onRemoveFavorite(fav)}
                      aria-label={`Usuń ${fav.title} z ulubionych`}
                      className="p-1.5 text-stone-400 hover:text-red-700 dark:hover:text-red-400 cursor-pointer"
                    >
                      <Bookmark className="w-4 h-4 hidden" />
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <input
                  type="text"
                  value={fav.note || ''}
                  onChange={(e) => onUpdateFavoriteNote(fav.id, e.target.value)}
                  placeholder="Dodaj własną notatkę lub intencję..."
                  className="w-full px-2.5 py-1.5 text-xs rounded border border-stone-200 dark:border-stone-800 bg-[var(--missal-surface)]/40 text-stone-800 dark:text-stone-200 placeholder:text-stone-400"
                />
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
