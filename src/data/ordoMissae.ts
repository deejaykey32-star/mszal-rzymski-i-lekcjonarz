import {
  EucharisticPrayerOption,
  PrefaceOption,
  SelectableFormOption,
} from '../types/liturgy';

export const GREETING_FORMS: SelectableFormOption[] = [
  {
    id: 'greeting-1',
    label: 'Forma I — Łaska Pana naszego (2 Kor 13, 13)',
    shortLabel: 'Forma I (Łaska Pana)',
    lines: [
      {
        speaker: 'K',
        text: 'Łaska Pana naszego Jezusa Chrystusa, miłość Boga Ojca i dar jedności w Duchu Świętym niech będą z wami wszystkimi.',
      },
      { speaker: 'W', text: 'I z duchem twoim.' },
    ],
  },
  {
    id: 'greeting-2',
    label: 'Forma II — Łaska i pokój od Boga (por. Rz 1, 7)',
    shortLabel: 'Forma II (Łaska i pokój)',
    lines: [
      {
        speaker: 'K',
        text: 'Łaska wam i pokój od Boga, naszego Ojca, i od Pana naszego Jezusa Chrystusa.',
      },
      { speaker: 'W', text: 'I z duchem twoim.' },
    ],
  },
  {
    id: 'greeting-3',
    label: 'Forma III — Pan z wami (forma najkrótsza)',
    shortLabel: 'Forma III (Pan z wami)',
    lines: [
      { speaker: 'K', text: 'Pan z wami.' },
      { speaker: 'W', text: 'I z duchem twoim.' },
    ],
  },
  {
    id: 'greeting-bishop',
    label: 'Forma biskupia — Pokój z wami',
    shortLabel: 'Biskupia (Pokój z wami)',
    rubric: 'Biskup zamiast słów „Pan z wami” wypowiada przy pierwszym pozdrowieniu słowa:',
    lines: [
      { speaker: 'K', text: 'Pokój z wami.' },
      { speaker: 'W', text: 'I z duchem twoim.' },
    ],
  },
];

export const PENITENTIAL_FORMS: SelectableFormOption[] = [
  {
    id: 'penitential-1',
    label: 'Forma I — Spowiedź powszechna (Confiteor)',
    shortLabel: 'I. Spowiadam się',
    rubric: 'Po chwili ciszy wszyscy razem odmawiają spowiedź powszechną, bijąc się w piersi przy słowach „moja wina”:',
    lines: [
      {
        speaker: 'WSZYSCY',
        text: 'Wyznaję przed Bogiem wszechmogącym i przed wami, bracia i siostry, że bardzo zgrzeszyłem myślą, mową, uczynkiem i zaniedbaniem: moja wina, moja wina, moja bardzo wielka wina. Przeto błagam Najświętszą Maryję zawsze Dziewicę, wszystkich Aniołów i Świętych, i was, bracia i siostry, o modlitwę za mnie do Pana Boga naszego.',
      },
      {
        speaker: 'K',
        text: 'Niech się zmiłuje nad nami Bóg wszechmogący i odpuściwszy nam grzechy, doprowadzi nas do życia wiecznego.',
      },
      { speaker: 'W', text: 'Amen.' },
    ],
  },
  {
    id: 'penitential-2',
    label: 'Forma II — Krótkie wezwania pokutne',
    shortLabel: 'II. Zmiłuj się',
    rubric: 'Kapłan wzywa lud do pokuty, po czym następuje krótka chwila milczenia:',
    lines: [
      { speaker: 'K', text: 'Zmiłuj się nad nami, Panie.' },
      { speaker: 'W', text: 'Bo zgrzeszyliśmy przeciw Tobie.' },
      { speaker: 'K', text: 'Okaż nam, Panie, miłosierdzie swoje.' },
      { speaker: 'W', text: 'I daj nam swoje zbawienie.' },
      {
        speaker: 'K',
        text: 'Niech się zmiłuje nad nami Bóg wszechmogący i odpuściwszy nam grzechy, doprowadzi nas do życia wiecznego.',
      },
      { speaker: 'W', text: 'Amen.' },
    ],
  },
  {
    id: 'penitential-3',
    label: 'Forma III — Wezwania z aklamacją „Panie, zmiłuj się”',
    shortLabel: 'III. Wezwania z Kyrie',
    rubric: 'Forma ta zastępuje osobne „Panie, zmiłuj się nad nami”.',
    lines: [
      {
        speaker: 'K',
        text: 'Panie, który zostałeś posłany, aby uzdrowić skruszonych w sercu: zmiłuj się nad nami.',
      },
      { speaker: 'W', text: 'Panie, zmiłuj się nad nami.' },
      {
        speaker: 'K',
        text: 'Chryste, który przyszedłeś wezwać grzeszników: zmiłuj się nad nami.',
      },
      { speaker: 'W', text: 'Chryste, zmiłuj się nad nami.' },
      {
        speaker: 'K',
        text: 'Panie, który zasiadasz po prawicy Ojca, aby wstawiać się za nami: zmiłuj się nad nami.',
      },
      { speaker: 'W', text: 'Panie, zmiłuj się nad nami.' },
      {
        speaker: 'K',
        text: 'Niech się zmiłuje nad nami Bóg wszechmogący i odpuściwszy nam grzechy, doprowadzi nas do życia wiecznego.',
      },
      { speaker: 'W', text: 'Amen.' },
    ],
  },
  {
    id: 'penitential-4',
    label: 'Forma IV — Obrzęd błogosławieństwa wody i pokropienia (niedziele)',
    shortLabel: 'IV. Pokropienie',
    rubric: 'W niedziele, zwłaszcza w Okresie Wielkanocnym, akt pokuty można zastąpić pokropieniem wodą święconą na pamiątkę Chrztu.',
    lines: [
      {
        speaker: 'K',
        text: 'Drodzy bracia i siostry, prośmy pokornie Boga Ojca wszechmogącego, aby pobłogosławił tę wodę, którą zostaniemy pokropieni na pamiątkę naszego chrztu. Niech On nas odnowi w duchu, abyśmy trwali w wierności Jego Ewangelii.',
      },
      {
        speaker: 'RUBRYKA',
        text: 'Kapłan święci wodę i kropi siebie, usługujących oraz zgromadzony lud; w tym czasie wykonuje się śpiew chrzcielny lub wielkanocny.',
      },
      {
        speaker: 'K',
        text: 'Niech Bóg wszechmogący oczyści nas z grzechów i przez sprawowanie tej Eucharystii uczyni nas godnymi udziału w uczcie swego Królestwa.',
      },
      { speaker: 'W', text: 'Amen.' },
    ],
  },
];

export const CREED_FORMS: SelectableFormOption[] = [
  {
    id: 'creed-nicene',
    label: 'Symbol Nicejsko-Konstantynopolitański (wyznanie uroczyste)',
    shortLabel: 'Symbol Nicejski',
    rubric: 'Przy słowach „I za sprawą Ducha Świętego przyjął ciało...” wszyscy skłaniają głowę (w Uroczystość Zwiastowania i Narodzenia Pańskiego klękają).',
    lines: [
      {
        speaker: 'WSZYSCY',
        text: 'Wierzę w jednego Boga, Ojca wszechmogącego, Stworzyciela nieba i ziemi, wszystkich rzeczy widzialnych i niewidzialnych. I w jednego Pana Jezusa Chrystusa, Syna Bożego Jednorodzonego, który z Ojca jest zrodzony przed wszystkimi wiekami. Bóg z Boga, Światłość ze Światłości, Bóg prawdziwy z Boga prawdziwego. Zrodzony, a nie stworzony, współistotny Ojcu, a przez Niego wszystko się stało. On to dla nas, ludzi, i dla naszego zbawienia zstąpił z nieba. I za sprawą Ducha Świętego przyjął ciało z Maryi Dziewicy i stał się człowiekiem. Ukrzyżowany również za nas, pod Poncjuszem Piłatem został umęczony i pogrzebany. I zmartwychwstał trzeciego dnia, jak oznajmia Pismo. I wstąpił do nieba; siedzi po prawicy Ojca. I powtórnie przyjdzie w chwale sądzić żywych i umarłych, a królestwu Jego nie będzie końca. Wierzę w Ducha Świętego, Pana i Ożywiciela, który od Ojca i Syna pochodzi. Który z Ojcem i Synem wspólnie odbiera uwielbienie i chwałę; który mówił przez Proroków. Wierzę w jeden, święty, powszechny i apostolski Kościół. Wyznaję jeden chrzest na odpuszczenie grzechów. I oczekuję wskrzeszenia umarłych. I życia wiecznego w przyszłym świecie. Amen.',
      },
    ],
  },
  {
    id: 'creed-apostles',
    label: 'Symbol Apostolski (Skład Apostolski — szczególnie w Wielkim Poście i Wielkanocy)',
    shortLabel: 'Skład Apostolski',
    lines: [
      {
        speaker: 'WSZYSCY',
        text: 'Wierzę w Boga, Ojca wszechmogącego, Stworzyciela nieba i ziemi, i w Jezusa Chrystusa, Syna Jego jedynego, Pana naszego, który się począł z Ducha Świętego, narodził się z Maryi Panny, umęczon pod Ponckim Piłatem, ukrzyżowan, umarł i pogrzebion. Zstąpił do piekieł, trzeciego dnia zmartwychwstał. Wstąpił na niebiosa, siedzi po prawicy Boga Ojca wszechmogącego. Stamtąd przyjdzie sądzić żywych i umarłych. Wierzę w Ducha Świętego, święty Kościół powszechny, Świętych obcowanie, grzechów odpuszczenie, ciała zmartwychwstanie, żywot wieczny. Amen.',
      },
    ],
  },
];

