export interface LanguageOption {
  code: string;
  nativeName: string;
  polishName: string;
  englishName: string;
  popular?: boolean;
  rtl?: boolean;
}

export const RTL_LANG_CODES = new Set([
  'ar',
  'fa',
  'he',
  'iw',
  'ps',
  'sd',
  'ug',
  'ur',
  'yi',
]);

export const LANGUAGES: LanguageOption[] = [
  // Popular & liturgical languages
  { code: 'pl', nativeName: 'Polski (oryginał)', polishName: 'Polski', englishName: 'Polish', popular: true },
  { code: 'en', nativeName: 'English', polishName: 'Angielski', englishName: 'English', popular: true },
  { code: 'la', nativeName: 'Latina', polishName: 'Łaciński', englishName: 'Latin', popular: true },
  { code: 'de', nativeName: 'Deutsch', polishName: 'Niemiecki', englishName: 'German', popular: true },
  { code: 'fr', nativeName: 'Français', polishName: 'Francuski', englishName: 'French', popular: true },
  { code: 'es', nativeName: 'Español', polishName: 'Hiszpański', englishName: 'Spanish', popular: true },
  { code: 'it', nativeName: 'Italiano', polishName: 'Włoski', englishName: 'Italian', popular: true },
  { code: 'pt', nativeName: 'Português', polishName: 'Portugalski', englishName: 'Portuguese', popular: true },
  { code: 'uk', nativeName: 'Українська', polishName: 'Ukraiński', englishName: 'Ukrainian', popular: true },
  { code: 'cs', nativeName: 'Čeština', polishName: 'Czeski', englishName: 'Czech', popular: true },
  { code: 'sk', nativeName: 'Slovenčina', polishName: 'Słowacki', englishName: 'Slovak', popular: true },
  { code: 'hr', nativeName: 'Hrvatski', polishName: 'Chorwacki', englishName: 'Croatian', popular: true },
  { code: 'hu', nativeName: 'Magyar', polishName: 'Węgierski', englishName: 'Hungarian', popular: true },
  { code: 'lt', nativeName: 'Lietuvių', polishName: 'Litewski', englishName: 'Lithuanian', popular: true },
  { code: 'nl', nativeName: 'Nederlands', polishName: 'Niderlandzki', englishName: 'Dutch', popular: true },
  { code: 'ru', nativeName: 'Русский', polishName: 'Rosyjski', englishName: 'Russian', popular: true },
  { code: 'ar', nativeName: 'العربية', polishName: 'Arabski', englishName: 'Arabic', popular: true, rtl: true },
  { code: 'zh-CN', nativeName: '中文 (简体)', polishName: 'Chiński (uproszczony)', englishName: 'Chinese (Simplified)', popular: true },
  { code: 'zh-TW', nativeName: '中文 (繁體)', polishName: 'Chiński (tradycyjny)', englishName: 'Chinese (Traditional)', popular: true },
  { code: 'ja', nativeName: '日本語', polishName: 'Japoński', englishName: 'Japanese', popular: true },
  { code: 'ko', nativeName: '한국어', polishName: 'Koreański', englishName: 'Korean', popular: true },

  // World languages (A–Z)
  { code: 'af', nativeName: 'Afrikaans', polishName: 'Afrikaans', englishName: 'Afrikaans' },
  { code: 'sq', nativeName: 'Shqip', polishName: 'Albański', englishName: 'Albanian' },
  { code: 'am', nativeName: 'አማርኛ', polishName: 'Amharski', englishName: 'Amharic' },
  { code: 'hy', nativeName: 'Հայերեն', polishName: 'Ormiański', englishName: 'Armenian' },
  { code: 'az', nativeName: 'Azərbaycan', polishName: 'Azerski', englishName: 'Azerbaijani' },
  { code: 'eu', nativeName: 'Euskara', polishName: 'Baskijski', englishName: 'Basque' },
  { code: 'be', nativeName: 'Беларуская', polishName: 'Białoruski', englishName: 'Belarusian' },
  { code: 'bn', nativeName: 'বাংলা', polishName: 'Bengalski', englishName: 'Bengali' },
  { code: 'bs', nativeName: 'Bosanski', polishName: 'Bośniacki', englishName: 'Bosnian' },
  { code: 'bg', nativeName: 'Български', polishName: 'Bułgarski', englishName: 'Bulgarian' },
  { code: 'ca', nativeName: 'Català', polishName: 'Kataloński', englishName: 'Catalan' },
  { code: 'ceb', nativeName: 'Cebuano', polishName: 'Cebuański', englishName: 'Cebuano' },
  { code: 'co', nativeName: 'Corsu', polishName: 'Korsykański', englishName: 'Corsican' },
  { code: 'cy', nativeName: 'Cymraeg', polishName: 'Walijski', englishName: 'Welsh' },
  { code: 'da', nativeName: 'Dansk', polishName: 'Duński', englishName: 'Danish' },
  { code: 'el', nativeName: 'Ελληνικά', polishName: 'Grecki', englishName: 'Greek' },
  { code: 'eo', nativeName: 'Esperanto', polishName: 'Esperanto', englishName: 'Esperanto' },
  { code: 'et', nativeName: 'Eesti', polishName: 'Estoński', englishName: 'Estonian' },
  { code: 'tl', nativeName: 'Filipino', polishName: 'Filipiński (Tagalog)', englishName: 'Filipino' },
  { code: 'fi', nativeName: 'Suomi', polishName: 'Fiński', englishName: 'Finnish' },
  { code: 'fy', nativeName: 'Frysk', polishName: 'Fryzyjski', englishName: 'Frisian' },
  { code: 'gl', nativeName: 'Galego', polishName: 'Galicyjski', englishName: 'Galician' },
  { code: 'ka', nativeName: 'ქართული', polishName: 'Gruziński', englishName: 'Georgian' },
  { code: 'gu', nativeName: 'ગુજરાતી', polishName: 'Gudżarati', englishName: 'Gujarati' },
  { code: 'ht', nativeName: 'Kreyòl ayisyen', polishName: 'Kreolski haitański', englishName: 'Haitian Creole' },
  { code: 'ha', nativeName: 'Hausa', polishName: 'Hausa', englishName: 'Hausa' },
  { code: 'haw', nativeName: 'ʻŌlelo Hawaiʻi', polishName: 'Hawajski', englishName: 'Hawaiian' },
  { code: 'iw', nativeName: 'עברית', polishName: 'Hebrajski', englishName: 'Hebrew', rtl: true },
  { code: 'hi', nativeName: 'हिन्दी', polishName: 'Hindi', englishName: 'Hindi' },
  { code: 'is', nativeName: 'Íslenska', polishName: 'Islandzki', englishName: 'Icelandic' },
  { code: 'ig', nativeName: 'Igbo', polishName: 'Igbo', englishName: 'Igbo' },
  { code: 'id', nativeName: 'Bahasa Indonesia', polishName: 'Indonezyjski', englishName: 'Indonesian' },
  { code: 'ga', nativeName: 'Gaeilge', polishName: 'Irlandzki', englishName: 'Irish' },
  { code: 'jw', nativeName: 'Basa Jawa', polishName: 'Jawajski', englishName: 'Javanese' },
  { code: 'kn', nativeName: 'ಕನ್ನಡ', polishName: 'Kannada', englishName: 'Kannada' },
  { code: 'kk', nativeName: 'Қазақ тілі', polishName: 'Kazachski', englishName: 'Kazakh' },
  { code: 'km', nativeName: 'ខ្មែរ', polishName: 'Khmerski', englishName: 'Khmer' },
  { code: 'rw', nativeName: 'Kinyarwanda', polishName: 'Kinyarwanda', englishName: 'Kinyarwanda' },
  { code: 'ku', nativeName: 'Kurdî', polishName: 'Kurdyjski', englishName: 'Kurdish' },
  { code: 'ky', nativeName: 'Кыргызча', polishName: 'Kirgiski', englishName: 'Kyrgyz' },
  { code: 'lo', nativeName: 'ລາວ', polishName: 'Laotański', englishName: 'Lao' },
  { code: 'lv', nativeName: 'Latviešu', polishName: 'Łotewski', englishName: 'Latvian' },
  { code: 'lb', nativeName: 'Lëtzebuergesch', polishName: 'Luksemburski', englishName: 'Luxembourgish' },
  { code: 'mk', nativeName: 'Македонски', polishName: 'Macedoński', englishName: 'Macedonian' },
  { code: 'mg', nativeName: 'Malagasy', polishName: 'Malgaski', englishName: 'Malagasy' },
  { code: 'ms', nativeName: 'Bahasa Melayu', polishName: 'Malajski', englishName: 'Malay' },
  { code: 'ml', nativeName: 'മലയാളം', polishName: 'Malajalam', englishName: 'Malayalam' },
  { code: 'mt', nativeName: 'Malti', polishName: 'Maltański', englishName: 'Maltese' },
  { code: 'mi', nativeName: 'Māori', polishName: 'Maoryski', englishName: 'Maori' },
  { code: 'mr', nativeName: 'मराठी', polishName: 'Marathi', englishName: 'Marathi' },
  { code: 'mn', nativeName: 'Монгол', polishName: 'Mongolski', englishName: 'Mongolian' },
  { code: 'my', nativeName: 'မြန်မာ', polishName: 'Birmański', englishName: 'Burmese' },
  { code: 'ne', nativeName: 'नेपाली', polishName: 'Nepalski', englishName: 'Nepali' },
  { code: 'no', nativeName: 'Norsk', polishName: 'Norweski', englishName: 'Norwegian' },
  { code: 'ny', nativeName: 'Chichewa', polishName: 'Chichewa', englishName: 'Chichewa' },
  { code: 'or', nativeName: 'ଓଡ଼ିଆ', polishName: 'Orija', englishName: 'Odia' },
  { code: 'ps', nativeName: 'پښتو', polishName: 'Paszto', englishName: 'Pashto', rtl: true },
  { code: 'fa', nativeName: 'فارسی', polishName: 'Perski', englishName: 'Persian', rtl: true },
  { code: 'pa', nativeName: 'ਪੰਜਾਬੀ', polishName: 'Pendżabski', englishName: 'Punjabi' },
  { code: 'ro', nativeName: 'Română', polishName: 'Rumuński', englishName: 'Romanian' },
  { code: 'sm', nativeName: 'Gagana Sāmoa', polishName: 'Samoański', englishName: 'Samoan' },
  { code: 'gd', nativeName: 'Gàidhlig', polishName: 'Szkocki gaelicki', englishName: 'Scots Gaelic' },
  { code: 'sr', nativeName: 'Српски', polishName: 'Serbski', englishName: 'Serbian' },
  { code: 'st', nativeName: 'Sesotho', polishName: 'Sotho', englishName: 'Sesotho' },
  { code: 'sn', nativeName: 'chiShona', polishName: 'Shona', englishName: 'Shona' },
  { code: 'sd', nativeName: 'سنڌي', polishName: 'Sindhi', englishName: 'Sindhi', rtl: true },
  { code: 'si', nativeName: 'සිංහල', polishName: 'Syngaleski', englishName: 'Sinhala' },
  { code: 'sl', nativeName: 'Slovenščina', polishName: 'Słoweński', englishName: 'Slovenian' },
  { code: 'so', nativeName: 'Soomaali', polishName: 'Somalijski', englishName: 'Somali' },
  { code: 'su', nativeName: 'Basa Sunda', polishName: 'Sundajski', englishName: 'Sundanese' },
  { code: 'sw', nativeName: 'Kiswahili', polishName: 'Suahili', englishName: 'Swahili' },
  { code: 'sv', nativeName: 'Svenska', polishName: 'Szwedzki', englishName: 'Swedish' },
  { code: 'tg', nativeName: 'Тоҷикӣ', polishName: 'Tadżycki', englishName: 'Tajik' },
  { code: 'ta', nativeName: 'தமிழ்', polishName: 'Tamilski', englishName: 'Tamil' },
  { code: 'tt', nativeName: 'Татарча', polishName: 'Tatarski', englishName: 'Tatar' },
  { code: 'te', nativeName: 'తెలుగు', polishName: 'Telugu', englishName: 'Telugu' },
  { code: 'th', nativeName: 'ไทย', polishName: 'Tajski', englishName: 'Thai' },
  { code: 'tr', nativeName: 'Türkçe', polishName: 'Turecki', englishName: 'Turkish' },
  { code: 'tk', nativeName: 'Türkmençe', polishName: 'Turkmeński', englishName: 'Turkmen' },
  { code: 'ur', nativeName: 'اردو', polishName: 'Urdu', englishName: 'Urdu', rtl: true },
  { code: 'ug', nativeName: 'ئۇيغۇرچە', polishName: 'Ujgurski', englishName: 'Uyghur', rtl: true },
  { code: 'uz', nativeName: 'Oʻzbekcha', polishName: 'Uzbecki', englishName: 'Uzbek' },
  { code: 'vi', nativeName: 'Tiếng Việt', polishName: 'Wietnamski', englishName: 'Vietnamese' },
  { code: 'xh', nativeName: 'isiXhosa', polishName: 'Xhosa', englishName: 'Xhosa' },
  { code: 'yi', nativeName: 'ייִדיש', polishName: 'Jidysz', englishName: 'Yiddish', rtl: true },
  { code: 'yo', nativeName: 'Yorùbá', polishName: 'Joruba', englishName: 'Yoruba' },
  { code: 'zu', nativeName: 'isiZulu', polishName: 'Zulu', englishName: 'Zulu' },
];

