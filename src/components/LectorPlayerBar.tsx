import { Loader2, Pause, Play, Square, Volume2, X } from 'lucide-react';
import {
  BrowserVoiceOption,
  LectorStatus,
  LectorTrack,
} from '../hooks/useLectorAudio';

interface LectorPlayerBarProps {
  isVisible: boolean;
  status: LectorStatus;
  currentTrack: LectorTrack | null;
  currentIndex: number;
  totalTracks: number;
  errorMessage: string | null;
  availableVoices: BrowserVoiceOption[];
  voiceName: string;
  playbackRate: number;
  onChangeVoice: (voice: string) => void;
  onChangeRate: (rate: number) => void;
  onTogglePlayPause: () => void;
  onStop: () => void;
  onClose: () => void;
}

export function LectorPlayerBar({
  isVisible,
  status,
  currentTrack,
  currentIndex,
  totalTracks,
  errorMessage,
  availableVoices,
  voiceName,
  playbackRate,
  onChangeVoice,
  onChangeRate,
  onTogglePlayPause,
  onStop,
  onClose,
}: LectorPlayerBarProps) {
  if (!isVisible) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 z-40 max-w-3xl mx-auto no-print">
      <div className="border border-stone-300 dark:border-stone-700 bg-[var(--missal-paper)] shadow-lg rounded-lg px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onTogglePlayPause}
            disabled={status === 'loading'}
            aria-label={status === 'playing' ? 'Wstrzymaj lektora' : 'Odtwórz'}
            className="w-9 h-9 rounded-md bg-red-800 hover:bg-red-900 dark:bg-red-700 text-white flex items-center justify-center shrink-0 cursor-pointer disabled:opacity-60"
          >
            {status === 'loading' ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : status === 'playing' ? (
              <Pause className="w-4 h-4" />
            ) : (
              <Play className="w-4 h-4" />
            )}
          </button>

          <div className="min-w-0">
            <div className="flex items-center gap-2 text-xs text-stone-500 dark:text-stone-400">
              <Volume2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Lektor głosowy</span>
              {totalTracks > 1 && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">
                    Część {currentIndex + 1} z {totalTracks}
                  </span>
                </>
              )}
            </div>
            <p className="text-sm font-medium text-stone-900 dark:text-stone-100 truncate">
              {currentTrack?.title || 'Gotowy do odczytu'}
            </p>
            {errorMessage && (
              <p className="text-xs text-red-700 dark:text-red-400 mt-0.5">
                {errorMessage}
              </p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <select
            aria-label="Wybór głosu lektora"
            value={
              availableVoices.some((v) => v.id === voiceName)
                ? voiceName
                : availableVoices[0]?.id || 'auto-pl'
            }
            onChange={(e) => onChangeVoice(e.target.value)}
            className="text-xs border border-stone-300 dark:border-stone-700 bg-[var(--missal-surface)] text-stone-800 dark:text-stone-200 rounded px-2 py-1.5 max-w-[190px] cursor-pointer"
          >
            {availableVoices.length === 0 ? (
              <option value="auto-pl">Domyślny głos (pl-PL)</option>
            ) : (
              availableVoices.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.label}
                </option>
              ))
            )}
          </select>

          <select
            aria-label="Tempo czytania"
            value={playbackRate}
            onChange={(e) => onChangeRate(Number(e.target.value))}
            className="text-xs tabular-nums border border-stone-300 dark:border-stone-700 bg-[var(--missal-surface)] text-stone-800 dark:text-stone-200 rounded px-2 py-1.5 cursor-pointer"
          >
            <option value={0.85}>0.85x</option>
            <option value={1}>1.0x</option>
            <option value={1.15}>1.15x</option>
          </select>

          <button
            type="button"
            onClick={onStop}
            aria-label="Zatrzymaj odtwarzanie"
            className="p-1.5 text-stone-500 hover:text-stone-800 dark:hover:text-stone-200 cursor-pointer"
          >
            <Square className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="Zamknij odtwarzacz lektora"
            className="p-1.5 text-stone-500 hover:text-stone-800 dark:hover:text-stone-200 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
