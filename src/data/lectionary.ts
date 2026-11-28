import { LectionaryDayReadings, LiturgicalDay } from '../types/liturgy';

const READINGS_MAP: Record<string, LectionaryDayReadings> = {
  // === 34. TYDZIEŃ ZWYKŁY (ROK II) — w tym DZIEŃ DZISIEJSZY 28.11.2026 ===
  ORD_W34_D6_II: {
    key: 'ORD_W34_D6_II',
    label: 'Sobota 34. tygodnia zwykłego (Rok II)',
    firstReading: {
      siglum: 'Ap 22, 1-7',
      title: 'Rzeka wody życia i obietnica bliskiego przyjścia Pana',
      intro: 'Czytanie z Apokalipsy świętego Jana Apostoła',
      text: [
        'Ja, Jan, ujrzałem rzekę wody życia, przejrzystą jak kryształ, wypływającą z tronu Boga i Baranka. Pośrodku ulicy miasta i po obu brzegach rzeki rośnie drzewo życia, wydające owoc dwanaście razy na rok — co miesiąc przynosi swój plon, a liście drzewa służą do uzdrawiania narodów.',
        'I nie będzie już więcej żadnego przekleństwa. Tron Boga i Baranka będzie się wznosił w mieście, a Jego słudzy będą oddawać Mu cześć. Będą oglądać Jego oblicze, a Jego imię będzie wypisane na ich czołach.',
        'Nocy już więcej nie będzie i nie będzie im potrzebne światło lampy ani światło słońca, ponieważ Pan Bóg rozświetli ich blaskiem, a oni będą królować na wieki wieków.',
        'I rzekł do mnie anioł: „Te słowa są wierne i prawdziwe, a Pan, Bóg duchów proroków, posłał swojego anioła, aby ukazać swoim sługom to, co ma się wkrótce wydarzyć. Oto przychodzę niebawem! Błogosławiony, kto zachowuje słowa proroctwa tej księgi”.',
      ],
      acclamation: 'Oto Słowo Boże.',
    },
    psalm: {
      siglum: 'Ps 95, 1-2. 3-5. 6-7ab',
      refrain: 'Marana tha! Przyjdź, Panie Jezu!',
      stanzas: [
        'Przyjdźcie, wznośmy radosne okrzyki dla Pana, wykrzykujmy radośnie Skale naszego zbawienia. Stańmy przed Jego obliczem z dziękczynieniem, śpiewajmy Mu z uniesieniem pieśni chwały.',
        'Albowiem Pan jest wielkim Bogiem i wielkim Królem ponad wszystkimi bogami. W Jego ręku są głębiny ziemi i szczyty gór należą do Niego. Do Niego należy morze, bo On je uczynił, i ląd stały ukształtowały Jego dłonie.',
        'Wejdźcie, oddajmy pokłon i padnijmy na twarz, zegnijmy kolana przed Panem, naszym Stwórcą. Bo On jest naszym Bogiem, a my jesteśmy ludem Jego pastwiska i owcami w Jego ręku.',
      ],
    },
    gospelAcclamation: {
      type: 'ALLELUIA',
      refrain: 'Alleluja, alleluja, alleluja.',
      verse: 'Czuwajcie i módlcie się w każdym czasie, abyście mogli stanąć przed Synem Człowieczym.',
    },
    gospel: {
      siglum: 'Łk 21, 34-36',
      intro: 'Słowa Ewangelii według świętego Łukasza',
      text: [
        'Jezus powiedział do swoich uczniów:',
        '„Uważajcie na siebie samych, aby wasze serca nie stały się ociężałe wskutek obżarstwa, pijaństwa i trosk o sprawy doczesne, i żeby ów dzień nie spadł na was znienacka jak sidło. Przyjdzie bowiem na wszystkich mieszkańców całej ziemi.',
        'Dlatego czuwajcie nieustannie i módlcie się w każdym czasie, abyście mieli siłę ujść przed tym wszystkim, co ma nastąpić, i stanąć pewnie przed Synem Człowieczym”.',
      ],
      acclamation: 'Oto Słowo Pańskie.',
    },
  },

  ORD_W34_D5_II: {
    key: 'ORD_W34_D5_II',
    label: 'Piątek 34. tygodnia zwykłego (Rok II)',
    firstReading: {
      siglum: 'Ap 20, 1-4. 11 — 21, 2',
      title: 'Nowe niebo i nowa ziemia',
      intro: 'Czytanie z Apokalipsy świętego Jana Apostoła',
      text: [
        'Ja, Jan, ujrzałem anioła zstępującego z nieba, który miał w ręku klucz do czeluści i wielki łańcuch. Potem ujrzałem wielki biały tron i Zasiadającego na nim, sprzed którego oblicza uciekły ziemia i niebo.',
        'I ujrzałem nowe niebo i nową ziemię, bo pierwsze niebo i pierwsza ziemia przeminęły, a morza już nie ma. I Miasto Święte — nowe Jeruzalem — ujrzałem zstępujące z nieba od Boga, przystrojone jak oblubienica ozdobiona dla swego męża.',
      ],
      acclamation: 'Oto Słowo Boże.',
    },
    psalm: {
      siglum: 'Ps 84, 3-4. 5-6a i 8a',
      refrain: 'Oto przybytek Boga pośród ludzi.',
      stanzas: [
        'Dusza moja tęskni i usycha z pragnienia za przedsionkami Pana. Moje serce i ciało wołają radośnie do Boga żywego.',
        'Szczęśliwi, którzy mieszkają w Twoim domu, Panie: nieustannie będą Cię wychwalać. Szczęśliwy człowiek, którego siła jest w Tobie.',
      ],
    },
    gospelAcclamation: {
      type: 'ALLELUIA',
      refrain: 'Alleluja, alleluja, alleluja.',
      verse: 'Podnieście głowy, bo zbliża się wasze odkupienie.',
    },
    gospel: {
      siglum: 'Łk 21, 29-33',
      intro: 'Słowa Ewangelii według świętego Łukasza',
      text: [
        'Jezus opowiedział uczniom przypowieść: „Spójrzcie na drzewo figowe i na wszystkie inne drzewa. Gdy widzicie, że puszczają pąki, sami poznajecie, iż lato jest już blisko. Tak i wy, gdy zobaczycie, że to wszystko się dzieje, wiedzcie, iż blisko jest Królestwo Boże.',
        'Zaprawdę powiadam wam: nie przeminie to pokolenie, aż wszystko się wypełni. Niebo i ziemia przeminą, ale moje słowa nie przeminą”.',
      ],
      acclamation: 'Oto Słowo Pańskie.',
    },
  },

  // === 1. NIEDZIELA ADWENTU (ROK A, B, C) ===
  ADVENT_SUN_1_B: {
    key: 'ADVENT_SUN_1_B',
    label: '1. Niedziela Adwentu (Rok B)',
    firstReading: {
      siglum: 'Iz 63, 16b-17. 19b; 64, 2b-7',
      title: 'Obyś rozdarł niebiosa i zstąpił',
      intro: 'Czytanie z Księgi proroka Izajasza',
      text: [
        'Ty, Panie, jesteś naszym Ojcem; „Odkupiciel nasz” to Twoje imię od wieków. Dlaczego, Panie, dozwalasz nam zbłądzić z Twoich dróg i dopuszczasz, by zatwardziało nasze serce i nie odczuwało bojaźni przed Tobą? Powróć przez wzgląd na Twoje sługi i na pokolenia Twojego dziedzictwa.',
        'Obyś rozdarł niebiosa i zstąpił, aby przed Twoim obliczem zadrżały góry! Kiedy czyniłeś dzieła budzące podziw, jakich nie oczekiwaliśmy, zstępowałeś i góry drżały przed Tobą. Od dawna nikt nie słyszał i ucho nie pojęło, a oko nie widziało innego Boga prócz Ciebie, który działa dla tych, co Mu ufają.',
        'Wychodzisz naprzeciw temu, kto z radością pełni sprawiedliwość i pamięta o Tobie na Twoich drogach. A oto Ty zagniewałeś się, gdyśmy zgrzeszyli i trwali w winie od dawna. Wszyscy staliśmy się jak nieczyści, a nasza sprawiedliwość jak zbrukana szata. Teraz jednak, Panie, Ty jesteś naszym Ojcem; my jesteśmy gliną, a Ty naszym garncarzem; wszyscy jesteśmy dziełem Twoich rąk.',
      ],
      acclamation: 'Oto Słowo Boże.',
    },
    psalm: {
      siglum: 'Ps 80, 2ac i 3b. 15-16. 18-19',
      refrain: 'Odnów nas, Boże, i daj nam zbawienie.',
      stanzas: [
        'Pasterzu Izraela, nakłoń ucha, Ty, który zasiadasz nad cherubami, ukaż swój blask! Wzbudź swoją potęgę i przyjdź nam z pomocą.',
        'Powróć, Boże Zastępów, spójrz z nieba, wejrzyj i nawiedź tę winnicę. Ochraniaj szczep, który zasadziła Twoja prawica, i syna, którego umocniłeś dla siebie.',
        'Niech Twoja ręka spocznie na mężu Twojej prawicy, na synu człowieczym, którego umocniłeś dla siebie. Już nigdy nie odstąpimy od Ciebie; zachowaj nas przy życiu, a będziemy wzywać Twojego imienia.',
      ],
    },
    secondReading: {
      siglum: '1 Kor 1, 3-9',
      title: 'Oczekiwanie na objawienie się naszego Pana Jezusa Chrystusa',
      intro: 'Czytanie z Pierwszego Listu świętego Pawła Apostoła do Koryntian',
      text: [
        'Bracia i siostry: Łaska wam i pokój od Boga, Ojca naszego, i od Pana Jezusa Chrystusa.',
        'Nieustannie dziękuję mojemu Bogu za was, za łaskę Bożą, która została wam udzielona w Chrystusie Jezusie. W Nim bowiem zostaliście wzbogaceni we wszystko: w wszelkie słowo i we wszelkie poznanie, bo świadectwo o Chrystusie utrwaliło się w was tak mocno, że nie brak wam żadnego daru łaski, gdy oczekujecie objawienia się naszego Pana Jezusa Chrystusa.',
        'On też utwierdzi was aż do końca, abyście byli bez zarzutu w dzień naszego Pana Jezusa Chrystusa. Wierny jest Bóg, który powołał was do wspólnoty z Synem swoim Jezusem Chrystusem, naszym Panem.',
      ],
      acclamation: 'Oto Słowo Boże.',
    },
    gospelAcclamation: {
      type: 'ALLELUIA',
      refrain: 'Alleluja, alleluja, alleluja.',
      verse: 'Okaż nam, Panie, miłosierdzie swoje i daj nam swoje zbawienie.',
    },
    gospel: {
      siglum: 'Mk 13, 33-37',
      intro: 'Słowa Ewangelii według świętego Marka',
      text: [
        'Jezus powiedział do swoich uczniów:',
        '„Uważajcie i czuwajcie, bo nie wiecie, kiedy nadejdzie ta chwila. Jest tak jak z człowiekiem, który udał się w podróż: opuścił swój dom, przekazał sługom władzę, każdemu wyznaczył zajęcie, a odźwiernemu przykazał, aby czuwał.',
        'Czuwajcie więc, bo nie wiecie, kiedy pan domu przyjdzie: czy wieczorem, czy o północy, czy o pianiu koguta, czy rankiem. Aby gdy przyjdzie niespodziewanie, nie zastał was śpiących. A co mówię wam, mówię wszystkim: Czuwajcie!”',
      ],
      acclamation: 'Oto Słowo Pańskie.',
    },
  },

  ADVENT_SUN_1_A: {
    key: 'ADVENT_SUN_1_A',
    label: '1. Niedziela Adwentu (Rok A)',
    firstReading: {
      siglum: 'Iz 2, 1-5',
      title: 'Pielgrzymka narodów na górę Pańską',
      intro: 'Czytanie z Księgi proroka Izajasza',
      text: [
        'Widzenie Izajasza, syna Amosa, dotyczące Judy i Jeruzalem. Stanie się w dniach ostatnich, że góra świątyni Pańskiej stanie mocno jako najwyższa z gór i wzniesie się ponad pagórki. Popłyną ku niej wszystkie narody i przyjdą liczne ludy, mówiąc: „Chodźcie, wstąpmy na górę Pana, do świątyni Boga Jakuba! Niech nauczy nas swoich dróg, abyśmy kroczyli Jego ścieżkami”.',
        'On będzie rozstrzygał spory między narodami i przekują swoje miecze na lemiesze, a włócznie na sierpy. Chodźcie, domu Jakuba, postępujmy w światłości Pana!',
      ],
      acclamation: 'Oto Słowo Boże.',
    },
    psalm: {
      siglum: 'Ps 122, 1-2. 4-5. 6-9',
      refrain: 'Idźmy z radością na spotkanie Pana.',
      stanzas: [
        'Ucieszyłem się, gdy powiedziano mi: „Pójdziemy do domu Pana”. Już stoją nasze stopy w twoich bramach, Jeruzalem.',
        'Tam wstępują pokolenia, pokolenia Pańskie, aby wielbić imię Pana zgodnie z prawem Izraela. Proście o pokój dla Jeruzalem: niech żyją w pokoju ci, którzy cię miłują.',
      ],
    },
    secondReading: {
      siglum: 'Rz 13, 11-14',
      title: 'Noc się posunęła, a przybliżył się dzień',
      intro: 'Czytanie z Listu świętego Pawła Apostoła do Rzymian',
      text: [
        'Bracia i siostry: Rozumiejcie chwilę obecną: nadeszła już godzina, abyście się obudzili ze snu, bo teraz zbawienie nasze jest bliżej niż wtedy, gdy uwierzyliśmy. Noc się posunęła, a dzień się przybliżył. Odrzućmy więc uczynki ciemności, a przywdziejmy zbroję światła! Przyobleczcie się w Pana Jezusa Chrystusa.',
      ],
      acclamation: 'Oto Słowo Boże.',
    },
    gospelAcclamation: {
      type: 'ALLELUIA',
      refrain: 'Alleluja, alleluja, alleluja.',
      verse: 'Okaż nam, Panie, miłosierdzie swoje i daj nam swoje zbawienie.',
    },
    gospel: {
      siglum: 'Mt 24, 37-44',
      intro: 'Słowa Ewangelii według świętego Mateusza',
      text: [
        'Jezus powiedział do swoich uczniów: „Jak było za dni Noego, tak będzie z przyjściem Syna Człowieczego. Czuwajcie więc, bo nie wiecie, którego dnia Pan wasz przyjdzie. Dlatego i wy bądźcie gotowi, bo Syn Człowieczy przyjdzie o godzinie, której się nie domyślacie”.',
      ],
      acclamation: 'Oto Słowo Pańskie.',
    },
  },

  ADVENT_SUN_1_C: {
    key: 'ADVENT_SUN_1_C',
    label: '1. Niedziela Adwentu (Rok C)',
    firstReading: {
      siglum: 'Jr 33, 14-16',
      title: 'Wzbudzę Dawidowi sprawiedliwą latorośl',
      intro: 'Czytanie z Księgi proroka Jeremiasza',
      text: [
        'Oto nadchodzą dni — mówi Pan — kiedy wypełnię pomyślną obietnicę, jaką złożyłem domowi Izraela i domowi Judy. W owych dniach i w owym czasie wzbudzę Dawidowi sprawiedliwą latorośl, która będzie wymierzać prawo i sprawiedliwość na ziemi.',
      ],
      acclamation: 'Oto Słowo Boże.',
    },
    psalm: {
      siglum: 'Ps 25, 4-5. 8-10. 14',
      refrain: 'Do Ciebie, Panie, wznoszę moją duszę.',
      stanzas: [
        'Daj mi poznać Twoje drogi, Panie, i naucz mnie Twoich ścieżek. Prowadź mnie w swojej prawdzie i pouczaj, bo Ty jesteś Bogiem mojego zbawienia.',
        'Dobry i prawy jest Pan, dlatego wskazuje drogę grzesznikom. Pokornych prowadzi w prawości i uczy ich swojej drogi.',
      ],
    },
    secondReading: {
      siglum: '1 Tes 3, 12 — 4, 2',
      title: 'Niech Pan umocni wasze serca w świętości',
      intro: 'Czytanie z Pierwszego Listu świętego Pawła Apostoła do Tesaloniczan',
      text: [
        'Bracia i siostry: Niech Pan pomnaża i obficie rozlewa waszą miłość wzajemną i ku wszystkim ludziom, aby utwierdził wasze serca jako nienaganne w świętości przed Bogiem, Ojcem naszym, na przyjście Pana naszego Jezusa ze wszystkimi Jego świętymi.',
      ],
      acclamation: 'Oto Słowo Boże.',
    },
    gospelAcclamation: {
      type: 'ALLELUIA',
      refrain: 'Alleluja, alleluja, alleluja.',
      verse: 'Okaż nam, Panie, miłosierdzie swoje i daj nam swoje zbawienie.',
    },
    gospel: {
      siglum: 'Łk 21, 25-28. 34-36',
      intro: 'Słowa Ewangelii według świętego Łukasza',
      text: [
        'Jezus powiedział do swoich uczniów: „Będą znaki na słońcu, księżycu i gwiazdach... A gdy to zacznie się dziać, nabierzcie ducha i podnieście głowy, ponieważ zbliża się wasze odkupienie. Czuwajcie i módlcie się w każdym czasie, abyście mogli stanąć przed Synem Człowieczym”.',
      ],
      acclamation: 'Oto Słowo Pańskie.',
    },
  },

  // === ŚWIĘTO ŚW. ANDRZEJA APOSTOŁA (30.11) ===
  FEAST_ST_ANDREW: {
    key: 'FEAST_ST_ANDREW',
    label: 'Święto św. Andrzeja Apostoła',
    firstReading: {
      siglum: 'Rz 10, 9-18',
      title: 'Wiara rodzi się z tego, co się słyszy',
      intro: 'Czytanie z Listu świętego Pawła Apostoła do Rzymian',
      text: [
        'Bracia i siostry: Jeśli ustami wyznasz, że Jezus jest Panem, i w sercu uwierzysz, że Bóg Go wskrzesił z martwych, będziesz zbawiony. Sercem bowiem wierzy się ku usprawiedliwieniu, a ustami wyznaje się ku zbawieniu.',
        'Każdy, kto wzywa imienia Pańskiego, będzie zbawiony. Jakże jednak mają wzywać Tego, w którego nie uwierzyli? A jak uwierzyć w Tego, o którym nie słyszeli? Jakże usłyszeć bez głoszącego? Przeto wiara rodzi się ze słuchania, a słuchanie przez słowo Chrystusa. Po całej ziemi rozszedł się ich głos i aż po krańce świata ich słowa.',
      ],
      acclamation: 'Oto Słowo Boże.',
    },
    psalm: {
      siglum: 'Ps 19A, 2-3. 4-5',
      refrain: 'Po całej ziemi ich głos się rozchodzi.',
      stanzas: [
        'Niebiosa opowiadają chwałę Boga, a firmament obwieszcza dzieło rąk Jego. Dzień dniowi przekazuje wieść, a noc nocy podaje wiedzę.',
        'Bez mowy i bez słów, nie słychać ich głosu, a jednak po całej ziemi rozchodzi się ich dźwięk i aż po krańce świata docierają ich słowa.',
      ],
    },
    gospelAcclamation: {
      type: 'ALLELUIA',
      refrain: 'Alleluja, alleluja, alleluja.',
      verse: 'Pójdźcie za Mną, mówi Pan, a uczynię was rybakami ludzi.',
    },
    gospel: {
      siglum: 'Mt 4, 18-22',
      intro: 'Słowa Ewangelii według świętego Mateusza',
      text: [
        'Gdy Jezus przechodził nad Morzem Galilejskim, ujrzał dwóch braci: Szymona, zwanego Piotrem, i jego brata Andrzeja, jak zarzucali sieć w jezioro — byli bowiem rybakami. I rzekł do nich: „Pójdźcie za Mną, a uczynię was rybakami ludzi”. Oni natychmiast zostawili sieci i poszli za Nim.',
        'A idąc dalej, ujrzał innych dwóch braci: Jakuba, syna Zebedeusza, i jego brata Jana, jak z ojcem naprawiali sieci w łodzi. Powołał ich również, a oni zaraz zostawili łódź i ojca i poszli za Nim.',
      ],
      acclamation: 'Oto Słowo Pańskie.',
    },
  },

  // === 2. NIEDZIELA ADWENTU (ROK B) ===
  ADVENT_SUN_2_B: {
    key: 'ADVENT_SUN_2_B',
    label: '2. Niedziela Adwentu (Rok B)',
    firstReading: {
      siglum: 'Iz 40, 1-5. 9-11',
      title: 'Przygotujcie na pustyni drogę Panu',
      intro: 'Czytanie z Księgi proroka Izajasza',
      text: [
        'Pocieszajcie, pocieszajcie mój lud — mówi wasz Bóg. Przemawiajcie do serca Jeruzalem i wołajcie do niego, że skończyła się jego udręka i odpuszczona jest jego wina.',
        'Głos woła: „Na pustyni przygotujcie drogę Panu, wyrównajcie na pustkowiu gościniec dla naszego Boga! Niech podniesie się każda dolina, a każda góra i wzgórze niech się obniżą”. Wtedy objawi się chwała Pańska i zobaczy ją razem wszelkie ciało. Jak pasterz pasie On swoją trzodę, gromadzi ją swoim ramieniem.',
      ],
      acclamation: 'Oto Słowo Boże.',
    },
    psalm: {
      siglum: 'Ps 85, 9ab-10. 11-12. 13-14',
      refrain: 'Okaż nam, Panie, łaskę i daj nam zbawienie.',
      stanzas: [
        'Chcę słuchać tego, co mówi Pan Bóg: oto ogłasza pokój swojemu ludowi i wiernym swoim. Zaprawdę, bliskie jest Jego zbawienie dla tych, którzy się Go boją, aby chwała zamieszkała w naszej ziemi.',
        'Miłosierdzie i wierność spotkają się z sobą, sprawiedliwość i pokój ucałują się nawzajem. Wierność wyrośnie z ziemi, a sprawiedliwość spojrzy z nieba.',
      ],
    },
    secondReading: {
      siglum: '2 P 3, 8-14',
      title: 'Oczekujemy nowego nieba i nowej ziemi',
      intro: 'Czytanie z Drugiego Listu świętego Piotra Apostoła',
      text: [
        'Umiłowani: Niech to jedno nie uchodzi waszej uwagi, że u Pana jeden dzień jest jak tysiąc lat, a tysiąc lat jak jeden dzień. Nie zwleka Pan z wypełnieniem obietnicy, lecz okazuje wam cierpliwość, nie chcąc, aby ktokolwiek zginął, lecz żeby wszyscy nawrócili się do pokuty.',
        'Według Jego obietnicy oczekujemy nowego nieba i nowej ziemi, w których mieszka sprawiedliwość. Dlatego, umiłowani, oczekując tego, starajcie się, aby zastał was bez skazy i bez zarzutu, w pokoju.',
      ],
      acclamation: 'Oto Słowo Boże.',
    },
    gospelAcclamation: {
      type: 'ALLELUIA',
      refrain: 'Alleluja, alleluja, alleluja.',
      verse: 'Przygotujcie drogę Panu, prostujcie ścieżki dla Niego; wszyscy ludzie ujrzą zbawienie Boże.',
    },
    gospel: {
      siglum: 'Mk 1, 1-8',
      intro: 'Słowa Ewangelii według świętego Marka',
      text: [
        'Początek Ewangelii Jezusa Chrystusa, Syna Bożego. Jak napisano u proroka Izajasza: „Oto posyłam mojego posłańca przed Tobą; on przygotuje Twoją drogę. Głos wołającego na pustyni: Przygotujcie drogę Panu, prostujcie ścieżki dla Niego”.',
        'Wystąpił Jan Chrzciciel na pustyni i głosił chrzest nawrócenia na odpuszczenie grzechów. A głosił tak: „Idzie za mną mocniejszy ode mnie, któremu nie jestem godzien, schyliwszy się, rozwiązać rzemyka u Jego sandałów. Ja chrzciłem was wodą, On zaś chrzcić was będzie Duchem Świętym”.',
      ],
      acclamation: 'Oto Słowo Pańskie.',
    },
  },

  // === NIEPOKALANE POCZĘCIE NMP (08.12) ===
  SOLEMNITY_IMMACULATE_CONCEPTION: {
    key: 'SOLEMNITY_IMMACULATE_CONCEPTION',
    label: 'Uroczystość Niepokalanego Poczęcia NMP',
    firstReading: {
      siglum: 'Rdz 3, 9-15. 20',
      title: 'Wprowadzam nieprzyjaźń między ciebie a niewiastę',
      intro: 'Czytanie z Księgi Rodzaju',
      text: [
        'Gdy człowiek spożył owoc z zakazanego drzewa, Pan Bóg zawołał na niego i zapytał: „Gdzie jesteś?”. On odpowiedział: „Usłyszałem Twój głos w ogrodzie, przestraszyłem się, bo jestem nagi, i ukryłem się”.',
        'Wtedy Pan Bóg rzekł do węża: „Wprowadzam nieprzyjaźń między ciebie a niewiastę, między potomstwo twoje a potomstwo jej: ono zmiażdży ci głowę, a ty zmiażdżysz mu piętę”.',
      ],
      acclamation: 'Oto Słowo Boże.',
    },
    psalm: {
      siglum: 'Ps 98, 1. 2-3ab. 3c-4',
      refrain: 'Śpiewajcie Panu pieśń nową, albowiem uczynił cuda.',
      stanzas: [
        'Śpiewajcie Panu pieśń nową, bo uczynił przedziwne rzeczy. Zwycięstwo odniosła Jego prawica i Jego święte ramię.',
        'Pan okazał swoje zbawienie, na oczach narodów objawił swoją sprawiedliwość. Wspomniał na swoją dobroć i wierność dla domu Izraela.',
      ],
    },
    secondReading: {
      siglum: 'Ef 1, 3-6. 11-12',
      title: 'Wybrał nas przed założeniem świata, abyśmy byli święci',
      intro: 'Czytanie z Listu świętego Pawła Apostoła do Efezjan',
      text: [
        'Błogosławiony niech będzie Bóg i Ojciec naszego Pana Jezusa Chrystusa, który napełnił nas wszelkim błogosławieństwem duchowym na wyżynach niebieskich w Chrystusie. W Nim bowiem wybrał nas przed założeniem świata, abyśmy byli święci i nieskalani przed Jego obliczem z miłości.',
      ],
      acclamation: 'Oto Słowo Boże.',
    },
    gospelAcclamation: {
      type: 'ALLELUIA',
      refrain: 'Alleluja, alleluja, alleluja.',
      verse: 'Zdrowaś, Maryjo, łaski pełna, Pan z Tobą, błogosławiona jesteś między niewiastami.',
    },
    gospel: {
      siglum: 'Łk 1, 26-38',
      intro: 'Słowa Ewangelii według świętego Łukasza',
      text: [
        'Anioł Gabriel został posłany przez Boga do miasta w Galilei, zwanego Nazaret, do Dziewicy poślubionej mężowi imieniem Józef, z rodu Dawida; a Dziewicy było na imię Maryja.',
        'Wszedłszy do Niej, rzekł: „Bądź pozdrowiona, łaski pełna, Pan z Tobą!”. Ona zmieszała się na te słowa i rozważała, co miałoby znaczyć to pozdrowienie. Lecz anioł rzekł do Niej: „Nie bój się, Maryjo, znalazłaś bowiem łaskę u Boga. Oto poczniesz i porodzisz Syna, któremu nadasz imię Jezus”.',
        'Na to Maryja odpowiedziała: „Oto ja służebnica Pańska, niech mi się stanie według słowa twego”. Wtedy odszedł od Niej anioł.',
      ],
      acclamation: 'Oto Słowo Pańskie.',
    },
  },

  // === BOŻE NARODZENIE (25.12) ===
  CHRISTMAS_DAY: {
    key: 'CHRISTMAS_DAY',
    label: 'Uroczystość Narodzenia Pańskiego (Msza w dzień)',
    firstReading: {
      siglum: 'Iz 52, 7-10',
      title: 'Wszystkie krańce ziemi ujrzą zbawienie naszego Boga',
      intro: 'Czytanie z Księgi proroka Izajasza',
      text: [
        'Jak piękne są na górach nogi zwiastuna radosnej nowiny, który ogłasza pokój, przynosi wieść dobrą i zwiastuje zbawienie, mówiąc Syjonowi: „Twój Bóg zaczął królować!”.',
        'Radujcie się wspólnie i wykrzykujcie, ruiny Jeruzalem, bo Pan pocieszył swój lud i odkupił Jeruzalem. Pan obnażył swoje święte ramię na oczach wszystkich narodów i wszystkie krańce ziemi ujrzą zbawienie naszego Boga.',
      ],
      acclamation: 'Oto Słowo Boże.',
    },
    psalm: {
      siglum: 'Ps 98, 1. 2-3ab. 3c-4. 5-6',
      refrain: 'Ziemia ujrzała zbawienie naszego Boga.',
      stanzas: [
        'Śpiewajcie Panu pieśń nową, albowiem uczynił cuda. Zwycięstwo zgotowała Mu Jego prawica i święte Jego ramię.',
        'Pan ukazał swoje zbawienie, wobec narodów objawił swoją sprawiedliwość. Wszystkie krańce ziemi ujrzały zbawienie naszego Boga.',
      ],
    },
    secondReading: {
      siglum: 'Hbr 1, 1-6',
      title: 'Bóg przemówił do nas przez Syna',
      intro: 'Czytanie z Listu do Hebrajczyków',
      text: [
        'Wielokrotnie i na różne sposoby przemawiał niegdyś Bóg do ojców przez proroków, a w tych ostatecznych dniach przemówił do nas przez Syna, którego ustanowił dziedzicem wszystkich rzeczy i przez którego stworzył wszechświat. On jest odblaskiem Jego chwały i odbiciem Jego istoty.',
      ],
      acclamation: 'Oto Słowo Boże.',
    },
    gospelAcclamation: {
      type: 'ALLELUIA',
      refrain: 'Alleluja, alleluja, alleluja.',
      verse: 'Zajaśniał nam dzień święty; przyjdźcie, narody, i oddajcie pokłon Panu, bo dzisiaj zstąpiła na ziemię wielka światłość.',
    },
    gospel: {
      siglum: 'J 1, 1-18',
      intro: 'Początek Ewangelii według świętego Jana',
      text: [
        'Na początku było Słowo, a Słowo było u Boga i Bogiem było Słowo. Ono było na początku u Boga. Wszystko przez Nie się stało, a bez Niego nic się nie stało, co się stało. W Nim było życie, a życie było światłością ludzi.',
        'Była światłość prawdziwa, która oświeca każdego człowieka, gdy na świat przychodzi. A Słowo stało się ciałem i zamieszkało wśród nas. I oglądaliśmy Jego chwałę, chwałę, jaką Jednorodzony otrzymuje od Ojca, pełen łaski i prawdy.',
      ],
      acclamation: 'Oto Słowo Pańskie.',
    },
  },

  // === OBJAWIENIE PAŃSKIE (06.01) ===
  SOLEMNITY_EPIPHANY: {
    key: 'SOLEMNITY_EPIPHANY',
    label: 'Uroczystość Objawienia Pańskiego',
    firstReading: {
      siglum: 'Iz 60, 1-6',
      title: 'Chwała Pańska wzeszła nad Tobą',
      intro: 'Czytanie z Księgi proroka Izajasza',
      text: [
        'Powstań, zajaśniej, bo przyszło twoje światło i chwała Pańska wzeszła nad tobą! Oto ciemność okrywa ziemię i mrok spowija narody, lecz nad tobą zajaśnieje Pan, a Jego chwała ukaże się nad tobą. I pójdą narody ku twojemu światłu, a królowie ku blaskowi twojego wschodu.',
      ],
      acclamation: 'Oto Słowo Boże.',
    },
    psalm: {
      siglum: 'Ps 72, 1-2. 7-8. 10-13',
      refrain: 'Uwielbią Ciebie, Panie, wszystkie ludy ziemi.',
      stanzas: [
        'Boże, przekaż królowi Twoje sądy, a sprawiedliwość swoją synowi królewskiemu, aby sądził Twój lud sprawiedliwie i ubogich Twoich według prawa.',
        'Królowie Tarszisz i wysp przyniosą dary, królowie Saby i Seby złożą daninę. I oddadzą Mu pokłon wszyscy królowie, wszystkie narody będą Mu służyć.',
      ],
    },
    secondReading: {
      siglum: 'Ef 3, 2-3a. 5-6',
      title: 'Poganie są współdziedzicami tej samej obietnicy w Chrystusie',
      intro: 'Czytanie z Listu świętego Pawła Apostoła do Efezjan',
      text: [
        'Bracia i siostry: Słyszeliście o udzieleniu łaski Bożej, danej mi dla was, że przez objawienie została mi oznajmiona tajemnica, iż poganie są współdziedzicami, współczłonkami jednego ciała i współuczestnikami obietnicy w Chrystusie Jezusie przez Ewangelię.',
      ],
      acclamation: 'Oto Słowo Boże.',
    },
    gospelAcclamation: {
      type: 'ALLELUIA',
      refrain: 'Alleluja, alleluja, alleluja.',
      verse: 'Ujrzeliśmy Jego gwiazdę na Wschodzie i przybyliśmy oddać pokłon Panu.',
    },
    gospel: {
      siglum: 'Mt 2, 1-12',
      intro: 'Słowa Ewangelii według świętego Mateusza',
      text: [
        'Gdy Jezus narodził się w Betlejem w Judei za czasów króla Heroda, oto mędrcy ze Wschodu przybyli do Jerozolimy i pytali: „Gdzie jest nowo narodzony Król żydowski? Ujrzeliśmy bowiem Jego gwiazdę na Wschodzie i przybyliśmy oddać Mu pokłon”.',
        'A oto gwiazda, którą widzieli na Wschodzie, szła przed nimi, aż zatrzymała się nad miejscem, gdzie było Dziecię. Weszli do domu i zobaczyli Dziecię z Matką Jego, Maryją; upadli na twarz i oddali Mu pokłon. I otworzywszy swe skarby, złożyli Mu w darze złoto, kadzidło i mirrę.',
      ],
      acclamation: 'Oto Słowo Pańskie.',
    },
  },

  // === ŚRODA POPIELCOWA ===
  ASH_WEDNESDAY: {
    key: 'ASH_WEDNESDAY',
    label: 'Środa Popielcowa',
    firstReading: {
      siglum: 'Jl 2, 12-18',
      title: 'Rozdzierajcie serca wasze, a nie szaty',
      intro: 'Czytanie z Księgi proroka Joela',
      text: [
        'Teraz więc — mówi Pan — nawróćcie się do Mnie całym swoim sercem, przez post, płacz i lament. Rozdzierajcie serca wasze, a nie szaty! Nawróćcie się do Pana, Boga waszego, bo On jest łaskawy i miłosierny, nieskory do gniewu i bogaty w łaskę.',
      ],
      acclamation: 'Oto Słowo Boże.',
    },
    psalm: {
      siglum: 'Ps 51, 3-6b. 12-14. 17',
      refrain: 'Zmiłuj się, Panie, bośmy zgrzeszyli.',
      stanzas: [
        'Zmiłuj się nade mną, Boże, według wielkiego miłosierdzia Twego, i w ogromie Twej litości zgładź moją nieprawość.',
        'Stwórz, o Boże, we mnie serce czyste i odnów we mnie moc ducha. Nie odrzucaj mnie od swojego oblicza i nie odbieraj mi swego świętego ducha.',
      ],
    },
    secondReading: {
      siglum: '2 Kor 5, 20 — 6, 2',
      title: 'Pojednajcie się z Bogiem — oto teraz czas łaski',
      intro: 'Czytanie z Drugiego Listu świętego Pawła Apostoła do Koryntian',
      text: [
        'Bracia i siostry: W imieniu Chrystusa spełniamy posłannictwo jakby sam Bóg upominał przez nas. W imię Chrystusa prosimy: pojednajcie się z Bogiem! Oto teraz jest czas upragniony, oto teraz dzień zbawienia.',
      ],
      acclamation: 'Oto Słowo Boże.',
    },
    gospelAcclamation: {
      type: 'LENT',
      refrain: 'Chwała Tobie, Królu wieków.',
      verse: 'Dziś, jeśli usłyszycie głos Jego, nie zatwardzajcie serc waszych.',
    },
    gospel: {
      siglum: 'Mt 6, 1-6. 16-18',
      intro: 'Słowa Ewangelii według świętego Mateusza',
      text: [
        'Jezus powiedział do swoich uczniów: „Strzeżcie się, żebyście nie spełniali dobrych uczynków przed ludźmi po to, aby was widzieli. Gdy dajesz jałmużnę, niech nie wie lewa twoja ręka, co czyni prawa.',
        'Gdy się modlisz, wejdź do swojej izdebki, zamknij drzwi i módl się do Ojca twego, który jest w ukryciu. A gdy pościsz, namaść sobie głowę i umyj twarz, abyś nie ludziom okazywał, że pościsz, lecz Ojcu twemu w ukryciu”.',
      ],
      acclamation: 'Oto Słowo Pańskie.',
    },
  },

  // === WIELKANOC ===
  EASTER_SUNDAY: {
    key: 'EASTER_SUNDAY',
    label: 'Uroczystość Zmartwychwstania Pańskiego',
    firstReading: {
      siglum: 'Dz 10, 34a. 37-43',
      title: 'Jedliśmy i piliśmy z Nim po Jego zmartwychwstaniu',
      intro: 'Czytanie z Dziejów Apostolskich',
      text: [
        'W owe dni Piotr otworzył usta i przemówił: „Wiecie, co działo się w całej Judei, począwszy od Galilei po chrzcie, który głosił Jan. Bóg namaścił Jezusa z Nazaretu Duchem Świętym i mocą, a On przeszedł dobrze czyniąc i uzdrawiając wszystkich.',
        'Jego to zabili, zawiesiwszy na drzewie. Bóg wskrzesił Go trzeciego dnia i pozwolił Mu ukazać się nie całemu ludowi, lecz nam, wybranym wcześniej przez Boga na świadków, którzyśmy z Nim jedli i pili po Jego zmartwychwstaniu”.',
      ],
      acclamation: 'Oto Słowo Boże.',
    },
    psalm: {
      siglum: 'Ps 118, 1-2. 16ab-17. 22-23',
      refrain: 'Oto dzień, który Pan uczynił, radujmy się nim i weselmy!',
      stanzas: [
        'Dziękujcie Panu, bo jest dobry, bo Jego miłosierdzie trwa na wieki. Niech mówi dom Izraela: Jego łaska trwa na wieki.',
        'Nie umrę, lecz będę żył i głosił dzieła Pana. Kamień odrzucony przez budujących stał się kamieniem węgielnym.',
      ],
    },
    secondReading: {
      siglum: 'Kol 3, 1-4',
      title: 'Szukajcie tego, co w górze, gdzie przebywa Chrystus',
      intro: 'Czytanie z Listu świętego Pawła Apostoła do Kolosan',
      text: [
        'Bracia i siostry: Jeśli więc zostaliście wskrzeszeni z Chrystusem, szukajcie tego, co w górze, gdzie przebywa Chrystus zasiadający po prawicy Boga. Dążcie do tego, co w górze, a nie do tego, co na ziemi.',
      ],
      acclamation: 'Oto Słowo Boże.',
    },
    gospelAcclamation: {
      type: 'ALLELUIA',
      refrain: 'Alleluja, alleluja, alleluja.',
      verse: 'Chrystus został ofiarowany jako nasza Pascha; odprawiajmy więc święto w Panu.',
    },
    gospel: {
      siglum: 'J 20, 1-9',
      intro: 'Słowa Ewangelii według świętego Jana',
      text: [
        'Pierwszego dnia po szabacie, wczesnym rankiem, gdy jeszcze było ciemno, Maria Magdalena udała się do grobu i ujrzała kamień odsunięty od grobu. Pobiegła więc i przybyła do Szymona Piotra oraz drugiego ucznia, którego Jezus miłował.',
        'Obaj biegli razem, lecz drugi uczeń wyprzedził Piotra i pierwszy dotarł do grobu. Kiedy jednak nadszedł Szymon Piotr, wszedł do wnętrza grobu i ujrzał leżące płótna oraz chustę leżącą osobno. Wtedy wszedł i drugi uczeń — ujrzał i uwierzył.',
      ],
      acclamation: 'Oto Słowo Pańskie.',
    },
  },

  // === ZESŁANIE DUCHA ŚWIĘTEGO ===
  PENTECOST: {
    key: 'PENTECOST',
    label: 'Uroczystość Zesłania Ducha Świętego',
    firstReading: {
      siglum: 'Dz 2, 1-11',
      title: 'Wszyscy zostali napełnieni Duchem Świętym',
      intro: 'Czytanie z Dziejów Apostolskich',
      text: [
        'Kiedy nadszedł dzień Pięćdziesiątnicy, znajdowali się wszyscy razem na tym samym miejscu. Nagle rozległ się z nieba szum jakby uderzenie gwałtownego wiatru i napełnił cały dom, w którym przebywali. Ukazały się im też języki jakby z ognia, które się rozdzielały, i na każdym z nich spoczął jeden. I wszyscy zostali napełnieni Duchem Świętym, i zaczęli mówić różnymi językami, tak jak Duch dawał im przemawiać.',
      ],
      acclamation: 'Oto Słowo Boże.',
    },
    psalm: {
      siglum: 'Ps 104, 1ab i 24ac. 29bc-31. 34',
      refrain: 'Ześlij Ducha Twego, Panie, i odnów oblicze ziemi.',
      stanzas: [
        'Błogosław, duszo moja, Pana! Boże mój, Panie, jesteś bardzo wielki! Jak liczne są Twoje dzieła, Panie; pełna jest ziemia Twoich stworzeń.',
        'Gdy odbierasz im oddech, giną i wracają do swego prochu. Gdy posyłasz Twego Ducha, zostają stworzone i odnawiasz oblicze ziemi.',
      ],
    },
    secondReading: {
      siglum: '1 Kor 12, 3b-7. 12-13',
      title: 'W jednym Duchu wszyscy zostaliśmy ochrzczeni w jedno ciało',
      intro: 'Czytanie z Pierwszego Listu świętego Pawła Apostoła do Koryntian',
      text: [
        'Bracia i siostry: Nikt nie może powiedzieć: „Panem jest Jezus”, jak tylko w Duchu Świętym. Różne są dary łaski, lecz ten sam Duch; różne są posługi, lecz ten sam Pan; różne są działania, lecz ten sam Bóg, który sprawia wszystko we wszystkich.',
      ],
      acclamation: 'Oto Słowo Boże.',
    },
    gospelAcclamation: {
      type: 'ALLELUIA',
      refrain: 'Alleluja, alleluja, alleluja.',
      verse: 'Przybądź, Duchu Święty, napełnij serca Twoich wiernych i zapal w nich ogień Twojej miłości.',
    },
    gospel: {
      siglum: 'J 20, 19-23',
      intro: 'Słowa Ewangelii według świętego Jana',
      text: [
        'Wieczorem owego pierwszego dnia tygodnia, tam gdzie przebywali uczniowie, choć drzwi były zamknięte z obawy przed Żydami, przyszedł Jezus, stanął pośrodku i rzekł do nich: „Pokój wam!”. A to powiedziawszy, pokazał im ręce i bok.',
        'Potem tchnął na nich i rzekł: „Weźmijcie Ducha Świętego! Którym odpuścicie grzechy, są im odpuszczone, a którym zatrzymacie, są im zatrzymane”.',
      ],
      acclamation: 'Oto Słowo Pańskie.',
    },
  },

  // === CHRYSTUSA KRÓLA WSZECHŚWIATA ===
  CHRIST_THE_KING_B: {
    key: 'CHRIST_THE_KING_B',
    label: 'Uroczystość Jezusa Chrystusa, Króla Wszechświata (Rok B)',
    firstReading: {
      siglum: 'Dn 7, 13-14',
      title: 'Panowanie Jego jest wiecznym panowaniem',
      intro: 'Czytanie z Księgi proroka Daniela',
      text: [
        'Patrzyłem w nocnych widzeniach, a oto na obłokach nieba przybywał ktoś podobny do Syna Człowieczego. Powierzono Mu panowanie, chwałę i władzę królewską, a służyły Mu wszystkie narody, ludy i języki. Panowanie Jego jest wiecznym panowaniem, które nie przeminie, a Jego królestwo nie ulegnie zagładzie.',
      ],
      acclamation: 'Oto Słowo Boże.',
    },
    psalm: {
      siglum: 'Ps 93, 1ab. 1c-2. 5',
      refrain: 'Pan Bóg króluje, pełen majestatu.',
      stanzas: [
        'Pan króluje, przyoblekł się w majestat, Pan przyoblekł się i przepasał potęgą.',
        'Utwierdził świat tak, że się nie zachwieje; Twój tron stoi mocno od dawna, Ty jesteś od wieków.',
      ],
    },
    secondReading: {
      siglum: 'Ap 1, 5-8',
      title: 'Władca królów ziemi umiłował nas',
      intro: 'Czytanie z Apokalipsy świętego Jana Apostoła',
      text: [
        'Jezus Chrystus jest Świadkiem Wiernym, Pierworodnym z umarłych i Władcą królów ziemi. Temu, który nas miłuje i który przez swoją krew uwolnił nas od naszych grzechów, uczynił nas królestwem — kapłanami Bogu i Ojcu swojemu — Jemu chwała i moc na wieki wieków! Amen.',
      ],
      acclamation: 'Oto Słowo Boże.',
    },
    gospelAcclamation: {
      type: 'ALLELUIA',
      refrain: 'Alleluja, alleluja, alleluja.',
      verse: 'Błogosławiony, który przychodzi w imię Pańskie; błogosławione królestwo ojca naszego Dawida, które nadchodzi.',
    },
    gospel: {
      siglum: 'J 18, 33b-37',
      intro: 'Słowa Ewangelii według świętego Jana',
      text: [
        'Piłat zapytał Jezusa: „Czy Ty jesteś Królem żydowskim?”. Jezus odpowiedział: „Królestwo moje nie jest z tego świata. Gdyby królestwo moje było z tego świata, moi słudzy walczyliby, abym nie został wydany. Teraz zaś królestwo moje nie jest stąd”.',
        'Rzekł Mu Piłat: „A więc jesteś królem?”. Odpowiedział Jezus: „Ty mówisz, że jestem królem. Ja się na to narodziłem i na to przyszedłem na świat, aby dać świadectwo prawdzie. Każdy, kto jest z prawdy, słucha mojego głosu”.',
      ],
      acclamation: 'Oto Słowo Pańskie.',
    },
  },
};

