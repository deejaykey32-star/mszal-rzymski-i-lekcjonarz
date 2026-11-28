export type LiturgicalSeason =
  | 'ADVENT'
  | 'CHRISTMAS'
  | 'ORDINARY_1'
  | 'LENT'
  | 'TRIDUUM'
  | 'EASTER'
  | 'ORDINARY_2';

export type LiturgicalColor =
  | 'green'
  | 'purple'
  | 'white'
  | 'red'
  | 'rose'
  | 'black';

export type LiturgicalRank =
  | 'TRIDUUM'
  | 'SOLEMNITY'
  | 'SUNDAY'
  | 'FEAST'
  | 'MEMORIAL'
  | 'OPTIONAL_MEMORIAL'
  | 'FERIA';

export type SundayCycle = 'A' | 'B' | 'C';
export type WeekdayCycle = 'I' | 'II';

export interface OptionalCelebration {
  id: string;
  title: string;
  rank: 'OPTIONAL_MEMORIAL' | 'MEMORIAL' | 'FEAST';
  color: LiturgicalColor;
  commonType?: 'MARTYRS' | 'PASTORS' | 'VIRGINS' | 'HOLY_MEN_WOMEN' | 'BVM' | 'DOCTORS';
  formularyKey: string;
  lectionaryKey?: string;
  recommendedPrefaceId: string;
}

export interface LiturgicalDay {
  dateIso: string; // YYYY-MM-DD
  year: number;
  month: number; // 1-12
  day: number; // 1-31
  dayOfWeek: number; // 0 (Sunday) - 6 (Saturday)
  formattedDatePl: string;
  weekdayNamePl: string;
  liturgicalYear: number;
  sundayCycle: SundayCycle;
  weekdayCycle: WeekdayCycle;
  season: LiturgicalSeason;
  seasonNamePl: string;
  seasonWeek: number;
  rank: LiturgicalRank;
  rankNamePl: string;
  color: LiturgicalColor;
  colorNamePl: string;
  title: string;
  subtitle: string;
  isMovable: boolean;
  isSundayOrSolemnity: boolean;
  hasGloria: boolean;
  hasCredo: boolean;
  isAlleluiaOmitted: boolean;
  lectionaryKey: string;
  formularyKey: string;
  recommendedPrefaceId: string;
  optionalCelebrations: OptionalCelebration[];
}

export interface ReadingBlock {
  siglum: string;
  title: string;
  intro: string;
  text: string[];
  acclamation: string;
}

export interface ResponsorialPsalm {
  siglum: string;
  refrain: string;
  stanzas: string[];
}

export interface GospelBlock {
  siglum: string;
  intro: string;
  text: string[];
  acclamation: string;
}

export interface LectionaryDayReadings {
  key: string;
  label: string;
  firstReading: ReadingBlock;
  psalm: ResponsorialPsalm;
  secondReading?: ReadingBlock;
  gospelAcclamation: {
    type: 'ALLELUIA' | 'LENT';
    refrain: string;
    verse: string;
  };
  gospel: GospelBlock;
  rubricNote?: string;
}

export interface MassFormulary {
  key: string;
  title: string;
  entranceAntiphon: string;
  collect: string;
  prayerOverOfferings: string;
  communionAntiphon: string;
  prayerAfterCommunion: string;
  recommendedPrefaceId: string;
}

export interface SelectableFormOption {
  id: string;
  label: string;
  shortLabel: string;
  rubric?: string;
  lines: Array<{
    speaker?: 'K' | 'W' | 'D' | 'WSZYSCY' | 'RUBRYKA';
    text: string;
  }>;
}

export interface PrefaceOption {
  id: string;
  title: string;
  shortLabel: string;
  category: string;
  rubric: string;
  dialogue: boolean;
  text: string[];
  sanctusLead: string;
}

export interface EucharisticPrayerOption {
  id: string;
  title: string;
  shortLabel: string;
  subtitle: string;
  rubric: string;
  sections: Array<{
    id: string;
    heading?: string;
    rubric?: string;
    speaker?: 'K' | 'W' | 'WSZYSCY';
    paragraphs: string[];
    isConsecration?: boolean;
    insertAcclamationHere?: boolean;
  }>;
}

export interface AdditionalPrayer {
  id: string;
  category: 'PRZED_MSZA' | 'PO_MSZY' | 'HYMNY' | 'OKOLICZNOSCIOWE';
  categoryLabel: string;
  title: string;
  authorOrSource?: string;
  rubric?: string;
  paragraphs: string[];
}

export type ActiveSectionTab =
  | 'FULL_MASS'
  | 'READINGS'
  | 'EUCHARISTIC_LITURGY'
  | 'ADDITIONAL_PRAYERS'
  | 'CALENDAR'
  | 'FAVORITES';

export type FavoriteCategory = 'DAY' | 'READING' | 'PRAYER' | 'EUCHARISTIC_FORM';

export interface FavoriteItem {
  id: string;
  category: FavoriteCategory;
  title: string;
  subtitle: string;
  dateIso?: string;
  targetTab: ActiveSectionTab;
  targetAnchor?: string;
  prayerId?: string;
  createdAt: string;
  note?: string;
}

export interface MissalRibbon {
  id: string;
  label: string;
  color: 'crimson' | 'gold' | 'green' | 'purple';
  targetTab: ActiveSectionTab;
  targetAnchor?: string;
  dateIso?: string;
  prayerId?: string;
}

export interface OrdoFormSelections {
  greetingId: string;
  penitentialId: string;
  includeKyrieSeparately: boolean;
  creedId: string;
  prefaceId: string;
  eucharisticPrayerId: string;
  acclamationId: string;
  lordsPrayerIntroId: string;
  priestCommunionPrayerId: string;
  blessingId: string;
  dismissalId: string;
}
