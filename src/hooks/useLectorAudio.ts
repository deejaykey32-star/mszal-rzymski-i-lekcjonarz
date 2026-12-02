import { useCallback, useEffect, useRef, useState } from 'react';
import { translateTextForLector } from '../lib/translation';

export interface LectorTrack {
  id: string;
  title: string;
  subtitle?: string;
  text: string;
  role?: 'lector' | 'psalm' | 'prayer';
}

export type LectorStatus = 'idle' | 'loading' | 'playing' | 'paused' | 'error';

export interface BrowserVoiceOption {
  id: string;
  label: string;
  lang: string;
  voiceURI: string;
}

function splitIntoSpeechChunks(text: string): string[] {
  const cleaned = text
    .replace(/\s+/g, ' ')
    .replace(/[†]/g, '')
    .trim();
  if (!cleaned) return [];

  const rawSentences = cleaned.split(/(?<=[.!?…:;])\s+/);
  const chunks: string[] = [];

  for (const sentence of rawSentences) {
    if (sentence.length <= 180) {
      chunks.push(sentence);
    } else {
      const words = sentence.split(' ');
      let current = '';
      for (const w of words) {
        if ((current + ' ' + w).trim().length > 170) {
          if (current) chunks.push(current.trim());
          current = w;
        } else {
          current = current ? `${current} ${w}` : w;
        }
      }
      if (current) chunks.push(current.trim());
    }
  }

  return chunks;
}