export function findLanguageOption(code: string): LanguageOption | undefined {
  return LANGUAGES.find((l) => l.code.toLowerCase() === code.toLowerCase());
}

/**
 * Prevents React 19 from throwing NotFoundError when Google Translate
 * wraps text nodes in <font> elements during dynamic re-renders.
 */
export function installReactTranslateDomPatch(): void {
  if (typeof Node === 'undefined' || typeof Node.prototype === 'undefined') {
    return;
  }

  const origRemoveChild = Node.prototype.removeChild;
  Node.prototype.removeChild = function <T extends Node>(child: T): T {
    if (child.parentNode !== this) {
      return child;
    }
    return origRemoveChild.call(this, child) as T;
  };

  const origInsertBefore = Node.prototype.insertBefore;
  Node.prototype.insertBefore = function <T extends Node>(
    newNode: T,
    referenceNode: Node | null
  ): T {
    if (referenceNode && referenceNode.parentNode !== this) {
      return newNode;
    }
    return origInsertBefore.call(this, newNode, referenceNode) as T;
  };
}

declare global {
  interface Window {
    __mszalGoogleTranslateInit?: () => void;
    google?: {
      translate?: {
        TranslateElement?: new (
          options: {
            pageLanguage: string;
            autoDisplay?: boolean;
            multilanguagePage?: boolean;
          },
          elementId: string
        ) => unknown;
      };
    };
  }
}