export const PREFACES: PrefaceOption[] = [
  {
    id: 'PREF_ORDINARY_1',
    title: '1. Prefacja zwykła — Tajemnica paschalna i Lud Boży',
    shortLabel: 'Zwykła I',
    category: 'Okres Zwykły',
    rubric: 'Odmawia się w niedziele Okresu Zwykłego.',
    dialogue: true,
    text: [
      'Zaprawdę, godne to i sprawiedliwe, słuszne i zbawienne, abyśmy zawsze i wszędzie składali dziękczynienie Tobie, Panie, Ojcze święty, wszechmogący, wieczny Boże, przez naszego Pana Jezusa Chrystusa.',
      'On przez swoją mękę i zmartwychwstanie dokonał przedziwnego dzieła zbawienia: wyzwolił nas z niewoli grzechu i śmierci, a uczynił wybranym ludem, królewskim kapłaństwem i narodem świętym, abyśmy głosili wielkie dzieła Ciebie, który wezwałeś nas z ciemności do przedziwnego swego światła.',
    ],
    sanctusLead: 'Dlatego z Aniołami i Archaniołami, i z wszystkimi chórami niebios głosimy Twoją chwałę, wołając bez końca:',
  },
  {
    id: 'PREF_ORDINARY_2',
    title: '2. Prefacja zwykła — Zbawienie przez Chrystusa',
    shortLabel: 'Zwykła II',
    category: 'Okres Zwykły',
    rubric: 'Odmawia się w dni powszednie i niedziele Okresu Zwykłego.',
    dialogue: true,
    text: [
      'Zaprawdę, godne to i sprawiedliwe, słuszne i zbawienne, abyśmy zawsze i wszędzie Tobie składali dziękczynienie, Ojcze święty, przez Twojego umiłowanego Syna, Jezusa Chrystusa.',
      'Przez Niego, Twoje Słowo, stworzyłeś wszystkie rzeczy i posłałeś Go jako naszego Odkupiciela i Zbawiciela. On, poczęty z Ducha Świętego i zrodzony z Dziewicy, wypełnił Twoją wolę i nabył dla Ciebie lud święty, wyciągając ramiona na krzyżu, aby pokonać śmierć i ukazać chwałę zmartwychwstania.',
    ],
    sanctusLead: 'Dlatego z wszystkimi Aniołami i Świętymi głosimy Twoją chwałę, razem z nimi wołając:',
  },
  {
    id: 'PREF_ADVENT_1',
    title: 'Prefacja adwentowa I — Dwa przyjścia Chrystusa',
    shortLabel: 'Adwentowa I',
    category: 'Adwent',
    rubric: 'Od 1. Niedzieli Adwentu do 16 grudnia.',
    dialogue: true,
    text: [
      'Zaprawdę, godne to i sprawiedliwe, słuszne i zbawienne, abyśmy zawsze i wszędzie dziękowali Tobie, Panie, Ojcze święty, wszechmogący, wieczny Boże, przez naszego Pana Jezusa Chrystusa.',
      'On przy pierwszym przyjściu w ludzkim ciele wypełnił odwieczne obietnice i otworzył nam drogę do zbawienia. A gdy przyjdzie powtórnie w blasku swej chwały, obdarzy nas pełnią dóbr obiecanych, których z wiarą i czujnością oczekujemy.',
    ],
    sanctusLead: 'Dlatego z Aniołami i Archaniołami, z Tronami i Panowaniami oraz ze wszystkimi zastępami niebios śpiewamy hymn Twojej chwały, bez ustanku wołając:',
  },
  {
    id: 'PREF_ADVENT_2',
    title: 'Prefacja adwentowa II — Radosne oczekiwanie',
    shortLabel: 'Adwentowa II',
    category: 'Adwent',
    rubric: 'Od 17 do 24 grudnia.',
    dialogue: true,
    text: [
      'Zaprawdę, godne to i sprawiedliwe, słuszne i zbawienne, abyśmy zawsze i wszędzie składali Ci dziękczynienie, Panie, Ojcze święty, wszechmogący, wieczny Boże, przez naszego Pana Jezusa Chrystusa.',
      'Jego przyjście zapowiadali wszyscy prorocy, Jego Matka Dziewica oczekiwała z niewypowiedzianą miłością, a Jan Chrzciciel wskazał Go jako obecnego pośród ludzi. On pozwala nam z radością przygotować się na tajemnicę swego Narodzenia, aby zastał nas czuwających na modlitwie i pełnych wdzięczności.',
    ],
    sanctusLead: 'Dlatego łączymy się z chórami Aniołów i Archaniołów oraz ze wszystkimi mieszkańcami nieba, śpiewając pieśń ku Twojej chwale:',
  },
  {
    id: 'PREF_CHRISTMAS_1',
    title: 'Prefacja o Narodzeniu Pańskim I — Chrystus światłością świata',
    shortLabel: 'Boże Narodzenie I',
    category: 'Okres Narodzenia Pańskiego',
    rubric: 'W Okresie Narodzenia Pańskiego oraz w Święto Ofiarowania i Przemienienia Pańskiego.',
    dialogue: true,
    text: [
      'Zaprawdę, godne to i sprawiedliwe, słuszne i zbawienne, abyśmy zawsze i wszędzie dziękowali Tobie, Panie, Ojcze święty, wszechmogący, wieczny Boże.',
      'Przez tajemnicę Wcielonego Słowa zajaśniał oczom naszych dusz nowy blask Twojej chwały, abyśmy poznając Boga w widzialnym ciele, zostali przez Niego pociągnięci ku miłości dóbr niewidzialnych.',
    ],
    sanctusLead: 'Dlatego z Aniołami i Archaniołami oraz wszystkimi zastępami niebios śpiewamy hymn Twojej chwały, wołając bez końca:',
  },
  {
    id: 'PREF_EPIPHANY',
    title: 'Prefacja o Objawieniu Pańskim',
    shortLabel: 'Objawienie Pańskie',
    category: 'Okres Narodzenia Pańskiego',
    rubric: 'W Uroczystość Objawienia Pańskiego i dni po niej następujące.',
    dialogue: true,
    text: [
      'Zaprawdę, godne to i sprawiedliwe, słuszne i zbawienne, abyśmy zawsze i wszędzie składali dziękczynienie Tobie, Ojcze święty, wszechmogący, wieczny Boże.',
      'Dzisiaj ukazałeś narodom w Chrystusie światłość zbawienia, a gdy objawił się On w naszej śmiertelnej naturze, odnowiłeś nas blaskiem Jego nieśmiertelności.',
    ],
    sanctusLead: 'Dlatego z Aniołami i Archaniołami głosimy Twoją chwałę, bez końca wołając:',
  },
  {
    id: 'PREF_LENT_1',
    title: 'Prefacja wielkopostna I — Duchowy sens postu',
    shortLabel: 'Wielkopostna I',
    category: 'Wielki Post',
    rubric: 'W niedziele i dni powszednie Wielkiego Postu.',
    dialogue: true,
    text: [
      'Zaprawdę, godne to i sprawiedliwe, słuszne i zbawienne, abyśmy zawsze i wszędzie Tobie składali dziękczynienie, Panie, Ojcze święty, wszechmogący, wieczny Boże, przez naszego Pana Jezusa Chrystusa.',
      'Co roku dajesz wiernym czas oczyszczenia serc, abyśmy z weselem ducha przygotowali się do świąt paschalnych, trwając pilniej na modlitwie, pełniąc dzieła miłosierdzia i przez udział w świętych misteriach dojrzewali do pełni życia w Tobie.',
    ],
    sanctusLead: 'Dlatego z wszystkimi chórami niebios głosimy Twoją chwałę, razem z nimi wołając:',
  },
  {
    id: 'PREF_LENT_2',
    title: 'Prefacja wielkopostna II — Owoc pokuty',
    shortLabel: 'Wielkopostna II',
    category: 'Wielki Post',
    rubric: 'W dni powszednie Wielkiego Postu.',
    dialogue: true,
    text: [
      'Zaprawdę, godne to i sprawiedliwe, słuszne i zbawienne, abyśmy zawsze i wszędzie dziękowali Tobie, Ojcze święty, wszechmogący, wieczny Boże.',
      'Ty przez post cielesny uśmierzasz wady, podnosisz ducha, udzielasz cnoty i wiecznej nagrody przez naszego Pana Jezusa Chrystusa.',
    ],
    sanctusLead: 'Przez Niego Twój majestat wielbią Aniołowie, z którymi i nasze głosy przyjmij w pokornym uwielbieniu:',
  },
  {
    id: 'PREF_PASSION_1',
    title: 'Prefacja o Męce Pańskiej — Zwycięstwo Krzyża',
    shortLabel: 'Męka Pańska',
    category: 'Wielki Tydzień i Krzyż',
    rubric: 'Od Niedzieli Palmowej do Wielkiego Czwartku oraz w Święto Podwyższenia Krzyża Świętego.',
    dialogue: true,
    text: [
      'Zaprawdę, godne to i sprawiedliwe, słuszne i zbawienne, abyśmy zawsze i wszędzie składali Ci dziękczynienie, Ojcze święty, wszechmogący, wieczny Boże.',
      'Zbawienie rodzaju ludzkiego złożyłeś na drzewie Krzyża, aby stamtąd, skąd przyszła śmierć, odrodziło się życie, a ten, który zwyciężył na drzewie, na drzewie został pokonany przez naszego Pana Jezusa Chrystusa.',
    ],
    sanctusLead: 'Przez Niego zastępy Aniołów wielbią Twój majestat i radują się przed Tobą na wieki; z nimi złącz nasze głosy, wołając:',
  },
  {
    id: 'PREF_EASTER_1',
    title: 'Prefacja wielkanocna I — Tajemnica Paschalna',
    shortLabel: 'Wielkanocna I',
    category: 'Okres Wielkanocny',
    rubric: 'W Noc Paschalną, w Oktawie Wielkanocy i w Okresie Wielkanocnym.',
    dialogue: true,
    text: [
      'Zaprawdę, godne to i sprawiedliwe, słuszne i zbawienne, abyśmy Ciebie, Panie, zawsze sławili, a zwłaszcza w tym czasie uroczyście głosili Twoją chwałę, gdy Chrystus został ofiarowany jako nasza Pascha.',
      'On bowiem jest prawdziwym Barankiem, który zgładził grzechy świata. On przez swoją śmierć zniszczył naszą śmierć, a zmartwychwstając przywrócił nam życie.',
    ],
    sanctusLead: 'Dlatego pełnią radości paschalnej radują się wszystkie ludy na całej ziemi, a chóry Aniołów i Mocy niebieskich śpiewają hymn ku Twojej chwale, wołając bez końca:',
  },
  {
    id: 'PREF_ASCENSION',
    title: 'Prefacja o Wniebowstąpieniu Pańskim',
    shortLabel: 'Wniebowstąpienie',
    category: 'Okres Wielkanocny',
    rubric: 'Od Uroczystości Wniebowstąpienia do Zesłania Ducha Świętego.',
    dialogue: true,
    text: [
      'Zaprawdę, godne to i sprawiedliwe, słuszne i zbawienne, abyśmy zawsze i wszędzie dziękowali Tobie, Ojcze święty, wszechmogący, wieczny Boże, przez naszego Pana Jezusa Chrystusa.',
      'Po swoim zmartwychwstaniu ukazał się On wyraźnie wszystkim uczniom i na ich oczach wstąpił do nieba, aby nas uczynić uczestnikami swego bóstwa i upewnić, że tam, dokąd On poszedł jako Głowa, podążymy i my, Jego członkowie.',
    ],
    sanctusLead: 'Dlatego z wszystkimi Aniołami i Świętymi głosimy Twoją chwałę, wołając bez końca:',
  },
  {
    id: 'PREF_PENTECOST',
    title: 'Prefacja o Zesłaniu Ducha Świętego',
    shortLabel: 'Duch Święty',
    category: 'Zesłanie Ducha Świętego',
    rubric: 'W Uroczystość Zesłania Ducha Świętego oraz w Mszach o Duchu Świętym.',
    dialogue: true,
    text: [
      'Zaprawdę, godne to i sprawiedliwe, słuszne i zbawienne, abyśmy zawsze i wszędzie składali Ci dziękczynienie, Ojcze święty, wszechmogący, wieczny Boże.',
      'Dopełniając tajemnicy paschalnej, zesłałeś dziś Ducha Świętego na tych, których przez zjednoczenie z Jednorodzonym Synem przybrałeś za swoje dzieci. Duch Twój na początku narodzin Kościoła dał wszystkim narodom poznanie prawdziwego Boga i złączył wielość języków w jednym wyznaniu wiary.',
    ],
    sanctusLead: 'Dlatego z Aniołami i Archaniołami głosimy Twoją chwałę, razem z nimi wołając:',
  },
  {
    id: 'PREF_TRINITY',
    title: 'Prefacja o Najświętszej Trójcy',
    shortLabel: 'Trójca Święta',
    category: 'Uroczystości Pańskie',
    rubric: 'W Uroczystość Najświętszej Trójcy.',
    dialogue: true,
    text: [
      'Zaprawdę, godne to i sprawiedliwe, słuszne i zbawienne, abyśmy zawsze i wszędzie dziękowali Tobie, Panie, Ojcze święty, wszechmogący, wieczny Boże.',
      'Ty z Jednorodzonym Synem Twoim i Duchem Świętym jesteś jednym Bogiem, jednym Panem — nie w jedności jednej osoby, lecz w Trójcy osób jednej natury. Cokolwiek bowiem z Twojego objawienia wyznajemy o Twojej chwale, to samo bez różnicy wyznajemy o Synu i o Duchu Świętym.',
    ],
    sanctusLead: 'Ciebie więc chwalą Aniołowie i Archaniołowie, Cherubini i Serafini, którzy nieustannie wołają jednym głosem:',
  },
  {
    id: 'PREF_EUCHARIST_1',
    title: 'Prefacja o Najświętszej Eucharystii',
    shortLabel: 'Eucharystia',
    category: 'Uroczystości Pańskie',
    rubric: 'W Wielki Czwartek, Boże Ciało oraz w Mszach o Eucharystii.',
    dialogue: true,
    text: [
      'Zaprawdę, godne to i sprawiedliwe, słuszne i zbawienne, abyśmy zawsze i wszędzie Tobie składali dziękczynienie, Panie, Ojcze święty, wszechmogący, wieczny Boże, przez naszego Pana Jezusa Chrystusa.',
      'On, prawdziwy i wieczny Kapłan, ustanawiając obrzęd wieczystej Ofiary, najpierw sam złożył się Tobie jako nieskalana Żertwa i nakazał nam ponawiać to misterium na swoją pamiątkę. Gdy spożywamy Jego Ciało wydane za nas, umacniamy się, a pijąc Jego Krew za nas przelaną, zostajemy obmyci z grzechów.',
    ],
    sanctusLead: 'Dlatego z wszystkimi Aniołami i Świętymi śpiewamy hymn Twojej chwały, bez końca wołając:',
  },
  {
    id: 'PREF_CHRIST_THE_KING',
    title: 'Prefacja o Jezusie Chrystusie, Królu Wszechświata',
    shortLabel: 'Chrystus Król',
    category: 'Uroczystości Pańskie',
    rubric: 'W Uroczystość Jezusa Chrystusa, Króla Wszechświata.',
    dialogue: true,
    text: [
      'Zaprawdę, godne to i sprawiedliwe, słuszne i zbawienne, abyśmy zawsze i wszędzie dziękowali Tobie, Ojcze święty, wszechmogący, wieczny Boże.',
      'Ty namaściłeś olejem wesela Jednorodzonego Syna swego, Pana naszego Jezusa Chrystusa, na wiecznego Kapłana i Króla wszechświata, aby złożywszy siebie samego na ołtarzu Krzyża jako bezkrwawą Ofiarę pokoju, dopełnił tajemnicy odkupienia i przekazał Twemu nieskończonemu majestatowi królestwo prawdy i życia, świętości i łaski, sprawiedliwości, miłości i pokoju.',
    ],
    sanctusLead: 'Dlatego z Aniołami i Archaniołami głosimy Twoją chwałę, bez ustanku wołając:',
  },
  {
    id: 'PREF_SACRED_HEART',
    title: 'Prefacja o Najświętszym Sercu Pana Jezusa',
    shortLabel: 'Serce Jezusa',
    category: 'Uroczystości Pańskie',
    rubric: 'W Uroczystość Najświętszego Serca Pana Jezusa.',
    dialogue: true,
    text: [
      'Zaprawdę, godne to i sprawiedliwe, słuszne i zbawienne, abyśmy zawsze i wszędzie dziękowali Tobie, Ojcze święty, przez naszego Pana Jezusa Chrystusa.',
      'On z niewymownej miłości, wywyższony na krzyżu, wydał za nas samego siebie, a z Jego przebitego boku wypłynęły krew i woda, dając początek sakramentom Kościoła, aby wszyscy przyciągnięci do otwartego Serca Zbawiciela czerpali z radością ze źródeł zbawienia.',
    ],
    sanctusLead: 'Dlatego z wszystkimi Świętymi i Aniołami wielbimy Cię, wołając bez końca:',
  },
  {
    id: 'PREF_BVM_1',
    title: 'Prefacja o Najświętszej Maryi Pannie — Macierzyństwo i wzór wiary',
    shortLabel: 'O NMP',
    category: 'Maryjne',
    rubric: 'W uroczystości, święta i wspomnienia Najświętszej Maryi Panny.',
    dialogue: true,
    text: [
      'Zaprawdę, godne to i sprawiedliwe, słuszne i zbawienne, abyśmy zawsze i wszędzie dziękowali Tobie, Ojcze święty, wszechmogący, wieczny Boże, i w dzień wspominania Najświętszej Maryi Panny z radością wielbili Twoją dobroć.',
      'Ona bowiem przez przyjęcie Twojego Słowa w czystym sercu stała się godna nosić Je w swoim dziewiczym łonie; Ona dała światu Przedwieczną Światłość i przy Krzyżu Syna stanęła jako Matka wszystkich wierzących.',
    ],
    sanctusLead: 'Przez Chrystusa chwalą Cię Aniołowie, z którymi i my głosimy Twoją chwałę, wołając:',
  },
  {
    id: 'PREF_SAINTS_1',
    title: 'Prefacja o Świętych — Świadectwo i wstawiennictwo',
    shortLabel: 'O Świętych',
    category: 'Święci i Męczennicy',
    rubric: 'W uroczystości, święta i wspomnienia Świętych.',
    dialogue: true,
    text: [
      'Zaprawdę, godne to i sprawiedliwe, słuszne i zbawienne, abyśmy zawsze i wszędzie dziękowali Tobie, Panie, Ojcze święty, wszechmogący, wieczny Boże.',
      'Ty bowiem odbierasz chwałę w zgromadzeniu Świętych i wieńcząc ich zasługi, wieńczysz własne dary. W ich życiu dajesz nam przykład, w zjednoczeniu z nimi obdarzasz nas braterską wspólnotą, a w ich modlitwach wspierasz nas nieustanną pomocą.',
    ],
    sanctusLead: 'Dlatego otoczony tak licznym gronem świadków, razem z chórami Aniołów głosimy Twoją chwałę, wołając:',
  },
  {
    id: 'PREF_MARTYRS',
    title: 'Prefacja o Świętych Męczennikach',
    shortLabel: 'O Męczennikach',
    category: 'Święci i Męczennicy',
    rubric: 'W święta i wspomnienia Świętych Męczenników.',
    dialogue: true,
    text: [
      'Zaprawdę, godne to i sprawiedliwe, słuszne i zbawienne, abyśmy zawsze i wszędzie składali Ci dziękczynienie, Panie, Ojcze święty, wszechmogący, wieczny Boże.',
      'Krew świętych męczenników przelana dla wyznania imienia Chrystusa objawia Twoją przedziwną moc: w słabej naturze ludzkiej okazujesz swoją potęgę i umacniasz słabych do dawania świadectwa prawdzie przez naszego Pana Jezusa Chrystusa.',
    ],
    sanctusLead: 'Dlatego z mocami niebieskimi wielbimy Cię na ziemi i zawsze przed Twoim majestatem wołamy:',
  },
  {
    id: 'PREF_APOSTLES',
    title: 'Prefacja o Apostołach',
    shortLabel: 'O Apostołach',
    category: 'Święci i Męczennicy',
    rubric: 'W uroczystości i święta Apostołów i Ewangelistów.',
    dialogue: true,
    text: [
      'Zaprawdę, godne to i sprawiedliwe, słuszne i zbawienne, abyśmy Ciebie, Panie, Pasterzu wieczny, nieustannie błagali, abyś nie opuszczał swojej owczarni, lecz przez świętych Apostołów zawsze ją strzegł i prowadził.',
      'Ich ustanowiłeś pasterzami swojego Kościoła, aby w Twoim imieniu nadal kierowali ludem, któremu przewodzisz z wysoka.',
    ],
    sanctusLead: 'Dlatego z Aniołami i Archaniołami głosimy Twoją chwałę, razem z nimi wołając:',
  },
  {
    id: 'PREF_PASTORS',
    title: 'Prefacja o Pasterzach Kościoła',
    shortLabel: 'O Pasterzach',
    category: 'Święci i Męczennicy',
    rubric: 'W wspomnienia świętych biskupów i duszpasterzy.',
    dialogue: true,
    text: [
      'Zaprawdę, godne to i sprawiedliwe, słuszne i zbawienne, abyśmy zawsze i wszędzie dziękowali Tobie, Ojcze święty, przez naszego Pana Jezusa Chrystusa.',
      'Ty dajesz swojemu Kościołowi świętych Pasterzy, abyśmy wpatrzeni w ich gorliwość uczyli się wiary z ich przepowiadania, a podążali za ich przykładem dzięki ich nieustannej modlitwie.',
    ],
    sanctusLead: 'Dlatego z wszystkimi Aniołami i Świętymi śpiewamy pieśń Twojej chwały, bez końca wołając:',
  },
  {
    id: 'PREF_ST_JOSEPH',
    title: 'Prefacja o św. Józefie',
    shortLabel: 'Św. Józef',
    category: 'Święci i Męczennicy',
    rubric: 'W Uroczystość i wspomnienie św. Józefa.',
    dialogue: true,
    text: [
      'Zaprawdę, godne to i sprawiedliwe, słuszne i zbawienne, abyśmy zawsze i wszędzie dziękowali Tobie, Ojcze święty, i z należną czcią wysławiali Ciebie w dzień św. Józefa.',
      'On jako mąż sprawiedliwy został przez Ciebie dany za Oblubieńca Bogarodzicy Dziewicy i jako wierny i roztropny sługa ustanowiony stróżem Świętej Rodziny, aby ojcowską opieką otaczał Twego Jednorodzonego Syna.',
    ],
    sanctusLead: 'Przez Niego Twój majestat wielbią Aniołowie, z którymi i nasze głosy złącz w pokornym uwielbieniu:',
  },
  {
    id: 'PREF_DEAD_1',
    title: 'Prefacja za zmarłych — Nadzieja zmartwychwstania',
    shortLabel: 'Za zmarłych',
    category: 'Msze za zmarłych',
    rubric: 'W Dzień Zaduszny oraz w Mszach za zmarłych.',
    dialogue: true,
    text: [
      'Zaprawdę, godne to i sprawiedliwe, słuszne i zbawienne, abyśmy zawsze i wszędzie dziękowali Tobie, Panie, Ojcze święty, wszechmogący, wieczny Boże, przez naszego Pana Jezusa Chrystusa.',
      'W Nim zajaśniała nam nadzieja błogosławionego zmartwychwstania. Choć zasmuca nas nieuchronność śmierci, pociesza nas obietnica przyszłej nieśmiertelności. Albowiem życie Twoich wiernych zmienia się, lecz nie kończy, i gdy rozpadnie się dom doczesnej pielgrzymki, czeka w niebie mieszkanie wieczne.',
    ],
    sanctusLead: 'Dlatego z Aniołami i Archaniołami głosimy Twoją chwałę, bez końca wołając:',
  },
];