export function useLectorAudio(
  preferredVoiceId: string,
  playbackRate: number,
  language = 'pl'
) {
  const [status, setStatus] = useState<LectorStatus>('idle');
  const [queue, setQueue] = useState<LectorTrack[]>([]);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [availableVoices, setAvailableVoices] = useState<BrowserVoiceOption[]>([]);

  const sessionRef = useRef<number>(0);
  const rawVoicesRef = useRef<SpeechSynthesisVoice[]>([]);
  const chunkIndexRef = useRef<number>(0);
  const currentChunksRef = useRef<string[]>([]);
  const activeVoiceIdRef = useRef<string>(preferredVoiceId);
  const activeRateRef = useRef<number>(playbackRate);
  const activeLangRef = useRef<string>(language);

  activeVoiceIdRef.current = preferredVoiceId;
  activeRateRef.current = playbackRate;
  activeLangRef.current = language || 'pl';

  const currentTrack = queue[currentIndex] || null;

  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      return;
    }

    const langPrefix = (language || 'pl').toLowerCase().split('-')[0];

    const loadVoices = () => {
      const voices = window.speechSynthesis.getVoices();
      rawVoicesRef.current = voices;

      const matchingVoices = voices.filter((v) =>
        v.lang.toLowerCase().startsWith(langPrefix)
      );
      const list = matchingVoices.length > 0 ? matchingVoices : voices.slice(0, 12);

      const mapped: BrowserVoiceOption[] = [
        {
          id: 'auto-pl',
          label:
            matchingVoices.length > 0
              ? `Domyślny (${matchingVoices[0].name})`
              : `Domyślny głos przeglądarki (${language || 'pl-PL'})`,
          lang: language || 'pl-PL',
          voiceURI: '',
        },
        ...list.map((v) => ({
          id: v.voiceURI,
          label: `${v.name} (${v.lang})`,
          lang: v.lang,
          voiceURI: v.voiceURI,
        })),
      ];
      setAvailableVoices(mapped);
    };

    loadVoices();
    window.speechSynthesis.addEventListener('voiceschanged', loadVoices);
    return () => {
      window.speechSynthesis.removeEventListener('voiceschanged', loadVoices);
    };
  }, [language]);

  const stopAudio = useCallback(() => {
    sessionRef.current += 1;
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setStatus('idle');
  }, []);

  const closePlayer = useCallback(() => {
    stopAudio();
    setQueue([]);
    setCurrentIndex(0);
    setErrorMessage(null);
    setIsVisible(false);
  }, [stopAudio]);

  const speakNextChunk = useCallback(
    (
      tracks: LectorTrack[],
      trackIdx: number,
      chunkIdx: number,
      sessionId: number
    ) => {
      if (sessionRef.current !== sessionId) return;
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
        setStatus('error');
        setErrorMessage(
          'Twoja przeglądarka nie obsługuje syntezy mowy (Web Speech API).'
        );
        return;
      }

      const track = tracks[trackIdx];
      if (!track) {
        setStatus('idle');
        return;
      }

      const chunks = currentChunksRef.current;
      if (chunkIdx >= chunks.length) {
        // Move to next track in queue
        if (trackIdx + 1 < tracks.length) {
          const nextTrackIdx = trackIdx + 1;
          setCurrentIndex(nextTrackIdx);
          const nextLang = activeLangRef.current;
          if (nextLang.toLowerCase() !== 'pl') {
            setStatus('loading');
            void translateTextForLector(tracks[nextTrackIdx].text, nextLang).then(
              (translated) => {
                if (sessionRef.current !== sessionId) return;
                currentChunksRef.current = splitIntoSpeechChunks(translated);
                chunkIndexRef.current = 0;
                speakNextChunk(tracks, nextTrackIdx, 0, sessionId);
              }
            );
          } else {
            currentChunksRef.current = splitIntoSpeechChunks(
              tracks[nextTrackIdx].text
            );
            chunkIndexRef.current = 0;
            speakNextChunk(tracks, nextTrackIdx, 0, sessionId);
          }
        } else {
          setStatus('idle');
        }
        return;
      }

      chunkIndexRef.current = chunkIdx;
      const targetLang = activeLangRef.current;
      const targetLangPrefix = targetLang.toLowerCase().split('-')[0];
      const utterance = new SpeechSynthesisUtterance(chunks[chunkIdx]);
      utterance.lang = targetLang === 'pl' ? 'pl-PL' : targetLang;
      utterance.rate = activeRateRef.current;
      utterance.pitch = track.role === 'prayer' ? 0.96 : 1.0;

      const voices = rawVoicesRef.current;
      const selectedVoice =
        voices.find((v) => v.voiceURI === activeVoiceIdRef.current) ||
        voices.find((v) => v.lang.toLowerCase().startsWith(targetLangPrefix));

      if (selectedVoice) {
        utterance.voice = selectedVoice;
        utterance.lang = selectedVoice.lang;
      }

      utterance.onend = () => {
        if (sessionRef.current !== sessionId) return;
        speakNextChunk(tracks, trackIdx, chunkIdx + 1, sessionId);
      };

      utterance.onerror = (ev) => {
        if (sessionRef.current !== sessionId) return;
        if (ev.error === 'canceled' || ev.error === 'interrupted') {
          return;
        }
        setStatus('error');
        setErrorMessage(
          'Nie udało się uruchomić syntezatora mowy przeglądarki.'
        );
      };

      window.speechSynthesis.speak(utterance);
      setStatus('playing');
    },
    []
  );

  const playIndex = useCallback(
    (tracks: LectorTrack[], idx: number) => {
      const track = tracks[idx];
      if (!track) {
        setStatus('idle');
        return;
      }

      if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
        setIsVisible(true);
        setStatus('error');
        setErrorMessage(
          'Twoja przeglądarka nie obsługuje wbudowanego lektora głosowego.'
        );
        return;
      }

      sessionRef.current += 1;
      const sessionId = sessionRef.current;
      window.speechSynthesis.cancel();

      setIsVisible(true);
      setErrorMessage(null);

      const targetLang = activeLangRef.current;
      if (targetLang.toLowerCase() !== 'pl') {
        setStatus('loading');
        void translateTextForLector(track.text, targetLang).then((translated) => {
          if (sessionRef.current !== sessionId) return;
          currentChunksRef.current = splitIntoSpeechChunks(translated);
          chunkIndexRef.current = 0;
          speakNextChunk(tracks, idx, 0, sessionId);
        });
        return;
      }

      currentChunksRef.current = splitIntoSpeechChunks(track.text);
      chunkIndexRef.current = 0;

      speakNextChunk(tracks, idx, 0, sessionId);
    },
    [speakNextChunk]
  );

  const playTracks = useCallback(
    (tracks: LectorTrack[], startIndex = 0) => {
      if (tracks.length === 0) return;
      setQueue(tracks);
      setCurrentIndex(startIndex);
      playIndex(tracks, startIndex);
    },
    [playIndex]
  );

  const playSingle = useCallback(
    (track: LectorTrack) => {
      if (currentTrack?.id === track.id && (status === 'playing' || status === 'paused')) {
        if (status === 'playing') {
          window.speechSynthesis.pause();
          setStatus('paused');
        } else {
          window.speechSynthesis.resume();
          setStatus('playing');
        }
        return;
      }
      playTracks([track], 0);
    },
    [currentTrack?.id, playTracks, status]
  );

  const togglePlayPause = useCallback(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;

    if (status === 'playing') {
      window.speechSynthesis.pause();
      setStatus('paused');
    } else if (status === 'paused') {
      window.speechSynthesis.resume();
      setStatus('playing');
    } else if (status === 'idle' && queue.length > 0) {
      playIndex(queue, currentIndex);
    }
  }, [currentIndex, playIndex, queue, status]);

  useEffect(() => {
    return () => {
      sessionRef.current += 1;
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  return {
    status,
    currentTrack,
    currentIndex,
    totalTracks: queue.length,
    errorMessage,
    isVisible,
    availableVoices,
    playSingle,
    playTracks,
    togglePlayPause,
    stopAudio,
    closePlayer,
  };
}
