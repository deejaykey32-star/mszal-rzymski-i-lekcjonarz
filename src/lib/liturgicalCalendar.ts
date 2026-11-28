import {
  LiturgicalColor,
  LiturgicalDay,
  LiturgicalRank,
  LiturgicalSeason,
  OptionalCelebration,
  SundayCycle,
  WeekdayCycle,
} from '../types/liturgy';

const WEEKDAYS_PL = [
  'Niedziela',
  'Poniedziałek',
  'Wtorek',
  'Środa',
  'Czwartek',
  'Piątek',
  'Sobota',
];

const MONTHS_GENITIVE_PL = [
  'stycznia',
  'lutego',
  'marca',
  'kwietnia',
  'maja',
  'czerwca',
  'lipca',
  'sierpnia',
  'września',
  'października',
  'listopada',
  'grudnia',
];

export const SEASON_NAMES_PL: Record<LiturgicalSeason, string> = {
  ADVENT: 'Adwent',
  CHRISTMAS: 'Okres Narodzenia Pańskiego',
  ORDINARY_1: 'Okres Zwykły',
  LENT: 'Wielki Post',
  TRIDUUM: 'Święte Triduum Paschalne',
  EASTER: 'Okres Wielkanocny',
  ORDINARY_2: 'Okres Zwykły',
};

export const COLOR_NAMES_PL: Record<LiturgicalColor, string> = {
  green: 'zielony',
  purple: 'fioletowy',
  white: 'biały',
  red: 'czerwony',
  rose: 'różowy',
  black: 'czarny',
};

export const RANK_NAMES_PL: Record<LiturgicalRank, string> = {
  TRIDUUM: 'Święte Triduum Paschalne',
  SOLEMNITY: 'Uroczystość',
  SUNDAY: 'Niedziela',
  FEAST: 'Święto',
  MEMORIAL: 'Wspomnienie obowiązkowe',
  OPTIONAL_MEMORIAL: 'Wspomnienie dowolne',
  FERIA: 'Dzień powszedni',
};

// Pure UTC date utilities to avoid DST/timezone shift bugs
export function makeUtcDate(year: number, month: number, day: number): Date {
  return new Date(Date.UTC(year, month - 1, day));
}

export function parseIsoDate(iso: string): Date {
  const [y, m, d] = iso.split('-').map(Number);
  return makeUtcDate(y, m, d);
}