// Map any additional preface keys cleanly
PREFACES.push(
  {
    id: 'PREF_JOHN_BAPTIST',
    title: 'Prefacja o św. Janie Chrzcicielu',
    shortLabel: 'Św. Jan Chrzciciel',
    category: 'Święci i Męczennicy',
    rubric: 'W Uroczystość Narodzenia św. Jana Chrzciciela.',
    dialogue: true,
    text: [
      'Zaprawdę, godne to i sprawiedliwe, słuszne i zbawienne, abyśmy zawsze i wszędzie dziękowali Tobie, Ojcze święty, wszechmogący, wieczny Boże, przez naszego Pana Jezusa Chrystusa.',
      'W jego osobie wysławiamy przedziwne dzieła, jakich dokonałeś w św. Janie Chrzcicielu. Spośród zrodzonych z niewiast wyróżniłeś go na poprzednika Twego Syna; jako głos wołający na pustyni zapowiedział nadchodzącego Baranka i krwią własnego życia przypieczętował świadectwo prawdzie.',
    ],
    sanctusLead: 'Dlatego z wszystkimi mocami nieba wysławiamy Cię na ziemi i nieustannie wołamy:',
  },
  {
    id: 'PREF_ANNUNCIATION',
    title: 'Prefacja o Zwiastowaniu Pańskim',
    shortLabel: 'Zwiastowanie',
    category: 'Uroczystości Pańskie',
    rubric: 'W Uroczystość Zwiastowania Pańskiego.',
    dialogue: true,
    text: [
      'Zaprawdę, godne to i sprawiedliwe, słuszne i zbawienne, abyśmy zawsze i wszędzie dziękowali Tobie, Panie, Ojcze święty, wszechmogący, wieczny Boże, przez naszego Pana Jezusa Chrystusa.',
      'Gdy posłaniec Boży zwiastował Maryi przyjście Zbawiciela, Ona uwierzyła Twojemu słowu i za sprawą Ducha Świętego poczęła w czystym łonie Twego Syna, który miał przynieść światu zbawienie i wypełnić obietnice dane Izraelowi.',
    ],
    sanctusLead: 'Przez Niego Twój majestat wielbią Aniołowie, z którymi i my głosimy Twoją chwałę:',
  },
  {
    id: 'PREF_BVM_IMMACULATE',
    title: 'Prefacja o Niepokalanym Poczęciu NMP',
    shortLabel: 'Niepokalane Poczęcie',
    category: 'Maryjne',
    rubric: 'W Uroczystość Niepokalanego Poczęcia Najświętszej Maryi Panny.',
    dialogue: true,
    text: [
      'Zaprawdę, godne to i sprawiedliwe, słuszne i zbawienne, abyśmy zawsze i wszędzie dziękowali Tobie, Ojcze święty, wszechmogący, wieczny Boże.',
      'Ty zachowałeś Najświętszą Maryję Pannę od wszelkiej zmazy grzechu pierworodnego i napełniłeś Ją pełnią łaski, aby przygotować godne mieszkanie dla Twojego Syna i ukazać w Niej początek Kościoła czystego i bez skazy.',
    ],
    sanctusLead: 'Dlatego z Aniołami i Archaniołami głosimy Twoją chwałę, bez końca wołając:',
  }
);

