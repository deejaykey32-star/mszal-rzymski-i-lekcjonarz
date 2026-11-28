import { Loader2, Pause, Volume2 } from 'lucide-react';
import { LectorStatus, LectorTrack } from '../hooks/useLectorAudio';

interface LectorButtonProps {
  track: LectorTrack;
  activeTrackId?: string;
  status: LectorStatus;
  onPlay: (track: LectorTrack) => void;
  label?: string;
}

export function LectorButton({
  track,
  activeTrackId,
  status,
  onPlay,
  label = 'Lektor',
}: LectorButtonProps) {
  const isCurrent = activeTrackId === track.id;
  const isLoading = isCurrent && status === 'loading';
  const isPlaying = isCurrent && status === 'playing';

  return (
    <button
      type="button"
      onClick={() => onPlay(track)}
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer no-print ${
        isPlaying || isLoading
          ? 'border-red-800 bg-red-800 text-white dark:border-red-600 dark:bg-red-700'
          : 'border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-300 hover:border-stone-400 hover:bg-stone-200/50 dark:hover:bg-stone-800'
      }`}
    >
      {isLoading ? (
        <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
      ) : isPlaying ? (
        <Pause className="w-3.5 h-3.5" aria-hidden="true" />
      ) : (
        <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
      )}
      <span>{isLoading ? 'Wczytywanie...' : isPlaying ? 'Pauza' : label}</span>
    </button>
  );
}