const GT_CONTAINER_ID = 'google_translate_element';
const GT_SCRIPT_ID = 'mszal-google-translate-script';

let gtLoadPromise: Promise<boolean> | null = null;

function setGoogTransCookie(targetLang: string): void {
  if (typeof document === 'undefined') return;
  const host = window.location.hostname;
  const domainParts = host.split('.');
  const rootDomain =
    domainParts.length >= 2 && !/^\d+\.\d+\.\d+\.\d+$/.test(host)
      ? `.${domainParts.slice(-2).join('.')}`
      : '';

  if (targetLang === 'pl') {
    const expired = 'expires=Thu, 01 Jan 1970 00:00:00 GMT';
    document.cookie = `googtrans=; ${expired}; path=/`;
    if (host) {
      document.cookie = `googtrans=; ${expired}; path=/; domain=${host}`;
    }
    if (rootDomain) {
      document.cookie = `googtrans=; ${expired}; path=/; domain=${rootDomain}`;
    }
    return;
  }

  const value = `/pl/${targetLang}`;
  document.cookie = `googtrans=${value}; path=/`;
  if (host && host !== 'localhost') {
    document.cookie = `googtrans=${value}; path=/; domain=${host}`;
  }
  if (rootDomain) {
    document.cookie = `googtrans=${value}; path=/; domain=${rootDomain}`;
  }
}