export const EUCHARISTIC_PRAYERS: EucharisticPrayerOption[] = [
  {
    id: 'EP_2',
    title: 'II Modlitwa Eucharystyczna',
    shortLabel: 'II Modlitwa',
    subtitle: 'Najkrótsza modlitwa eucharystyczna (oparta na tradycji św. Hipolita)',
    rubric: 'Szczególnie odpowiednia w dni powszednie oraz w okolicznościach duszpasterskich.',
    sections: [
      {
        id: 'ep2-epiclesis',
        heading: 'Epikleza nad darami',
        speaker: 'K',
        paragraphs: [
          'Zaprawdę, święty jesteś, Boże, źródło wszelkiej świętości. Uświęć te dary mocą Twojego Ducha, aby stały się dla nas Ciałem i Krwią naszego Pana Jezusa Chrystusa.',
        ],
      },
      {
        id: 'ep2-institution',
        heading: 'Opis ustanowienia i Przeistoczenie',
        rubric: 'Kapłan bierze chleb, lekko go unosi nad ołtarzem i wyraźnie wypowiada słowa Pana:',
        speaker: 'K',
        isConsecration: true,
        insertAcclamationHere: true,
        paragraphs: [
          'On to, gdy dobrowolnie wydał się na mękę, wziął chleb i dzięki Tobie składając, łamał i rozdawał swoim uczniom, mówiąc: „Bierzcie i jedzcie z tego wszyscy: to jest bowiem Ciało moje, które za was będzie wydane”.',
          'Podobnie po wieczerzy wziął kielich i ponownie dzięki Tobie składając, podał swoim uczniom, mówiąc: „Bierzcie i pijcie z niego wszyscy: to jest bowiem kielich Krwi mojej nowego i wiecznego przymierza, która za was i za wielu będzie wylana na odpuszczenie grzechów. To czyńcie na moją pamiątkę”.',
        ],
      },
      {
        id: 'ep2-anamnesis',
        heading: 'Anamneza i Ofiarowanie',
        speaker: 'K',
        paragraphs: [
          'Wspominając śmierć i zmartwychwstanie Twojego Syna, ofiarujemy Tobie, Boże, chleb życia i kielich zbawienia i dziękujemy, że nas wybrałeś, abyśmy stali przed Tobą i Tobie służyli.',
          'Pokornie błagamy, aby Duch Święty zjednoczył nas wszystkich, przyjmujących Ciało i Krew Chrystusa.',
        ],
      },
      {
        id: 'ep2-intercessions',
        heading: 'Modlitwy wstawiennicze za Kościół i zmarłych',
        speaker: 'K',
        paragraphs: [
          'Pamiętaj, Boże, o Twoim Kościele na całej ziemi. Spraw, aby lud Twój wzrastał w miłości razem z naszym Papieżem, naszym Biskupem oraz całym duchowieństwem.',
          'Pamiętaj także o naszych zmarłych braciach i siostrach, którzy zasnęli z nadzieją zmartwychwstania, i o wszystkich, którzy w Twojej łasce odeszli z tego świata. Dopuść ich do oglądania Twojej światłości.',
          'Prosimy Cię, zmiłuj się nad nami wszystkimi i daj nam udział w życiu wiecznym z Najświętszą Bogurodzicą Dziewicą Maryją, ze świętym Józefem, Jej Oblubieńcem, ze świętymi Apostołami i wszystkimi Świętymi, którzy w ciągu wieków podobali się Tobie, abyśmy z nimi wychwalali Ciebie przez Twojego Syna, Jezusa Chrystusa.',
        ],
      },
    ],
  },
  {
    id: 'EP_3',
    title: 'III Modlitwa Eucharystyczna',
    shortLabel: 'III Modlitwa',
    subtitle: 'Odpowiednia na niedziele, uroczystości i wspomnienia Świętych',
    rubric: 'Łączy dowolną prefację z uroczystą modlitwą za Kościół pielgrzymujący.',
    sections: [
      {
        id: 'ep3-praise',
        heading: 'Uwielbienie i Epikleza przed Przeistoczeniem',
        speaker: 'K',
        paragraphs: [
          'Zaprawdę, święty jesteś, Boże, i słusznie Cię sławi wszelkie stworzenie, bo przez Jezusa Chrystusa, Twojego Syna, naszego Pana, mocą Ducha Świętego ożywiasz i uświęcasz wszystko oraz nieustannie gromadzisz lud swój, aby na całej ziemi składał Tobie czystą ofiarę od wschodu słońca aż do jego zachodu.',
          'Dlatego pokornie błagamy Cię, Boże, uświęć mocą Twojego Ducha te dary, które przynieśliśmy Tobie, aby się stały Ciałem i Krwią Twojego Syna, naszego Pana Jezusa Chrystusa, który nam nakazał spełniać to misterium.',
        ],
      },
      {
        id: 'ep3-institution',
        heading: 'Opis ustanowienia i Przeistoczenie',
        speaker: 'K',
        isConsecration: true,
        insertAcclamationHere: true,
        paragraphs: [
          'On bowiem tej nocy, której został wydany, wziął chleb i dzięki Tobie składając, błogosławił, łamał i rozdawał swoim uczniom, mówiąc: „Bierzcie i jedzcie z tego wszyscy: to jest bowiem Ciało moje, które za was będzie wydane”.',
          'Podobnie po wieczerzy wziął kielich i dzięki Tobie składając, błogosławił i podał swoim uczniom, mówiąc: „Bierzcie i pijcie z niego wszyscy: to jest bowiem kielich Krwi mojej nowego i wiecznego przymierza, która za was i za wielu będzie wylana na odpuszczenie grzechów. To czyńcie na moją pamiątkę”.',
        ],
      },
      {
        id: 'ep3-anamnesis',
        heading: 'Anamneza i Ofiara pojednania',
        speaker: 'K',
        paragraphs: [
          'Wspominając, Boże, zbawczą mękę Twojego Syna, jak również cudowne Jego zmartwychwstanie i wniebowstąpienie, oraz czekając na powtórne Jego przyjście, składamy Tobie wśród dziękczynnych modłów tę żywą i świętą Ofiarę.',
          'Wejrzyj, prosimy, na dar Twojego Kościoła i przyjmij Ofiarę, przez którą nas pojednałeś ze sobą. Spraw, abyśmy posileni Ciałem i Krwią Twojego Syna i napełnieni Duchem Świętym, stali się jednym ciałem i jedną duszą w Chrystusie.',
        ],
      },
      {
        id: 'ep3-intercessions',
        heading: 'Wstawiennictwo Świętych i modlitwa za cały Kościół',
        speaker: 'K',
        paragraphs: [
          'Niech On nas uczyni wiecznym darem dla Ciebie, abyśmy otrzymali dziedzictwo z Twoimi wybranymi, przede wszystkim z Najświętszą Dziewicą, Bogurodzicą Maryją, ze świętym Józefem, Jej Oblubieńcem, ze świętymi Apostołami i Męczennikami, ze Świętym Patronem dnia dzisiejszego i wszystkimi Świętymi, którzy nieustannie orędują za nami u Ciebie.',
          'Prosimy Cię, Boże, aby ta Ofiara naszego pojednania z Tobą sprowadziła na cały świat pokój i zbawienie. Utwierdź w wierze i miłości Twój Kościół pielgrzymujący na ziemi, z Twoim sługą naszym Papieżem, naszym Biskupem, wszystkimi biskupami świata, całym duchowieństwem i całym ludem, który uczyniłeś swoją własnością.',
          'Wysłuchaj łaskawie modlitwy tej wspólnoty, którą zgromadziłeś przed sobą. W Twoim miłosierdziu, dobry Ojcze, zjednocz ze sobą wszystkie swoje dzieci rozproszone po całym świecie. Przyjmij do swego królestwa naszych zmarłych braci i siostry oraz wszystkich, którzy w Twojej łasce odeszli z tego świata. Ufamy, że razem z nimi będziemy się na wieki radować Twoją chwałą przez naszego Pana Jezusa Chrystusa, przez którego obdarzasz świat wszelkimi dobrami.',
        ],
      },
    ],
  },
  {
    id: 'EP_1',
    title: 'I Modlitwa Eucharystyczna (Kanon Rzymski)',
    shortLabel: 'I (Kanon Rzymski)',
    subtitle: 'Najstarsza modlitwa eucharystyczna Kościoła Rzymskiego',
    rubric: 'Używana szczególnie w Uroczystości, Wielki Czwartek, Zesłanie Ducha Świętego i święta Apostołów.',
    sections: [
      {
        id: 'ep1-te-igitur',
        heading: 'Te igitur — Modlitwa za Kościół',
        speaker: 'K',
        paragraphs: [
          'Ojcze nieskończenie dobry, pokornie Cię błagamy i prosimy przez Jezusa Chrystusa, Twojego Syna, naszego Pana, abyś przyjął i pobłogosławił te dary, te ofiary święte i nieskalane.',
          'Składamy je Tobie przede wszystkim za Twój święty Kościół powszechny: obdarz go pokojem i jednością, strzeż go i rządź nim na całej ziemi razem z Twoim sługą naszym Papieżem, naszym Biskupem i wszystkimi wyznawcami prawdziwej, katolickiej i apostolskiej wiary.',
        ],
      },
      {
        id: 'ep1-memento-communicantes',
        heading: 'Pamięć o żyjących i Wspólnota ze Świętymi',
        speaker: 'K',
        paragraphs: [
          'Pamiętaj, Panie, o Twoich sługach i służebnicach i o wszystkich tu zgromadzonych, których wiara i oddanie są Ci znane. Za nich składamy Tobie i oni sami składają tę Ofiarę uwielbienia za siebie i za swoich bliskich, o odkupienie dusz swoich, o nadzieję zbawienia i zachowanie w zdrowiu.',
          'Zjednoczeni z całym Kościołem, ze czcią wspominamy najpierw pełną chwały zawsze Dziewicę Maryję, Matkę Boga i Pana naszego Jezusa Chrystusa, oraz świętego Józefa, Oblubieńca Najświętszej Dziewicy, a także Twoich świętych Apostołów i Męczenników: Piotra i Pawła, Andrzeja, Jakuba, Jana, Tomasza, Jakuba, Filipa, Bartłomieja, Mateusza, Szymona i Tadeusza; Linusa, Kleta, Klemensa, Sykstusa, Korneliusza, Cypriana, Wawrzyńca, Chryzogona, Jana i Pawła, Kosmę i Damiana oraz wszystkich Twoich Świętych.',
        ],
      },
      {
        id: 'ep1-institution',
        heading: 'Hanc igitur i Ustanowienie Eucharystii (Qui pridie)',
        speaker: 'K',
        isConsecration: true,
        insertAcclamationHere: true,
        paragraphs: [
          'Boże, przyjmij łaskawie tę Ofiarę od nas, sług Twoich, i całego ludu Twego. Napełnij nasze życie swoim pokojem, zachowaj nas od wiecznego potępienia i dołącz do grona swoich wybranych.',
          'Prosimy Cię, Boże, uświęć tę Ofiarę pełnią swego błogosławieństwa, aby się stała dla nas Ciałem i Krwią Twojego umiłowanego Syna, naszego Pana Jezusa Chrystusa.',
          'On to w dzień przed męką wziął chleb w swoje święte i czcigodne ręce, podniósł oczy ku niebu, do Ciebie, Boga, swojego Ojca wszechmogącego, i dzięki Tobie składając, błogosławił, łamał i rozdawał swoim uczniom, mówiąc: „Bierzcie i jedzcie z tego wszyscy: to jest bowiem Ciało moje, które za was będzie wydane”.',
          'Podobnie po wieczerzy wziął ten przesławny kielich w swoje święte i czcigodne ręce, ponownie dzięki Tobie składając, błogosławił i podał swoim uczniom, mówiąc: „Bierzcie i pijcie z niego wszyscy: to jest bowiem kielich Krwi mojej nowego i wiecznego przymierza, która za was i za wielu będzie wylana na odpuszczenie grzechów. To czyńcie na moją pamiątkę”.',
        ],
      },
      {
        id: 'ep1-unde-et-memores',
        heading: 'Unde et memores — Anamneza, pamięć o zmarłych i Per quem',
        speaker: 'K',
        paragraphs: [
          'Przeto i my, Twoje sługi, oraz Twój lud święty, wspominając błogosławioną mękę, zmartwychwstanie i chwalebne wniebowstąpienie Twojego Syna, Chrystusa, naszego Pana, składamy Twojemu majestatowi z otrzymanych od Ciebie darów Ofiarę czystą, świętą i nieskalaną: święty Chleb życia wiecznego i Kielich wiecznego zbawienia.',
          'Racz wejrzeć na nie z miłością i łaskawością, jak raczyłeś przyjąć dary sprawiedliwego Abla, ofiarę patriarchy Abrahama oraz świętą ofiarę najwyższego kapłana Melchizedeka. Pokornie Cię błagamy, wszechmogący Boże, aby Twój święty Anioł zaniósł tę Ofiarę na Twój ołtarz w niebie.',
          'Pamiętaj również, Panie, o Twoich sługach i służebnicach, którzy przed nami odeszli ze znakiem wiary i śpią w pokoju. Również nam, grzesznym sługom Twoim, pokładającym ufność w Twoim wielkim miłosierdziu, daj cząstkę i wspólnotę ze świętymi Apostołami i Męczennikami oraz ze wszystkimi Świętymi, przez Chrystusa, naszego Pana.',
          'Przez Niego, Panie, wszystkie te dobra nieustannie stwarzasz, uświęcasz, ożywiasz, błogosławisz i nam ich udzielasz.',
        ],
      },
    ],
  },
  {
    id: 'EP_4',
    title: 'IV Modlitwa Eucharystyczna',
    shortLabel: 'IV Modlitwa',
    subtitle: 'Wielka synteza historii zbawienia (z własną prefacją)',
    rubric: 'Używana szczególnie w niedziele Okresu Zwykłego (posiada własną, niezmienną strukturę uwielbienia).',
    sections: [
      {
        id: 'ep4-salvation-history',
        heading: 'Wielbienie Boga Stwórcy i Zbawiciela',
        speaker: 'K',
        paragraphs: [
          'Wysławiamy Cię, Ojcze święty, bo jesteś wielki i wszystkie Twoje dzieła świadczą o Twojej mądrości i miłości. Ukształtowałeś człowieka na swój obraz i powierzyłeś mu troskę o cały świat, aby Tobie samemu, Stwórcy, służąc, panował nad wszelkim stworzeniem. A gdy człowiek przez nieposłuszeństwo utracił Twoją przyjaźń, nie zostawiłeś go na pastwę śmierci, lecz pośpieszyłeś z pomocą wszystkim ludziom, aby Cię szukali i odnaleźli.',
          'Tak bardzo bowiem umiłowałeś świat, Ojcze święty, że gdy nadeszła pełnia czasów, zesłałeś nam Jednorodzonego Syna swego jako Zbawiciela. On, za sprawą Ducha Świętego stawszy się człowiekiem z Maryi Dziewicy, był we wszystkim podobny do nas oprócz grzechu. Ubogim głosił radosną nowinę o zbawieniu, więźniom wolność, a smutnym wesele.',
        ],
      },
      {
        id: 'ep4-institution',
        heading: 'Epikleza i Przeistoczenie',
        speaker: 'K',
        isConsecration: true,
        insertAcclamationHere: true,
        paragraphs: [
          'Prosimy Cię więc, Panie, niech ten sam Duch Święty uświęci te dary, aby stały się Ciałem i Krwią naszego Pana Jezusa Chrystusa dla sprawowania tego wielkiego misterium, które On nam zostawił jako wieczne przymierze.',
          'Kiedy bowiem nadeszła godzina, aby został uwielbiony przez Ciebie, Ojcze święty, umiłowawszy swoich na świecie, do końca ich umiłował. Podczas wieczerzy wziął chleb, błogosławił, łamał i rozdawał swoim uczniom, mówiąc: „Bierzcie i jedzcie z tego wszyscy: to jest bowiem Ciało moje, które za was będzie wydane”.',
          'Podobnie wziął kielich napełniony winem, dzięki składał i podał swoim uczniom, mówiąc: „Bierzcie i pijcie z niego wszyscy: to jest bowiem kielich Krwi mojej nowego i wiecznego przymierza, która za was i za wielu będzie wylana na odpuszczenie grzechów. To czyńcie na moją pamiątkę”.',
        ],
      },
      {
        id: 'ep4-intercessions',
        heading: 'Anamneza i powszechne wstawiennictwo',
        speaker: 'K',
        paragraphs: [
          'Oto wspominamy, Panie, tajemnicę naszego odkupienia, głosimy śmierć Chrystusa i zstąpienie do krainy umarłych, wyznajemy Jego zmartwychwstanie i wniebowstąpienie po Twojej prawicy, a oczekując Jego przyjścia w chwale, ofiarujemy Tobie Jego Ciało i Krew jako Ofiarę miłą Tobie i zbawienną dla całego świata.',
          'Pamiętaj, Panie, o wszystkich, za których składamy tę Ofiarę: przede wszystkim o Twoim słudze naszym Papieżu, naszym Biskupem, całym stanie biskupim, wszystkich prezbiterach i diakonach oraz o całym Twoim ludzie i o wszystkich ludziach szukających Cię szczerym sercem. Pamiętaj także o tych, którzy odeszli w pokoju Chrystusa, i o wszystkich zmarłych, których wiarę Ty sam najlepiej znasz.',
          'Nam wszystkim, swoim dzieciom, daj wejść z Najświętszą Dziewicą Maryją, Bożą Rodzicielką, ze świętym Józefem, z Apostołami i wszystkimi Świętymi do dziedzictwa Twojego Królestwa, gdzie z całym stworzeniem wyzwolonym z grzechu i śmierci będziemy Cię chwalić przez naszego Pana Jezusa Chrystusa.',
        ],
      },
    ],
  },
  {
    id: 'EP_RECONCILIATION',
    title: 'Modlitwa Eucharystyczna o Tajemnicy Pojednania (I)',
    shortLabel: 'O Pojednaniu',
    subtitle: 'Szczególnie odpowiednia w Wielkim Poście oraz Mszach o pokój i pojednanie',
    rubric: 'Skupia uwagę na miłosierdziu Boga i pojednaniu ludzkości przez Chrystusa.',
    sections: [
      {
        id: 'epr-intro',
        heading: 'Dziękczynienie i Epikleza',
        speaker: 'K',
        paragraphs: [
          'Wzywamy Cię przeto, Ojcze wszechmogący, przez Jezusa Chrystusa, Syna Twojego, który przychodzi w imię Twoje. On jest słowem zbawienia, dłonią wyciągniętą ku grzesznikom, drogą przynoszącą nam Twój pokój.',
          'Gdy odwróciliśmy się od Ciebie przez grzech, przyprowadziłeś nas z powrotem przez Twojego Syna, którego wydałeś na śmierć, abyśmy nawróceni do Ciebie miłowali się wzajemnie. Przez Niego prosimy Cię, ześlij Ducha Świętego na te dary, aby stały się Ciałem i Krwią Jezusa Chrystusa.',
        ],
      },
      {
        id: 'epr-institution',
        heading: 'Ustanowienie Eucharystii',
        speaker: 'K',
        isConsecration: true,
        insertAcclamationHere: true,
        paragraphs: [
          'On to przed wydaniem siebie na śmierć dla naszego wyzwolenia, podczas wieczerzy wziął chleb, dzięki Tobie składając, błogosławił, łamał i rozdawał uczniom, mówiąc: „Bierzcie i jedzcie z tego wszyscy: to jest bowiem Ciało moje, które za was będzie wydane”.',
          'Tej samej nocy wziął kielich w swoje ręce, wychwalał Twoje miłosierdzie i podał uczniom, mówiąc: „Bierzcie i pijcie z niego wszyscy: to jest bowiem kielich Krwi mojej nowego i wiecznego przymierza, która za was i za wielu będzie wylana na odpuszczenie grzechów. To czyńcie na moją pamiątkę”.',
        ],
      },
      {
        id: 'epr-anamnesis',
        heading: 'Anamneza i modlitwa o jedność',
        speaker: 'K',
        paragraphs: [
          'Wspominając śmierć i zmartwychwstanie Twojego Syna, który zostawił nam rękojmię swej miłości, składamy Tobie dar, jaki od Ciebie otrzymaliśmy: Ofiarę doskonałego pojednania.',
          'Ojcze święty, spójrz z miłością na tych, których jednoczysz ze sobą przez tę jedną Ofiarę Twojego Syna, i spraw mocą Ducha Świętego, abyśmy tworząc jedno ciało, stawali się w Chrystusie świadkami pokoju, przebaczenia i miłości na ziemi.',
        ],
      },
      {
        id: 'epr-intercessions',
        heading: 'Modlitwy wstawiennicze za Kościół i zmarłych',
        speaker: 'K',
        paragraphs: [
          'Umacniaj nas w jedności myśli i serca z naszym Papieżem i naszym Biskupem. Pomóż nam wspólnie przygotowywać nadejście Twojego Królestwa, aż staniemy przed Tobą pośród Świętych w Twoim domu niebieskim, z Najświętszą Dziewicą Maryją, Matką Bożą, z Apostołami i wszystkimi Świętymi.',
          'Wspomnij również w swoim miłosierdziu na naszych braci i siostry, którzy odeszli z tego świata w pokoju Chrystusa, oraz na wszystkich zmarłych, aby radowali się chwałą wieczną w nowym świecie Twojego Królestwa, gdzie z całego stworzenia, wolnego już od grzechu i śmierci, wzniesie się ku Tobie pieśń uwielbienia przez Chrystusa, Pana naszego.',
        ],
      },
    ],
  },
];