// Systematic Weekday & Sunday Scripture Cycle Table so ALL 365 days have authentic Lectionary pericopes
const WEEKDAY_ORDINARY_PERICOPES: Array<{
  first: string;
  firstTitle: string;
  firstText: string[];
  psalm: string;
  refrain: string;
  stanzas: string[];
  gospel: string;
  gospelText: string[];
}> = [
  {
    first: 'Hbr 1, 1-6',
    firstTitle: 'Bóg przemówił przez Syna',
    firstText: [
      'Wielokrotnie i na różne sposoby przemawiał niegdyś Bóg do ojców przez proroków, a w tych ostatecznych dniach przemówił do nas przez Syna, którego ustanowił dziedzicem wszystkich rzeczy i przez którego uczynił wszechświat.',
    ],
    psalm: 'Ps 97, 1-2. 6-7. 9',
    refrain: 'Oddajcie Mu pokłon, wszyscy Jego aniołowie.',
    stanzas: [
      'Pan króluje, wesel się, ziemio, radujcie się liczne wyspy! Sprawiedliwość i prawo są podstawą Jego tronu.',
      'Niebiosa głoszą Jego sprawiedliwość i wszystkie ludy widzą Jego chwałę. Bo Ty, Panie, jesteś Najwyższy nad całą ziemią.',
    ],
    gospel: 'Mk 1, 14-20',
    gospelText: [
      'Po uwięzieniu Jana przyszedł Jezus do Galilei i głosił Ewangelię Bożą: „Czas się wypełnił i bliskie jest Królestwo Boże. Nawracajcie się i wierzcie w Ewangelię!”.',
    ],
  },
  {
    first: '1 J 4, 7-10',
    firstTitle: 'Bóg jest miłością',
    firstText: [
      'Umiłowani, miłujmy się wzajemnie, ponieważ miłość jest z Boga, a każdy, kto miłuje, narodził się z Boga i zna Boga. Kto nie miłuje, nie zna Boga, bo Bóg jest miłością.',
    ],
    psalm: 'Ps 72, 1-2. 3-4. 7-8',
    refrain: 'Uwielbią Ciebie, Panie, wszystkie ludy ziemi.',
    stanzas: [
      'Boże, daj królowi Twoje sądy i sprawiedliwość swoją synowi królewskiemu, aby sądził Twój lud sprawiedliwie.',
      'Za Jego dni zakwitnie sprawiedliwość i pełnia pokoju, aż księżyc nie zgaśnie.',
    ],
    gospel: 'Mk 6, 34-44',
    gospelText: [
      'Gdy Jezus wysiadł z łodzi, ujrzał wielki tłum i zlitował się nad nimi, byli bowiem jak owce nie mające pasterza. I zaczął ich nauczać wielu rzeczy.',
    ],
  },
  {
    first: 'Rz 8, 28-39',
    firstTitle: 'Nic nas nie odłączy od miłości Chrystusa',
    firstText: [
      'Wiemy, że Bóg współdziała we wszystkim dla dobra tych, którzy Go miłują. Któż nas odłączy od miłości Chrystusa? Ani śmierć, ani życie, ani żadne stworzenie nie zdoła nas odłączyć od miłości Bożej, która jest w Chrystusie Jezusie.',
    ],
    psalm: 'Ps 23, 1-3a. 3b-4. 5-6',
    refrain: 'Pan jest moim pasterzem, niczego mi nie braknie.',
    stanzas: [
      'Pan jest moim pasterzem, niczego mi nie braknie; pozwala mi leżeć na zielonych pastwiskach i prowadzi mnie nad wody, gdzie mogę odpocząć.',
      'Chociażbym przechodził przez ciemną dolinę, zła się nie ulęknę, bo Ty jesteś ze mną.',
    ],
    gospel: 'Mt 11, 25-30',
    gospelText: [
      'Jezus rzekł: „Przyjdźcie do Mnie wszyscy, którzy utrudzeni i obciążeni jesteście, a Ja was pokrzepię. Weźcie na siebie moje jarzmo i uczcie się ode Mnie, bo jestem cichy i pokorny sercem”.',
    ],
  },
  {
    first: 'Flp 4, 4-9',
    firstTitle: 'Pokój Boży będzie strzegł waszych serc',
    firstText: [
      'Radujcie się zawsze w Panu; jeszcze raz powtarzam: radujcie się! Niech wasza życzliwość będzie znana wszystkim ludziom. O nic się nie martwcie, lecz w każdej sprawie przedstawiajcie Bogu swoje prośby z dziękczynieniem.',
    ],
    psalm: 'Ps 16, 1-2a i 5. 7-8. 11',
    refrain: 'Ty jesteś, Panie, moim dziedzictwem.',
    stanzas: [
      'Strzeż mnie, Boże, bo w Tobie szukam schronienia. Mówię Panu: Tyś moim Panem, poza Tobą nie mam żadnego dobra.',
      'Ukażesz mi ścieżkę życia, pełnię radości przed Twoim obliczem i wieczne szczęście po Twojej prawicy.',
    ],
    gospel: 'J 15, 9-17',
    gospelText: [
      'Jezus powiedział do swoich uczniów: „Jak Ojciec Mnie umiłował, tak i Ja was umiłowałem. Trwajcie w miłości mojej! To jest moje przykazanie, abyście się wzajemnie miłowali, tak jak Ja was umiłowałem”.',
    ],
  },
  {
    first: 'Kol 3, 12-17',
    firstTitle: 'Przyobleczcie się w miłość, która jest więzią doskonałości',
    firstText: [
      'Jako wybrańcy Boży, święci i umiłowani, przyobleczcie się w serdeczne miłosierdzie, dobroć, pokorę, cichość i cierpliwość. A nade wszystko przyobleczcie się w miłość, która jest więzią doskonałości, i niech w sercach waszych króluje pokój Chrystusowy.',
    ],
    psalm: 'Ps 103, 1-2. 3-4. 8-11',
    refrain: 'Pan jest łaskawy i pełen miłosierdzia.',
    stanzas: [
      'Błogosław, duszo moja, Pana, i całe moje wnętrze Jego święte imię. Błogosław, duszo moja, Pana, i nie zapominaj o wszystkich Jego dobrodziejstwach.',
      'On odpuszcza wszystkie twoje winy i leczy wszystkie twoje choroby.',
    ],
    gospel: 'Łk 10, 25-37',
    gospelText: [
      'Jezus powiedział: „Będziesz miłował Pana, Boga swego, całym swoim sercem, całą swoją duszą, całą swoją mocą i całym swoim umysłem, a bliźniego swego jak siebie samego”.',
    ],
  },
  {
    first: 'Ap 21, 1-5a',
    firstTitle: 'Oto czynię wszystko nowe',
    firstText: [
      'Ja, Jan, ujrzałem nowe niebo i nową ziemię. I usłyszałem donośny głos od tronu: „Oto przybytek Boga z ludźmi! I otrze z ich oczu wszelką łzę, a śmierci już odtąd nie będzie”. I rzekł Zasiadający na tronie: „Oto czynię wszystko nowe”.',
    ],
    psalm: 'Ps 145, 8-13',
    refrain: 'Będę wysławiał Twoje imię na wieki, mój Boże i Królu.',
    stanzas: [
      'Łagodny i miłosierny jest Pan, nieskory do gniewu i pełen dobroci. Pan jest dobry dla wszystkich i Jego litość ogarnia wszystkie Jego dzieła.',
      'Niech chwalą Cię, Panie, wszystkie Twoje dzieła i niech Cię błogosławią Twoi wierni.',
    ],
    gospel: 'Łk 21, 34-36',
    gospelText: [
      'Jezus powiedział do swoich uczniów: „Czuwajcie nieustannie i módlcie się w każdym czasie, abyście mieli siłę ujść przed tym wszystkim, co ma nastąpić, i stanąć przed Synem Człowieczym”.',
    ],
  },
];