export function ensureGoogleTranslateLoaded(): Promise<boolean> {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return Promise.resolve(false);
  }

  if (document.querySelector('.goog-te-combo')) {
    return Promise.resolve(true);
  }

  if (gtLoadPromise) {
    return gtLoadPromise;
  }

  gtLoadPromise = new Promise<boolean>((resolve) => {
    let container = document.getElementById(GT_CONTAINER_ID);
    if (!container) {
      container = document.createElement('div');
      container.id = GT_CONTAINER_ID;
      container.className = 'notranslate';
      container.setAttribute('aria-hidden', 'true');
      container.style.position = 'fixed';
      container.style.left = '-9999px';
      container.style.top = '-9999px';
      container.style.width = '1px';
      container.style.height = '1px';
      container.style.overflow = 'hidden';
      document.body.appendChild(container);
    }

    const waitForCombo = (timeoutMs = 5000) => {
      const start = Date.now();
      const poll = () => {
        if (document.querySelector('.goog-te-combo')) {
          resolve(true);
          return;
        }
        if (Date.now() - start > timeoutMs) {
          resolve(false);
          return;
        }
        window.setTimeout(poll, 120);
      };
      poll();
    };

    window.__mszalGoogleTranslateInit = () => {
      try {
        if (window.google?.translate?.TranslateElement) {
          new window.google.translate.TranslateElement(
            {
              pageLanguage: 'pl',
              autoDisplay: false,
              multilanguagePage: true,
            },
            GT_CONTAINER_ID
          );
          waitForCombo();
          return;
        }
      } catch {
        // ignore and resolve false below
      }
      resolve(false);
    };

    if (!document.getElementById(GT_SCRIPT_ID)) {
      const script = document.createElement('script');
      script.id = GT_SCRIPT_ID;
      script.src =
        'https://translate.google.com/translate_a/element.js?cb=__mszalGoogleTranslateInit';
      script.async = true;
      script.onerror = () => {
        gtLoadPromise = null;
        resolve(false);
      };
      document.head.appendChild(script);
    } else {
      waitForCombo();
    }
  });

  return gtLoadPromise;
}