export const ACCLAMATION_FORMS: SelectableFormOption[] = [
  {
    id: 'acclamation-1',
    label: 'Forma I — Głosimy śmierć Twoją',
    shortLabel: 'I. Głosimy śmierć',
    lines: [
      { speaker: 'K', text: 'Oto wielka tajemnica wiary.' },
      {
        speaker: 'W',
        text: 'Głosimy śmierć Twoją, Panie Jezu, wyznajemy Twoje zmartwychwstanie i oczekujemy Twego przyjścia w chwale.',
      },
    ],
  },
  {
    id: 'acclamation-2',
    label: 'Forma II — Ile razy ten chleb spożywamy',
    shortLabel: 'II. Ile razy',
    lines: [
      { speaker: 'K', text: 'Oto wielka tajemnica wiary.' },
      {
        speaker: 'W',
        text: 'Ile razy ten chleb spożywamy i pijemy z tego kielicha, głosimy śmierć Twoją, Panie, aż przyjdziesz w chwale.',
      },
    ],
  },
  {
    id: 'acclamation-3',
    label: 'Forma III — Panie, Ty nas wybawiłeś',
    shortLabel: 'III. Ty nas wybawiłeś',
    lines: [
      { speaker: 'K', text: 'Wielka jest tajemnica naszej wiary.' },
      {
        speaker: 'W',
        text: 'Panie, Ty nas wybawiłeś przez swój krzyż i zmartwychwstanie; Ty jesteś Zbawicielem świata.',
      },
    ],
  },
  {
    id: 'acclamation-4',
    label: 'Forma IV — Wielka jest tajemnica wiary (z odpowiedzią)',
    shortLabel: 'IV. Zbawicielu świata',
    lines: [
      { speaker: 'K', text: 'Uwielbiajmy tajemnicę wiary.' },
      {
        speaker: 'W',
        text: 'Zbawicielu świata, który przez krzyż i zmartwychwstanie swoje odkupiłeś nas, zbaw nas, prosimy.',
      },
    ],
  },
];

