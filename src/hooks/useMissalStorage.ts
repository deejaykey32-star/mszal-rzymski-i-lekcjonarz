import { useEffect, useState } from 'react';
import {
  FavoriteItem,
  MissalRibbon,
  OrdoFormSelections,
} from '../types/liturgy';

const STORAGE_KEYS = {
  FAVORITES: 'mszal_favorites_v1',
  RIBBONS: 'mszal_ribbons_v1',
  ORDO_FORMS: 'mszal_ordo_forms_v1',
  PREFS: 'mszal_prefs_v1',
};

export interface MissalPreferences {
  darkMode: boolean;
  showRubrics: boolean;
  fontSize: 'sm' | 'base' | 'lg';
  lectorVoice: string;
  playbackRate: number;
  language: string;
}

const DEFAULT_PREFS: MissalPreferences = {
  darkMode: false,
  showRubrics: true,
  fontSize: 'base',
  lectorVoice: 'auto-pl',
  playbackRate: 1.0,
  language: 'pl',
};

const DEFAULT_ORDO_FORMS: OrdoFormSelections = {
  greetingId: 'greeting-1',
  penitentialId: 'penitential-1',
  includeKyrieSeparately: true,
  creedId: 'creed-nicene',
  prefaceId: 'PREF_ORDINARY_1',
  eucharisticPrayerId: 'EP_3',
  acclamationId: 'acclamation-1',
  lordsPrayerIntroId: 'lp-1',
  priestCommunionPrayerId: 'pcp-1',
  blessingId: 'blessing-simple',
  dismissalId: 'dismissal-1',
};

const DEFAULT_RIBBONS: MissalRibbon[] = [
  {
    id: 'ribbon-readings',
    label: 'Liturgia Słowa dnia',
    color: 'green',
    targetTab: 'READINGS',
    targetAnchor: 'liturgia-slowa',
  },
  {
    id: 'ribbon-eucharist',
    label: 'Modlitwa Eucharystyczna',
    color: 'crimson',
    targetTab: 'EUCHARISTIC_LITURGY',
    targetAnchor: 'modlitwa-eucharystyczna',
  },
  {
    id: 'ribbon-prayers',
    label: 'Dziękczynienie po Komunii',
    color: 'gold',
    targetTab: 'ADDITIONAL_PRAYERS',
    prayerId: 'after-anima-christi',
  },
];

function safeReadJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function useMissalStorage() {
  const [prefs, setPrefs] = useState<MissalPreferences>(() => ({
    ...DEFAULT_PREFS,
    ...safeReadJson<Partial<MissalPreferences>>(STORAGE_KEYS.PREFS, DEFAULT_PREFS),
  }));
  const [ordoForms, setOrdoForms] = useState<OrdoFormSelections>(() =>
    safeReadJson(STORAGE_KEYS.ORDO_FORMS, DEFAULT_ORDO_FORMS)
  );
  const [favorites, setFavorites] = useState<FavoriteItem[]>(() =>
    safeReadJson(STORAGE_KEYS.FAVORITES, [])
  );
  const [ribbons, setRibbons] = useState<MissalRibbon[]>(() =>
    safeReadJson(STORAGE_KEYS.RIBBONS, DEFAULT_RIBBONS)
  );

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.PREFS, JSON.stringify(prefs));
    if (prefs.darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [prefs]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.ORDO_FORMS, JSON.stringify(ordoForms));
  }, [ordoForms]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.RIBBONS, JSON.stringify(ribbons));
  }, [ribbons]);

  const toggleFavorite = (item: Omit<FavoriteItem, 'createdAt'>) => {
    setFavorites((prev) => {
      const exists = prev.some((f) => f.id === item.id);
      if (exists) {
        return prev.filter((f) => f.id !== item.id);
      }
      return [
        { ...item, createdAt: new Date().toISOString() },
        ...prev,
      ];
    });
  };

  const updateFavoriteNote = (id: string, note: string) => {
    setFavorites((prev) =>
      prev.map((f) => (f.id === id ? { ...f, note } : f))
    );
  };

  const isFavorite = (id: string) => favorites.some((f) => f.id === id);

  const upsertRibbon = (ribbon: MissalRibbon) => {
    setRibbons((prev) => {
      const exists = prev.some((r) => r.id === ribbon.id);
      if (exists) {
        return prev.map((r) => (r.id === ribbon.id ? ribbon : r));
      }
      return [...prev, ribbon];
    });
  };

  const removeRibbon = (id: string) => {
    setRibbons((prev) => prev.filter((r) => r.id !== id));
  };

  return {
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
  };
}
