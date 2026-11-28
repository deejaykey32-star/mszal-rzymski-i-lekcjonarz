import {
  Bookmark,
  Heart,
  Volume2,
} from 'lucide-react';
import {
  ACCLAMATION_FORMS,
  BLESSING_FORMS,
  CREED_FORMS,
  DISMISSAL_FORMS,
  EUCHARISTIC_PRAYERS,
  GREETING_FORMS,
  LORDS_PRAYER_INTROS,
  PENITENTIAL_FORMS,
  PREFACES,
  PRIEST_COMMUNION_PRAYERS,
} from '../data/ordoMissae';
import { LectorStatus, LectorTrack } from '../hooks/useLectorAudio';
import {
  ActiveSectionTab,
  FavoriteItem,
  LectionaryDayReadings,
  LiturgicalColor,
  LiturgicalDay,
  MassFormulary,
  MissalRibbon,
  OrdoFormSelections,
  SelectableFormOption,
} from '../types/liturgy';
import { FormSelector } from './FormSelector';
import { LectorButton } from './LectorButton';

interface LiturgyViewProps {
  mode: 'FULL_MASS' | 'READINGS' | 'EUCHARISTIC_LITURGY';
  day: LiturgicalDay;
  formulary: MassFormulary;
  readings: LectionaryDayReadings;
  selectedOptionalId: string | null;
  onSelectOptionalId: (id: string | null) => void;
  ordoForms: OrdoFormSelections;
  onUpdateOrdoForms: (updater: (prev: OrdoFormSelections) => OrdoFormSelections) => void;
  showRubrics: boolean;
  fontSize: 'sm' | 'base' | 'lg';
  lectorStatus: LectorStatus;
  activeTrackId?: string;
  onPlaySingle: (track: LectorTrack) => void;
  onPlayTracks: (tracks: LectorTrack[]) => void;
  isFavorite: (id: string) => boolean;
  onToggleFavorite: (item: Omit<FavoriteItem, 'createdAt'>) => void;
  onPinRibbon: (ribbon: MissalRibbon) => void;
}

const COLOR_SWATCH: Record<LiturgicalColor, string> = {
  green: 'bg-emerald-700',
  purple: 'bg-purple-800',
  white: 'bg-amber-200 border border-stone-400',
  red: 'bg-red-800',
  rose: 'bg-pink-700',
  black: 'bg-stone-900',
};

function DialogueLines({
  option,
  showRubrics,
}: {
  option: SelectableFormOption;
  showRubrics: boolean;
}) {
  return (
    <div className="space-y-2.5">
      {showRubrics && option.rubric && (
        <p className="text-sm italic rubric">{option.rubric}</p>
      )}
      {option.lines.map((line, i) => {
        if (line.speaker === 'RUBRYKA') {
          return showRubrics ? (
            <p key={i} className="text-sm italic rubric">
              {line.text}
            </p>
          ) : null;
        }
        return (
          <p key={i} className="leading-relaxed">
            {line.speaker && (
              <span className="font-ui text-xs font-bold rubric mr-2 select-none">
                {line.speaker === 'WSZYSCY' ? 'W:' : `${line.speaker}:`}
              </span>
            )}
            <span>{line.text}</span>
          </p>
        );
      })}
    </div>
  );
}