export const LORDS_PRAYER_INTROS: SelectableFormOption[] = [
  {
    id: 'lp-1',
    label: 'Forma I — Zwykła (Pouczeni przez Zbawiciela)',
    shortLabel: 'Forma I (Zwykła)',
    lines: [
      {
        speaker: 'K',
        text: 'Pouczeni przez Zbawiciela i posłuszni Jego słowom, ośmielamy się mówić:',
      },
    ],
  },
  {
    id: 'lp-2',
    label: 'Forma II — Dzieci Boże',
    shortLabel: 'Forma II (Dzieci Boże)',
    lines: [
      {
        speaker: 'K',
        text: 'Nazywamy się dziećmi Bożymi i nimi jesteśmy, dlatego ośmielamy się wołać:',
      },
    ],
  },
  {
    id: 'lp-3',
    label: 'Forma III — Prośba o przebaczenie',
    shortLabel: 'Forma III (Przebaczenie)',
    lines: [
      {
        speaker: 'K',
        text: 'Prośmy Boga o przebaczenie naszych win, abyśmy potrafili przebaczać naszym winowajcom:',
      },
    ],
  },
  {
    id: 'lp-4',
    label: 'Forma IV — Zaufanie Ojcu',
    shortLabel: 'Forma IV (Ufność)',
    lines: [
      {
        speaker: 'K',
        text: 'Przed przystąpieniem do Stołu Pańskiego módlmy się wspólnie, tak jak nas nauczył Pan Jezus:',
      },
    ],
  },
];

