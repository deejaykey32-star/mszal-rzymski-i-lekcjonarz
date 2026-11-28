import { useState } from 'react';
import { Bookmark, Heart } from 'lucide-react';
import { ADDITIONAL_PRAYERS } from '../data/additionalPrayers';
import { LectorStatus, LectorTrack } from '../hooks/useLectorAudio';
import { AdditionalPrayer, FavoriteItem, MissalRibbon } from '../types/liturgy';
import { LectorButton } from './LectorButton';

interface AdditionalPrayersViewProps {
  selectedPrayerId?: string | null;
  fontSize: 'sm' | 'base' | 'lg';
  showRubrics: boolean;
  lectorStatus: LectorStatus;
  activeTrackId?: string;
  onPlaySingle: (track: LectorTrack) => void;
  isFavorite: (id: string) => boolean;
  onToggleFavorite: (item: Omit<FavoriteItem, 'createdAt'>) => void;
  onPinRibbon: (ribbon: MissalRibbon) => void;
}

const CATEGORIES: Array<{ id: 'ALL' | AdditionalPrayer['category']; label: string }> = [
  { id: 'ALL', label: 'Wszystkie' },
  { id: 'PRZED_MSZA', label: 'Przed Mszą Świętą' },
  { id: 'PO_MSZY', label: 'Dziękczynienie po Komunii' },
  { id: 'HYMNY', label: 'Hymny liturgiczne' },
  { id: 'OKOLICZNOSCIOWE', label: 'Okolicznościowe' },
];

export function AdditionalPrayersView({
  selectedPrayerId,
  fontSize,
  showRubrics,
  lectorStatus,
  activeTrackId,
  onPlaySingle,
  isFavorite,
  onToggleFavorite,
  onPinRibbon,
}: AdditionalPrayersViewProps) {
  const [activeCategory, setActiveCategory] = useState<'ALL' | AdditionalPrayer['category']>('ALL');

  const filtered =
    activeCategory === 'ALL'
      ? ADDITIONAL_PRAYERS
      : ADDITIONAL_PRAYERS.filter((p) => p.category === activeCategory);

  const proseSizeClass =
    fontSize === 'sm'
      ? 'text-base leading-relaxed'
      : fontSize === 'lg'
        ? 'text-xl leading-loose'
        : 'text-[17px] leading-[1.75]';

  return (
    <div className="max-w-3xl space-y-8 pb-20">
      <header className="pb-5 border-b border-stone-200 dark:border-stone-800">
        <p className="font-ui text-xs font-semibold rubric">
          Dodatek modlitewny do Mszału Rzymskiego
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-stone-900 dark:text-stone-100 mt-1">
          Dodatkowe modlitwy i hymny
        </h1>
        <p className="text-sm text-stone-600 dark:text-stone-400 mt-1.5">
          Modlitwy przygotowania do Eucharystii, dziękczynienie po Komunii Świętej, hymny Kościoła oraz modlitwy wstawiennicze.
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              className={`px-3 py-1.5 rounded text-xs font-medium transition-colors cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900'
                  : 'border border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-300 hover:bg-stone-200/60 dark:hover:bg-stone-800'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </header>

      <div className="space-y-10">
        {filtered.map((prayer) => {
          const favId = `prayer-${prayer.id}`;
          const isHighlighted = selectedPrayerId === prayer.id;
          return (
            <section
              key={prayer.id}
              id={`prayer-${prayer.id}`}
              className={`pb-8 border-b border-stone-200 dark:border-stone-800 scroll-mt-8 ${
                isHighlighted
                  ? 'p-5 rounded-lg border border-red-800/40 bg-[var(--missal-surface)]/45'
                  : ''
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                <div>
                  <p className="font-ui text-xs font-medium text-stone-500 dark:text-stone-400">
                    {prayer.categoryLabel}
                    {prayer.authorOrSource ? ` · ${prayer.authorOrSource}` : ''}
                  </p>
                  <h2 className="font-display text-2xl font-semibold text-stone-900 dark:text-stone-100 mt-0.5">
                    {prayer.title}
                  </h2>
                </div>

                <div className="flex items-center gap-1.5 shrink-0 no-print">
                  <LectorButton
                    track={{
                      id: `add-${prayer.id}`,
                      title: prayer.title,
                      text: prayer.paragraphs.join(' '),
                      role: 'prayer',
                    }}
                    activeTrackId={activeTrackId}
                    status={lectorStatus}
                    onPlay={onPlaySingle}
                  />

                  <button
                    type="button"
                    onClick={() =>
                      onToggleFavorite({
                        id: favId,
                        category: 'PRAYER',
                        title: prayer.title,
                        subtitle: prayer.categoryLabel,
                        targetTab: 'ADDITIONAL_PRAYERS',
                        prayerId: prayer.id,
                      })
                    }
                    aria-label={`Dodaj ${prayer.title} do ulubionych`}
                    className={`p-1.5 rounded border transition-colors cursor-pointer ${
                      isFavorite(favId)
                        ? 'border-red-800 bg-red-800 text-white'
                        : 'border-stone-300 dark:border-stone-700 text-stone-600 dark:text-stone-300 hover:bg-stone-200/60 dark:hover:bg-stone-800'
                    }`}
                  >
                    <Heart className={`w-4 h-4 ${isFavorite(favId) ? 'fill-current' : ''}`} />
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      onPinRibbon({
                        id: `ribbon-prayer-${prayer.id}`,
                        label: prayer.title,
                        color: 'gold',
                        targetTab: 'ADDITIONAL_PRAYERS',
                        prayerId: prayer.id,
                      })
                    }
                    aria-label={`Przypnij wstążkę do ${prayer.title}`}
                    className="p-1.5 rounded border border-stone-300 dark:border-stone-700 text-stone-600 dark:text-stone-300 hover:bg-stone-200/60 dark:hover:bg-stone-800 transition-colors cursor-pointer"
                  >
                    <Bookmark className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {showRubrics && prayer.rubric && (
                <p className="text-sm italic rubric mt-2">{prayer.rubric}</p>
              )}

              <div className={`font-liturgy mt-4 space-y-3 text-stone-900 dark:text-stone-100 ${proseSizeClass}`}>
                {prayer.paragraphs.map((p, idx) => (
                  <p key={idx} className={idx === 0 ? 'drop-cap' : ''}>
                    {p}
                  </p>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