export function LiturgyView({
  mode,
  day,
  formulary,
  readings,
  selectedOptionalId,
  onSelectOptionalId,
  ordoForms,
  onUpdateOrdoForms,
  showRubrics,
  fontSize,
  lectorStatus,
  activeTrackId,
  onPlaySingle,
  onPlayTracks,
  isFavorite,
  onToggleFavorite,
  onPinRibbon,
}: LiturgyViewProps) {
  const proseSizeClass =
    fontSize === 'sm'
      ? 'text-base leading-relaxed'
      : fontSize === 'lg'
        ? 'text-xl leading-loose'
        : 'text-[17px] leading-[1.75]';

  const greeting =
    GREETING_FORMS.find((g) => g.id === ordoForms.greetingId) || GREETING_FORMS[0];
  const penitential =
    PENITENTIAL_FORMS.find((p) => p.id === ordoForms.penitentialId) || PENITENTIAL_FORMS[0];
  const creed =
    CREED_FORMS.find((c) => c.id === ordoForms.creedId) || CREED_FORMS[0];
  const preface =
    PREFACES.find((p) => p.id === ordoForms.prefaceId) || PREFACES[0];
  const eucharisticPrayer =
    EUCHARISTIC_PRAYERS.find((e) => e.id === ordoForms.eucharisticPrayerId) ||
    EUCHARISTIC_PRAYERS[0];
  const acclamation =
    ACCLAMATION_FORMS.find((a) => a.id === ordoForms.acclamationId) ||
    ACCLAMATION_FORMS[0];
  const lordsIntro =
    LORDS_PRAYER_INTROS.find((l) => l.id === ordoForms.lordsPrayerIntroId) ||
    LORDS_PRAYER_INTROS[0];
  const priestComm =
    PRIEST_COMMUNION_PRAYERS.find((p) => p.id === ordoForms.priestCommunionPrayerId) ||
    PRIEST_COMMUNION_PRAYERS[0];
  const blessing =
    BLESSING_FORMS.find((b) => b.id === ordoForms.blessingId) || BLESSING_FORMS[0];
  const dismissal =
    DISMISSAL_FORMS.find((d) => d.id === ordoForms.dismissalId) || DISMISSAL_FORMS[0];

  const dayFavId = `day-${day.dateIso}`;
  const readingsFavId = `reading-${day.dateIso}-${readings.key}`;
  const epFavId = `ep-${eucharisticPrayer.id}`;

  const showIntroductory = mode === 'FULL_MASS';
  const showWord = mode === 'FULL_MASS' || mode === 'READINGS';
  const showEucharist = mode === 'FULL_MASS' || mode === 'EUCHARISTIC_LITURGY';
  const showConcluding = mode === 'FULL_MASS' || mode === 'EUCHARISTIC_LITURGY';

  const handleListenAllReadings = () => {
    const tracks: LectorTrack[] = [
      {
        id: `${day.dateIso}-r1`,
        title: `Pierwsze czytanie (${readings.firstReading.siglum})`,
        text: `${readings.firstReading.intro}. ${readings.firstReading.text.join(' ')} ${readings.firstReading.acclamation}`,
        role: 'lector',
      },
      {
        id: `${day.dateIso}-psalm`,
        title: `Psalm responsoryjny (${readings.psalm.siglum})`,
        text: `Refren: ${readings.psalm.refrain}. ${readings.psalm.stanzas.join(' ')}`,
        role: 'psalm',
      },
    ];
    if (readings.secondReading) {
      tracks.push({
        id: `${day.dateIso}-r2`,
        title: `Drugie czytanie (${readings.secondReading.siglum})`,
        text: `${readings.secondReading.intro}. ${readings.secondReading.text.join(' ')} ${readings.secondReading.acclamation}`,
        role: 'lector',
      });
    }
    tracks.push({
      id: `${day.dateIso}-gospel`,
      title: `Ewangelia (${readings.gospel.siglum})`,
      text: `${readings.gospel.intro}. ${readings.gospel.text.join(' ')} ${readings.gospel.acclamation}`,
      role: 'lector',
    });
    onPlayTracks(tracks);
  };

  const targetTabForRibbon: ActiveSectionTab = mode;

  return (
    <article className="max-w-3xl print-full pb-20">
      {/* Liturgical Day Editorial Header */}
      <header className="pb-6 border-b border-stone-200 dark:border-stone-800">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-stone-500 dark:text-stone-400">
          <span className="tabular-nums">{day.formattedDatePl}</span>
          <span aria-hidden="true">·</span>
          <span>{day.seasonNamePl}</span>
          <span aria-hidden="true">·</span>
          <span>Rok {day.sundayCycle} / {day.weekdayCycle}</span>
          <span aria-hidden="true">·</span>
          <span>{day.rankNamePl}</span>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1.5 text-stone-700 dark:text-stone-300">
            <span
              className={`w-2.5 h-2.5 rounded-full inline-block ${COLOR_SWATCH[day.color]}`}
              aria-hidden="true"
            />
            <span>Kolor {day.colorNamePl}</span>
          </span>
        </div>

        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-stone-900 dark:text-stone-100 mt-3 leading-tight text-balance">
          {selectedOptionalId
            ? day.optionalCelebrations.find((o) => o.id === selectedOptionalId)?.title ||
              day.title
            : day.title}
        </h1>
        {day.subtitle && (
          <p className="text-sm text-stone-600 dark:text-stone-400 mt-1.5">
            {day.subtitle}
          </p>
        )}

        {/* Day Action Bar: Favorites, Bookmark Ribbon, Optional Memorial Switcher */}
        <div className="mt-4 flex flex-wrap items-center gap-2 no-print">
          <button
            type="button"
            onClick={() =>
              onToggleFavorite({
                id: dayFavId,
                category: 'DAY',
                title: day.title,
                subtitle: `${day.formattedDatePl} · ${day.seasonNamePl}`,
                dateIso: day.dateIso,
                targetTab: 'FULL_MASS',
              })
            }
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-medium border transition-colors cursor-pointer ${
              isFavorite(dayFavId)
                ? 'border-red-800 bg-red-800 text-white dark:bg-red-700 dark:border-red-700'
                : 'border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-300 hover:bg-stone-200/60 dark:hover:bg-stone-800'
            }`}
          >
            <Heart
              className={`w-3.5 h-3.5 ${isFavorite(dayFavId) ? 'fill-current' : ''}`}
              aria-hidden="true"
            />
            <span>{isFavorite(dayFavId) ? 'W ulubionych' : 'Dodaj dzień do ulubionych'}</span>
          </button>

          <button
            type="button"
            onClick={() =>
              onPinRibbon({
                id: `ribbon-${day.dateIso}`,
                label: `${day.day}.${String(day.month).padStart(2, '0')} — ${day.title}`,
                color: day.color === 'purple' ? 'purple' : day.color === 'red' ? 'crimson' : day.color === 'white' ? 'gold' : 'green',
                targetTab: targetTabForRibbon,
                dateIso: day.dateIso,
              })
            }
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-medium border border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-300 hover:bg-stone-200/60 dark:hover:bg-stone-800 transition-colors cursor-pointer"
          >
            <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Przypnij wstążkę</span>
          </button>
        </div>

        {day.optionalCelebrations.length > 0 && (
          <div className="mt-4 pt-3 border-t border-stone-200 dark:border-stone-800 no-print">
            <p className="text-xs font-semibold text-stone-500 dark:text-stone-400 mb-1.5">
              Wybór formularza mszalnego dnia:
            </p>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => onSelectOptionalId(null)}
                className={`px-3 py-1.5 rounded text-xs font-medium transition-colors cursor-pointer ${
                  selectedOptionalId === null
                    ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900'
                    : 'border border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-300 hover:bg-stone-200/60 dark:hover:bg-stone-800'
                }`}
              >
                {day.title}
              </button>
              {day.optionalCelebrations.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onSelectOptionalId(opt.id)}
                  className={`px-3 py-1.5 rounded text-xs font-medium transition-colors cursor-pointer ${
                    selectedOptionalId === opt.id
                      ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900'
                      : 'border border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-300 hover:bg-stone-200/60 dark:hover:bg-stone-800'
                  }`}
                >
                  {opt.title}
                </button>
              ))}
            </div>
          </div>
        )}
      </header>

      <div className={`font-liturgy text-stone-900 dark:text-stone-100 space-y-12 mt-8 ${proseSizeClass}`}>
        {/* ============================================================ */}
        {/* 01. OBRZĘDY WSTĘPNE                                          */}
        {/* ============================================================ */}
        {showIntroductory && (
          <section id="obrzedy-wstepne" className="scroll-mt-8 space-y-6">
            <div className="border-b border-stone-200 dark:border-stone-800 pb-2">
              <p className="font-ui text-xs font-semibold rubric tracking-wide">
                01. Część pierwsza
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold mt-0.5">
                Obrzędy wstępne
              </h2>
            </div>

            {/* Antyfona na wejście */}
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-ui text-sm font-semibold text-stone-800 dark:text-stone-200">
                  Antyfona na wejście
                </h3>
                <LectorButton
                  track={{
                    id: `${day.dateIso}-ant-in`,
                    title: 'Antyfona na wejście',
                    text: formulary.entranceAntiphon,
                    role: 'prayer',
                  }}
                  activeTrackId={activeTrackId}
                  status={lectorStatus}
                  onPlay={onPlaySingle}
                />
              </div>
              <p className="italic text-stone-700 dark:text-stone-300">
                {formulary.entranceAntiphon}
              </p>
            </div>

            {/* Znak Krzyża i Pozdrowienie */}
            <div className="space-y-2">
              <h3 className="font-ui text-sm font-semibold text-stone-800 dark:text-stone-200">
                Znak Krzyża i Pozdrowienie ludu
              </h3>
              {showRubrics && (
                <p className="text-sm italic rubric">
                  Kapłan i wierni czynią znak krzyża. Kapłan zwraca się do zgromadzonych:
                </p>
              )}
              <p>
                <span className="font-ui text-xs font-bold rubric mr-2">K:</span>
                W imię Ojca i Syna, † i Ducha Świętego.
              </p>
              <p>
                <span className="font-ui text-xs font-bold rubric mr-2">W:</span>
                Amen.
              </p>

              <FormSelector
                title="Forma pozdrowienia do wyboru"
                options={GREETING_FORMS}
                selectedId={ordoForms.greetingId}
                onChange={(id) =>
                  onUpdateOrdoForms((prev) => ({ ...prev, greetingId: id }))
                }
              />
              <DialogueLines option={greeting} showRubrics={showRubrics} />
            </div>

            {/* Akt pokuty */}
            <div className="space-y-2">
              <h3 className="font-ui text-sm font-semibold text-stone-800 dark:text-stone-200">
                Akt pokuty
              </h3>
              {showRubrics && (
                <p className="text-sm italic rubric">
                  Kapłan wzywa wiernych do uznania własnych grzechów: „Bracia i siostry, przeprośmy Boga za nasze grzechy, abyśmy mogli godnie sprawować świętą Ofiarę”.
                </p>
              )}
              <FormSelector
                title="Forma aktu pokuty do wyboru"
                options={PENITENTIAL_FORMS}
                selectedId={ordoForms.penitentialId}
                onChange={(id) =>
                  onUpdateOrdoForms((prev) => ({ ...prev, penitentialId: id }))
                }
              />
              <DialogueLines option={penitential} showRubrics={showRubrics} />
            </div>

            {/* Panie, zmiłuj się nad nami */}
            {ordoForms.penitentialId !== 'penitential-3' && (
              <div className="space-y-1.5">
                <h3 className="font-ui text-sm font-semibold text-stone-800 dark:text-stone-200">
                  Panie, zmiłuj się nad nami (Kyrie)
                </h3>
                <p><span className="font-ui text-xs font-bold rubric mr-2">K:</span>Panie, zmiłuj się nad nami. <span className="font-ui text-xs font-bold rubric mx-2">W:</span>Panie, zmiłuj się nad nami.</p>
                <p><span className="font-ui text-xs font-bold rubric mr-2">K:</span>Chryste, zmiłuj się nad nami. <span className="font-ui text-xs font-bold rubric mx-2">W:</span>Chryste, zmiłuj się nad nami.</p>
                <p><span className="font-ui text-xs font-bold rubric mr-2">K:</span>Panie, zmiłuj się nad nami. <span className="font-ui text-xs font-bold rubric mx-2">W:</span>Panie, zmiłuj się nad nami.</p>
              </div>
            )}

            {/* Gloria */}
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-ui text-sm font-semibold text-stone-800 dark:text-stone-200">
                  Chwała na wysokości Bogu (Gloria)
                </h3>
                <div className="flex items-center gap-2">
                  <span className="font-ui text-xs text-stone-500 dark:text-stone-400">
                    {day.hasGloria
                      ? 'Odmawia się dzisiaj'
                      : 'W dni powszednie opuszcza się (pełny tekst poniżej)'}
                  </span>
                  <LectorButton
                    track={{
                      id: 'ordo-gloria',
                      title: 'Chwała na wysokości Bogu',
                      text: 'Chwała na wysokości Bogu, a na ziemi pokój ludziom dobrej woli. Chwalimy Cię, błogosławimy Cię, wielbimy Cię, wysławiamy Cię, dzięki Ci składamy, bo wielka jest chwała Twoja, Panie Boże, Królu nieba, Boże Ojcze wszechmogący. Panie, Synu Jednorodzony, Jezu Chryste, Panie Boże, Baranku Boży, Synu Ojca, który gładzisz grzechy świata, zmiłuj się nad nami; który gładzisz grzechy świata, przyjmij błaganie nasze; który siedzisz po prawicy Ojca, zmiłuj się nad nami. Albowiem tylko Tyś jest święty, tylko Tyś jest Panem, tylko Tyś Najwyższy, Jezu Chryste, z Duchem Świętym w chwale Boga Ojca. Amen.',
                      role: 'prayer',
                    }}
                    activeTrackId={activeTrackId}
                    status={lectorStatus}
                    onPlay={onPlaySingle}
                  />
                </div>
              </div>
              {!day.hasGloria && showRubrics && (
                <p className="text-sm italic rubric">
                  W dni powszednie oraz w niedziele Adwentu i Wielkiego Postu hymnu tego się nie odmawia; odmawia się go w niedziele poza Adwentem i Wielkim Postem, w uroczystości i święta:
                </p>
              )}
              <p className={!day.hasGloria ? 'text-stone-700 dark:text-stone-300' : ''}>
                Chwała na wysokości Bogu, a na ziemi pokój ludziom dobrej woli. Chwalimy Cię, błogosławimy Cię, wielbimy Cię, wysławiamy Cię, dzięki Ci składamy, bo wielka jest chwała Twoja, Panie Boże, Królu nieba, Boże Ojcze wszechmogący. Panie, Synu Jednorodzony, Jezu Chryste, Panie Boże, Baranku Boży, Synu Ojca, który gładzisz grzechy świata, zmiłuj się nad nami; który gładzisz grzechy świata, przyjmij błaganie nasze; który siedzisz po prawicy Ojca, zmiłuj się nad nami. Albowiem tylko Tyś jest święty, tylko Tyś jest Panem, tylko Tyś Najwyższy, Jezu Chryste, z Duchem Świętym w chwale Boga Ojca. Amen.
              </p>
            </div>

            {/* Kolekta */}
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-ui text-sm font-semibold text-stone-800 dark:text-stone-200">
                  Kolekta (Modlitwa dnia)
                </h3>
                <LectorButton
                  track={{
                    id: `${day.dateIso}-collect`,
                    title: 'Kolekta — Modlitwa dnia',
                    text: `Módlmy się. ${formulary.collect}`,
                    role: 'prayer',
                  }}
                  activeTrackId={activeTrackId}
                  status={lectorStatus}
                  onPlay={onPlaySingle}
                />
              </div>
              {showRubrics && (
                <p className="text-sm italic rubric">
                  Kapłan mówi: „Módlmy się”, po czym po chwili cichej modlitwy odmawia kolektę:
                </p>
              )}
              <p className="drop-cap">{formulary.collect}</p>
              <p>
                <span className="font-ui text-xs font-bold rubric mr-2">W:</span>
                Amen.
              </p>
            </div>
          </section>
        )}

        {/* ============================================================ */}
        {/* 02. LITURGIA SŁOWA                                           */}
        {/* ============================================================ */}
        {showWord && (
          <section id="liturgia-slowa" className="scroll-mt-8 space-y-8">
            <div className="border-b border-stone-200 dark:border-stone-800 pb-3 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div>
                <p className="font-ui text-xs font-semibold rubric tracking-wide">
                  02. Część druga
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold mt-0.5">
                  Liturgia Słowa
                </h2>
              </div>

              <div className="flex items-center gap-2 no-print">
                <button
                  type="button"
                  onClick={handleListenAllReadings}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-semibold bg-red-800 hover:bg-red-900 dark:bg-red-700 text-white transition-colors cursor-pointer"
                >
                  <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Odsłuchaj całą Liturgię Słowa</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onToggleFavorite({
                      id: readingsFavId,
                      category: 'READING',
                      title: `Czytania: ${day.title}`,
                      subtitle: `${readings.firstReading.siglum} · ${readings.gospel.siglum}`,
                      dateIso: day.dateIso,
                      targetTab: 'READINGS',
                    })
                  }
                  aria-label="Zapisz czytania w ulubionych"
                  className={`p-1.5 rounded border transition-colors cursor-pointer ${
                    isFavorite(readingsFavId)
                      ? 'border-red-800 bg-red-800 text-white'
                      : 'border-stone-300 dark:border-stone-700 text-stone-600 dark:text-stone-300 hover:bg-stone-200/60 dark:hover:bg-stone-800'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${isFavorite(readingsFavId) ? 'fill-current' : ''}`} />
                </button>
              </div>
            </div>

            {showRubrics && (
              <p className="text-sm italic rubric">
                Wierni siadają, aby w skupieniu słuchać Słowa Bożego. Lektor udaje się na ambonę.
              </p>
            )}

            {/* Pierwsze czytanie */}
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="font-ui text-xs font-semibold rubric">
                    Pierwsze czytanie · {readings.firstReading.siglum}
                  </p>
                  <h3 className="font-display text-xl font-semibold mt-0.5">
                    {readings.firstReading.title}
                  </h3>
                </div>
                <LectorButton
                  track={{
                    id: `${day.dateIso}-r1`,
                    title: `Pierwsze czytanie (${readings.firstReading.siglum})`,
                    text: `${readings.firstReading.intro}. ${readings.firstReading.text.join(' ')} ${readings.firstReading.acclamation}`,
                    role: 'lector',
                  }}
                  activeTrackId={activeTrackId}
                  status={lectorStatus}
                  onPlay={onPlaySingle}
                />
              </div>
              <p className="text-sm italic text-stone-600 dark:text-stone-400">
                {readings.firstReading.intro}
              </p>
              {readings.firstReading.text.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
              <p className="pt-1">
                <span className="font-ui text-xs font-bold rubric mr-2">L:</span>
                {readings.firstReading.acclamation}
                <span className="font-ui text-xs font-bold rubric mx-2">W:</span>
                Bogu niech będą dzięki.
              </p>
            </div>

            {/* Psalm responsoryjny */}
            <div className="space-y-3 py-4 border-y border-stone-200 dark:border-stone-800">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-ui text-xs font-semibold rubric">
                  Psalm responsoryjny · {readings.psalm.siglum}
                </p>
                <LectorButton
                  track={{
                    id: `${day.dateIso}-psalm`,
                    title: `Psalm responsoryjny (${readings.psalm.siglum})`,
                    text: `Refren: ${readings.psalm.refrain}. ${readings.psalm.stanzas.join(' ')}`,
                    role: 'psalm',
                  }}
                  activeTrackId={activeTrackId}
                  status={lectorStatus}
                  onPlay={onPlaySingle}
                />
              </div>
              <p className="font-semibold text-stone-900 dark:text-stone-100">
                <span className="font-ui text-xs font-bold rubric mr-2">Refren:</span>
                {readings.psalm.refrain}
              </p>
              <div className="space-y-3 pl-3">
                {readings.psalm.stanzas.map((stanza, idx) => (
                  <p key={idx} className="text-stone-700 dark:text-stone-300">
                    {stanza}
                  </p>
                ))}
              </div>
            </div>

            {/* Drugie czytanie (jeśli przypada) */}
            {readings.secondReading && (
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="font-ui text-xs font-semibold rubric">
                      Drugie czytanie · {readings.secondReading.siglum}
                    </p>
                    <h3 className="font-display text-xl font-semibold mt-0.5">
                      {readings.secondReading.title}
                    </h3>
                  </div>
                  <LectorButton
                    track={{
                      id: `${day.dateIso}-r2`,
                      title: `Drugie czytanie (${readings.secondReading.siglum})`,
                      text: `${readings.secondReading.intro}. ${readings.secondReading.text.join(' ')} ${readings.secondReading.acclamation}`,
                      role: 'lector',
                    }}
                    activeTrackId={activeTrackId}
                    status={lectorStatus}
                    onPlay={onPlaySingle}
                  />
                </div>
                <p className="text-sm italic text-stone-600 dark:text-stone-400">
                  {readings.secondReading.intro}
                </p>
                {readings.secondReading.text.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
                <p className="pt-1">
                  <span className="font-ui text-xs font-bold rubric mr-2">L:</span>
                  {readings.secondReading.acclamation}
                  <span className="font-ui text-xs font-bold rubric mx-2">W:</span>
                  Bogu niech będą dzięki.
                </p>
              </div>
            )}

            {/* Aklamacja przed Ewangelią */}
            <div className="space-y-1.5 bg-[var(--missal-surface)]/55 rounded-md p-4 border border-stone-200 dark:border-stone-800">
              {showRubrics && (
                <p className="text-xs italic rubric mb-1">
                  Wszyscy wstają do śpiewu przed Ewangelią.
                </p>
              )}
              <p className="font-ui text-xs font-semibold rubric">
                {readings.gospelAcclamation.type === 'ALLELUIA'
                  ? 'Śpiew przed Ewangelią'
                  : 'Śpiew przed Ewangelią (Wielki Post)'}
              </p>
              <p className="font-semibold">{readings.gospelAcclamation.refrain}</p>
              <p className="italic text-stone-700 dark:text-stone-300">
                {readings.gospelAcclamation.verse}
              </p>
            </div>

            {/* Ewangelia */}
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="font-ui text-xs font-semibold rubric">
                    Ewangelia · {readings.gospel.siglum}
                  </p>
                </div>
                <LectorButton
                  track={{
                    id: `${day.dateIso}-gospel`,
                    title: `Ewangelia (${readings.gospel.siglum})`,
                    text: `${readings.gospel.intro}. ${readings.gospel.text.join(' ')} ${readings.gospel.acclamation}`,
                    role: 'lector',
                  }}
                  activeTrackId={activeTrackId}
                  status={lectorStatus}
                  onPlay={onPlaySingle}
                />
              </div>

              {showRubrics && (
                <p className="text-sm italic rubric">
                  Kapłan przed odczytaniem Ewangelii pochyla się przed ołtarzem i mówi po cichu: „Wszechmogący Boże, oczyść serce i wargi moje, abym godnie głosił Twoją świętą Ewangelię”. Następnie przy ambonie pozdrawia lud: „Pan z wami” (W: „I z duchem twoim”) i kreśli znak krzyża na księdze, na czole, ustach i piersiach:
                </p>
              )}
              <p className="text-sm font-medium text-stone-700 dark:text-stone-300">
                <span className="font-ui text-xs font-bold rubric mr-2">K:</span>
                {readings.gospel.intro}
                <span className="font-ui text-xs font-bold rubric mx-2">W:</span>
                Chwała Tobie, Panie.
              </p>

              <div className="space-y-3 pt-1">
                {readings.gospel.text.map((para, idx) => (
                  <p key={idx} className={idx === 0 ? 'drop-cap' : ''}>
                    {para}
                  </p>
                ))}
              </div>

              <p className="pt-1">
                <span className="font-ui text-xs font-bold rubric mr-2">K:</span>
                {readings.gospel.acclamation}
                <span className="font-ui text-xs font-bold rubric mx-2">W:</span>
                Chwała Tobie, Chryste.
              </p>
              {showRubrics && (
                <p className="text-sm italic rubric">
                  Kapłan całuje księgę Ewangelii, mówiąc po cichu: „Niech słowa Ewangelii zgładzą nasze grzechy”.
                </p>
              )}
            </div>

            {/* Homilia, Wyznanie wiary i Modlitwa powszechna */}
            <div className="space-y-6 pt-2">
              <div className="space-y-1.5">
                <h3 className="font-ui text-sm font-semibold text-stone-800 dark:text-stone-200">
                  Homilia i chwila ciszy
                </h3>
                {showRubrics && (
                  <p className="text-sm italic rubric">
                    W niedziele i święta nakazane głosi się homilię; w inne dni jest ona zalecana. Po homilii wskazana jest chwila milczenia na rozważenie usłyszanego Słowa Bożego.
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-ui text-sm font-semibold text-stone-800 dark:text-stone-200">
                    Wyznanie wiary (Credo)
                  </h3>
                  <div className="flex items-center gap-2">
                    <span className="font-ui text-xs text-stone-500 dark:text-stone-400">
                      {day.hasCredo
                        ? 'Odmawia się dzisiaj'
                        : 'W dni powszednie opuszcza się (pełny tekst poniżej)'}
                    </span>
                    <LectorButton
                      track={{
                        id: `ordo-${creed.id}`,
                        title: creed.shortLabel,
                        text: creed.lines.map((l) => l.text).join(' '),
                        role: 'prayer',
                      }}
                      activeTrackId={activeTrackId}
                      status={lectorStatus}
                      onPlay={onPlaySingle}
                    />
                  </div>
                </div>
                {!day.hasCredo && showRubrics && (
                  <p className="text-sm italic rubric">
                    Wyznanie wiary odmawia się w niedziele i uroczystości; w dni powszednie zazwyczaj się je opuszcza:
                  </p>
                )}
                <FormSelector
                  title="Forma Wyznania wiary do wyboru"
                  options={CREED_FORMS}
                  selectedId={ordoForms.creedId}
                  onChange={(id) =>
                    onUpdateOrdoForms((prev) => ({ ...prev, creedId: id }))
                  }
                />
                <div className={!day.hasCredo ? 'text-stone-700 dark:text-stone-300' : ''}>
                  <DialogueLines option={creed} showRubrics={showRubrics} />
                </div>
              </div>

              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-ui text-sm font-semibold text-stone-800 dark:text-stone-200">
                    Modlitwa powszechna (Modlitwa wiernych)
                  </h3>
                  <LectorButton
                    track={{
                      id: `${day.dateIso}-universal-prayer`,
                      title: 'Modlitwa powszechna',
                      text: 'Z ufnością zanieśmy do Boga Ojca wszechmogącego nasze wspólne prośby za Kościół święty i cały świat. Módlmy się za cały Kościół święty, aby umocniony Słowem Bożym i Eucharystią wiernie głosił Ewangelię wszystkim narodom. Ciebie prosimy: Wysłuchaj nas, Panie. Módlmy się o pokój na świecie i mądrość dla rządzących państwami, aby troszczyli się o sprawiedliwość, wolność i godność każdego człowieka. Ciebie prosimy: Wysłuchaj nas, Panie. Módlmy się za chorych, ubogich, cierpiących i samotnych, aby doznali pocieszenia i braterskiej pomocy. Ciebie prosimy: Wysłuchaj nas, Panie. Módlmy się za naszą wspólnotę oraz za naszych zmarłych braci i siostry, aby Pan przyjął ich do chwały swojego Królestwa. Ciebie prosimy: Wysłuchaj nas, Panie. Wszechmogący, wieczny Boże, wysłuchaj łaskawie pokorne modlitwy swojego ludu i udziel nam tego, o co z wiarą prosimy. Przez Chrystusa, Pana naszego. Amen.',
                      role: 'prayer',
                    }}
                    activeTrackId={activeTrackId}
                    status={lectorStatus}
                    onPlay={onPlaySingle}
                  />
                </div>
                <p>
                  <span className="font-ui text-xs font-bold rubric mr-2">K:</span>
                  Z ufnością zanieśmy do Boga Ojca wszechmogącego nasze wspólne prośby za Kościół święty i cały świat:
                </p>
                <div className="space-y-2 pl-3">
                  <p>
                    <span className="font-ui text-xs font-bold rubric mr-2">L:</span>
                    Módlmy się za cały Kościół święty, aby umocniony Słowem Bożym i Eucharystią wiernie głosił Ewangelię wszystkim narodom. Ciebie prosimy…
                    <span className="font-ui text-xs font-bold rubric mx-2">W:</span>
                    Wysłuchaj nas, Panie.
                  </p>
                  <p>
                    <span className="font-ui text-xs font-bold rubric mr-2">L:</span>
                    Módlmy się o pokój na świecie i mądrość dla rządzących państwami, aby troszczyli się o sprawiedliwość, wolność i godność każdego człowieka. Ciebie prosimy…
                    <span className="font-ui text-xs font-bold rubric mx-2">W:</span>
                    Wysłuchaj nas, Panie.
                  </p>
                  <p>
                    <span className="font-ui text-xs font-bold rubric mr-2">L:</span>
                    Módlmy się za chorych, ubogich, cierpiących i samotnych, aby doznali pocieszenia i braterskiej pomocy. Ciebie prosimy…
                    <span className="font-ui text-xs font-bold rubric mx-2">W:</span>
                    Wysłuchaj nas, Panie.
                  </p>
                  <p>
                    <span className="font-ui text-xs font-bold rubric mr-2">L:</span>
                    Módlmy się za naszą wspólnotę oraz za naszych zmarłych braci i siostry, aby Pan przyjął ich do chwały swojego Królestwa. Ciebie prosimy…
                    <span className="font-ui text-xs font-bold rubric mx-2">W:</span>
                    Wysłuchaj nas, Panie.
                  </p>
                </div>
                <p>
                  <span className="font-ui text-xs font-bold rubric mr-2">K:</span>
                  Wszechmogący, wieczny Boże, wysłuchaj łaskawie pokorne modlitwy swojego ludu i udziel nam tego, o co z wiarą prosimy. Przez Chrystusa, Pana naszego.
                </p>
                <p>
                  <span className="font-ui text-xs font-bold rubric mr-2">W:</span>
                  Amen.
                </p>
              </div>
            </div>
          </section>
        )}

        {/* ============================================================ */}
        {/* 03. LITURGIA EUCHARYSTYCZNA                                  */}
        {/* ============================================================ */}
        {showEucharist && (
          <section id="przygotowanie-darow" className="scroll-mt-8 space-y-8">
            <div className="border-b border-stone-200 dark:border-stone-800 pb-2">
              <p className="font-ui text-xs font-semibold rubric tracking-wide">
                03. Część trzecia
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold mt-0.5">
                Liturgia Eucharystyczna
              </h2>
            </div>

            {/* Przygotowanie darów */}
            <div className="space-y-3">
              <h3 className="font-ui text-sm font-semibold text-stone-800 dark:text-stone-200">
                Przygotowanie darów chleba i wina
              </h3>
              {showRubrics && (
                <p className="text-sm italic rubric">
                  Wierni siadają. Przygotowuje się ołtarz i składa dary chleba i wina. Kapłan po cichu lub głośno odmawia modlitwy błogosławieństwa:
                </p>
              )}
              <p>
                <span className="font-ui text-xs font-bold rubric mr-2">K:</span>
                Błogosławiony jesteś, Panie, Boże wszechświata, bo dzięki Twojej hojności otrzymaliśmy chleb, który jest owocem ziemi i pracy rąk ludzkich; Tobie go przynosimy, aby stał się dla nas chlebem życia.
              </p>
              <p>
                <span className="font-ui text-xs font-bold rubric mr-2">W:</span>
                Błogosławiony jesteś, Boże, na wieki.
              </p>
              {showRubrics && (
                <p className="text-sm italic rubric">
                  Wlewając wino i odrobinę wody do kielicha, kapłan (lub diakon) mówi po cichu:
                </p>
              )}
              <p className="text-stone-700 dark:text-stone-300">
                <span className="font-ui text-xs font-bold rubric mr-2">K:</span>
                Przez to misterium wody i wina daj nam, Boże, udział w bóstwie Chrystusa, który przyjął nasze człowieczeństwo.
              </p>
              <p>
                <span className="font-ui text-xs font-bold rubric mr-2">K:</span>
                Błogosławiony jesteś, Panie, Boże wszechświata, bo dzięki Twojej hojności otrzymaliśmy wino, które jest owocem winnego krzewu i pracy rąk ludzkich; Tobie je przynosimy, aby stało się dla nas napojem duchowym.
              </p>
              <p>
                <span className="font-ui text-xs font-bold rubric mr-2">W:</span>
                Błogosławiony jesteś, Boże, na wieki.
              </p>
              {showRubrics && (
                <p className="text-sm italic rubric">
                  Następnie kapłan pochyla się i odmawia po cichu modlitwę w duchu pokory:
                </p>
              )}
              <p className="text-stone-700 dark:text-stone-300">
                <span className="font-ui text-xs font-bold rubric mr-2">K:</span>
                Przyjmij nas, Panie, stojących przed Tobą w duchu pokory i z sercem skruszonym; niech nasza ofiara tak się dziś dokona przed Twoim obliczem, aby się Tobie podobała, Panie Boże.
              </p>
              {showRubrics && (
                <p className="text-sm italic rubric">
                  Myjąc ręce z boku ołtarza, kapłan modli się po cichu:
                </p>
              )}
              <p className="text-stone-700 dark:text-stone-300">
                <span className="font-ui text-xs font-bold rubric mr-2">K:</span>
                Obmyj mnie, Panie, z mojej winy i oczyść mnie z grzechu mojego.
              </p>
              <p>
                <span className="font-ui text-xs font-bold rubric mr-2">K:</span>
                Módlcie się, aby moją i waszą Ofiarę przyjął Bóg, Ojciec wszechmogący.
              </p>
              <p>
                <span className="font-ui text-xs font-bold rubric mr-2">W:</span>
                Niech Pan przyjmie Ofiarę z rąk twoich na cześć i chwałę swojego imienia, a także na pożytek nasz i całego Kościoła świętego.
              </p>
            </div>

            {/* Modlitwa nad darami */}
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-ui text-sm font-semibold text-stone-800 dark:text-stone-200">
                  Modlitwa nad darami
                </h3>
                <LectorButton
                  track={{
                    id: `${day.dateIso}-offerings`,
                    title: 'Modlitwa nad darami',
                    text: formulary.prayerOverOfferings,
                    role: 'prayer',
                  }}
                  activeTrackId={activeTrackId}
                  status={lectorStatus}
                  onPlay={onPlaySingle}
                />
              </div>
              <p>{formulary.prayerOverOfferings}</p>
              <p>
                <span className="font-ui text-xs font-bold rubric mr-2">W:</span>
                Amen.
              </p>
            </div>

            {/* Prefacja */}
            <div className="space-y-3 pt-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-ui text-sm font-semibold text-stone-800 dark:text-stone-200">
                  Prefacja i Sanctus
                </h3>
                <LectorButton
                  track={{
                    id: `preface-${preface.id}`,
                    title: preface.title,
                    text: `Pan z wami. W górę serca. Dzięki składajmy Panu Bogu naszemu. ${preface.text.join(' ')} ${preface.sanctusLead}`,
                    role: 'prayer',
                  }}
                  activeTrackId={activeTrackId}
                  status={lectorStatus}
                  onPlay={onPlaySingle}
                />
              </div>

              <FormSelector
                title="Wybór prefacji (domyślnie dobrana do dnia)"
                variant="select"
                options={PREFACES.map((p) => ({
                  id: p.id,
                  shortLabel: p.shortLabel,
                  label: `${p.category} — ${p.title}`,
                }))}
                selectedId={ordoForms.prefaceId}
                onChange={(id) =>
                  onUpdateOrdoForms((prev) => ({ ...prev, prefaceId: id }))
                }
              />

              <div className="space-y-1.5">
                <p><span className="font-ui text-xs font-bold rubric mr-2">K:</span>Pan z wami. <span className="font-ui text-xs font-bold rubric mx-2">W:</span>I z duchem twoim.</p>
                <p><span className="font-ui text-xs font-bold rubric mr-2">K:</span>W górę serca. <span className="font-ui text-xs font-bold rubric mx-2">W:</span>Wznosimy je do Pana.</p>
                <p><span className="font-ui text-xs font-bold rubric mr-2">K:</span>Dzięki składajmy Panu Bogu naszemu. <span className="font-ui text-xs font-bold rubric mx-2">W:</span>Godne to i sprawiedliwe.</p>
              </div>

              {showRubrics && (
                <p className="text-sm italic rubric">{preface.rubric}</p>
              )}
              {preface.text.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
              <p>{preface.sanctusLead}</p>

              <div className="p-4 rounded-md bg-[var(--missal-surface)]/55 border border-stone-200 dark:border-stone-800">
                <p className="font-ui text-xs font-semibold rubric mb-1">
                  Święty, Święty, Święty (Sanctus)
                </p>
                <p>
                  Święty, Święty, Święty, Pan Bóg Zastępów. Pełne są niebiosa i ziemia chwały Twojej. Hosanna na wysokości. Błogosławiony, który idzie w imię Pańskie. Hosanna na wysokości.
                </p>
              </div>
            </div>

            {/* Modlitwa Eucharystyczna I-V */}
            <div id="modlitwa-eucharystyczna" className="scroll-mt-8 space-y-4 pt-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="font-ui text-xs font-semibold rubric">
                    04. Modlitwa Eucharystyczna
                  </p>
                  <h3 className="font-display text-2xl font-semibold mt-0.5">
                    {eucharisticPrayer.title}
                  </h3>
                </div>
                <div className="flex items-center gap-2 no-print">
                  <LectorButton
                    track={{
                      id: `ep-${eucharisticPrayer.id}`,
                      title: eucharisticPrayer.title,
                      text: eucharisticPrayer.sections
                        .flatMap((s) => s.paragraphs)
                        .join(' '),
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
                        id: epFavId,
                        category: 'EUCHARISTIC_FORM',
                        title: eucharisticPrayer.title,
                        subtitle: eucharisticPrayer.subtitle,
                        targetTab: 'EUCHARISTIC_LITURGY',
                        targetAnchor: 'modlitwa-eucharystyczna',
                      })
                    }
                    aria-label="Zapisz Modlitwę Eucharystyczną w ulubionych"
                    className={`p-1.5 rounded border transition-colors cursor-pointer ${
                      isFavorite(epFavId)
                        ? 'border-red-800 bg-red-800 text-white'
                        : 'border-stone-300 dark:border-stone-700 text-stone-600 dark:text-stone-300 hover:bg-stone-200/60 dark:hover:bg-stone-800'
                    }`}
                  >
                    <Heart className={`w-4 h-4 ${isFavorite(epFavId) ? 'fill-current' : ''}`} />
                  </button>
                </div>
              </div>

              <FormSelector
                title="Wybór Modlitwy Eucharystycznej (Kanonu)"
                options={EUCHARISTIC_PRAYERS}
                selectedId={ordoForms.eucharisticPrayerId}
                onChange={(id) =>
                  onUpdateOrdoForms((prev) => ({ ...prev, eucharisticPrayerId: id }))
                }
              />

              {showRubrics && (
                <p className="text-sm italic rubric">{eucharisticPrayer.rubric}</p>
              )}

              <div className="space-y-6">
                {eucharisticPrayer.sections.map((section) => (
                  <div key={section.id} className="space-y-2.5">
                    {section.heading && (
                      <h4 className="font-ui text-xs font-semibold text-stone-500 dark:text-stone-400 uppercase tracking-wider">
                        {section.heading}
                      </h4>
                    )}
                    {showRubrics && section.rubric && (
                      <p className="text-sm italic rubric">{section.rubric}</p>
                    )}
                    <div
                      className={
                        section.isConsecration
                          ? 'p-4 rounded-md border border-stone-300 dark:border-stone-700 bg-[var(--missal-surface)]/70 space-y-3'
                          : 'space-y-2.5'
                      }
                    >
                      {section.paragraphs.map((p, idx) => (
                        <p key={idx} className={section.isConsecration ? 'font-medium' : ''}>
                          {p}
                        </p>
                      ))}
                    </div>

                    {section.insertAcclamationHere && (
                      <div className="pt-2 space-y-2">
                        <FormSelector
                          title="Aklamacja po Przeistoczeniu do wyboru"
                          options={ACCLAMATION_FORMS}
                          selectedId={ordoForms.acclamationId}
                          onChange={(id) =>
                            onUpdateOrdoForms((prev) => ({ ...prev, acclamationId: id }))
                          }
                        />
                        <DialogueLines option={acclamation} showRubrics={showRubrics} />
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Doksologia końcowa */}
              <div className="pt-3 border-t border-stone-200 dark:border-stone-800 space-y-2">
                <p>
                  <span className="font-ui text-xs font-bold rubric mr-2">K:</span>
                  Przez Chrystusa, z Chrystusem i w Chrystusie, Tobie, Boże, Ojcze wszechmogący, w jedności Ducha Świętego, wszelka cześć i chwała przez wszystkie wieki wieków.
                </p>
                <p className="font-semibold">
                  <span className="font-ui text-xs font-bold rubric mr-2">W:</span>
                  Amen.
                </p>
              </div>
            </div>

            {/* Obrzędy Komunii */}
            <div id="obrzedy-komunii" className="scroll-mt-8 space-y-6 pt-4 border-t border-stone-200 dark:border-stone-800">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="font-ui text-xs font-semibold rubric">
                      05. Obrzędy Komunii
                    </p>
                    <h3 className="font-display text-2xl font-semibold mt-0.5">
                      Modlitwa Pańska i Komunia Święta
                    </h3>
                  </div>
                  <LectorButton
                    track={{
                      id: 'ordo-lords-prayer',
                      title: 'Modlitwa Pańska',
                      text: `${lordsIntro.lines.map((l) => l.text).join(' ')} Ojcze nasz, któryś jest w niebie, święć się imię Twoje; przyjdź królestwo Twoje; bądź wola Twoja jako w niebie, tak i na ziemi. Chleba naszego powszedniego daj nam dzisiaj; i odpuść nam nasze winy, jako i my odpuszczamy naszym winowajcom; i nie wódź nas na pokuszenie, ale nas zbaw ode złego. Wybaw nas, Panie, od zła wszelkiego i obdarz nasze czasy pokojem. Wspomóż nas w swoim miłosierdziu, abyśmy zawsze wolni od grzechu i bezpieczni od wszelkiego zamętu, pełni nadziei oczekiwali przyjścia naszego Zbawiciela, Jezusa Chrystusa. Bo Twoje jest królestwo i potęga, i chwała na wieki.`,
                      role: 'prayer',
                    }}
                    activeTrackId={activeTrackId}
                    status={lectorStatus}
                    onPlay={onPlaySingle}
                  />
                </div>
              </div>

              <FormSelector
                title="Wstęp do Modlitwy Pańskiej do wyboru"
                options={LORDS_PRAYER_INTROS}
                selectedId={ordoForms.lordsPrayerIntroId}
                onChange={(id) =>
                  onUpdateOrdoForms((prev) => ({ ...prev, lordsPrayerIntroId: id }))
                }
              />
              <DialogueLines option={lordsIntro} showRubrics={showRubrics} />

              <p className="font-medium">
                <span className="font-ui text-xs font-bold rubric mr-2">W:</span>
                Ojcze nasz, któryś jest w niebie, święć się imię Twoje; przyjdź królestwo Twoje; bądź wola Twoja jako w niebie, tak i na ziemi. Chleba naszego powszedniego daj nam dzisiaj; i odpuść nam nasze winy, jako i my odpuszczamy naszym winowajcom; i nie wódź nas na pokuszenie, ale nas zbaw ode złego.
              </p>

              <p>
                <span className="font-ui text-xs font-bold rubric mr-2">K:</span>
                Wybaw nas, Panie, od zła wszelkiego i obdarz nasze czasy pokojem. Wspomóż nas w swoim miłosierdziu, abyśmy zawsze wolni od grzechu i bezpieczni od wszelkiego zamętu, pełni nadziei oczekiwali przyjścia naszego Zbawiciela, Jezusa Chrystusa.
              </p>
              <p>
                <span className="font-ui text-xs font-bold rubric mr-2">W:</span>
                Bo Twoje jest królestwo i potęga, i chwała na wieki.
              </p>

              {/* Znak pokoju */}
              <div className="space-y-2 pt-2">
                <h4 className="font-ui text-sm font-semibold text-stone-800 dark:text-stone-200">
                  Obrzęd pokoju
                </h4>
                <p>
                  <span className="font-ui text-xs font-bold rubric mr-2">K:</span>
                  Panie Jezu Chryste, Ty powiedziałeś swoim Apostołom: „Pokój wam zostawiam, pokój mój wam daję”. Prosimy Cię, nie zważaj na grzechy nasze, lecz na wiarę swojego Kościoła i zgodnie z Twoją wolą napełniaj go pokojem i doprowadź do pełnej jedności. Który żyjesz i królujesz na wieki wieków.
                </p>
                <p><span className="font-ui text-xs font-bold rubric mr-2">W:</span>Amen.</p>
                <p><span className="font-ui text-xs font-bold rubric mr-2">K:</span>Pokój Pański niech zawsze będzie z wami. <span className="font-ui text-xs font-bold rubric mx-2">W:</span>I z duchem twoim.</p>
                <p><span className="font-ui text-xs font-bold rubric mr-2">D:</span>Przekażcie sobie znak pokoju.</p>
              </div>

              {/* Baranku Boży i Łamanie Chleba */}
              <div className="space-y-2">
                <h4 className="font-ui text-sm font-semibold text-stone-800 dark:text-stone-200">
                  Łamanie Chleba (Baranku Boży)
                </h4>
                {showRubrics && (
                  <p className="text-sm italic rubric">
                    Kapłan łamie konsekrowany Chleb nad pateną, a wierni śpiewają lub odmawiają:
                  </p>
                )}
                <p>
                  Baranku Boży, który gładzisz grzechy świata, zmiłuj się nad nami.<br />
                  Baranku Boży, który gładzisz grzechy świata, zmiłuj się nad nami.<br />
                  Baranku Boży, który gładzisz grzechy świata, obdarz nas pokojem.
                </p>
                {showRubrics && (
                  <p className="text-sm italic rubric">
                    Wpuszczając cząstkę konsekrowanego Chleba do kielicha, kapłan mówi po cichu:
                  </p>
                )}
                <p className="text-stone-700 dark:text-stone-300">
                  <span className="font-ui text-xs font-bold rubric mr-2">K:</span>
                  Ciało i Krew naszego Pana Jezusa Chrystusa, które łączymy w tym kielichu, niech nam, przyjmującym je, posłużą ku życiu wiecznemu.
                </p>
              </div>

              <FormSelector
                title="Modlitwa cicha kapłana przed Komunią do wyboru"
                options={PRIEST_COMMUNION_PRAYERS}
                selectedId={ordoForms.priestCommunionPrayerId}
                onChange={(id) =>
                  onUpdateOrdoForms((prev) => ({
                    ...prev,
                    priestCommunionPrayerId: id,
                  }))
                }
              />
              <DialogueLines option={priestComm} showRubrics={showRubrics} />

              <div className="space-y-2">
                <p>
                  <span className="font-ui text-xs font-bold rubric mr-2">K:</span>
                  Oto Baranek Boży, który gładzi grzechy świata. Błogosławieni, którzy zostali wezwani na Jego ucztę.
                </p>
                <p>
                  <span className="font-ui text-xs font-bold rubric mr-2">W:</span>
                  Panie, nie jestem godzien, abyś przyszedł do mnie, ale powiedz tylko słowo, a będzie uzdrowiona dusza moja.
                </p>
                {showRubrics && (
                  <p className="text-sm italic rubric">
                    Udzielając Komunii Świętej, kapłan lub szafarz mówi do każdego przystępującego:
                  </p>
                )}
                <p>
                  <span className="font-ui text-xs font-bold rubric mr-2">K:</span>
                  Ciało Chrystusa.
                  <span className="font-ui text-xs font-bold rubric mx-2">W:</span>
                  Amen.
                </p>
              </div>

              {/* Antyfona na Komunię i puryfikacja */}
              <div className="space-y-2 pt-2">
                <h4 className="font-ui text-sm font-semibold text-stone-800 dark:text-stone-200">
                  Antyfona na Komunię
                </h4>
                <p className="italic text-stone-700 dark:text-stone-300">
                  {formulary.communionAntiphon}
                </p>
                {showRubrics && (
                  <p className="text-sm italic rubric">
                    Oczyszczając patenę i kielich po Komunii Świętej, kapłan modli się po cichu:
                  </p>
                )}
                <p className="text-stone-700 dark:text-stone-300">
                  <span className="font-ui text-xs font-bold rubric mr-2">K:</span>
                  Co przyjęliśmy ustami, Panie, niech zachowamy czystym sercem, a dar doczesny niech stanie się dla nas lekarstwem na wieczność.
                </p>
              </div>

              {/* Modlitwa po Komunii */}
              <div className="space-y-2 pt-2">
                <div className="flex items-center justify-between gap-3">
                  <h4 className="font-ui text-sm font-semibold text-stone-800 dark:text-stone-200">
                    Modlitwa po Komunii
                  </h4>
                  <LectorButton
                    track={{
                      id: `${day.dateIso}-postcomm`,
                      title: 'Modlitwa po Komunii',
                      text: `Módlmy się. ${formulary.prayerAfterCommunion}`,
                      role: 'prayer',
                    }}
                    activeTrackId={activeTrackId}
                    status={lectorStatus}
                    onPlay={onPlaySingle}
                  />
                </div>
                {showRubrics && (
                  <p className="text-sm italic rubric">
                    Kapłan mówi: „Módlmy się”, po czym po chwili cichego dziękczynienia odmawia modlitwę po Komunii:
                  </p>
                )}
                <p>{formulary.prayerAfterCommunion}</p>
                <p><span className="font-ui text-xs font-bold rubric mr-2">W:</span>Amen.</p>
              </div>
            </div>
          </section>
        )}

        {/* ============================================================ */}
        {/* 06. OBRZĘDY ZAKOŃCZENIA                                      */}
        {/* ============================================================ */}
        {showConcluding && (
          <section id="obrzedy-zakonczenia" className="scroll-mt-8 space-y-6 pt-6 border-t border-stone-200 dark:border-stone-800">
            <div>
              <p className="font-ui text-xs font-semibold rubric">
                06. Część końcowa
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold mt-0.5">
                Obrzędy zakończenia
              </h2>
            </div>

            {showRubrics && (
              <p className="text-sm italic rubric">
                Po ewentualnych ogłoszeniach duszpasterskich kapłan udziela błogosławieństwa:
              </p>
            )}

            <FormSelector
              title="Forma błogosławieństwa do wyboru"
              options={BLESSING_FORMS}
              selectedId={ordoForms.blessingId}
              onChange={(id) =>
                onUpdateOrdoForms((prev) => ({ ...prev, blessingId: id }))
              }
            />
            <DialogueLines option={blessing} showRubrics={showRubrics} />

            <FormSelector
              title="Formuła rozesłania do wyboru"
              options={DISMISSAL_FORMS}
              selectedId={ordoForms.dismissalId}
              onChange={(id) =>
                onUpdateOrdoForms((prev) => ({ ...prev, dismissalId: id }))
              }
            />
            <DialogueLines option={dismissal} showRubrics={showRubrics} />
          </section>
        )}
      </div>
    </article>
  );
}