export const PRIEST_COMMUNION_PRAYERS: SelectableFormOption[] = [
  {
    id: 'pcp-1',
    label: 'Modlitwa I — Panie Jezu Chryste, Synu Boga żywego',
    shortLabel: 'Modlitwa I (Synu Boga)',
    rubric: 'Kapłan odmawia po cichu jedną z dwóch modlitw przed przyjęciem Komunii:',
    lines: [
      {
        speaker: 'K',
        text: 'Panie Jezu Chryste, Synu Boga żywego, który z woli Ojca i za sprawą Ducha Świętego przez swoją śmierć dałeś światu życie, wybaw mnie przez najświętsze Ciało i Krew Twoją od wszelkich grzechów i wszelkiego zła, spraw, abym zawsze strzegł Twoich przykazań i nigdy nie pozwolił na rozłączenie się z Tobą.',
      },
    ],
  },
  {
    id: 'pcp-2',
    label: 'Modlitwa II — Niech przyjęcie Ciała i Krwi Twojej',
    shortLabel: 'Modlitwa II (Ochrona i lek)',
    rubric: 'Druga modlitwa prywatna kapłana przed przyjęciem Komunii:',
    lines: [
      {
        speaker: 'K',
        text: 'Panie Jezu Chryste, niech przyjęcie Ciała i Krwi Twojej, które ja niegodny ośmielam się spożywać, nie obróci się na sąd i potępienie moje, lecz dzięki Twemu miłosierdziu niech mi posłuży do obrony duszy i ciała oraz jako zbawienny lek.',
      },
    ],
  },
];

