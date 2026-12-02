import { useEffect, useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  Moon,
  Printer,
  Sun,
} from 'lucide-react';
import { AdditionalPrayersView } from './components/AdditionalPrayersView';
import { CalendarView } from './components/CalendarView';
import { FavoritesAndBookmarksView } from './components/FavoritesAndBookmarksView';
import { LanguageSelector } from './components/LanguageSelector';
import { LectorPlayerBar } from './components/LectorPlayerBar';
import { LiturgyView } from './components/LiturgyView';
import { MissalNavSidebar } from './components/MissalNavSidebar';
import { PrintPreviewModal } from './components/PrintPreviewModal';
import { TopBar } from './components/TopBar';
import { getReadingsForDay } from './data/lectionary';
import { getFormularyForDay } from './data/propers';
import { useLectorAudio } from './hooks/useLectorAudio';
import { useMissalStorage } from './hooks/useMissalStorage';
import { applyPageLanguage } from './lib/translation';
import {
  addDays,
  getLiturgicalDay,
  getTodayIso,
  parseIsoDate,
  toIsoDate,
} from './lib/liturgicalCalendar';
import {
  ActiveSectionTab,
  FavoriteItem,
  MissalRibbon,
} from './types/liturgy';

export default function App() {
  const [selectedDateIso, setSelectedDateIso] = useState<string>(() => getTodayIso());
  const [activeTab, setActiveTab] = useState<ActiveSectionTab>('FULL_MASS');
  const [selectedOptionalId, setSelectedOptionalId] = useState<string | null>(null);
  const [highlightedPrayerId, setHighlightedPrayerId] = useState<string | null>(null);
  const [pendingAnchor, setPendingAnchor] = useState<string | null>(null);
  const [printModalOpen, setPrintModalOpen] = useState(false);
  const [isTranslating, setIsTranslating] = useState(false);
  const [translationError, setTranslationError] = useState<string | null>(null);

  const {
    prefs,
    setPrefs,
    ordoForms,
    setOrdoForms,
    favorites,
    toggleFavorite,
    updateFavoriteNote,
    isFavorite,
    ribbons,
    upsertRibbon,
    removeRibbon,
  } = useMissalStorage();

  const lector = useLectorAudio(prefs.lectorVoice, prefs.playbackRate, prefs.language);

  // Restore saved non-Polish language on initial load
  useEffect(() => {
    if (prefs.language && prefs.language !== 'pl') {
      setIsTranslating(true);
      void applyPageLanguage(prefs.language).then((ok) => {
        setIsTranslating(false);
        if (!ok) {
          setTranslationError(
            'Nie udało się załadować translatora. Sprawdź połączenie z internetem lub blokadę reklam.'
          );
        }
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSelectLanguage = async (langCode: string) => {
    setTranslationError(null);
    setPrefs((p) => ({ ...p, language: langCode }));
    setIsTranslating(true);
    const ok = await applyPageLanguage(langCode);
    setIsTranslating(false);
    if (!ok) {
      setTranslationError(
        'Nie udało się uruchomić tłumaczenia. Sprawdź połączenie lub wyłącz blokadę skryptów Google Translate.'
      );
    }
  };

  const liturgicalDay = useMemo(
    () => getLiturgicalDay(selectedDateIso),
    [selectedDateIso]
  );

  const activeOptional = useMemo(
    () =>
      selectedOptionalId
        ? liturgicalDay.optionalCelebrations.find((o) => o.id === selectedOptionalId) || null
        : null,
    [liturgicalDay.optionalCelebrations, selectedOptionalId]
  );

  const formulary = useMemo(
    () => getFormularyForDay(liturgicalDay, activeOptional?.formularyKey),
    [liturgicalDay, activeOptional]
  );

  const readings = useMemo(
    () => getReadingsForDay(liturgicalDay, activeOptional?.lectionaryKey),
    [liturgicalDay, activeOptional]
  );

  // Reset optional memorial and update recommended preface when changing day
  useEffect(() => {
    setSelectedOptionalId(null);
  }, [selectedDateIso]);

  useEffect(() => {
    const recPreface = activeOptional?.recommendedPrefaceId || formulary.recommendedPrefaceId;
    if (recPreface) {
      setOrdoForms((prev) => ({
        ...prev,
        prefaceId: recPreface,
        dismissalId:
          liturgicalDay.season === 'EASTER' && liturgicalDay.seasonWeek === 1
            ? 'dismissal-easter'
            : prev.dismissalId === 'dismissal-easter'
              ? 'dismissal-1'
              : prev.dismissalId,
      }));
    }
  }, [
    activeOptional?.recommendedPrefaceId,
    formulary.recommendedPrefaceId,
    liturgicalDay.season,
    liturgicalDay.seasonWeek,
    setOrdoForms,
  ]);

  // Smooth scroll to anchor after switching tabs
  useEffect(() => {
    if (!pendingAnchor) return;
    const timer = window.setTimeout(() => {
      const el = document.getElementById(pendingAnchor);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      setPendingAnchor(null);
    }, 60);
    return () => window.clearTimeout(timer);
  }, [activeTab, pendingAnchor]);

  const handleStepDay = (delta: number) => {
    const next = addDays(parseIsoDate(selectedDateIso), delta);
    setSelectedDateIso(toIsoDate(next));
  };

  const handleGoToToday = () => {
    setSelectedDateIso(getTodayIso());
    setActiveTab('FULL_MASS');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleScrollToAnchor = (anchorId: string, targetTab?: ActiveSectionTab) => {
    if (targetTab && targetTab !== activeTab) {
      setActiveTab(targetTab);
      setPendingAnchor(anchorId);
      return;
    }
    const el = document.getElementById(anchorId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleActivateRibbon = (ribbon: MissalRibbon) => {
    if (ribbon.dateIso) {
      setSelectedDateIso(ribbon.dateIso);
    }
    if (ribbon.prayerId) {
      setHighlightedPrayerId(ribbon.prayerId);
      setPendingAnchor(`prayer-${ribbon.prayerId}`);
    } else if (ribbon.targetAnchor) {
      setPendingAnchor(ribbon.targetAnchor);
    }
    setActiveTab(ribbon.targetTab);
  };

  const handleOpenFavorite = (fav: FavoriteItem) => {
    if (fav.dateIso) {
      setSelectedDateIso(fav.dateIso);
    }
    if (fav.prayerId) {
      setHighlightedPrayerId(fav.prayerId);
      setPendingAnchor(`prayer-${fav.prayerId}`);
    } else if (fav.targetAnchor) {
      setPendingAnchor(fav.targetAnchor);
    }
    setActiveTab(fav.targetTab);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--missal-paper)] text-[var(--missal-ink)] transition-colors">
      <TopBar
        activeTab={activeTab}
        onSelectTab={(tab) => {
          setActiveTab(tab);
          if (tab !== 'ADDITIONAL_PRAYERS') setHighlightedPrayerId(null);
        }}
        onGoToToday={handleGoToToday}
      />

      {/* Operational Utility Ribbon */}
      <div className="border-b border-stone-200 dark:border-stone-800 bg-[var(--missal-surface)]/55 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-3">
          {/* Date Navigator */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => handleStepDay(-1)}
              aria-label="Poprzedni dzień"
              className="p-1.5 rounded border border-stone-300 dark:border-stone-700 hover:bg-stone-200/70 dark:hover:bg-stone-800 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <input
              type="date"
              aria-label="Wybierz datę w roku liturgicznym"
              value={selectedDateIso}
              onChange={(e) => {
                if (e.target.value) setSelectedDateIso(e.target.value);
              }}
              className="px-2.5 py-1 text-xs sm:text-sm font-medium tabular-nums rounded border border-stone-300 dark:border-stone-700 bg-[var(--missal-paper)] text-stone-900 dark:text-stone-100 cursor-pointer"
            />

            <button
              type="button"
              onClick={() => handleStepDay(1)}
              aria-label="Następny dzień"
              className="p-1.5 rounded border border-stone-300 dark:border-stone-700 hover:bg-stone-200/70 dark:hover:bg-stone-800 cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>

            <span className="hidden xl:inline text-xs text-stone-600 dark:text-stone-400 ml-2">
              {liturgicalDay.weekdayNamePl} · {liturgicalDay.seasonNamePl} · Cykl {liturgicalDay.sundayCycle}/{liturgicalDay.weekdayCycle}
            </span>
          </div>

          {/* Reading Comfort & Display Controls */}
          <div className="flex flex-wrap items-center gap-1.5">
            <LanguageSelector
              currentLanguage={prefs.language || 'pl'}
              isTranslating={isTranslating}
              translationError={translationError}
              onSelectLanguage={handleSelectLanguage}
            />

            <div className="flex items-center border border-stone-300 dark:border-stone-700 rounded overflow-hidden">
              {(['sm', 'base', 'lg'] as const).map((sz, idx) => (
                <button
                  key={sz}
                  type="button"
                  onClick={() => setPrefs((p) => ({ ...p, fontSize: sz }))}
                  aria-label={`Rozmiar tekstu ${sz}`}
                  className={`px-2 py-1 text-xs font-medium cursor-pointer ${
                    prefs.fontSize === sz
                      ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900'
                      : 'text-stone-700 dark:text-stone-300 hover:bg-stone-200/60 dark:hover:bg-stone-800'
                  }`}
                >
                  {idx === 0 ? 'A-' : idx === 1 ? 'A' : 'A+'}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() =>
                setPrefs((p) => ({ ...p, showRubrics: !p.showRubrics }))
              }
              aria-pressed={prefs.showRubrics}
              title={
                prefs.showRubrics
                  ? 'Ukryj wskazówki liturgiczne (rubryki)'
                  : 'Pokaż wskazówki liturgiczne (rubryki)'
              }
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-medium border transition-colors cursor-pointer ${
                prefs.showRubrics
                  ? 'border-red-800/40 bg-red-800/10 text-red-900 dark:border-red-500/40 dark:bg-red-950/40 dark:text-red-300'
                  : 'border-stone-300 dark:border-stone-700 text-stone-500 dark:text-stone-400 hover:bg-stone-200/60 dark:hover:bg-stone-800'
              }`}
            >
              {prefs.showRubrics ? (
                <Eye className="w-3.5 h-3.5 rubric" aria-hidden="true" />
              ) : (
                <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
              )}
              <span>
                {prefs.showRubrics ? 'Rubryki: wł.' : 'Rubryki: wył.'}
              </span>
            </button>

            <button
              type="button"
              onClick={() =>
                setPrefs((p) => ({ ...p, darkMode: !p.darkMode }))
              }
              aria-label="Przełącz tryb ciemny"
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-medium border border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-300 hover:bg-stone-200/60 dark:hover:bg-stone-800 cursor-pointer"
            >
              {prefs.darkMode ? (
                <Sun className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <Moon className="w-3.5 h-3.5" aria-hidden="true" />
              )}
              <span className="hidden sm:inline">
                {prefs.darkMode ? 'Jasny' : 'Ciemny'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setPrintModalOpen(true)}
              aria-label="Drukuj lub pobierz teksty liturgiczne"
              title="Podgląd wydruku i eksport do druku"
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-medium border border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-300 hover:bg-stone-200/60 dark:hover:bg-stone-800 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Drukuj</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Workspace with Sidebar / Mobile Tab Bar */}
      <div className="flex-1 w-full">
        <div className="lg:hidden">
          <MissalNavSidebar
            activeTab={activeTab}
            onSelectTab={setActiveTab}
            onScrollToAnchor={handleScrollToAnchor}
            ribbons={ribbons}
            onActivateRibbon={handleActivateRibbon}
            onRemoveRibbon={removeRibbon}
            favoritesCount={favorites.length}
            liturgicalDay={liturgicalDay}
          />
        </div>

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex gap-10 items-start">
          <div className="hidden lg:block">
            <MissalNavSidebar
              activeTab={activeTab}
              onSelectTab={setActiveTab}
              onScrollToAnchor={handleScrollToAnchor}
              ribbons={ribbons}
              onActivateRibbon={handleActivateRibbon}
              onRemoveRibbon={removeRibbon}
              favoritesCount={favorites.length}
              liturgicalDay={liturgicalDay}
            />
          </div>

          <div className="flex-1 min-w-0">
            {(activeTab === 'FULL_MASS' ||
              activeTab === 'READINGS' ||
              activeTab === 'EUCHARISTIC_LITURGY') && (
              <LiturgyView
                mode={activeTab}
                day={liturgicalDay}
                formulary={formulary}
                readings={readings}
                selectedOptionalId={selectedOptionalId}
                onSelectOptionalId={setSelectedOptionalId}
                ordoForms={ordoForms}
                onUpdateOrdoForms={setOrdoForms}
                showRubrics={prefs.showRubrics}
                fontSize={prefs.fontSize}
                lectorStatus={lector.status}
                activeTrackId={lector.currentTrack?.id}
                onPlaySingle={lector.playSingle}
                onPlayTracks={lector.playTracks}
                isFavorite={isFavorite}
                onToggleFavorite={toggleFavorite}
                onPinRibbon={(r) => {
                  upsertRibbon(r);
                }}
              />
            )}

            {activeTab === 'ADDITIONAL_PRAYERS' && (
              <AdditionalPrayersView
                selectedPrayerId={highlightedPrayerId}
                fontSize={prefs.fontSize}
                showRubrics={prefs.showRubrics}
                lectorStatus={lector.status}
                activeTrackId={lector.currentTrack?.id}
                onPlaySingle={lector.playSingle}
                isFavorite={isFavorite}
                onToggleFavorite={toggleFavorite}
                onPinRibbon={upsertRibbon}
              />
            )}

            {activeTab === 'CALENDAR' && (
              <CalendarView
                selectedDateIso={selectedDateIso}
                onSelectDate={(iso) => {
                  setSelectedDateIso(iso);
                  setActiveTab('FULL_MASS');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              />
            )}

            {activeTab === 'FAVORITES' && (
              <FavoritesAndBookmarksView
                favorites={favorites}
                onRemoveFavorite={(fav) => toggleFavorite(fav)}
                onUpdateFavoriteNote={updateFavoriteNote}
                onOpenFavorite={handleOpenFavorite}
                ribbons={ribbons}
                onActivateRibbon={handleActivateRibbon}
                onAddRibbon={upsertRibbon}
                onRemoveRibbon={removeRibbon}
              />
            )}
          </div>
        </main>
      </div>

      <LectorPlayerBar
        isVisible={lector.isVisible}
        status={lector.status}
        currentTrack={lector.currentTrack}
        currentIndex={lector.currentIndex}
        totalTracks={lector.totalTracks}
        errorMessage={lector.errorMessage}
        availableVoices={lector.availableVoices}
        voiceName={prefs.lectorVoice}
        playbackRate={prefs.playbackRate}
        onChangeVoice={(voice) =>
          setPrefs((p) => ({ ...p, lectorVoice: voice }))
        }
        onChangeRate={(rate) =>
          setPrefs((p) => ({ ...p, playbackRate: rate }))
        }
        onTogglePlayPause={lector.togglePlayPause}
        onStop={lector.stopAudio}
        onClose={lector.closePlayer}
      />

      <PrintPreviewModal
        isOpen={printModalOpen}
        onClose={() => setPrintModalOpen(false)}
        activeTab={activeTab}
        day={liturgicalDay}
        formulary={formulary}
        readings={readings}
        ordoForms={ordoForms}
        showRubrics={prefs.showRubrics}
      />

      <footer className="border-t border-stone-200 dark:border-stone-800 py-6 text-xs text-stone-500 dark:text-stone-400 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p>Mszał Rzymski i Lekcjonarz · Kalendarz Liturgiczny Diecezji Polskich</p>
          <p className="tabular-nums">
            Rok liturgiczny {liturgicalDay.liturgicalYear} · Cykl {liturgicalDay.sundayCycle} / {liturgicalDay.weekdayCycle}
          </p>
        </div>
      </footer>
    </div>
  );
}