export async function applyPageLanguage(langCode: string): Promise<boolean> {
  const normalized = (langCode || 'pl').trim();
  const isOriginal = normalized.toLowerCase() === 'pl';

  document.documentElement.lang = normalized;
  document.documentElement.dir = RTL_LANG_CODES.has(normalized.toLowerCase())
    ? 'rtl'
    : 'ltr';

  setGoogTransCookie(isOriginal ? 'pl' : normalized);

  if (isOriginal) {
    const combo = document.querySelector('.goog-te-combo') as HTMLSelectElement | null;
    const isCurrentlyTranslated =
      document.documentElement.classList.contains('translated-ltr') ||
      document.documentElement.classList.contains('translated-rtl');

    if (combo) {
      combo.value = 'pl';
      combo.dispatchEvent(new Event('change'));
    }

    if (isCurrentlyTranslated) {
      window.location.reload();
    }
    return true;
  }

  const ready = await ensureGoogleTranslateLoaded();
  if (!ready) {
    return false;
  }

  const combo = document.querySelector('.goog-te-combo') as HTMLSelectElement | null;
  if (!combo) {
    return false;
  }

  // Ensure the option exists in the combo (handles custom ISO codes too)
  let hasOption = Array.from(combo.options).some((opt) => opt.value === normalized);
  if (!hasOption) {
    const opt = document.createElement('option');
    opt.value = normalized;
    opt.text = normalized;
    combo.appendChild(opt);
    hasOption = true;
  }

  if (hasOption) {
    combo.value = normalized;
    combo.dispatchEvent(new Event('change'));
  }

  return true;
}

const lectorTranslationCache = new Map<string, string>();

/**
 * Translates text for the Web Speech API lector when a non-Polish language is active.
 * Uses MyMemory free API in <= 420-char chunks with in-memory caching.
 */
export async function translateTextForLector(
  text: string,
  targetLang: string
): Promise<string> {
  const lang = (targetLang || 'pl').trim();
  if (!text.trim() || lang.toLowerCase() === 'pl') {
    return text;
  }

  const cacheKey = `${lang}::${text}`;
  const cached = lectorTranslationCache.get(cacheKey);
  if (cached) return cached;

  // Split into sentence chunks <= 420 chars for reliable translation
  const sentences = text.replace(/\s+/g, ' ').trim().split(/(?<=[.!?…:;])\s+/);
  const chunks: string[] = [];
  let current = '';
  for (const s of sentences) {
    if ((current + ' ' + s).trim().length > 420) {
      if (current) chunks.push(current.trim());
      current = s.length > 420 ? s.slice(0, 420) : s;
    } else {
      current = current ? `${current} ${s}` : s;
    }
  }
  if (current) chunks.push(current.trim());

  const myMemoryLang = lang === 'iw' ? 'he' : lang;

  try {
    const translatedChunks = await Promise.all(
      chunks.map(async (chunk) => {
        const chunkKey = `${lang}::${chunk}`;
        const hit = lectorTranslationCache.get(chunkKey);
        if (hit) return hit;

        const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(
          chunk
        )}&langpair=pl|${encodeURIComponent(myMemoryLang)}`;
        const res = await fetch(url);
        if (!res.ok) return chunk;
        const data = (await res.json()) as {
          responseData?: { translatedText?: string };
        };
        const translated = data?.responseData?.translatedText?.trim() || chunk;
        lectorTranslationCache.set(chunkKey, translated);
        return translated;
      })
    );

    const joined = translatedChunks.join(' ');
    lectorTranslationCache.set(cacheKey, joined);
    return joined;
  } catch {
    return text;
  }
}