export const BLESSING_FORMS: SelectableFormOption[] = [
  {
    id: 'blessing-simple',
    label: 'Zwykłe błogosławieństwo',
    shortLabel: 'Zwykłe',
    lines: [
      { speaker: 'K', text: 'Pan z wami.' },
      { speaker: 'W', text: 'I z duchem twoim.' },
      {
        speaker: 'K',
        text: 'Niech was błogosławi Bóg wszechmogący: Ojciec i Syn, † i Duch Święty.',
      },
      { speaker: 'W', text: 'Amen.' },
    ],
  },
  {
    id: 'blessing-solemn',
    label: 'Uroczyste błogosławieństwo (z potrójnym „Amen”)',
    shortLabel: 'Uroczyste',
    rubric: 'W niedziele i uroczystości kapłan może użyć uroczystego błogosławieństwa z odpowiedniego okresu liturgicznego:',
    lines: [
      { speaker: 'K', text: 'Pan z wami.' },
      { speaker: 'W', text: 'I z duchem twoim.' },
      { speaker: 'D', text: 'Pochylcie głowy na błogosławieństwo.' },
      {
        speaker: 'K',
        text: 'Niech Bóg, źródło wszelkiej łaski i pociechy, umacnia waszą wiarę, podnosi nadzieję i pomnaża w was miłość każdego dnia.',
      },
      { speaker: 'W', text: 'Amen.' },
      {
        speaker: 'K',
        text: 'Niech Jego pokój, przewyższający wszelki umysł, strzeże waszych serc i myśli w Chrystusie Jezusie.',
      },
      { speaker: 'W', text: 'Amen.' },
      {
        speaker: 'K',
        text: 'Niech wam błogosławi Bóg wszechmogący: Ojciec i Syn, † i Duch Święty.',
      },
      { speaker: 'W', text: 'Amen.' },
    ],
  },
  {
    id: 'blessing-advent',
    label: 'Uroczyste błogosławieństwo na Adwent',
    shortLabel: 'Adwentowe',
    rubric: 'Używa się w niedziele i uroczystości okresu Adwentu:',
    lines: [
      { speaker: 'K', text: 'Pan z wami.' },
      { speaker: 'W', text: 'I z duchem twoim.' },
      { speaker: 'D', text: 'Pochylcie głowy na błogosławieństwo.' },
      {
        speaker: 'K',
        text: 'Wszechmogący i miłosierny Bóg sprawił, że wierzycie w pierwsze przyjście Jego Jednorodzonego Syna i oczekujecie Jego powtórnego przyjścia; niech On oświeci was blaskiem swojej łaski i obficie wam błogosławi.',
      },
      { speaker: 'W', text: 'Amen.' },
      {
        speaker: 'K',
        text: 'Niech Bóg utwierdzi waszą wiarę, umocni w was nadzieję i pozwoli wam owocnie pełnić dzieła miłości w tym doczesnym życiu.',
      },
      { speaker: 'W', text: 'Amen.' },
      {
        speaker: 'K',
        text: 'Abyście z radością oczekiwali przyjścia Odkupiciela i gdy przyjdzie On w chwale, otrzymali nagrodę życia wiecznego.',
      },
      { speaker: 'W', text: 'Amen.' },
      {
        speaker: 'K',
        text: 'Niech was błogosławi Bóg wszechmogący: Ojciec i Syn, † i Duch Święty.',
      },
      { speaker: 'W', text: 'Amen.' },
    ],
  },
  {
    id: 'blessing-lent',
    label: 'Uroczyste błogosławieństwo na Wielki Post',
    shortLabel: 'Wielkopostne',
    rubric: 'Używa się w niedziele Wielkiego Postu:',
    lines: [
      { speaker: 'K', text: 'Pan z wami.' },
      { speaker: 'W', text: 'I z duchem twoim.' },
      { speaker: 'D', text: 'Pochylcie głowy na błogosławieństwo.' },
      {
        speaker: 'K',
        text: 'Niech Bóg, Ojciec miłosierdzia, obdarzy was duchem szczerej pokuty i pozwoli owocnie przeżyć ten święty czas nawrócenia.',
      },
      { speaker: 'W', text: 'Amen.' },
      {
        speaker: 'K',
        text: 'Niech uwolni wasze serca od przywiązania do grzechu i nauczy was szczerej miłości wobec bliźnich.',
      },
      { speaker: 'W', text: 'Amen.' },
      {
        speaker: 'K',
        text: 'Abyście oczyszczeni łaską Chrystusa mogli z czystym sercem świętować tajemnicę Jego zmartwychwstania.',
      },
      { speaker: 'W', text: 'Amen.' },
      {
        speaker: 'K',
        text: 'Niech was błogosławi Bóg wszechmogący: Ojciec i Syn, † i Duch Święty.',
      },
      { speaker: 'W', text: 'Amen.' },
    ],
  },
  {
    id: 'blessing-easter',
    label: 'Uroczyste błogosławieństwo wielkanocne',
    shortLabel: 'Wielkanocne',
    rubric: 'Używa się w Wigilię Paschalną oraz w niedziele Okresu Wielkanocnego:',
    lines: [
      { speaker: 'K', text: 'Pan z wami.' },
      { speaker: 'W', text: 'I z duchem twoim.' },
      { speaker: 'D', text: 'Pochylcie głowy na błogosławieństwo.' },
      {
        speaker: 'K',
        text: 'Niech Bóg, który przez zmartwychwstanie swego Syna raczył was odkupić i przybrać za swoje dzieci, obdarzy was radością swego błogosławieństwa.',
      },
      { speaker: 'W', text: 'Amen.' },
      {
        speaker: 'K',
        text: 'Niech Ten, który przez swoją śmierć i zmartwychwstanie darował wam prawdziwą wolność, udzieli wam uczestnictwa w dziedzictwie wiecznym.',
      },
      { speaker: 'W', text: 'Amen.' },
      {
        speaker: 'K',
        text: 'Abyście razem z Chrystusem zmartwychwstali przez chrzest i wiarę, a żyjąc uczciwie i pobożnie, mogli dojść do niebieskiej ojczyzny.',
      },
      { speaker: 'W', text: 'Amen.' },
      {
        speaker: 'K',
        text: 'Niech was błogosławi Bóg wszechmogący: Ojciec i Syn, † i Duch Święty.',
      },
      { speaker: 'W', text: 'Amen.' },
    ],
  },
  {
    id: 'blessing-over-people',
    label: 'Modlitwa nad ludem (szczególnie w Wielkim Poście)',
    shortLabel: 'Modlitwa nad ludem',
    lines: [
      { speaker: 'K', text: 'Pan z wami.' },
      { speaker: 'W', text: 'I z duchem twoim.' },
      { speaker: 'D', text: 'Pochylcie głowy na błogosławieństwo.' },
      {
        speaker: 'K',
        text: 'Panie, nasz Boże, wejrzyj łaskawie na swój lud, który ufa w Twoje miłosierdzie, wspieraj go swoją łaską i prowadź drogą zbawienia. Przez Chrystusa, Pana naszego.',
      },
      { speaker: 'W', text: 'Amen.' },
      {
        speaker: 'K',
        text: 'I błogosławieństwo Boga wszechmogącego: Ojca i Syna, † i Ducha Świętego, niech zstąpi na was i pozostanie z wami na zawsze.',
      },
      { speaker: 'W', text: 'Amen.' },
    ],
  },
];

export const DISMISSAL_FORMS: SelectableFormOption[] = [
  {
    id: 'dismissal-1',
    label: 'Forma I — Idźcie w pokoju Chrystusa',
    shortLabel: 'I. Idźcie w pokoju',
    lines: [
      { speaker: 'D', text: 'Idźcie w pokoju Chrystusa.' },
      { speaker: 'W', text: 'Bogu niech będą dzięki.' },
    ],
  },
  {
    id: 'dismissal-2',
    label: 'Forma II — Idźcie i głoście Ewangelię Pana',
    shortLabel: 'II. Głoście Ewangelię',
    lines: [
      { speaker: 'D', text: 'Idźcie i głoście Ewangelię Pana.' },
      { speaker: 'W', text: 'Bogu niech będą dzięki.' },
    ],
  },
  {
    id: 'dismissal-3',
    label: 'Forma III — Idźcie w pokoju, wielbiąc Pana swoim życiem',
    shortLabel: 'III. Wielbiąc Pana',
    lines: [
      { speaker: 'D', text: 'Idźcie w pokoju, wielbiąc Pana swoim życiem.' },
      { speaker: 'W', text: 'Bogu niech będą dzięki.' },
    ],
  },
  {
    id: 'dismissal-easter',
    label: 'Forma wielkanocna — Idźcie w pokoju Chrystusa, alleluja, alleluja',
    shortLabel: 'IV. Wielkanocne Alleluja',
    rubric: 'Używa się od Wigilii Paschalnej przez całą Oktawę Wielkanocy oraz w Zesłanie Ducha Świętego.',
    lines: [
      { speaker: 'D', text: 'Idźcie w pokoju Chrystusa, alleluja, alleluja.' },
      { speaker: 'W', text: 'Bogu niech będą dzięki, alleluja, alleluja.' },
    ],
  },
];