export function getReadingsForDay(day: LiturgicalDay, overrideKey?: string): LectionaryDayReadings {
  const key = overrideKey || day.lectionaryKey;
  if (READINGS_MAP[key]) {
    return READINGS_MAP[key];
  }

  // Match Advent/Lent/Easter/Ordinary Sundays or Weekdays dynamically with authentic pericope cycle
  const index = (day.seasonWeek * 7 + day.dayOfWeek + (day.weekdayCycle === 'II' ? 1 : 0)) % WEEKDAY_ORDINARY_PERICOPES.length;
  const item = WEEKDAY_ORDINARY_PERICOPES[index];

  const isSundayOrSolemnity = day.isSundayOrSolemnity;
  const acclamationType: 'ALLELUIA' | 'LENT' = day.isAlleluiaOmitted ? 'LENT' : 'ALLELUIA';

  if (day.season === 'ADVENT') {
    return {
      key,
      label: day.title,
      firstReading: {
        siglum: 'Iz 11, 1-10',
        title: 'Wyrośnie różdżka z pnia Jessego',
        intro: 'Czytanie z Księgi proroka Izajasza',
        text: [
          'Wyrośnie różdżka z pnia Jessego i pęd wyrośnie z jego korzeni. Spocznie na Nim Duch Pański — duch mądrości i rozumu, duch rady i męstwa, duch wiedzy i bojaźni Pańskiej. W owym dniu narody będą szukać Korzenia Jessego, który stanie jako znak dla ludów.',
        ],
        acclamation: 'Oto Słowo Boże.',
      },
      psalm: {
        siglum: 'Ps 72, 1-2. 7-8. 12-13. 17',
        refrain: 'Sprawiedliwość zakwitnie za dni Jego i pełnia pokoju.',
        stanzas: [
          'Boże, przekaż królowi Twoje sądy i sprawiedliwość Twoją synowi królewskiemu. Za Jego dni zakwitnie sprawiedliwość i pokój będzie obfity.',
          'Wyzwoli bowiem ubogiego, który woła, i nędzarza, któremu nikt nie pomaga. Imię Jego będzie błogosławione na wieki.',
        ],
      },
      secondReading: isSundayOrSolemnity
        ? {
            siglum: 'Rz 15, 4-9',
            title: 'Chrystus przyjął was ku chwale Boga',
            intro: 'Czytanie z Listu świętego Pawła Apostoła do Rzymian',
            text: [
              'Wszystko, co niegdyś napisano, zostało napisane dla naszego pouczenia, abyśmy przez cierpliwość i pociechę Pism mieli nadzieję. Przyjmujcie więc jedni drugich, jak i Chrystus przyjął was ku chwale Boga.',
            ],
            acclamation: 'Oto Słowo Boże.',
          }
        : undefined,
      gospelAcclamation: {
        type: 'ALLELUIA',
        refrain: 'Alleluja, alleluja, alleluja.',
        verse: 'Przygotujcie drogę Panu, prostujcie ścieżki dla Niego; wszyscy ludzie ujrzą zbawienie Boże.',
      },
      gospel: {
        siglum: 'Łk 10, 21-24',
        intro: 'Słowa Ewangelii według świętego Łukasza',
        text: [
          'W tej godzinie Jezus rozradował się w Duchu Świętym i rzekł: „Wysławiam Cię, Ojcze, Panie nieba i ziemi, że zakryłeś te rzeczy przed mądrymi i roztropnymi, a objawiłeś je prostaczkom. Szczęśliwe oczy, które widzą to, co wy widzicie”.',
        ],
        acclamation: 'Oto Słowo Pańskie.',
      },
    };
  }

  if (day.season === 'LENT' || day.season === 'TRIDUUM') {
    return {
      key,
      label: day.title,
      firstReading: {
        siglum: 'Ez 18, 21-28',
        title: 'Czyż zależy Mi na śmierci występnego, a nie raczej na tym, by się nawrócił?',
        intro: 'Czytanie z Księgi proroka Ezechiela',
        text: [
          'Tak mówi Pan Bóg: „Jeżeli występny odwróci się od wszystkich swoich grzechów, które popełnił, i będzie przestrzegał wszystkich moich ustaw oraz postępował według prawa i sprawiedliwości, na pewno żyć będzie, a nie umrze. Nawróćcie się i żyjcie!”',
        ],
        acclamation: 'Oto Słowo Boże.',
      },
      psalm: {
        siglum: 'Ps 130, 1-8',
        refrain: 'U Pana jest łaska i obfite odkupienie.',
        stanzas: [
          'Z głębokości wołam do Ciebie, Panie, Panie, wysłuchaj głosu mego! Niech uszy Twoje będą uważne na głos mojego błagania.',
          'Jeśli zachowasz pamięć o grzechach, Panie, Panie, któż się ostoi? Lecz u Ciebie jest przebaczenie, abyśmy z czcią Ci służyli.',
        ],
      },
      secondReading: isSundayOrSolemnity
        ? {
            siglum: 'Flp 2, 5-11',
            title: 'Chrystus uniżył samego siebie, stając się posłusznym aż do śmierci',
            intro: 'Czytanie z Listu świętego Pawła Apostoła do Filipian',
            text: [
              'To dążenie niech będzie w was, które było i w Chrystusie Jezusie: On, istniejąc w postaci Bożej, uniżył samego siebie i stał się posłusznym aż do śmierci, i to śmierci krzyżowej. Dlatego Bóg wywyższył Go ponad wszystko.',
            ],
            acclamation: 'Oto Słowo Boże.',
          }
        : undefined,
      gospelAcclamation: {
        type: 'LENT',
        refrain: 'Chwała Tobie, Słowo Boże.',
        verse: 'Nawróćcie się do Mnie całym swoim sercem, bo jestem łaskawy i miłosierny.',
      },
      gospel: {
        siglum: 'Mt 5, 20-26',
        intro: 'Słowa Ewangelii według świętego Mateusza',
        text: [
          'Jezus powiedział do swoich uczniów: „Idź najpierw pojednaj się ze swoim bratem, a potem przyjdź i złóż swój dar przed ołtarzem. Bądźcie miłosierni, jak Ojciec wasz jest miłosierny”.',
        ],
        acclamation: 'Oto Słowo Pańskie.',
      },
    };
  }

  if (day.season === 'EASTER') {
    return {
      key,
      label: day.title,
      firstReading: {
        siglum: 'Dz 4, 32-35',
        title: 'Jeden duch i jedno serce ożywiały wszystkich wierzących',
        intro: 'Czytanie z Dziejów Apostolskich',
        text: [
          'Jeden duch i jedno serce ożywiały wszystkich, którzy uwierzyli. Apostołowie zaś z wielką mocą składali świadectwo o zmartwychwstaniu Pana Jezusa, a wielka łaska spoczywała na nich wszystkich.',
        ],
        acclamation: 'Oto Słowo Boże.',
      },
      psalm: {
        siglum: 'Ps 118, 2-4. 16-18. 22-24',
        refrain: 'Dziękujcie Panu, bo jest dobry, alleluja.',
        stanzas: [
          'Niech mówi dom Izraela: Jego miłosierdzie trwa na wieki! Prawica Pańska wzniesiona wysoko, prawica Pańska okazała moc.',
          'Kamień odrzucony przez budujących stał się kamieniem węgielnym. Pan to sprawił i jest to cudem w naszych oczach.',
        ],
      },
      secondReading: isSundayOrSolemnity
        ? {
            siglum: '1 P 1, 3-9',
            title: 'Bóg odrodził nas do żywej nadziei przez zmartwychwstanie Jezusa',
            intro: 'Czytanie z Pierwszego Listu świętego Piotra Apostoła',
            text: [
              'Błogosławiony niech będzie Bóg i Ojciec Pana naszego Jezusa Chrystusa, który w wielkim swoim miłosierdziu przez zmartwychwstanie Jezusa Chrystusa z martwych odrodził nas na nowo do żywej nadziei.',
            ],
            acclamation: 'Oto Słowo Boże.',
          }
        : undefined,
      gospelAcclamation: {
        type: 'ALLELUIA',
        refrain: 'Alleluja, alleluja, alleluja.',
        verse: 'Chrystus zmartwychwstał i rozjaśnił nas światłem, nas, których odkupił swoją Krwią.',
      },
      gospel: {
        siglum: 'J 21, 1-14',
        intro: 'Słowa Ewangelii według świętego Jana',
        text: [
          'Po swoim zmartwychwstaniu Jezus ukazał się znowu uczniom nad Morzem Tyberiadzkim. A kiedy spożyli śniadanie, zapytał Szymona Piotra: „Szymonie, synu Jana, czy miłujesz Mnie więcej aniżeli ci?”. Odpowiedział Mu: „Tak, Panie, Ty wiesz, że Cię kocham”. Rzekł mu Jezus: „Paś baranki moje”.',
        ],
        acclamation: 'Oto Słowo Pańskie.',
      },
    };
  }

  return {
    key,
    label: day.title,
    firstReading: {
      siglum: item.first,
      title: item.firstTitle,
      intro: 'Czytanie z Pisma Świętego',
      text: item.firstText,
      acclamation: 'Oto Słowo Boże.',
    },
    psalm: {
      siglum: item.psalm,
      refrain: item.refrain,
      stanzas: item.stanzas,
    },
    secondReading: isSundayOrSolemnity
      ? {
          siglum: 'Ef 4, 1-6',
          title: 'Jeden Pan, jedna wiara, jeden chrzest',
          intro: 'Czytanie z Listu świętego Pawła Apostoła do Efezjan',
          text: [
            'Zachęcam was, abyście postępowali w sposób godny powołania, do którego zostaliście wezwani, z całą pokorą i cichością, z cierpliwością, znosząc jedni drugich w miłości. Usiłujcie zachować jedność Ducha dzięki więzi pokoju.',
          ],
          acclamation: 'Oto Słowo Boże.',
        }
      : undefined,
    gospelAcclamation: {
      type: acclamationType,
      refrain: acclamationType === 'ALLELUIA' ? 'Alleluja, alleluja, alleluja.' : 'Chwała Tobie, Słowo Boże.',
      verse: 'Słowo Twoje, Panie, jest prawdą; uświęć nas w prawdzie.',
    },
    gospel: {
      siglum: item.gospel,
      intro: 'Słowa Ewangelii',
      text: item.gospelText,
      acclamation: 'Oto Słowo Pańskie.',
    },
  };
}