export function toIsoDate(date: Date): string {
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, '0');
  const d = String(date.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function addDays(date: Date, days: number): Date {
  const copy = new Date(date.getTime());
  copy.setUTCDate(copy.getUTCDate() + days);
  return copy;
}

export function diffDays(a: Date, b: Date): number {
  const msPerDay = 86400000;
  return Math.round((a.getTime() - b.getTime()) / msPerDay);
}

export function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/**
 * Anonymous Gregorian Easter Computus
 */
export function computeEasterSunday(year: number): Date {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return makeUtcDate(year, month, day);
}

/**
 * First Sunday of Advent for civil year Y (Sunday closest to Nov 30)
 */
export function computeFirstSundayOfAdvent(year: number): Date {
  const nov30 = makeUtcDate(year, 11, 30);
  const dow = nov30.getUTCDay(); // 0 = Sun
  if (dow === 0) return nov30;
  if (dow <= 3) return addDays(nov30, -dow);
  return addDays(nov30, 7 - dow);
}

export interface MovableDatesForYear {
  year: number;
  epiphany: Date;
  baptismOfTheLord: Date;
  ashWednesday: Date;
  palmSunday: Date;
  holyThursday: Date;
  goodFriday: Date;
  holySaturday: Date;
  easterSunday: Date;
  divineMercySunday: Date;
  ascensionSunday: Date; // Poland: 7th Sunday of Easter
  pentecost: Date;
  maryMotherOfChurch: Date; // Poland: Monday after Pentecost
  jesusHighPriest: Date; // Poland: Thursday after Pentecost
  holyTrinity: Date;
  corpusChristi: Date;
  sacredHeart: Date;
  immaculateHeart: Date;
  christTheKing: Date;
  advent1: Date;
  holyFamily: Date;
}

export function getMovableDatesForCivilYear(year: number): MovableDatesForYear {
  const easterSunday = computeEasterSunday(year);
  const epiphany = makeUtcDate(year, 1, 6);
  const epiphanyDow = epiphany.getUTCDay();
  const baptismOfTheLord = addDays(epiphany, epiphanyDow === 0 ? 7 : 7 - epiphanyDow);

  const ashWednesday = addDays(easterSunday, -46);
  const palmSunday = addDays(easterSunday, -7);
  const holyThursday = addDays(easterSunday, -3);
  const goodFriday = addDays(easterSunday, -2);
  const holySaturday = addDays(easterSunday, -1);
  const divineMercySunday = addDays(easterSunday, 7);
  const ascensionSunday = addDays(easterSunday, 42);
  const pentecost = addDays(easterSunday, 49);
  const maryMotherOfChurch = addDays(pentecost, 1);
  const jesusHighPriest = addDays(pentecost, 4);
  const holyTrinity = addDays(pentecost, 7);
  const corpusChristi = addDays(pentecost, 11);
  const sacredHeart = addDays(pentecost, 19);
  const immaculateHeart = addDays(pentecost, 20);

  const advent1 = computeFirstSundayOfAdvent(year);
  const christTheKing = addDays(advent1, -7);

  // Holy Family: Sunday between Dec 25 and Dec 31, or Dec 30 if Christmas is Sunday
  const christmas = makeUtcDate(year, 12, 25);
  const christmasDow = christmas.getUTCDay();
  const holyFamily =
    christmasDow === 0
      ? makeUtcDate(year, 12, 30)
      : addDays(christmas, 7 - christmasDow);

  return {
    year,
    epiphany,
    baptismOfTheLord,
    ashWednesday,
    palmSunday,
    holyThursday,
    goodFriday,
    holySaturday,
    easterSunday,
    divineMercySunday,
    ascensionSunday,
    pentecost,
    maryMotherOfChurch,
    jesusHighPriest,
    holyTrinity,
    corpusChristi,
    sacredHeart,
    immaculateHeart,
    christTheKing,
    advent1,
    holyFamily,
  };
}

interface FixedSaintEntry {
  title: string;
  rank: 'SOLEMNITY' | 'FEAST' | 'MEMORIAL' | 'OPTIONAL_MEMORIAL';
  color: LiturgicalColor;
  commonType?: OptionalCelebration['commonType'];
  formularyKey?: string;
  lectionaryKey?: string;
  recommendedPrefaceId?: string;
  suppressedInLent?: boolean;
}

/**
 * Kalendarz Liturgiczny Diecezji Polskich (Wybrane główne uroczystości, święta i wspomnienia całego roku)
 */
const POLISH_FIXED_SANCTORAL: Record<string, FixedSaintEntry> = {
  '01-01': {
    title: 'Uroczystość Świętej Bożej Rodzicielki Maryi',
    rank: 'SOLEMNITY',
    color: 'white',
    formularyKey: 'SOLEMNITY_MARY_MOTHER_OF_GOD',
    lectionaryKey: 'SOLEMNITY_MARY_MOTHER_OF_GOD',
    recommendedPrefaceId: 'PREF_BVM_1',
  },
  '01-02': {
    title: 'Św. Bazylego Wielkiego i Grzegorza z Nazjanzu, biskupów i doktorów Kościoła',
    rank: 'MEMORIAL',
    color: 'white',
    commonType: 'PASTORS',
    recommendedPrefaceId: 'PREF_SAINTS_1',
  },
  '01-06': {
    title: 'Uroczystość Objawienia Pańskiego (Trzech Króli)',
    rank: 'SOLEMNITY',
    color: 'white',
    formularyKey: 'SOLEMNITY_EPIPHANY',
    lectionaryKey: 'SOLEMNITY_EPIPHANY',
    recommendedPrefaceId: 'PREF_EPIPHANY',
  },
  '01-17': {
    title: 'Św. Antoniego, opata',
    rank: 'MEMORIAL',
    color: 'white',
    commonType: 'HOLY_MEN_WOMEN',
    recommendedPrefaceId: 'PREF_SAINTS_1',
  },
  '01-19': {
    title: 'Św. Józefa Sebastiana Pelczara, biskupa',
    rank: 'MEMORIAL',
    color: 'white',
    commonType: 'PASTORS',
    recommendedPrefaceId: 'PREF_PASTORS',
  },
  '01-21': {
    title: 'Św. Agnieszki, dziewicy i męczennicy',
    rank: 'MEMORIAL',
    color: 'red',
    commonType: 'MARTYRS',
    recommendedPrefaceId: 'PREF_MARTYRS',
  },
  '01-24': {
    title: 'Św. Franciszka Salezego, biskupa i doktora Kościoła',
    rank: 'MEMORIAL',
    color: 'white',
    commonType: 'DOCTORS',
    recommendedPrefaceId: 'PREF_SAINTS_1',
  },
  '01-25': {
    title: 'Święto Nawrócenia św. Pawła Apostoła',
    rank: 'FEAST',
    color: 'white',
    formularyKey: 'FEAST_CONVERSION_PAUL',
    lectionaryKey: 'FEAST_CONVERSION_PAUL',
    recommendedPrefaceId: 'PREF_APOSTLES',
  },
  '01-26': {
    title: 'Św. biskupów Tymoteusza i Tytusa',
    rank: 'MEMORIAL',
    color: 'white',
    commonType: 'PASTORS',
    recommendedPrefaceId: 'PREF_PASTORS',
  },
  '01-28': {
    title: 'Św. Tomasza z Akwinu, prezbitera i doktora Kościoła',
    rank: 'MEMORIAL',
    color: 'white',
    commonType: 'DOCTORS',
    recommendedPrefaceId: 'PREF_SAINTS_1',
  },
  '01-31': {
    title: 'Św. Jana Bosko, prezbitera',
    rank: 'MEMORIAL',
    color: 'white',
    commonType: 'PASTORS',
    recommendedPrefaceId: 'PREF_SAINTS_1',
  },
  '02-02': {
    title: 'Święto Ofiarowania Pańskiego (Matki Bożej Gromnicznej)',
    rank: 'FEAST',
    color: 'white',
    formularyKey: 'FEAST_PRESENTATION',
    lectionaryKey: 'FEAST_PRESENTATION',
    recommendedPrefaceId: 'PREF_CHRISTMAS_1',
  },
  '02-03': {
    title: 'Św. Błażeja, biskupa i męczennika',
    rank: 'OPTIONAL_MEMORIAL',
    color: 'red',
    commonType: 'MARTYRS',
    recommendedPrefaceId: 'PREF_MARTYRS',
  },
  '02-05': {
    title: 'Św. Agaty, dziewicy i męczennicy',
    rank: 'MEMORIAL',
    color: 'red',
    commonType: 'MARTYRS',
    recommendedPrefaceId: 'PREF_MARTYRS',
  },
  '02-06': {
    title: 'Św. męczenników Pawła Miki i Towarzyszy',
    rank: 'MEMORIAL',
    color: 'red',
    commonType: 'MARTYRS',
    recommendedPrefaceId: 'PREF_MARTYRS',
  },
  '02-10': {
    title: 'Św. Scholastyki, dziewicy',
    rank: 'MEMORIAL',
    color: 'white',
    commonType: 'VIRGINS',
    recommendedPrefaceId: 'PREF_SAINTS_1',
  },
  '02-11': {
    title: 'Najświętszej Maryi Panny z Lourdes (Światowy Dzień Chorego)',
    rank: 'OPTIONAL_MEMORIAL',
    color: 'white',
    commonType: 'BVM',
    recommendedPrefaceId: 'PREF_BVM_1',
  },
  '02-14': {
    title: 'Święto św. Cyryla, mnicha, i Metodego, biskupa, patronów Europy',
    rank: 'FEAST',
    color: 'white',
    commonType: 'PASTORS',
    recommendedPrefaceId: 'PREF_PASTORS',
  },
  '02-22': {
    title: 'Święto Katedry św. Piotra Apostoła',
    rank: 'FEAST',
    color: 'white',
    commonType: 'PASTORS',
    recommendedPrefaceId: 'PREF_APOSTLES',
  },
  '02-23': {
    title: 'Św. Polikarpa, biskupa i męczennika',
    rank: 'MEMORIAL',
    color: 'red',
    commonType: 'MARTYRS',
    recommendedPrefaceId: 'PREF_MARTYRS',
  },
  '03-04': {
    title: 'Święto św. Kazimierza, królewicza',
    rank: 'FEAST',
    color: 'white',
    commonType: 'HOLY_MEN_WOMEN',
    recommendedPrefaceId: 'PREF_SAINTS_1',
  },
  '03-19': {
    title: 'Uroczystość św. Józefa, Oblubieńca Najświętszej Maryi Panny',
    rank: 'SOLEMNITY',
    color: 'white',
    formularyKey: 'SOLEMNITY_ST_JOSEPH',
    lectionaryKey: 'SOLEMNITY_ST_JOSEPH',
    recommendedPrefaceId: 'PREF_ST_JOSEPH',
  },
  '03-25': {
    title: 'Uroczystość Zwiastowania Pańskiego',
    rank: 'SOLEMNITY',
    color: 'white',
    formularyKey: 'SOLEMNITY_ANNUNCIATION',
    lectionaryKey: 'SOLEMNITY_ANNUNCIATION',
    recommendedPrefaceId: 'PREF_ANNUNCIATION',
  },
  '04-23': {
    title: 'Uroczystość św. Wojciecha, biskupa i męczennika, głównego patrona Polski',
    rank: 'SOLEMNITY',
    color: 'red',
    formularyKey: 'SOLEMNITY_ST_ADALBERT',
    lectionaryKey: 'SOLEMNITY_ST_ADALBERT',
    recommendedPrefaceId: 'PREF_MARTYRS',
  },
  '04-25': {
    title: 'Święto św. Marka Ewangelisty',
    rank: 'FEAST',
    color: 'red',
    commonType: 'PASTORS',
    recommendedPrefaceId: 'PREF_APOSTLES',
  },
  '04-29': {
    title: 'Święto św. Katarzyny Sieneńskiej, dziewicy i doktora Kościoła, patronki Europy',
    rank: 'FEAST',
    color: 'white',
    commonType: 'VIRGINS',
    recommendedPrefaceId: 'PREF_SAINTS_1',
  },
  '05-01': {
    title: 'Św. Józefa, rzemieślnika',
    rank: 'OPTIONAL_MEMORIAL',
    color: 'white',
    recommendedPrefaceId: 'PREF_ST_JOSEPH',
  },
  '05-02': {
    title: 'Św. Atanazego, biskupa i doktora Kościoła',
    rank: 'MEMORIAL',
    color: 'white',
    commonType: 'DOCTORS',
    recommendedPrefaceId: 'PREF_SAINTS_1',
  },
  '05-03': {
    title: 'Uroczystość Najświętszej Maryi Panny Królowej Polski, głównej patronki Polski',
    rank: 'SOLEMNITY',
    color: 'white',
    formularyKey: 'SOLEMNITY_BVM_QUEEN_OF_POLAND',
    lectionaryKey: 'SOLEMNITY_BVM_QUEEN_OF_POLAND',
    recommendedPrefaceId: 'PREF_BVM_1',
  },
  '05-06': {
    title: 'Święto św. Apostołów Filipa i Jakuba',
    rank: 'FEAST',
    color: 'red',
    recommendedPrefaceId: 'PREF_APOSTLES',
  },
  '05-08': {
    title: 'Uroczystość św. Stanisława, biskupa i męczennika, głównego patrona Polski',
    rank: 'SOLEMNITY',
    color: 'red',
    formularyKey: 'SOLEMNITY_ST_STANISLAUS',
    lectionaryKey: 'SOLEMNITY_ST_STANISLAUS',
    recommendedPrefaceId: 'PREF_MARTYRS',
  },
  '05-14': {
    title: 'Święto św. Macieja Apostoła',
    rank: 'FEAST',
    color: 'red',
    recommendedPrefaceId: 'PREF_APOSTLES',
  },
  '05-16': {
    title: 'Święto św. Andrzeja Boboli, prezbitera i męczennika, patrona Polski',
    rank: 'FEAST',
    color: 'red',
    commonType: 'MARTYRS',
    recommendedPrefaceId: 'PREF_MARTYRS',
  },
  '05-24': {
    title: 'Najświętszej Maryi Panny Wspomożycielki Wiernych',
    rank: 'MEMORIAL',
    color: 'white',
    commonType: 'BVM',
    recommendedPrefaceId: 'PREF_BVM_1',
  },
  '05-29': {
    title: 'Św. Urszuli Ledóchowskiej, dziewicy',
    rank: 'MEMORIAL',
    color: 'white',
    commonType: 'VIRGINS',
    recommendedPrefaceId: 'PREF_SAINTS_1',
  },
  '05-31': {
    title: 'Święto Nawiedzenia Najświętszej Maryi Panny',
    rank: 'FEAST',
    color: 'white',
    commonType: 'BVM',
    recommendedPrefaceId: 'PREF_BVM_1',
  },
  '06-01': {
    title: 'Św. Justyna, męczennika',
    rank: 'MEMORIAL',
    color: 'red',
    commonType: 'MARTYRS',
    recommendedPrefaceId: 'PREF_MARTYRS',
  },
  '06-11': {
    title: 'Św. Barnaby Apostoła',
    rank: 'MEMORIAL',
    color: 'red',
    recommendedPrefaceId: 'PREF_APOSTLES',
  },
  '06-13': {
    title: 'Św. Antoniego z Padwy, prezbitera i doktora Kościoła',
    rank: 'MEMORIAL',
    color: 'white',
    commonType: 'DOCTORS',
    recommendedPrefaceId: 'PREF_SAINTS_1',
  },
  '06-17': {
    title: 'Św. Brata Alberta Chmielowskiego, zakonnika',
    rank: 'MEMORIAL',
    color: 'white',
    commonType: 'HOLY_MEN_WOMEN',
    recommendedPrefaceId: 'PREF_SAINTS_1',
  },
  '06-21': {
    title: 'Św. Alojzego Gonzagi, zakonnika',
    rank: 'MEMORIAL',
    color: 'white',
    commonType: 'HOLY_MEN_WOMEN',
    recommendedPrefaceId: 'PREF_SAINTS_1',
  },
  '06-24': {
    title: 'Uroczystość Narodzenia św. Jana Chrzciciela',
    rank: 'SOLEMNITY',
    color: 'white',
    formularyKey: 'SOLEMNITY_JOHN_BAPTIST',
    lectionaryKey: 'SOLEMNITY_JOHN_BAPTIST',
    recommendedPrefaceId: 'PREF_JOHN_BAPTIST',
  },
  '06-29': {
    title: 'Uroczystość św. Apostołów Piotra i Pawła',
    rank: 'SOLEMNITY',
    color: 'red',
    formularyKey: 'SOLEMNITY_PETER_PAUL',
    lectionaryKey: 'SOLEMNITY_PETER_PAUL',
    recommendedPrefaceId: 'PREF_APOSTLES',
  },
  '07-03': {
    title: 'Święto św. Tomasza Apostoła',
    rank: 'FEAST',
    color: 'red',
    recommendedPrefaceId: 'PREF_APOSTLES',
  },
  '07-08': {
    title: 'Św. Jana z Dukli, prezbitera',
    rank: 'MEMORIAL',
    color: 'white',
    commonType: 'HOLY_MEN_WOMEN',
    recommendedPrefaceId: 'PREF_SAINTS_1',
  },
  '07-11': {
    title: 'Święto św. Benedykta, opata, patrona Europy',
    rank: 'FEAST',
    color: 'white',
    commonType: 'HOLY_MEN_WOMEN',
    recommendedPrefaceId: 'PREF_SAINTS_1',
  },
  '07-16': {
    title: 'Najświętszej Maryi Panny z Góry Karmel',
    rank: 'MEMORIAL',
    color: 'white',
    commonType: 'BVM',
    recommendedPrefaceId: 'PREF_BVM_1',
  },
  '07-22': {
    title: 'Święto św. Marii Magdaleny',
    rank: 'FEAST',
    color: 'white',
    commonType: 'HOLY_MEN_WOMEN',
    recommendedPrefaceId: 'PREF_APOSTLES',
  },
  '07-23': {
    title: 'Święto św. Brygidy, zakonnicy, patronki Europy',
    rank: 'FEAST',
    color: 'white',
    commonType: 'HOLY_MEN_WOMEN',
    recommendedPrefaceId: 'PREF_SAINTS_1',
  },
  '07-24': {
    title: 'Św. Kingi, dziewicy',
    rank: 'MEMORIAL',
    color: 'white',
    commonType: 'VIRGINS',
    recommendedPrefaceId: 'PREF_SAINTS_1',
  },
  '07-25': {
    title: 'Święto św. Jakuba Apostoła',
    rank: 'FEAST',
    color: 'red',
    recommendedPrefaceId: 'PREF_APOSTLES',
  },
  '07-29': {
    title: 'Św. Marty, Marii i Łazarza',
    rank: 'MEMORIAL',
    color: 'white',
    commonType: 'HOLY_MEN_WOMEN',
    recommendedPrefaceId: 'PREF_SAINTS_1',
  },
  '07-31': {
    title: 'Św. Ignacego z Loyoli, prezbitera',
    rank: 'MEMORIAL',
    color: 'white',
    commonType: 'PASTORS',
    recommendedPrefaceId: 'PREF_SAINTS_1',
  },
  '08-04': {
    title: 'Św. Jana Marii Vianneya, prezbitera',
    rank: 'MEMORIAL',
    color: 'white',
    commonType: 'PASTORS',
    recommendedPrefaceId: 'PREF_PASTORS',
  },
  '08-06': {
    title: 'Święto Przemienienia Pańskiego',
    rank: 'FEAST',
    color: 'white',
    formularyKey: 'FEAST_TRANSFIGURATION',
    lectionaryKey: 'FEAST_TRANSFIGURATION',
    recommendedPrefaceId: 'PREF_CHRISTMAS_1',
  },
  '08-08': {
    title: 'Św. Dominika, prezbitera',
    rank: 'MEMORIAL',
    color: 'white',
    commonType: 'PASTORS',
    recommendedPrefaceId: 'PREF_SAINTS_1',
  },
  '08-09': {
    title: 'Święto św. Teresy Benedykty od Krzyża (Edyty Stein), dziewicy i męczennicy, patronki Europy',
    rank: 'FEAST',
    color: 'red',
    commonType: 'MARTYRS',
    recommendedPrefaceId: 'PREF_MARTYRS',
  },
  '08-10': {
    title: 'Święto św. Wawrzyńca, diakona i męczennika',
    rank: 'FEAST',
    color: 'red',
    commonType: 'MARTYRS',
    recommendedPrefaceId: 'PREF_MARTYRS',
  },
  '08-14': {
    title: 'Św. Maksymiliana Marii Kolbego, prezbitera i męczennika',
    rank: 'MEMORIAL',
    color: 'red',
    commonType: 'MARTYRS',
    recommendedPrefaceId: 'PREF_MARTYRS',
  },
  '08-15': {
    title: 'Uroczystość Wniebowzięcia Najświętszej Maryi Panny',
    rank: 'SOLEMNITY',
    color: 'white',
    formularyKey: 'SOLEMNITY_ASSUMPTION',
    lectionaryKey: 'SOLEMNITY_ASSUMPTION',
    recommendedPrefaceId: 'PREF_BVM_1',
  },
  '08-17': {
    title: 'Św. Jacka, prezbitera',
    rank: 'MEMORIAL',
    color: 'white',
    commonType: 'PASTORS',
    recommendedPrefaceId: 'PREF_SAINTS_1',
  },
  '08-22': {
    title: 'Najświętszej Maryi Panny, Królowej',
    rank: 'MEMORIAL',
    color: 'white',
    commonType: 'BVM',
    recommendedPrefaceId: 'PREF_BVM_1',
  },
  '08-24': {
    title: 'Święto św. Bartłomieja Apostoła',
    rank: 'FEAST',
    color: 'red',
    recommendedPrefaceId: 'PREF_APOSTLES',
  },
  '08-26': {
    title: 'Uroczystość Najświętszej Maryi Panny Częstochowskiej',
    rank: 'SOLEMNITY',
    color: 'white',
    formularyKey: 'SOLEMNITY_BVM_CZESTOCHOWA',
    lectionaryKey: 'SOLEMNITY_BVM_CZESTOCHOWA',
    recommendedPrefaceId: 'PREF_BVM_1',
  },
  '08-28': {
    title: 'Św. Augustyna, biskupa i doktora Kościoła',
    rank: 'MEMORIAL',
    color: 'white',
    commonType: 'DOCTORS',
    recommendedPrefaceId: 'PREF_SAINTS_1',
  },
  '08-29': {
    title: 'Męczeństwo św. Jana Chrzciciela',
    rank: 'MEMORIAL',
    color: 'red',
    commonType: 'MARTYRS',
    recommendedPrefaceId: 'PREF_MARTYRS',
  },
  '09-08': {
    title: 'Święto Narodzenia Najświętszej Maryi Panny',
    rank: 'FEAST',
    color: 'white',
    commonType: 'BVM',
    recommendedPrefaceId: 'PREF_BVM_1',
  },
  '09-14': {
    title: 'Święto Podwyższenia Krzyża Świętego',
    rank: 'FEAST',
    color: 'red',
    formularyKey: 'FEAST_EXALTATION_CROSS',
    lectionaryKey: 'FEAST_EXALTATION_CROSS',
    recommendedPrefaceId: 'PREF_PASSION_1',
  },
  '09-15': {
    title: 'Najświętszej Maryi Panny Bolesnej',
    rank: 'MEMORIAL',
    color: 'white',
    commonType: 'BVM',
    recommendedPrefaceId: 'PREF_BVM_1',
  },
  '09-18': {
    title: 'Święto św. Stanisława Kostki, zakonnika, patrona Polski',
    rank: 'FEAST',
    color: 'white',
    commonType: 'HOLY_MEN_WOMEN',
    recommendedPrefaceId: 'PREF_SAINTS_1',
  },
  '09-21': {
    title: 'Święto św. Mateusza, Apostoła i Ewangelisty',
    rank: 'FEAST',
    color: 'red',
    recommendedPrefaceId: 'PREF_APOSTLES',
  },
  '09-23': {
    title: 'Św. Pio z Pietrelciny, prezbitera',
    rank: 'MEMORIAL',
    color: 'white',
    commonType: 'PASTORS',
    recommendedPrefaceId: 'PREF_SAINTS_1',
  },
  '09-29': {
    title: 'Święto Świętych Archaniołów Michała, Gabriela i Rafała',
    rank: 'FEAST',
    color: 'white',
    recommendedPrefaceId: 'PREF_SAINTS_1',
  },
  '10-01': {
    title: 'Św. Teresy od Dzieciątka Jezus, dziewicy i doktora Kościoła',
    rank: 'MEMORIAL',
    color: 'white',
    commonType: 'DOCTORS',
    recommendedPrefaceId: 'PREF_SAINTS_1',
  },
  '10-02': {
    title: 'Świętych Aniołów Stróżów',
    rank: 'MEMORIAL',
    color: 'white',
    recommendedPrefaceId: 'PREF_SAINTS_1',
  },
  '10-04': {
    title: 'Św. Franciszka z Asyżu',
    rank: 'MEMORIAL',
    color: 'white',
    commonType: 'HOLY_MEN_WOMEN',
    recommendedPrefaceId: 'PREF_SAINTS_1',
  },
  '10-05': {
    title: 'Św. Faustyny Kowalskiej, dziewicy',
    rank: 'MEMORIAL',
    color: 'white',
    commonType: 'VIRGINS',
    recommendedPrefaceId: 'PREF_SAINTS_1',
  },
  '10-07': {
    title: 'Najświętszej Maryi Panny Różańcowej',
    rank: 'MEMORIAL',
    color: 'white',
    commonType: 'BVM',
    recommendedPrefaceId: 'PREF_BVM_1',
  },
  '10-15': {
    title: 'Św. Teresy od Jezusa, dziewicy i doktora Kościoła',
    rank: 'MEMORIAL',
    color: 'white',
    commonType: 'DOCTORS',
    recommendedPrefaceId: 'PREF_SAINTS_1',
  },
  '10-16': {
    title: 'Św. Jadwigi Śląskiej',
    rank: 'MEMORIAL',
    color: 'white',
    commonType: 'HOLY_MEN_WOMEN',
    recommendedPrefaceId: 'PREF_SAINTS_1',
  },
  '10-18': {
    title: 'Święto św. Łukasza Ewangelisty',
    rank: 'FEAST',
    color: 'red',
    recommendedPrefaceId: 'PREF_APOSTLES',
  },
  '10-22': {
    title: 'Św. Jana Pawła II, papieża',
    rank: 'MEMORIAL',
    color: 'white',
    commonType: 'PASTORS',
    recommendedPrefaceId: 'PREF_PASTORS',
  },
  '10-28': {
    title: 'Święto św. Apostołów Szymona i Judy Tadeusza',
    rank: 'FEAST',
    color: 'red',
    recommendedPrefaceId: 'PREF_APOSTLES',
  },
  '11-01': {
    title: 'Uroczystość Wszystkich Świętych',
    rank: 'SOLEMNITY',
    color: 'white',
    formularyKey: 'SOLEMNITY_ALL_SAINTS',
    lectionaryKey: 'SOLEMNITY_ALL_SAINTS',
    recommendedPrefaceId: 'PREF_SAINTS_1',
  },
  '11-02': {
    title: 'Wspomnienie Wszystkich Wiernych Zmarłych (Dzień Zaduszny)',
    rank: 'SOLEMNITY',
    color: 'purple',
    formularyKey: 'ALL_SOULS',
    lectionaryKey: 'ALL_SOULS',
    recommendedPrefaceId: 'PREF_DEAD_1',
  },
  '11-04': {
    title: 'Św. Karola Boromeusza, biskupa',
    rank: 'MEMORIAL',
    color: 'white',
    commonType: 'PASTORS',
    recommendedPrefaceId: 'PREF_PASTORS',
  },
  '11-09': {
    title: 'Święto Rocznicy Poświęcenia Bazyliki Laterańskiej',
    rank: 'FEAST',
    color: 'white',
    recommendedPrefaceId: 'PREF_ORDINARY_1',
  },
  '11-11': {
    title: 'Św. Marcina z Tours, biskupa',
    rank: 'MEMORIAL',
    color: 'white',
    commonType: 'PASTORS',
    recommendedPrefaceId: 'PREF_PASTORS',
  },
  '11-17': {
    title: 'Św. Elżbiety Węgierskiej, zakonnicy',
    rank: 'MEMORIAL',
    color: 'white',
    commonType: 'HOLY_MEN_WOMEN',
    recommendedPrefaceId: 'PREF_SAINTS_1',
  },
  '11-21': {
    title: 'Ofiarowanie Najświętszej Maryi Panny',
    rank: 'MEMORIAL',
    color: 'white',
    commonType: 'BVM',
    recommendedPrefaceId: 'PREF_BVM_1',
  },
  '11-22': {
    title: 'Św. Cecylii, dziewicy i męczennicy',
    rank: 'MEMORIAL',
    color: 'red',
    commonType: 'MARTYRS',
    recommendedPrefaceId: 'PREF_MARTYRS',
  },
  '11-25': {
    title: 'Św. Katarzyny Aleksandryjskiej, dziewicy i męczennicy',
    rank: 'OPTIONAL_MEMORIAL',
    color: 'red',
    commonType: 'MARTYRS',
    recommendedPrefaceId: 'PREF_MARTYRS',
  },
  '11-30': {
    title: 'Święto św. Andrzeja Apostoła',
    rank: 'FEAST',
    color: 'red',
    formularyKey: 'FEAST_ST_ANDREW',
    lectionaryKey: 'FEAST_ST_ANDREW',
    recommendedPrefaceId: 'PREF_APOSTLES',
  },
  '12-03': {
    title: 'Św. Franciszka Ksawerego, prezbitera',
    rank: 'MEMORIAL',
    color: 'white',
    commonType: 'PASTORS',
    recommendedPrefaceId: 'PREF_SAINTS_1',
  },
  '12-04': {
    title: 'Św. Barbary, dziewicy i męczennicy',
    rank: 'OPTIONAL_MEMORIAL',
    color: 'red',
    commonType: 'MARTYRS',
    recommendedPrefaceId: 'PREF_MARTYRS',
  },
  '12-06': {
    title: 'Św. Mikołaja, biskupa',
    rank: 'OPTIONAL_MEMORIAL',
    color: 'white',
    commonType: 'PASTORS',
    recommendedPrefaceId: 'PREF_PASTORS',
  },
  '12-07': {
    title: 'Św. Ambrożego, biskupa i doktora Kościoła',
    rank: 'MEMORIAL',
    color: 'white',
    commonType: 'DOCTORS',
    recommendedPrefaceId: 'PREF_SAINTS_1',
  },
  '12-08': {
    title: 'Uroczystość Niepokalanego Poczęcia Najświętszej Maryi Panny',
    rank: 'SOLEMNITY',
    color: 'white',
    formularyKey: 'SOLEMNITY_IMMACULATE_CONCEPTION',
    lectionaryKey: 'SOLEMNITY_IMMACULATE_CONCEPTION',
    recommendedPrefaceId: 'PREF_BVM_IMMACULATE',
  },
  '12-13': {
    title: 'Św. Łucji, dziewicy i męczennicy',
    rank: 'MEMORIAL',
    color: 'red',
    commonType: 'MARTYRS',
    recommendedPrefaceId: 'PREF_MARTYRS',
  },
  '12-14': {
    title: 'Św. Jana od Krzyża, prezbitera i doktora Kościoła',
    rank: 'MEMORIAL',
    color: 'white',
    commonType: 'DOCTORS',
    recommendedPrefaceId: 'PREF_SAINTS_1',
  },
  '12-25': {
    title: 'Uroczystość Narodzenia Pańskiego',
    rank: 'SOLEMNITY',
    color: 'white',
    formularyKey: 'CHRISTMAS_DAY',
    lectionaryKey: 'CHRISTMAS_DAY',
    recommendedPrefaceId: 'PREF_CHRISTMAS_1',
  },
  '12-26': {
    title: 'Święto św. Szczepana, pierwszego męczennika',
    rank: 'FEAST',
    color: 'red',
    formularyKey: 'FEAST_ST_STEPHEN',
    lectionaryKey: 'FEAST_ST_STEPHEN',
    recommendedPrefaceId: 'PREF_CHRISTMAS_1',
  },
  '12-27': {
    title: 'Święto św. Jana, Apostoła i Ewangelisty',
    rank: 'FEAST',
    color: 'white',
    formularyKey: 'FEAST_ST_JOHN_EVANGELIST',
    lectionaryKey: 'FEAST_ST_JOHN_EVANGELIST',
    recommendedPrefaceId: 'PREF_CHRISTMAS_1',
  },
  '12-28': {
    title: 'Święto Świętych Młodzianków, męczenników',
    rank: 'FEAST',
    color: 'red',
    formularyKey: 'FEAST_HOLY_INNOCENTS',
    lectionaryKey: 'FEAST_HOLY_INNOCENTS',
    recommendedPrefaceId: 'PREF_CHRISTMAS_1',
  },
  '12-31': {
    title: 'Dzień VII w oktawie Narodzenia Pańskiego (Św. Sylwestra I, papieża)',
    rank: 'OPTIONAL_MEMORIAL',
    color: 'white',
    formularyKey: 'CHRISTMAS_OCTAVE_7',
    lectionaryKey: 'CHRISTMAS_OCTAVE_7',
    recommendedPrefaceId: 'PREF_CHRISTMAS_1',
  },
};

function getSundayCycleForLiturgicalYear(liturgicalYear: number): SundayCycle {
  const mod = liturgicalYear % 3;
  if (mod === 1) return 'A';
  if (mod === 2) return 'B';
  return 'C';
}

function getWeekdayCycleForLiturgicalYear(liturgicalYear: number): WeekdayCycle {
  return liturgicalYear % 2 === 1 ? 'I' : 'II';
}

export function getLiturgicalDay(dateInput: Date | string): LiturgicalDay {
  const date = typeof dateInput === 'string' ? parseIsoDate(dateInput) : makeUtcDate(
    dateInput.getUTCFullYear(),
    dateInput.getUTCMonth() + 1,
    dateInput.getUTCDate()
  );

  const year = date.getUTCFullYear();
  const month = date.getUTCMonth() + 1;
  const day = date.getUTCDate();
  const dayOfWeek = date.getUTCDay();
  const dateIso = toIsoDate(date);
  const mmdd = `${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;

  const currentYearMovable = getMovableDatesForCivilYear(year);
  const prevYearMovable = getMovableDatesForCivilYear(year - 1);

  // Determine Liturgical Year (starts on 1st Sunday of Advent)
  const isAfterCurrentAdvent1 = diffDays(date, currentYearMovable.advent1) >= 0;
  const liturgicalYear = isAfterCurrentAdvent1 ? year + 1 : year;
  const sundayCycle = getSundayCycleForLiturgicalYear(liturgicalYear);
  const weekdayCycle = getWeekdayCycleForLiturgicalYear(liturgicalYear);

  const formattedDatePl = `${day} ${MONTHS_GENITIVE_PL[month - 1]} ${year}`;
  const weekdayNamePl = WEEKDAYS_PL[dayOfWeek];

  // Determine base Season, Week, and Temporal Celebration
  let season: LiturgicalSeason = 'ORDINARY_1';
  let seasonWeek = 1;
  let rank: LiturgicalRank = dayOfWeek === 0 ? 'SUNDAY' : 'FERIA';
  let color: LiturgicalColor = 'green';
  let title = '';
  let subtitle = '';
  let isMovable = false;
  let lectionaryKey = '';
  let formularyKey = '';
  let recommendedPrefaceId = 'PREF_ORDINARY_1';

  const christmasStart = makeUtcDate(year, 12, 25);

  // 1. Advent of current civil year (Nov 27..Dec 3 -> Dec 24)
  if (isAfterCurrentAdvent1 && diffDays(date, christmasStart) < 0) {
    season = 'ADVENT';
    const dAdv = diffDays(date, currentYearMovable.advent1);
    seasonWeek = Math.floor(dAdv / 7) + 1;
    color = seasonWeek === 3 && dayOfWeek === 0 ? 'rose' : 'purple';
    recommendedPrefaceId = dAdv >= 17 || month === 12 && day >= 17 ? 'PREF_ADVENT_2' : 'PREF_ADVENT_1';

    if (dayOfWeek === 0) {
      title = `${seasonWeek}. Niedziela Adwentu`;
      subtitle = `Rok ${sundayCycle}`;
      lectionaryKey = `ADVENT_SUN_${seasonWeek}_${sundayCycle}`;
      formularyKey = `ADVENT_SUN_${seasonWeek}`;
      isMovable = true;
    } else if (month === 12 && day >= 17) {
      title = `${day} grudnia — Okres Adwentu (Wielkie Antyfony „O”)`;
      subtitle = `${weekdayNamePl} po ${seasonWeek}. Niedzieli Adwentu`;
      lectionaryKey = `ADVENT_DEC_${day}`;
      formularyKey = `ADVENT_DEC_17_24`;
      recommendedPrefaceId = 'PREF_ADVENT_2';
    } else {
      title = `${weekdayNamePl} ${seasonWeek}. tygodnia Adwentu`;
      subtitle = `Okres Adwentu · Rok ${weekdayCycle}`;
      lectionaryKey = `ADVENT_W${seasonWeek}_D${dayOfWeek}`;
      formularyKey = `ADVENT_W${seasonWeek}`;
    }
  }
  // 2. Christmas Season (Dec 25..Dec 31 of civil year, or Jan 1..Baptism of the Lord)
  else if (
    (month === 12 && day >= 25) ||
    diffDays(date, currentYearMovable.baptismOfTheLord) <= 0
  ) {
    season = 'CHRISTMAS';
    color = 'white';
    recommendedPrefaceId = 'PREF_CHRISTMAS_1';
    const octaveDay = month === 12 ? day - 24 : day + 7;
    seasonWeek = month === 12 ? 1 : 2;

    if (dateIso === toIsoDate(currentYearMovable.holyFamily) || dateIso === toIsoDate(prevYearMovable.holyFamily)) {
      rank = 'FEAST';
      title = 'Święto Świętej Rodziny: Jezusa, Maryi i Józefa';
      subtitle = `Oktawa Narodzenia Pańskiego · Rok ${sundayCycle}`;
      lectionaryKey = `HOLY_FAMILY_${sundayCycle}`;
      formularyKey = 'HOLY_FAMILY';
      isMovable = true;
    } else if (dateIso === toIsoDate(currentYearMovable.baptismOfTheLord)) {
      rank = 'FEAST';
      title = 'Święto Chrztu Pańskiego';
      subtitle = `Zakończenie Okresu Narodzenia Pańskiego · Rok ${sundayCycle}`;
      lectionaryKey = `BAPTISM_OF_LORD_${sundayCycle}`;
      formularyKey = 'BAPTISM_OF_LORD';
      recommendedPrefaceId = 'PREF_EPIPHANY';
      isMovable = true;
    } else if (month === 12 && day >= 25 && day <= 31) {
      title = `${octaveDay}. dzień w oktawie Narodzenia Pańskiego`;
      subtitle = 'Oktawa Narodzenia Pańskiego';
      lectionaryKey = `CHRISTMAS_OCTAVE_${octaveDay}`;
      formularyKey = 'CHRISTMAS_DAY';
    } else if (month === 1 && day <= 5) {
      if (dayOfWeek === 0) {
        title = '2. Niedziela po Narodzeniu Pańskim';
        subtitle = `Okres Narodzenia Pańskiego · Rok ${sundayCycle}`;
        lectionaryKey = 'CHRISTMAS_SUN_2';
        formularyKey = 'CHRISTMAS_DAY';
      } else {
        title = `${day} stycznia — Okres Narodzenia Pańskiego`;
        subtitle = `${weekdayNamePl} przed Objawieniem Pańskim`;
        lectionaryKey = `CHRISTMAS_JAN_${day}`;
        formularyKey = 'CHRISTMAS_DAY';
      }
    } else {
      title = `${weekdayNamePl} po Objawieniu Pańskim`;
      subtitle = 'Okres Narodzenia Pańskiego';
      lectionaryKey = `AFTER_EPIPHANY_D${dayOfWeek}`;
      formularyKey = 'SOLEMNITY_EPIPHANY';
      recommendedPrefaceId = 'PREF_EPIPHANY';
    }
  }
  // 3. Ordinary Time I (Monday after Baptism -> Tuesday before Ash Wednesday)
  else if (diffDays(date, currentYearMovable.ashWednesday) < 0) {
    season = 'ORDINARY_1';
    color = 'green';
    const mondayWeek1 = addDays(currentYearMovable.baptismOfTheLord, 1);
    const daysSince = diffDays(date, mondayWeek1);
    seasonWeek = Math.floor(daysSince / 7) + 1;
    if (dayOfWeek === 0) {
      title = `${seasonWeek}. Niedziela Zwykła`;
      subtitle = `Okres Zwykły · Rok ${sundayCycle}`;
      lectionaryKey = `ORD_SUN_${seasonWeek}_${sundayCycle}`;
      formularyKey = `ORD_SUN_${seasonWeek}`;
      recommendedPrefaceId = 'PREF_ORDINARY_1';
    } else {
      title = `${weekdayNamePl} ${seasonWeek}. tygodnia zwykłego`;
      subtitle = `Okres Zwykły · Rok ${weekdayCycle}`;
      lectionaryKey = `ORD_W${seasonWeek}_D${dayOfWeek}_${weekdayCycle}`;
      formularyKey = `ORD_W${seasonWeek}`;
      recommendedPrefaceId = 'PREF_ORDINARY_2';
    }
  }
  // 4. Lent (Ash Wednesday -> Holy Thursday morning)
  else if (diffDays(date, currentYearMovable.holyThursday) < 0) {
    season = 'LENT';
    color = 'purple';
    const daysSinceAsh = diffDays(date, currentYearMovable.ashWednesday);
    isMovable = true;

    if (daysSinceAsh === 0) {
      rank = 'FERIA';
      seasonWeek = 0;
      title = 'Środa Popielcowa';
      subtitle = 'Początek Wielkiego Postu · Dzień postu i wstrzemięźliwości';
      lectionaryKey = 'ASH_WEDNESDAY';
      formularyKey = 'ASH_WEDNESDAY';
      recommendedPrefaceId = 'PREF_LENT_1';
    } else if (daysSinceAsh < 4) {
      seasonWeek = 0;
      title = `${weekdayNamePl} po Popielcu`;
      subtitle = 'Wielki Post';
      lectionaryKey = `LENT_ASH_D${dayOfWeek}`;
      formularyKey = 'LENT_WEEK_1';
      recommendedPrefaceId = 'PREF_LENT_1';
    } else {
      const lentSunday1 = addDays(currentYearMovable.ashWednesday, 4);
      const dLent = diffDays(date, lentSunday1);
      seasonWeek = Math.floor(dLent / 7) + 1;
      if (seasonWeek === 4 && dayOfWeek === 0) {
        color = 'rose';
      }
      if (seasonWeek === 6 && dayOfWeek === 0) {
        color = 'red';
        rank = 'SUNDAY';
        title = 'Niedziela Palmowa Męki Pańskiej';
        subtitle = `Początek Wielkiego Tygodnia · Rok ${sundayCycle}`;
        lectionaryKey = `PALM_SUNDAY_${sundayCycle}`;
        formularyKey = 'PALM_SUNDAY';
        recommendedPrefaceId = 'PREF_PASSION_1';
      } else if (seasonWeek === 6) {
        title = `Wielki ${weekdayNamePl}`;
        subtitle = 'Wielki Tydzień';
        lectionaryKey = `HOLY_WEEK_D${dayOfWeek}`;
        formularyKey = 'HOLY_WEEK';
        recommendedPrefaceId = 'PREF_PASSION_1';
      } else if (dayOfWeek === 0) {
        title = `${seasonWeek}. Niedziela Wielkiego Postu`;
        subtitle = `Wielki Post · Rok ${sundayCycle}`;
        lectionaryKey = `LENT_SUN_${seasonWeek}_${sundayCycle}`;
        formularyKey = `LENT_SUN_${seasonWeek}`;
        recommendedPrefaceId = 'PREF_LENT_1';
      } else {
        title = `${weekdayNamePl} ${seasonWeek}. tygodnia Wielkiego Postu`;
        subtitle = 'Wielki Post';
        lectionaryKey = `LENT_W${seasonWeek}_D${dayOfWeek}`;
        formularyKey = `LENT_WEEK_${seasonWeek}`;
        recommendedPrefaceId = 'PREF_LENT_2';
      }
    }
  }
  // 5. Paschal Triduum (Holy Thursday, Good Friday, Holy Saturday)
  else if (diffDays(date, currentYearMovable.easterSunday) < 0) {
    season = 'TRIDUUM';
    rank = 'TRIDUUM';
    seasonWeek = 6;
    isMovable = true;
    const dEaster = diffDays(date, currentYearMovable.easterSunday);
    if (dEaster === -3) {
      color = 'white';
      title = 'Wielki Czwartek — Msza Wieczerzy Pańskiej';
      subtitle = 'Święte Triduum Paschalne';
      lectionaryKey = 'HOLY_THURSDAY';
      formularyKey = 'HOLY_THURSDAY';
      recommendedPrefaceId = 'PREF_EUCHARIST_1';
    } else if (dEaster === -2) {
      color = 'red';
      title = 'Wielki Piątek Męki Pańskiej';
      subtitle = 'Święte Triduum Paschalne · Liturgia Męki Pańskiej';
      lectionaryKey = 'GOOD_FRIDAY';
      formularyKey = 'GOOD_FRIDAY';
      recommendedPrefaceId = 'PREF_PASSION_1';
    } else {
      color = 'white';
      title = 'Wielka Sobota — Wigilia Paschalna w Świętą Noc';
      subtitle = 'Święte Triduum Paschalne';
      lectionaryKey = 'EASTER_VIGIL';
      formularyKey = 'EASTER_VIGIL';
      recommendedPrefaceId = 'PREF_EASTER_1';
    }
  }
  // 6. Eastertide (Easter Sunday -> Pentecost Sunday)
  else if (diffDays(date, currentYearMovable.pentecost) <= 0) {
    season = 'EASTER';
    color = 'white';
    const dEaster = diffDays(date, currentYearMovable.easterSunday);
    seasonWeek = Math.floor(dEaster / 7) + 1;
    recommendedPrefaceId = 'PREF_EASTER_1';
    isMovable = true;

    if (dEaster === 0) {
      rank = 'SOLEMNITY';
      title = 'Uroczystość Zmartwychwstania Pańskiego (Wielkanoc)';
      subtitle = `Niedziela Wielkanocna · Rok ${sundayCycle}`;
      lectionaryKey = 'EASTER_SUNDAY';
      formularyKey = 'EASTER_SUNDAY';
    } else if (dEaster > 0 && dEaster < 7) {
      rank = 'SOLEMNITY';
      title = `${weekdayNamePl} w oktawie Wielkanocy`;
      subtitle = 'Oktawa Wielkanocna';
      lectionaryKey = `EASTER_OCTAVE_D${dayOfWeek}`;
      formularyKey = 'EASTER_SUNDAY';
    } else if (dEaster === 7) {
      rank = 'SUNDAY';
      title = '2. Niedziela Wielkanocna, czyli Miłosierdzia Bożego';
      subtitle = `Okres Wielkanocny · Rok ${sundayCycle}`;
      lectionaryKey = `EASTER_SUN_2_${sundayCycle}`;
      formularyKey = 'EASTER_SUN_2';
    } else if (dEaster === 42) {
      rank = 'SOLEMNITY';
      title = 'Uroczystość Wniebowstąpienia Pańskiego';
      subtitle = `7. Niedziela Wielkanocna · Rok ${sundayCycle}`;
      lectionaryKey = `ASCENSION_${sundayCycle}`;
      formularyKey = 'ASCENSION';
      recommendedPrefaceId = 'PREF_ASCENSION';
    } else if (dEaster === 49) {
      rank = 'SOLEMNITY';
      color = 'red';
      title = 'Uroczystość Zesłania Ducha Świętego';
      subtitle = `Zakończenie Okresu Wielkanocnego · Rok ${sundayCycle}`;
      lectionaryKey = 'PENTECOST';
      formularyKey = 'PENTECOST';
      recommendedPrefaceId = 'PREF_PENTECOST';
    } else if (dayOfWeek === 0) {
      rank = 'SUNDAY';
      title = `${seasonWeek}. Niedziela Wielkanocna`;
      subtitle = `Okres Wielkanocny · Rok ${sundayCycle}`;
      lectionaryKey = `EASTER_SUN_${seasonWeek}_${sundayCycle}`;
      formularyKey = `EASTER_SUN_${seasonWeek}`;
    } else {
      rank = 'FERIA';
      title = `${weekdayNamePl} ${seasonWeek}. tygodnia Okresu Wielkanocnego`;
      subtitle = 'Okres Wielkanocny';
      lectionaryKey = `EASTER_W${seasonWeek}_D${dayOfWeek}`;
      formularyKey = `EASTER_WEEK_${seasonWeek}`;
    }
  }
  // 7. Ordinary Time II (Monday after Pentecost -> Saturday before Advent 1)
  else {
    season = 'ORDINARY_2';
    color = 'green';
    const daysBeforeAdvent = diffDays(currentYearMovable.advent1, date);
    // 34th week ends on Saturday before Advent 1 (daysBeforeAdvent 1..7 -> week 34)
    const weeksBeforeAdvent = Math.ceil(daysBeforeAdvent / 7);
    seasonWeek = Math.max(1, 35 - weeksBeforeAdvent);
    recommendedPrefaceId = dayOfWeek === 0 ? 'PREF_ORDINARY_1' : 'PREF_ORDINARY_2';

    if (dateIso === toIsoDate(currentYearMovable.maryMotherOfChurch)) {
      rank = 'FEAST';
      color = 'white';
      isMovable = true;
      title = 'Święto Najświętszej Maryi Panny Matki Kościoła';
      subtitle = 'Poniedziałek po Zesłaniu Ducha Świętego';
      lectionaryKey = 'MARY_MOTHER_OF_CHURCH';
      formularyKey = 'MARY_MOTHER_OF_CHURCH';
      recommendedPrefaceId = 'PREF_BVM_1';
    } else if (dateIso === toIsoDate(currentYearMovable.jesusHighPriest)) {
      rank = 'FEAST';
      color = 'white';
      isMovable = true;
      title = 'Święto Jezusa Chrystusa, Najwyższego i Wiecznego Kapłana';
      subtitle = 'Czwartek po Zesłaniu Ducha Świętego';
      lectionaryKey = 'JESUS_HIGH_PRIEST';
      formularyKey = 'JESUS_HIGH_PRIEST';
      recommendedPrefaceId = 'PREF_EUCHARIST_1';
    } else if (dateIso === toIsoDate(currentYearMovable.holyTrinity)) {
      rank = 'SOLEMNITY';
      color = 'white';
      isMovable = true;
      title = 'Uroczystość Najświętszej Trójcy';
      subtitle = `Niedziela po Zesłaniu Ducha Świętego · Rok ${sundayCycle}`;
      lectionaryKey = `HOLY_TRINITY_${sundayCycle}`;
      formularyKey = 'HOLY_TRINITY';
      recommendedPrefaceId = 'PREF_TRINITY';
    } else if (dateIso === toIsoDate(currentYearMovable.corpusChristi)) {
      rank = 'SOLEMNITY';
      color = 'white';
      isMovable = true;
      title = 'Uroczystość Najświętszego Ciała i Krwi Chrystusa (Boże Ciało)';
      subtitle = `Czwartek po Uroczystości Trójcy Świętej · Rok ${sundayCycle}`;
      lectionaryKey = `CORPUS_CHRISTI_${sundayCycle}`;
      formularyKey = 'CORPUS_CHRISTI';
      recommendedPrefaceId = 'PREF_EUCHARIST_1';
    } else if (dateIso === toIsoDate(currentYearMovable.sacredHeart)) {
      rank = 'SOLEMNITY';
      color = 'white';
      isMovable = true;
      title = 'Uroczystość Najświętszego Serca Pana Jezusa';
      subtitle = `Piątek po II Niedzieli po Zesłaniu Ducha Świętego · Rok ${sundayCycle}`;
      lectionaryKey = `SACRED_HEART_${sundayCycle}`;
      formularyKey = 'SACRED_HEART';
      recommendedPrefaceId = 'PREF_SACRED_HEART';
    } else if (dateIso === toIsoDate(currentYearMovable.immaculateHeart)) {
      rank = 'MEMORIAL';
      color = 'white';
      isMovable = true;
      title = 'Wspomnienie Niepokalanego Serca Najświętszej Maryi Panny';
      subtitle = 'Sobota po Uroczystości Najświętszego Serca Pana Jezusa';
      lectionaryKey = 'IMMACULATE_HEART';
      formularyKey = 'IMMACULATE_HEART';
      recommendedPrefaceId = 'PREF_BVM_1';
    } else if (dateIso === toIsoDate(currentYearMovable.christTheKing)) {
      rank = 'SOLEMNITY';
      color = 'white';
      isMovable = true;
      title = 'Uroczystość Jezusa Chrystusa, Króla Wszechświata';
      subtitle = `34. Niedziela Zwykła · Zakończenie roku liturgicznego · Rok ${sundayCycle}`;
      lectionaryKey = `CHRIST_THE_KING_${sundayCycle}`;
      formularyKey = 'CHRIST_THE_KING';
      recommendedPrefaceId = 'PREF_CHRIST_THE_KING';
    } else if (dayOfWeek === 0) {
      rank = 'SUNDAY';
      title = `${seasonWeek}. Niedziela Zwykła`;
      subtitle = `Okres Zwykły · Rok ${sundayCycle}`;
      lectionaryKey = `ORD_SUN_${seasonWeek}_${sundayCycle}`;
      formularyKey = `ORD_SUN_${seasonWeek}`;
    } else {
      rank = 'FERIA';
      title = `${weekdayNamePl} ${seasonWeek}. tygodnia zwykłego`;
      subtitle = `Okres Zwykły · Rok ${weekdayCycle}`;
      lectionaryKey = `ORD_W${seasonWeek}_D${dayOfWeek}_${weekdayCycle}`;
      formularyKey = `ORD_W${seasonWeek}`;
    }
  }

  // Apply Polish Fixed Sanctoral Calendar & Precedence Rules
  const fixedEntry = POLISH_FIXED_SANCTORAL[mmdd];
  const optionalCelebrations: OptionalCelebration[] = [];

  if (fixedEntry) {
    const isStrongSeason =
      season === 'ADVENT' || season === 'LENT' || season === 'TRIDUUM' || (season === 'EASTER' && diffDays(date, currentYearMovable.easterSunday) <= 7);

    // Solemnities override Ordinary Sundays & weekdays (unless Sunday of Advent/Lent/Easter/Triduum)
    if (fixedEntry.rank === 'SOLEMNITY' && season !== 'TRIDUUM' && !(dayOfWeek === 0 && isStrongSeason)) {
      rank = 'SOLEMNITY';
      color = fixedEntry.color;
      title = fixedEntry.title;
      subtitle = `${SEASON_NAMES_PL[season]} · Uroczystość`;
      if (fixedEntry.formularyKey) formularyKey = fixedEntry.formularyKey;
      if (fixedEntry.lectionaryKey) lectionaryKey = fixedEntry.lectionaryKey;
      if (fixedEntry.recommendedPrefaceId) recommendedPrefaceId = fixedEntry.recommendedPrefaceId;
    } else if (fixedEntry.rank === 'FEAST' && rank !== 'SOLEMNITY' && rank !== 'TRIDUUM' && !(dayOfWeek === 0 && isStrongSeason)) {
      // Feasts of the Lord override Ordinary Sundays; other Feasts override weekdays
      const isLordFeast = mmdd === '02-02' || mmdd === '08-06' || mmdd === '09-14';
      if (dayOfWeek !== 0 || isLordFeast) {
        rank = 'FEAST';
        color = fixedEntry.color;
        title = fixedEntry.title;
        subtitle = `${SEASON_NAMES_PL[season]} · Święto`;
        if (fixedEntry.formularyKey) formularyKey = fixedEntry.formularyKey;
        if (fixedEntry.lectionaryKey) lectionaryKey = fixedEntry.lectionaryKey;
        if (fixedEntry.recommendedPrefaceId) recommendedPrefaceId = fixedEntry.recommendedPrefaceId;
      }
    } else if (fixedEntry.rank === 'MEMORIAL' && rank === 'FERIA' && !isStrongSeason) {
      // Optional choice between memorial and weekday or mandatory memorial
      optionalCelebrations.push({
        id: `weekday-${dateIso}`,
        title: `Formularz z dnia powszedniego (${title})`,
        rank: 'OPTIONAL_MEMORIAL',
        color,
        formularyKey,
        lectionaryKey,
        recommendedPrefaceId,
      });
      rank = 'MEMORIAL';
      color = fixedEntry.color;
      title = fixedEntry.title;
      subtitle = `${SEASON_NAMES_PL[season]} · Wspomnienie obowiązkowe`;
      formularyKey = fixedEntry.formularyKey || `COMMON_${fixedEntry.commonType || 'HOLY_MEN_WOMEN'}`;
      if (fixedEntry.lectionaryKey) lectionaryKey = fixedEntry.lectionaryKey;
      if (fixedEntry.recommendedPrefaceId) recommendedPrefaceId = fixedEntry.recommendedPrefaceId;
    } else if (fixedEntry.rank === 'OPTIONAL_MEMORIAL' && rank === 'FERIA' && season !== 'TRIDUUM') {
      optionalCelebrations.push({
        id: `memorial-${mmdd}`,
        title: fixedEntry.title,
        rank: 'OPTIONAL_MEMORIAL',
        color: fixedEntry.color,
        commonType: fixedEntry.commonType,
        formularyKey: fixedEntry.formularyKey || `COMMON_${fixedEntry.commonType || 'HOLY_MEN_WOMEN'}`,
        lectionaryKey: fixedEntry.lectionaryKey,
        recommendedPrefaceId: fixedEntry.recommendedPrefaceId || 'PREF_SAINTS_1',
      });
    }
  }

  // Saturday Memorial of BVM in Ordinary Time (if no other memorial)
  if (
    dayOfWeek === 6 &&
    (season === 'ORDINARY_1' || season === 'ORDINARY_2') &&
    rank === 'FERIA'
  ) {
    optionalCelebrations.push({
      id: `bvm-sat-${dateIso}`,
      title: 'Wspomnienie Najświętszej Maryi Panny w sobotę',
      rank: 'OPTIONAL_MEMORIAL',
      color: 'white',
      commonType: 'BVM',
      formularyKey: 'COMMON_BVM',
      recommendedPrefaceId: 'PREF_BVM_1',
    });
  }

  const isSundayOrSolemnity =
    dayOfWeek === 0 || rank === 'SOLEMNITY' || rank === 'SUNDAY';

  const hasGloria =
    (rank === 'SOLEMNITY' ||
      rank === 'FEAST' ||
      (dayOfWeek === 0 && season !== 'ADVENT' && season !== 'LENT')) &&
    dateIso !== toIsoDate(makeUtcDate(year, 11, 2)); // No Gloria on All Souls

  const hasCredo = dayOfWeek === 0 || rank === 'SOLEMNITY';
  const isAlleluiaOmitted = season === 'LENT' || (season === 'TRIDUUM' && dateIso !== toIsoDate(currentYearMovable.holySaturday));

  return {
    dateIso,
    year,
    month,
    day,
    dayOfWeek,
    formattedDatePl,
    weekdayNamePl,
    liturgicalYear,
    sundayCycle,
    weekdayCycle,
    season,
    seasonNamePl: SEASON_NAMES_PL[season],
    seasonWeek,
    rank,
    rankNamePl: RANK_NAMES_PL[rank],
    color,
    colorNamePl: COLOR_NAMES_PL[color],
    title,
    subtitle,
    isMovable,
    isSundayOrSolemnity,
    hasGloria,
    hasCredo,
    isAlleluiaOmitted,
    lectionaryKey,
    formularyKey,
    recommendedPrefaceId,
    optionalCelebrations,
  };
}

export function getMonthLiturgicalDays(year: number, month: number): LiturgicalDay[] {
  const daysInMonth = new Date(Date.UTC(year, month, 0)).getUTCDate();
  const result: LiturgicalDay[] = [];
  for (let d = 1; d <= daysInMonth; d++) {
    result.push(getLiturgicalDay(makeUtcDate(year, month, d)));
  }
  return result;
}

export function getLiturgicalYearKeyDates(year: number): Array<{ label: string; day: LiturgicalDay }> {
  const m = getMovableDatesForCivilYear(year);
  const targets = [
    { label: 'Objawienie Pańskie', date: m.epiphany },
    { label: 'Chrzest Pański', date: m.baptismOfTheLord },
    { label: 'Środa Popielcowa', date: m.ashWednesday },
    { label: 'Niedziela Palmowa', date: m.palmSunday },
    { label: 'Wielki Czwartek', date: m.holyThursday },
    { label: 'Wielki Piątek', date: m.goodFriday },
    { label: 'Wielkanoc', date: m.easterSunday },
    { label: 'Niedziela Miłosierdzia Bożego', date: m.divineMercySunday },
    { label: 'NMP Królowej Polski', date: makeUtcDate(year, 5, 3) },
    { label: 'Wniebowstąpienie Pańskie', date: m.ascensionSunday },
    { label: 'Zesłanie Ducha Świętego', date: m.pentecost },
    { label: 'Najświętszej Trójcy', date: m.holyTrinity },
    { label: 'Boże Ciało', date: m.corpusChristi },
    { label: 'Najświętszego Serca Pana Jezusa', date: m.sacredHeart },
    { label: 'Wniebowzięcie NMP', date: makeUtcDate(year, 8, 15) },
    { label: 'Wszystkich Świętych', date: makeUtcDate(year, 11, 1) },
    { label: 'Chrystusa Króla Wszechświata', date: m.christTheKing },
    { label: '1. Niedziela Adwentu', date: m.advent1 },
    { label: 'Narodzenie Pańskie', date: makeUtcDate(year, 12, 25) },
  ];
  return targets.map((t) => ({
    label: t.label,
    day: getLiturgicalDay(t.date),
  }));
}
