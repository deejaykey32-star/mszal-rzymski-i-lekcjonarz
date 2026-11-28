import { LiturgicalDay, MassFormulary } from '../types/liturgy';

const FORMULARIES: Record<string, MassFormulary> = {
  // === ADWENT ===
  ADVENT_SUN_1: {
    key: 'ADVENT_SUN_1',
    title: '1. Niedziela Adwentu',
    entranceAntiphon: 'Do Ciebie, Panie, wznoszę moją duszę; Tobie ufam, Boże mój, niech nie doznam zawodu. Niech nie tryumfują nade mną moi wrogowie, bo nikt z pokładających w Tobie nadzieję nie będzie zawstydzony. (Ps 25, 1-3)',
    collect: 'Wszechmogący Boże, spraw, abyśmy przez dobre uczynki wyszli naprzeciw przychodzącemu Chrystusowi, a stając po Jego prawicy w dniu sądu, posiedli Królestwo Niebieskie. Przez naszego Pana Jezusa Chrystusa, Twojego Syna, który z Tobą żyje i króluje w jedności Ducha Świętego, Bóg, przez wszystkie wieki wieków.',
    prayerOverOfferings: 'Przyjmij, Panie, dary, które składamy Ci z tego, czym nas obdarzyłeś; spraw, aby to, co teraz sprawujemy jako tajemnicę wiary, stało się dla nas rękojmią wiecznego odkupienia. Przez Chrystusa, Pana naszego.',
    communionAntiphon: 'Pan ześle swoje błogosławieństwo, a nasza ziemia wyda swój owoc. (Ps 85, 13)',
    prayerAfterCommunion: 'Panie, nasz Boże, niech udział w Twoich świętych tajemnicach przyniesie nam duchowy pożytek; już na ziemi ucz nas miłować dobra niebieskie i trwać przy tym, co nie przemija. Przez Chrystusa, Pana naszego.',
    recommendedPrefaceId: 'PREF_ADVENT_1',
  },
  ADVENT_SUN_2: {
    key: 'ADVENT_SUN_2',
    title: '2. Niedziela Adwentu',
    entranceAntiphon: 'Ludu Syjonu, oto Pan przyjdzie, aby zbawić narody; a głos Jego majestatu rozlegnie się w radości waszego serca. (Por. Iz 30, 19. 30)',
    collect: 'Boże wszechmogący i miłosierny, niech ziemskie troski nie przeszkadzają nam w dążeniu na spotkanie Twojego Syna; niech niebieska mądrość uczy nas właściwej oceny spraw doczesnych i prowadzi do jedności z Chrystusem. Który z Tobą żyje i króluje w jedności Ducha Świętego, Bóg, przez wszystkie wieki wieków.',
    prayerOverOfferings: 'Prosimy Cię, Panie, wejrzyj łaskawie na nasze pokorne modlitwy i ofiary; wspomóż naszą słabość swoim miłosierdziem, skoro sami nie mamy zasług, na których moglibyśmy polegać. Przez Chrystusa, Pana naszego.',
    communionAntiphon: 'Powstań, Jeruzalem, stań na wyżynie i spójrz na radość, która przychodzi do ciebie od twojego Boga. (Ba 5, 5; 4, 36)',
    prayerAfterCommunion: 'Nasyceni pokarmem duchowym, pokornie Cię prosimy, Panie: naucz nas przez udział w tej Eucharystii mądrze oceniać dobra ziemi i gorąco pragnąć dóbr wiecznych. Przez Chrystusa, Pana naszego.',
    recommendedPrefaceId: 'PREF_ADVENT_1',
  },
  ADVENT_SUN_3: {
    key: 'ADVENT_SUN_3',
    title: '3. Niedziela Adwentu (Gaudete)',
    entranceAntiphon: 'Radujcie się zawsze w Panu, jeszcze raz powtarzam: radujcie się! Pan jest blisko. (Flp 4, 4-5)',
    collect: 'Boże, Ty widzisz, z jaką wiarą Twój lud oczekuje świąt Narodzenia Pańskiego; spraw, abyśmy dostąpili radości tak wielkiego zbawienia i zawsze wysławiali je z czystym sercem oraz uroczystym uwielbieniem. Przez naszego Pana Jezusa Chrystusa, Twojego Syna, który z Tobą żyje i króluje w jedności Ducha Świętego, Bóg, przez wszystkie wieki wieków.',
    prayerOverOfferings: 'Panie, niech zawsze składana Tobie ofiara naszego oddania dopełnia zbawczego dzieła, które ustanowiłeś, i owocuje w nas mocą Twego odkupienia. Przez Chrystusa, Pana naszego.',
    communionAntiphon: 'Powiedzcie małoduszonym: Odwagi, nie bójcie się! Oto Bóg nasz przyjdzie i nas wybawi. (Por. Iz 35, 4)',
    prayerAfterCommunion: 'Błagamy Twoje miłosierdzie, Panie, niech ten Boski pokarm oczyści nas z grzechów i przygotuje nasze serca na nadchodzące święta. Przez Chrystusa, Pana naszego.',
    recommendedPrefaceId: 'PREF_ADVENT_1',
  },
  ADVENT_SUN_4: {
    key: 'ADVENT_SUN_4',
    title: '4. Niedziela Adwentu',
    entranceAntiphon: 'Niebiosa, spuśćcie rosę z góry, a obłoki niech wyleją Sprawiedliwego; niech otworzy się ziemia i zrodzi Zbawiciela. (Iz 45, 8)',
    collect: 'Wlej, prosimy Cię, Panie, swoją łaskę w nasze serca, abyśmy poznawszy przez zwiastowanie anielskie wcielenie Chrystusa, Twojego Syna, przez Jego mękę i krzyż zostali doprowadzeni do chwały zmartwychwstania. Przez naszego Pana Jezusa Chrystusa, Twojego Syna, który z Tobą żyje i króluje w jedności Ducha Świętego, Bóg, przez wszystkie wieki wieków.',
    prayerOverOfferings: 'Niech Duch Święty, który swoją mocą napełnił łono Najświętszej Maryi Dziewicy, uświęci te dary złożone na Twoim ołtarzu. Przez Chrystusa, Pana naszego.',
    communionAntiphon: 'Oto Panna pocznie i porodzi Syna, i nazwą Go imieniem Emmanuel. (Iz 7, 14)',
    prayerAfterCommunion: 'Wszechmogący Boże, otrzymaliśmy rękojmię wiecznego odkupienia; prosimy Cię, spraw, aby im bliżej jest dzień naszego zbawienia, tym gorliwiej wzrastała w nas miłość ku przychodzącemu Synowi Twojemu. Który żyje i króluje na wieki wieków.',
    recommendedPrefaceId: 'PREF_ADVENT_2',
  },
  ADVENT_DEC_17_24: {
    key: 'ADVENT_DEC_17_24',
    title: 'Okres Adwentu — Wielkie Antyfony „O”',
    entranceAntiphon: 'Weselcie się, niebiosa, i raduj się, ziemio, bo Pan nasz przychodzi i zlituje się nad swoimi ubogimi. (Por. Iz 49, 13)',
    collect: 'Boże, Stwórco i Odkupicielu człowieka, Ty chciałeś, aby Twoje Słowo przyjęło ludzkie ciało w łonie Dziewicy; wysłuchaj łaskawie naszych błagań i spraw, aby Twój Jednorodzony Syn, przyjmując naszą naturę, uczynił nas uczestnikami swego bóstwa. Który z Tobą żyje i króluje w jedności Ducha Świętego, Bóg, przez wszystkie wieki wieków.',
    prayerOverOfferings: 'Spójrz przychylnie, Panie, na dary złożone przez Twój Kościół i spraw, aby ten Sakrament napełnił nasze dusze uświęcającą mocą Ducha Świętego. Przez Chrystusa, Pana naszego.',
    communionAntiphon: 'Przyjdzie Ten, który jest oczekiwaniem narodów, a dom Pański napełni się chwałą. (Por. Ag 2, 7)',
    prayerAfterCommunion: 'Boże, w Twojej obecności spożyliśmy dary zbawienia; spraw, abyśmy z wdzięcznością oczekiwali na pełne objawienie się Twego miłosierdzia. Przez Chrystusa, Pana naszego.',
    recommendedPrefaceId: 'PREF_ADVENT_2',
  },

  // === NARODZENIE PAŃSKIE ===
  CHRISTMAS_DAY: {
    key: 'CHRISTMAS_DAY',
    title: 'Uroczystość Narodzenia Pańskiego',
    entranceAntiphon: 'Dziecię nam się narodziło, Syn został nam dany; na Jego barkach spoczęła władza, a imię Jego nazwą: Przedziwny Doradca, Bóg Mocny. (Iz 9, 5)',
    collect: 'Boże, Ty w przedziwny sposób stworzyłeś godność ludzkiej natury i jeszcze przedziwniej ją odnowiłeś; spraw, abyśmy uczestniczyli w bóstwie Twego Syna, który zechciał przyjąć nasze człowieczeństwo. Który z Tobą żyje i króluje w jedności Ducha Świętego, Bóg, przez wszystkie wieki wieków.',
    prayerOverOfferings: 'Panie, przyjmij łaskawie ofiarę dzisiejszej uroczystości, przez którą dokonało się nasze pełne pojednanie z Tobą i odnowił się kult prawdziwej pobożności. Przez Chrystusa, Pana naszego.',
    communionAntiphon: 'Wszystkie krańce ziemi ujrzały zbawienie naszego Boga. (Ps 98, 3)',
    prayerAfterCommunion: 'Miłosierny Boże, narodzony dzisiaj Zbawiciel świata stał się sprawcą naszego Bożego synostwa; niech On sam obdarzy nas także darem nieśmiertelności. Który żyje i króluje na wieki wieków.',
    recommendedPrefaceId: 'PREF_CHRISTMAS_1',
  },
  SOLEMNITY_MARY_MOTHER_OF_GOD: {
    key: 'SOLEMNITY_MARY_MOTHER_OF_GOD',
    title: 'Uroczystość Świętej Bożej Rodzicielki Maryi',
    entranceAntiphon: 'Witaj, Święta Rodzicielko, Ty wydałaś na świat Króla, który włada niebem i ziemią na wieki wieków.',
    collect: 'Boże, Ty przez dziewicze macierzyństwo Najświętszej Maryi Panny obdarzyłeś ludzi łaską wiecznego zbawienia; spraw, prosimy, abyśmy doznawali Jej orędownictwa, przez Nią bowiem otrzymaliśmy Dawcę życia, naszego Pana Jezusa Chrystusa, Twojego Syna. Który z Tobą żyje i króluje w jedności Ducha Świętego, Bóg, przez wszystkie wieki wieków.',
    prayerOverOfferings: 'Boże, Ty w swojej dobroci zaczynasz i doprowadzasz do końca wszelkie dobro; spraw, abyśmy w uroczystość Świętej Bożej Rodzicielki radowali się z zaczątków Twojej łaski i osiągnęli pełnię zbawienia. Przez Chrystusa, Pana naszego.',
    communionAntiphon: 'Jezus Chrystus wczoraj i dziś, ten sam także na wieki. (Hbr 13, 8)',
    prayerAfterCommunion: 'Z radością przyjęliśmy, Panie, niebieskie sakramenty; spraw, aby przyczyniły się one do naszego życia wiecznego, gdy wyznajemy, że Najświętsza Dziewica Maryja jest prawdziwą Matką Twojego Syna i Matką Kościoła. Przez Chrystusa, Pana naszego.',
    recommendedPrefaceId: 'PREF_BVM_1',
  },
  SOLEMNITY_EPIPHANY: {
    key: 'SOLEMNITY_EPIPHANY',
    title: 'Uroczystość Objawienia Pańskiego',
    entranceAntiphon: 'Oto nadchodzi Pan Władca, a w Jego ręku królestwo, moc i panowanie. (Por. Ml 3, 1)',
    collect: 'Boże, Ty w dniu dzisiejszym za przewodem gwiazdy objawiłeś Jednorodzonego Syna swego poganom; spraw łaskawie, abyśmy, którzy Cię już znamy przez wiarę, zostali doprowadzeni do oglądania blasku Twojego majestatu. Przez naszego Pana Jezusa Chrystusa, Twojego Syna, który z Tobą żyje i króluje w jedności Ducha Świętego, Bóg, przez wszystkie wieki wieków.',
    prayerOverOfferings: 'Wejrzyj łaskawie, Panie, na dary Twojego Kościoła, w których nie składa się już złota, kadzidła i mirry, lecz ofiaruje się i przyjmuje Tego, którego te dary oznaczały: Jezusa Chrystusa, naszego Pana. Który żyje i króluje na wieki wieków.',
    communionAntiphon: 'Ujrzeliśmy Jego gwiazdę na Wschodzie i przybyliśmy z darami oddać pokłon Panu. (Por. Mt 2, 2)',
    prayerAfterCommunion: 'Prosimy Cię, Panie, uprzedzaj nas zawsze i wszędzie światłem z wysoka, abyśmy tajemnicę, w której zechciałeś nas uczynić uczestnikami, pojmowali czystym sercem i przyjmowali z godną miłością. Przez Chrystusa, Pana naszego.',
    recommendedPrefaceId: 'PREF_EPIPHANY',
  },
  HOLY_FAMILY: {
    key: 'HOLY_FAMILY',
    title: 'Święto Świętej Rodziny',
    entranceAntiphon: 'Pasterze przybyli z pośpiechem i znaleźli Maryję, Józefa oraz Niemowlę leżące w żłobie. (Łk 2, 16)',
    collect: 'Boże, Ty w Świętej Rodzinie dałeś nam jaśniejący wzór życia; spraw łaskawie, abyśmy naśladując Jej cnoty domowe i więź wzajemnej miłości, radowali się wieczną nagrodą w domu Ojca. Przez Chrystusa, Pana naszego.',
    prayerOverOfferings: 'Składamy Ci, Panie, ofiarę pojednania i pokornie prosimy, abyś za wstawiennictwem Bogarodzicy Dziewicy i św. Józefa umocnił nasze rodziny w swojej łasce i pokoju. Przez Chrystusa, Pana naszego.',
    communionAntiphon: 'Nasz Bóg ukazał się na ziemi i zamieszkał pośród ludzi. (Ba 3, 38)',
    prayerAfterCommunion: 'Ojcze pełen dobroci, posileni niebieskim pokarmem, prosimy Cię, spraw, abyśmy naśladowali przykład Świętej Rodziny i po próbach ziemskiego życia spotkali się w Jej wiecznej społeczności. Przez Chrystusa, Pana naszego.',
    recommendedPrefaceId: 'PREF_CHRISTMAS_1',
  },
  BAPTISM_OF_LORD: {
    key: 'BAPTISM_OF_LORD',
    title: 'Święto Chrztu Pańskiego',
    entranceAntiphon: 'Gdy Pan został ochrzczony, otwarło się niebo, Duch Święty zstąpił na Niego jak gołębica i rozległ się głos Ojca: Ten jest mój Syn umiłowany, w którym mam upodobanie. (Por. Mt 3, 16-17)',
    collect: 'Wszechmogący, wieczny Boże, gdy Chrystus przyjmował chrzest w Jordanie i zstąpił na Niego Duch Święty, uroczyście ogłosiłeś Go swoim umiłowanym Synem; spraw, aby Twoje przybrane dzieci odrodzone z wody i Ducha Świętego zawsze trwały w Twoim upodobaniu. Przez Chrystusa, Pana naszego.',
    prayerOverOfferings: 'Przyjmij, Panie, dary, które składamy w święto objawienia się Twojego umiłowanego Syna, aby ofiara wiernych stała się udziałem w Ofierze Tego, który zgładził grzechy świata. Który żyje i króluje na wieki wieków.',
    communionAntiphon: 'Oto Ten, o którym mówił Jan: Ujrzałem i zaświadczyłem, że On jest Synem Bożym. (Por. J 1, 32. 34)',
    prayerAfterCommunion: 'Nasyceni świętym darem, błagamy Twoje miłosierdzie, Panie: daj nam wiernie słuchać Twojego Jednorodzonego Syna, abyśmy nie tylko z imienia, lecz i w prawdzie byli dziećmi Bożymi. Przez Chrystusa, Pana naszego.',
    recommendedPrefaceId: 'PREF_EPIPHANY',
  },

  // === WIELKI POST I TRIDUUM ===
  ASH_WEDNESDAY: {
    key: 'ASH_WEDNESDAY',
    title: 'Środa Popielcowa',
    entranceAntiphon: 'Panie, Ty litujesz się nade wszystkimi i nie masz wstrętu do niczego, co stworzyłeś; nie pamiętasz grzechów ludzkich, gdy się nawracają, bo Ty jesteś Panem, Bogiem naszym. (Mdr 11, 24. 25. 27)',
    collect: 'Panie, spraw, abyśmy świętym postem rozpoczęli czas wielkopostnych zmagań i przez praktykę wyrzeczenia zyskali moc do walki przeciw duchowym pokusom. Przez naszego Pana Jezusa Chrystusa, Twojego Syna, który z Tobą żyje i króluje w jedności Ducha Świętego, Bóg, przez wszystkie wieki wieków.',
    prayerOverOfferings: 'Panie, składając uroczyście ofiarę na początku Wielkiego Postu, prosimy Cię, abyśmy przez uczynki pokuty i miłości powstrzymali się od złych skłonności i oczyszczeni z win godnie obchodzili mękę Twojego Syna. Który żyje i króluje na wieki wieków.',
    communionAntiphon: 'Kto rozważa prawo Pańskie dniem i nocą, wyda swój owoc w stosownym czasie. (Ps 1, 2-3)',
    prayerAfterCommunion: 'Niech przyjęty przez nas Sakrament wspomaga nas, Panie, aby nasz post był miły Tobie i służył naszemu duchowemu uzdrowieniu. Przez Chrystusa, Pana naszego.',
    recommendedPrefaceId: 'PREF_LENT_1',
  },
  PALM_SUNDAY: {
    key: 'PALM_SUNDAY',
    title: 'Niedziela Palmowa Męki Pańskiej',
    entranceAntiphon: 'Hosanna Synowi Dawida! Błogosławiony Ten, który przychodzi w imię Pańskie. Król Izraela! Hosanna na wysokości! (Por. Mt 21, 9)',
    collect: 'Wszechmogący, wieczny Boże, aby dać ludziom przykład pokory do naśladowania, sprawiłeś, że nasz Zbawiciel przyjął ludzkie ciało i poniósł śmierć krzyżową; udziel nam łaskawie pojąć naukę Jego cierpienia i dostąpić udziału w zmartwychwstaniu. Przez Chrystusa, Pana naszego.',
    prayerOverOfferings: 'Przez mękę Jednorodzonego Syna Twojego niech zbliży się ku nam, Panie, Twoje przebaczenie; choć nie zasługujemy na nie własnymi czynami, niech wyjedna je nam ta jedyna Ofiara. Przez Chrystusa, Pana naszego.',
    communionAntiphon: 'Ojcze, jeśli nie może ominąć Mnie ten kielich, bym go nie wypił, niech się stanie wola Twoja. (Mt 26, 42)',
    prayerAfterCommunion: 'Posileni tym świętym darem, pokornie Cię prosimy, Panie: jak przez śmierć Twojego Syna pozwoliłeś nam mieć nadzieję na to, w co wierzymy, tak przez Jego zmartwychwstanie doprowadź nas do celu, ku któremu zmierzamy. Przez Chrystusa, Pana naszego.',
    recommendedPrefaceId: 'PREF_PASSION_1',
  },
  HOLY_THURSDAY: {
    key: 'HOLY_THURSDAY',
    title: 'Wielki Czwartek — Msza Wieczerzy Pańskiej',
    entranceAntiphon: 'Chlubą naszą jest krzyż naszego Pana Jezusa Chrystusa; w Nim jest nasze zbawienie, życie i zmartwychwstanie, przez Niego zostaliśmy zbawieni i wyzwoleni. (Por. Ga 6, 14)',
    collect: 'Boże, zgromadziliśmy się na najświętszej wieczerzy, podczas której Twój Jednorodzony Syn, mając wydać się na śmierć, przekazał Kościołowi nową, wieczną Ofiarę i ucztę swojej miłości; spraw, abyśmy z tak wielkiego misterium czerpali pełnię miłości i życia. Przez Chrystusa, Pana naszego.',
    prayerOverOfferings: 'Spraw, prosimy, Panie, abyśmy godnie uczestniczyli w tych świętych tajemnicach; za każdym razem bowiem, gdy sprawujemy pamiątkę tej Ofiary, spełnia się dzieło naszego odkupienia. Przez Chrystusa, Pana naszego.',
    communionAntiphon: 'To jest Ciało moje, które za was będzie wydane; ten kielich jest Nowym Przymierzem we Krwi mojej — mówi Pan. Czyńcie to na moją pamiątkę. (1 Kor 11, 24-25)',
    prayerAfterCommunion: 'Wszechmogący Boże, spraw, abyśmy posileni dzisiaj ucztą Twojego Syna w tym życiu doczesnym, zasłużyli na udział w wiecznej uczcie w Twoim Królestwie. Przez Chrystusa, Pana naszego.',
    recommendedPrefaceId: 'PREF_EUCHARIST_1',
  },
  GOOD_FRIDAY: {
    key: 'GOOD_FRIDAY',
    title: 'Wielki Piątek Męki Pańskiej',
    entranceAntiphon: 'Wspomnij, Panie, na Twoje miłosierdzie i chroń nieustannie swoje dzieci, dla których Chrystus, Twój Syn, ustanowił przez swoją Krew tajemnicę paschalną.',
    collect: 'Wspomnij, Panie, na swoje miłosierdzie i uświęcaj nieustannie swoje sługi, dla których Chrystus, Twój Syn, przez przelanie własnej Krwi ustanowił misterium paschalne. Który żyje i króluje na wieki wieków.',
    prayerOverOfferings: 'W Wielki Piątek nie sprawuje się Eucharystii — w czasie Komunii rozdaje się Najświętszy Sakrament konsekrowany w Wielki Czwartek.',
    communionAntiphon: 'Chrystus został ofiarowany jako nasza Pascha. (1 Kor 5, 7)',
    prayerAfterCommunion: 'Wszechmogący, wieczny Boże, Ty odnowiłeś nas przez błogosławioną śmierć i zmartwychwstanie Chrystusa; zachowaj w nas dzieło swojego miłosierdzia, abyśmy przez udział w tym misterium żyli nieustannie oddani Tobie. Przez Chrystusa, Pana naszego.',
    recommendedPrefaceId: 'PREF_PASSION_1',
  },
  EASTER_VIGIL: {
    key: 'EASTER_VIGIL',
    title: 'Wigilia Paschalna w Świętą Noc',
    entranceAntiphon: 'Światło Chrystusa! — Bogu niech będą dzięki.',
    collect: 'Boże, Ty rozświetlasz tę najświętszą noc chwałą zmartwychwstania Pańskiego; obudź w swoim Kościele ducha przybrania za dzieci, abyśmy odnowieni na duszy i ciele czystym sercem Tobie służyli. Przez Chrystusa, Pana naszego.',
    prayerOverOfferings: 'Przyjmij, Panie, prosimy, modlitwy Twojego ludu razem ze złożonymi darami ofiarnymi, aby to, co rozpoczęło się od misteriów paschalnych, stało się dla nas za Twoją sprawą lekiem na wieczność. Przez Chrystusa, Pana naszego.',
    communionAntiphon: 'Chrystus został ofiarowany jako nasza Pascha; dlatego obchodźmy nasze święto w czystości i prawdzie, alleluja. (1 Kor 5, 7-8)',
    prayerAfterCommunion: 'Wylej na nas, Panie, Ducha Twojej miłości i tych, których posiliłeś wielkanocnymi sakramentami, zjednocz w swojej dobroci jednym sercem. Przez Chrystusa, Pana naszego.',
    recommendedPrefaceId: 'PREF_EASTER_1',
  },

  // === WIELKANOC I OKRES WIELKANOCNY ===
  EASTER_SUNDAY: {
    key: 'EASTER_SUNDAY',
    title: 'Uroczystość Zmartwychwstania Pańskiego',
    entranceAntiphon: 'Zmartwychwstałem i zawsze jestem z Tobą, alleluja; położyłeś na mnie swoją rękę, alleluja; przedziwna jest Twoja mądrość, alleluja, alleluja. (Por. Ps 139, 18. 5-6)',
    collect: 'Boże, Ty w dniu dzisiejszym przez Jednorodzonego Syna swego pokonałeś śmierć i otworzyłeś nam bramy wieczności; spraw, abyśmy wsparci Twoją łaską zrealizowali pragnienia, które sam wzbudzasz w naszych sercach. Przez Chrystusa, Pana naszego.',
    prayerOverOfferings: 'Z pełnią paschalnej radości składamy Ci, Panie, Ofiarę, przez którą Twój Kościół przedziwnie się odradza i karmi. Przez Chrystusa, Pana naszego.',
    communionAntiphon: 'Chrystus został ofiarowany jako nasza Pascha; dlatego świętujmy w szczerości i prawdzie, alleluja. (1 Kor 5, 7-8)',
    prayerAfterCommunion: 'Zachowaj, Boże, swój Kościół w nieustannej opiece, aby odnowiony przez misteria paschalne osiągnął chwałę zmartwychwstania. Przez Chrystusa, Pana naszego.',
    recommendedPrefaceId: 'PREF_EASTER_1',
  },
  EASTER_SUN_2: {
    key: 'EASTER_SUN_2',
    title: '2. Niedziela Wielkanocna, czyli Miłosierdzia Bożego',
    entranceAntiphon: 'Jak nowo narodzone niemowlęta pragnijcie duchowego, niesfałszowanego mleka, abyście dzięki niemu wzrastali ku zbawieniu, alleluja. (1 P 2, 2)',
    collect: 'Boże wiecznego miłosierdzia, Ty w dorocznych świętach paschalnych ożywiasz wiarę poświęconego Ci ludu; pomnóż łaskę, którą nas obdarzyłeś, abyśmy wszyscy pojęli jeszcze głębiej, jak wielki chrzest nas obmył, jak potężny Duch nas odrodził i jak drogocenna Krew nas odkupiła. Przez Chrystusa, Pana naszego.',
    prayerOverOfferings: 'Przyjmij, Panie, dary swojego ludu, aby ci, którzy zostali odrodzeni przez wyznanie Twojego imienia i chrzest, osiągnęli wieczne szczęście. Przez Chrystusa, Pana naszego.',
    communionAntiphon: 'Wyciągnij rękę swoją i poznaj ślady gwoździ, i nie bądź niedowiarkiem, lecz wierzącym, alleluja. (Por. J 20, 27)',
    prayerAfterCommunion: 'Wszechmogący Boże, spraw, aby łaska wielkanocnego Sakramentu, który przyjęliśmy, zawsze trwała w naszych sercach. Przez Chrystusa, Pana naszego.',
    recommendedPrefaceId: 'PREF_EASTER_1',
  },
  ASCENSION: {
    key: 'ASCENSION',
    title: 'Uroczystość Wniebowstąpienia Pańskiego',
    entranceAntiphon: 'Mężowie z Galilei, dlaczego stoicie i wpatrujecie się w niebo? Ten Jezus, który został od was wzięty do nieba, przyjdzie tak samo, jak widzieliście Go wstępującego do nieba, alleluja. (Dz 1, 11)',
    collect: 'Wszechmogący Boże, spraw, abyśmy radowali się z głębi serca i dziękowali Ci z pobożnym uwielbieniem, albowiem Wniebowstąpienie Chrystusa, Twojego Syna, jest naszym wywyższeniem; dokąd zaś odeszła Głowa, tam wezwani są w nadziei członkowie Kościoła. Przez Chrystusa, Pana naszego.',
    prayerOverOfferings: 'Składamy Ci, Panie, tę Ofiarę podczas wniebowstąpienia Twojego Syna; spraw łaskawie, abyśmy przez tę świętą wymianę darów wznieśli się ku niebieskiej chwale. Przez Chrystusa, Pana naszego.',
    communionAntiphon: 'Oto Ja jestem z wami przez wszystkie dni, aż do skończenia świata, alleluja. (Mt 28, 20)',
    prayerAfterCommunion: 'Wszechmogący i wieczny Boże, który pozwalasz nam już na ziemi uczestniczyć w darach niebieskich, spraw, aby nasze serca wznosiły się ku górze, gdzie przebywa Chrystus złączony z naszą naturą. Który żyje i króluje na wieki wieków.',
    recommendedPrefaceId: 'PREF_ASCENSION',
  },
  PENTECOST: {
    key: 'PENTECOST',
    title: 'Uroczystość Zesłania Ducha Świętego',
    entranceAntiphon: 'Duch Pański napełnił okrąg ziemi, alleluja; Ten, który wszystko obejmuje, zna każdy głos, alleluja, alleluja, alleluja. (Mdr 1, 7)',
    collect: 'Boże, Ty w dzisiejszą uroczystość przez tajemnicę Zesłania Ducha Świętego uświęcasz cały swój Kościół pośród wszystkich ludów i narodów; ześlij dary tegoż Ducha na całą ziemię i dokonaj dziś w sercach wiernych tych cudów, które zdziałałeś na początku głoszenia Ewangelii. Przez naszego Pana Jezusa Chrystusa, Twojego Syna, który z Tobą żyje i króluje w jedności Ducha Świętego, Bóg, przez wszystkie wieki wieków.',
    prayerOverOfferings: 'Spraw, prosimy, Panie, aby Duch Święty, zgodnie z obietnicą Twojego Syna, ukazał nam głębię tej Ofiary i wprowadził nas w całą prawdę. Przez Chrystusa, Pana naszego.',
    communionAntiphon: 'Wszyscy zostali napełnieni Duchem Świętym i głosili wielkie dzieła Boże, alleluja. (Dz 2, 4. 11)',
    prayerAfterCommunion: 'Boże, Ty obdarzasz swój Kościół dobrami z nieba; zachowaj w nas łaskę, której udzieliłeś, aby zawsze trwał w nas ogień daru Ducha Świętego i aby ten duchowy pokarm pomnażał w nas owoce wiecznego zbawienia. Przez Chrystusa, Pana naszego.',
    recommendedPrefaceId: 'PREF_PENTECOST',
  },

  // === UROCZYSTOŚCI PAŃSKIE I MARYJNE W OKRESIE ZWYKŁYM ===
  MARY_MOTHER_OF_CHURCH: {
    key: 'MARY_MOTHER_OF_CHURCH',
    title: 'Święto Najświętszej Maryi Panny Matki Kościoła',
    entranceAntiphon: 'Uczniowie trwali jednomyślnie na modlitwie razem z niewiastami i z Maryją, Matką Jezusa. (Dz 1, 14)',
    collect: 'Boże, Ojcze miłosierdzia, Twój Jednorodzony Syn, wisząc na krzyżu, oddał nam swoją Matkę, Najświętszą Dziewicę Maryję, za naszą Matkę; spraw, aby Twój Kościół, wspierany Jej macierzyńską miłością, wzrastał w świętości i gromadził wszystkie narody w jedności wiary. Przez Chrystusa, Pana naszego.',
    prayerOverOfferings: 'Przyjmij, Panie, nasze dary i spraw, aby za sprawą tej Eucharystii oraz wstawiennictwa Maryi, Matki Kościoła, wzrastała w nas miłość do Twojego Syna. Przez Chrystusa, Pana naszego.',
    communionAntiphon: 'Gdy Jezus ujrzał Matkę i stojącego obok ucznia, rzekł do Matki: „Niewiasto, oto syn Twój”. (J 19, 26)',
    prayerAfterCommunion: 'Przyjęliśmy rękojmię zbawienia i życia; pokornie błagamy Cię, Panie, aby Kościół, wsparty modlitwą Najświętszej Maryi Panny, swojej Matki, głosił wszystkim narodom Ewangelię. Przez Chrystusa, Pana naszego.',
    recommendedPrefaceId: 'PREF_BVM_1',
  },
  HOLY_TRINITY: {
    key: 'HOLY_TRINITY',
    title: 'Uroczystość Najświętszej Trójcy',
    entranceAntiphon: 'Błogosławiony niech będzie Bóg Ojciec i Jednorodzony Syn Boży, i Duch Święty, bo okazał nam swoje miłosierdzie.',
    collect: 'Boże Ojcze, który posłałeś na świat Słowo prawdy i Ducha uświęcenia, aby objawić ludziom swoją przedziwną tajemnicę; spraw, abyśmy w wyznawaniu prawdziwej wiary poznawali chwałę wiecznej Trójcy i uwielbiali Jej Jedność w potędze majestatu. Przez naszego Pana Jezusa Chrystusa, Twojego Syna, który z Tobą żyje i króluje w jedności Ducha Świętego, Bóg, przez wszystkie wieki wieków.',
    prayerOverOfferings: 'Uświęć, Panie, nasz Boże, przez wezwanie Twojego świętego imienia dary złożone na tej ofierze, i przez nie uczyń nas samych wiecznym darem dla Ciebie. Przez Chrystusa, Pana naszego.',
    communionAntiphon: 'Ponieważ jesteście synami, Bóg wysłał do serc naszych Ducha Syna swego, który woła: Abba, Ojcze! (Ga 4, 6)',
    prayerAfterCommunion: 'Panie, nasz Boże, niech przyjęcie tego Sakramentu i wyznanie wiary w wieczną i świętą Trójcę oraz Jej niepodzielną Jedność przyniesie nam zbawienie duszy i ciała. Przez Chrystusa, Pana naszego.',
    recommendedPrefaceId: 'PREF_TRINITY',
  },
  CORPUS_CHRISTI: {
    key: 'CORPUS_CHRISTI',
    title: 'Uroczystość Najświętszego Ciała i Krwi Chrystusa',
    entranceAntiphon: 'Karmił ich najczystszą pszenicą i sycił miodem ze skały, alleluja. (Ps 81, 17)',
    collect: 'Boże, Ty w Najświętszym Sakramencie zostawiłeś nam pamiątkę swojej Męki; daj nam, prosimy, tak czcić święte tajemnice Ciała i Krwi Twojej, abyśmy nieustannie doznawali w sobie owoców Twojego odkupienia. Który żyjesz i królujesz na wieki wieków.',
    prayerOverOfferings: 'Udziel łaskawie swojemu Kościołowi, Panie, darów jedności i pokoju, które w mistyczny sposób oznaczają składane dziś dary chleba i wina. Przez Chrystusa, Pana naszego.',
    communionAntiphon: 'Kto spożywa moje Ciało i pije moją Krew, trwa we Mnie, a Ja w nim — mówi Pan. (J 6, 56)',
    prayerAfterCommunion: 'Spraw, prosimy Cię, Panie, abyśmy nasycili się wiecznym oglądaniem Twojego bóstwa, które zapowiada teraz czasowe spożywanie Twojego drogocennego Ciała i Krwi. Który żyjesz i króluje na wieki wieków.',
    recommendedPrefaceId: 'PREF_EUCHARIST_1',
  },
  CHRIST_THE_KING: {
    key: 'CHRIST_THE_KING',
    title: 'Uroczystość Jezusa Chrystusa, Króla Wszechświata',
    entranceAntiphon: 'Godzien jest Baranek, który został zabity, przyjąć moc, bogactwo, mądrość, potęgę i cześć; Jemu chwała i panowanie na wieki wieków. (Ap 5, 12; 1, 6)',
    collect: 'Wszechmogący, wieczny Boże, Ty chciałeś wszystko odnowić w Twoim umiłowanym Synu, Królu wszechświata; spraw łaskawie, aby całe stworzenie, wyzwolone z niewoli, służyło Twojemu majestatowi i bez końca Cię wychwalało. Przez Chrystusa, Pana naszego.',
    prayerOverOfferings: 'Składamy Ci, Panie, Ofiarę naszego pojednania z Tobą i pokornie prosimy, aby Twój Syn dał wszystkim narodom dary jedności i pokoju. Który żyje i króluje na wieki wieków.',
    communionAntiphon: 'Pan zasiada jako Król na wieki; Pan obdarzy swój lud pokojem. (Ps 29, 10-11)',
    prayerAfterCommunion: 'Przyjęliśmy pokarm nieśmiertelności i prosimy Cię, Panie: daj nam, którzy chlubimy się służbą pod sztandarami Chrystusa Króla, królować z Nim na wieki w niebieskiej ojczyźnie. Który żyje i króluje na wieki wieków.',
    recommendedPrefaceId: 'PREF_CHRIST_THE_KING',
  },

  // === WYBRANE UROCZYSTOŚCI I ŚWIĘTA W POLSCE ===
  SOLEMNITY_BVM_QUEEN_OF_POLAND: {
    key: 'SOLEMNITY_BVM_QUEEN_OF_POLAND',
    title: 'Uroczystość Najświętszej Maryi Panny Królowej Polski',
    entranceAntiphon: 'Po prawej Twojej ręce stoi Królowa w złocistym stroju. (Ps 45, 10)',
    collect: 'Boże, Ty dałeś narodowi polskiemu w Najświętszej Maryi Pannie przedziwną pomoc i obronę; spraw łaskawie za Jej wstawiennictwem, aby nasza Ojczyzna cieszyła się pokojem, a Kościół bezpiecznie służył Tobie w wolności. Przez Chrystusa, Pana naszego.',
    prayerOverOfferings: 'Przyjmij, Panie, dary Twojego ludu, które składamy ku czci Najświętszej Maryi Panny, Królowej Polski, i spraw, aby wyjednała nam ona u Twojego Syna dar jedności i pokoju. Przez Chrystusa, Pana naszego.',
    communionAntiphon: 'Błogosławiona jesteś, Maryjo, któraś uwierzyła, że spełnią się słowa powiedziane Ci od Pana. (Por. Łk 1, 45)',
    prayerAfterCommunion: 'Posileni Ciałem i Krwią Twojego Syna, prosimy Cię, Panie, abyśmy pod opieką Maryi, naszej Królowej, wytrwale podążali drogą Ewangelii. Przez Chrystusa, Pana naszego.',
    recommendedPrefaceId: 'PREF_BVM_1',
  },
  SOLEMNITY_BVM_CZESTOCHOWA: {
    key: 'SOLEMNITY_BVM_CZESTOCHOWA',
    title: 'Uroczystość Najświętszej Maryi Panny Częstochowskiej',
    entranceAntiphon: 'Radujmy się wszyscy w Panu, obchodząc święto ku czci Najświętszej Maryi Panny, z której narodzenia radują się Aniołowie.',
    collect: 'Boże, Ty w jasnogórskim wizerunku dałeś naszemu narodowi Najświętszą Dziewicę Maryję jako Matkę i Opiekunkę; spraw, abyśmy zapatrzeni w Jej wierność Słowu Bożemu zawsze pełnili to, czego uczy nas Twój Syn, Jezus Chrystus. Który z Tobą żyje i króluje w jedności Ducha Świętego, Bóg, przez wszystkie wieki wieków.',
    prayerOverOfferings: 'Wejrzyj, Panie, na naszą ofiarę i przez zasługi Twojego Syna oraz wstawiennictwo Matki Jasnogórskiej uświęć nasze codzienne wysiłki. Przez Chrystusa, Pana naszego.',
    communionAntiphon: 'Zróbcie wszystko, cokolwiek wam powie Syn mój. (Por. J 2, 5)',
    prayerAfterCommunion: 'Panie, nasz Boże, niech udział w tej Eucharystii umocni naszą wiarę i zachowa nas w wierności nauce Twojego Syna za przyczyną Najświętszej Maryi Panny Częstochowskiej. Przez Chrystusa, Pana naszego.',
    recommendedPrefaceId: 'PREF_BVM_1',
  },
  SOLEMNITY_ALL_SAINTS: {
    key: 'SOLEMNITY_ALL_SAINTS',
    title: 'Uroczystość Wszystkich Świętych',
    entranceAntiphon: 'Radujmy się wszyscy w Panu, obchodząc dzisiejszą uroczystość ku czci wszystkich Świętych; z ich chwały cieszą się Aniołowie i razem wysławiają Syna Bożego.',
    collect: 'Wszechmogący, wieczny Boże, Ty pozwalasz nam w jednej uroczystości czcić zasługi wszystkich Twoich Świętych; spraw, prosimy, abyśmy wsparci tak licznym wstawiennictwem otrzymali upragnioną obfitość Twojego miłosierdzia. Przez Chrystusa, Pana naszego.',
    prayerOverOfferings: 'Niech będą Ci miłe, Panie, dary, które składamy na cześć wszystkich Świętych; ufamy, że ci, którzy już cieszą się pełnią nieśmiertelnego życia, troszczą się o nasze zbawienie. Przez Chrystusa, Pana naszego.',
    communionAntiphon: 'Błogosławieni czystego serca, albowiem oni Boga oglądać będą; błogosławieni, którzy wprowadzają pokój, albowiem będą nazwani synami Bożymi. (Mt 5, 8-10)',
    prayerAfterCommunion: 'Uwielbiamy Cię, Boże, przedziwny jedynie w swoich Świętych; dziękując za dar niebieskiego stołu, prosimy o łaskę miłości, która prowadzi do udziału w ich dziedzictwie. Przez Chrystusa, Pana naszego.',
    recommendedPrefaceId: 'PREF_SAINTS_1',
  },
  ALL_SOULS: {
    key: 'ALL_SOULS',
    title: 'Wspomnienie Wszystkich Wiernych Zmarłych',
    entranceAntiphon: 'Jak Jezus umarł i zmartwychwstał, tak też Bóg wyprowadzi z Nim tych, którzy zasnęli w Jezusie. (Por. 1 Tes 4, 14)',
    collect: 'Boże, wysłuchaj łaskawie naszych modlitw, aby gdy rośnie nasza wiara w zmartwychwstanie Twojego Syna, umacniała się także nasza nadzieja na zmartwychwstanie Twoich zmarłych sług i służebnic. Przez Chrystusa, Pana naszego.',
    prayerOverOfferings: 'Wejrzyj łaskawie, Panie, na te złożone dary, aby Twoi zmarli słudzy zostali doprowadzeni do chwały Twojego Syna, z którym jednoczymy się w tej wielkiej tajemnicy miłości. Przez Chrystusa, Pana naszego.',
    communionAntiphon: 'Ja jestem zmartwychwstaniem i życiem; kto we Mnie wierzy, choćby i umarł, żyć będzie. (J 11, 25-26)',
    prayerAfterCommunion: 'Prosimy Cię, Panie, udziel zmarłym braciom i siostrom mieszkania światła i pokoju, gdyż sprawowaliśmy za nich tę paschalną Ofiarę. Przez Chrystusa, Pana naszego.',
    recommendedPrefaceId: 'PREF_DEAD_1',
  },
  FEAST_ST_ANDREW: {
    key: 'FEAST_ST_ANDREW',
    title: 'Święto św. Andrzeja Apostoła',
    entranceAntiphon: 'Nad Morzem Galilejskim ujrzał Pan dwóch braci: Piotra i Andrzeja, i wezwał ich: Pójdźcie za Mną, a uczynię was rybakami ludzi. (Por. Mt 4, 18-19)',
    collect: 'Pokornie błagamy Twój majestat, Panie: jak święty Andrzej Apostoł stał się głosicielem Ewangelii i pasterzem Twojego Kościoła, tak niech będzie dla nas nieustannym orędownikiem przed Tobą. Przez naszego Pana Jezusa Chrystusa, Twojego Syna, który z Tobą żyje i króluje w jedności Ducha Świętego, Bóg, przez wszystkie wieki wieków.',
    prayerOverOfferings: 'Wszechmogący Boże, spraw, aby złożone na ołtarzu dary w święto świętego Andrzeja wyjednały życie dla naszych dusz, gdy z radością wspominamy jego apostolskie świadectwo. Przez Chrystusa, Pana naszego.',
    communionAntiphon: 'Andrzej rzekł do swojego brata Szymona: Znaleźliśmy Mesjasza, to znaczy Chrystusa, i przyprowadził go do Jezusa. (Por. J 1, 41-42)',
    prayerAfterCommunion: 'Niech przyjęty przez nas Sakrament umocni nas, Panie, abyśmy za przykładem świętego Andrzeja, który przez udział w śmierci Chrystusa doszedł do chwały, trwali z Tobą na wieki. Przez Chrystusa, Pana naszego.',
    recommendedPrefaceId: 'PREF_APOSTLES',
  },
  SOLEMNITY_IMMACULATE_CONCEPTION: {
    key: 'SOLEMNITY_IMMACULATE_CONCEPTION',
    title: 'Uroczystość Niepokalanego Poczęcia NMP',
    entranceAntiphon: 'Ogromnie się weselę w Panu, dusza moja raduje się w moim Bogu, bo przyodział mnie w szaty zbawienia i okrył płaszczem sprawiedliwości. (Iz 61, 10)',
    collect: 'Boże, Ty przez Niepokalane Poczęcie Najświętszej Dziewicy przygotowałeś swojemu Synowi godne mieszkanie i zachowałeś Ją od wszelkiej zmazy grzechu na mocy przewidzianej Jego śmierci; spraw, abyśmy i my oczyszczeni przez Jej wstawiennictwo mogli dojść do Ciebie. Przez Chrystusa, Pana naszego.',
    prayerOverOfferings: 'Przyjmij łaskawie, Panie, zbawczą Ofiarę, którą Ci składamy w uroczystość Niepokalanego Poczęcia Najświętszej Maryi Panny; tak jak Ona została wolna od wszelkiej winy, tak nas przez Jej orędownictwo uwolnij od grzechów. Przez Chrystusa, Pana naszego.',
    communionAntiphon: 'Wspaniałe rzeczy mówiono o Tobie, Maryjo, bo wielkich dzieł dokonał w Tobie Wszechmogący.',
    prayerAfterCommunion: 'Panie, nasz Boże, niech ten Sakrament uleczy w nas rany po grzechu pierworodnym, przed którym ustrzegłeś Najświętszą Dziewicę w Jej Niepokalanym Poczęciu. Przez Chrystusa, Pana naszego.',
    recommendedPrefaceId: 'PREF_BVM_IMMACULATE',
  },

  // === TEKSTY WSPÓLNE (COMMUNIA) ===
  COMMON_BVM: {
    key: 'COMMON_BVM',
    title: 'Wspólna o Najświętszej Maryi Pannie',
    entranceAntiphon: 'Radujmy się w Panu, oddając cześć Najświętszej Maryi Dziewicy, Matce naszego Pana Jezusa Chrystusa.',
    collect: 'Panie, nasz Boże, spraw, aby Twoje sługi cieszyły się trwałym zdrowiem duszy i ciała, a za przyczyną Najświętszej Maryi zawsze Dziewicy zostały wyzwolone z doczesnych utrapień i osiągnęły wieczną radość. Przez Chrystusa, Pana naszego.',
    prayerOverOfferings: 'Przyjmij, Panie, dary Twojego ludu i przez wstawiennictwo Bogarodzicy Maryi przemień nasze serca ku Twojej chwale. Przez Chrystusa, Pana naszego.',
    communionAntiphon: 'Błogosławione łono, które nosiło Syna Ojca Przedwiecznego. (Por. Łk 11, 27)',
    prayerAfterCommunion: 'Posileni darem wiecznego odkupienia, prosimy Cię, Panie, abyśmy za wstawiennictwem Matki Twojego Syna zawsze wzrastali w wierze i miłości. Przez Chrystusa, Pana naszego.',
    recommendedPrefaceId: 'PREF_BVM_1',
  },
  COMMON_MARTYRS: {
    key: 'COMMON_MARTYRS',
    title: 'Wspólna o Męczennikach',
    entranceAntiphon: 'Sprawiedliwi wołali, a Pan ich wysłuchał i ocalił ze wszystkich udręk. (Ps 34, 18)',
    collect: 'Wszechmogący i miłosierny Boże, który udzieliłeś świętym męczennikom zwycięstwa nad cierpieniem; spraw, abyśmy obchodząc ich wspomnienie, zachowali niezachwianą wiarę w trudnościach tego życia. Przez Chrystusa, Pana naszego.',
    prayerOverOfferings: 'Uświęć, Panie, złożone przez nas dary i za wstawiennictwem świętych męczenników wejrzyj łaskawie na swój Kościół. Przez Chrystusa, Pana naszego.',
    communionAntiphon: 'Kto chce pójść za Mną, niech się zaprze samego siebie, niech weźmie krzyż swój i niech Mnie naśladuje. (Mt 16, 24)',
    prayerAfterCommunion: 'Panie, niech przyjęte przez nas święte tajemnice, które były źródłem męstwa dla Twoich męczenników, umacniają nas w wierności Twoim przykazaniom. Przez Chrystusa, Pana naszego.',
    recommendedPrefaceId: 'PREF_MARTYRS',
  },
  COMMON_PASTORS: {
    key: 'COMMON_PASTORS',
    title: 'Wspólna o Pasterzach',
    entranceAntiphon: 'Dam wam pasterzy według mojego serca, którzy będą was paść wiedzą i mądrością. (Jr 3, 15)',
    collect: 'Boże, Ty dajesz swojemu ludowi gorliwych pasterzy na wzór Chrystusa Dobrego Pasterza; spraw za wstawiennictwem dzisiejszego Patrona, aby Twój Kościół zawsze wzrastał w wierze i świętości. Przez Chrystusa, Pana naszego.',
    prayerOverOfferings: 'Wejrzyj łaskawie, Panie, na złożoną Ofiarę i udziel swojemu ludowi pokoju oraz jedności w prawdzie. Przez Chrystusa, Pana naszego.',
    communionAntiphon: 'Dobry pasterz oddaje życie swoje za owce. (J 10, 11)',
    prayerAfterCommunion: 'Panie, nasz Boże, pokarm z nieba niech umocni w nas ducha służby i troski o braci na wzór wiernych pasterzy Kościoła. Przez Chrystusa, Pana naszego.',
    recommendedPrefaceId: 'PREF_PASTORS',
  },
  COMMON_VIRGINS: {
    key: 'COMMON_VIRGINS',
    title: 'Wspólna o Dziewicach',
    entranceAntiphon: 'Oto Oblubieniec nadchodzi, wyjdźcie na spotkanie Chrystusowi Panu. (Por. Mt 25, 6)',
    collect: 'Boże, Ty chętnie zamieszkujesz w czystych sercach; spraw za wstawiennictwem świętych dziewic, abyśmy czystością ducha i miłością zasłużyli na wieczne zjednoczenie z Tobą. Przez Chrystusa, Pana naszego.',
    prayerOverOfferings: 'Przyjmij, Panie, dary złożone w dzień wspomnienia Twojej świętej służebnicy i uświęć nasze życie swoją łaską. Przez Chrystusa, Pana naszego.',
    communionAntiphon: 'Pięć roztropnych panien wzięło oliwę w naczyniach wraz ze swoimi lampami; o północy rozległo się wołanie: Oblubieniec nadchodzi! (Mt 25, 4. 6)',
    prayerAfterCommunion: 'Posileni chlebem życia, prosimy Cię, Panie, abyśmy czuwali z zapalonymi lampami wiary w oczekiwaniu na przyjście Chrystusa. Przez Chrystusa, Pana naszego.',
    recommendedPrefaceId: 'PREF_SAINTS_1',
  },
  COMMON_HOLY_MEN_WOMEN: {
    key: 'COMMON_HOLY_MEN_WOMEN',
    title: 'Wspólna o Świętych',
    entranceAntiphon: 'Błogosławiony człowiek, który boi się Pana i wielką radość znajduje w Jego przykazaniach. (Ps 112, 1)',
    collect: 'Boże, Ty sam jesteś źródłem świętości i wieńcem chwały Twoich wybranych; spraw za ich wstawiennictwem, abyśmy wiernie naśladowali ich miłość do Ciebie i bliźnich. Przez Chrystusa, Pana naszego.',
    prayerOverOfferings: 'Przyjmij, Panie, dary Twojego ludu złożone ku czci Twoich Świętych i spraw, aby umocniły nas w dążeniu do świętości. Przez Chrystusa, Pana naszego.',
    communionAntiphon: 'Nie wyście Mnie wybrali, ale Ja was wybrałem, abyście szli i owoc przynosili. (J 15, 16)',
    prayerAfterCommunion: 'Nasyceni niebieskim pokarmem, dziękujemy Ci, Panie, i prosimy, abyśmy podążali śladami Świętych ku radości wiecznej. Przez Chrystusa, Pana naszego.',
    recommendedPrefaceId: 'PREF_SAINTS_1',
  },
  COMMON_DOCTORS: {
    key: 'COMMON_DOCTORS',
    title: 'Wspólna o Doktorach Kościoła',
    entranceAntiphon: 'Pośród Kościoła otworzył mu Pan usta i napełnił go duchem mądrości i rozumu. (Syr 15, 5)',
    collect: 'Boże, Ty oświecasz swój Kościół mądrością świętych doktorów; spraw za wstawiennictwem dzisiejszego Patrona, abyśmy poznając światło prawdy, zawsze wiernie wcielali je w życie. Przez Chrystusa, Pana naszego.',
    prayerOverOfferings: 'Niech złożona przez nas ofiara w dzień wspomnienia świętego doktora Kościoła otworzy nasze umysły na światło Twojej Ewangelii. Przez Chrystusa, Pana naszego.',
    communionAntiphon: 'Głosimy Chrystusa ukrzyżowanego, który jest mocą Bożą i mądrością Bożą. (1 Kor 1, 23-24)',
    prayerAfterCommunion: 'Panie, nasz Boże, niech Chrystus, prawdziwa Mądrość, zamieszka w naszych sercach przez ten Najświętszy Sakrament i prowadzi nas do pełni prawdy. Przez Chrystusa, Pana naszego.',
    recommendedPrefaceId: 'PREF_SAINTS_1',
  },
};

// Week 34 Ordinary Time & generic Ordinary / Seasonal builders
const ORDINARY_WEEK_COLLECTS: Record<number, {
  entranceAntiphon: string;
  collect: string;
  prayerOverOfferings: string;
  communionAntiphon: string;
  prayerAfterCommunion: string;
}> = {
  34: {
    entranceAntiphon: 'Pan mówi: Myślę o waszych losach z zamyśleniem o pokoju, a nie o udręce; będziecie Mnie wzywać, a Ja was wysłucham i wyprowadzę z niewoli ze wszystkich miejsc. (Jr 29, 11. 12. 14)',
    collect: 'Ożyw, prosimy, Panie, wolę swoich wiernych, aby gorliwiej przynosili owoce dobrych czynów i doznawali coraz pełniejszej pomocy Twojej ojcowskiej dobroci. Przez naszego Pana Jezusa Chrystusa, Twojego Syna, który z Tobą żyje i króluje w jedności Ducha Świętego, Bóg, przez wszystkie wieki wieków.',
    prayerOverOfferings: 'Przyjmij, Panie, święte dary, które nakazałeś poświęcić na cześć Twojego imienia, i spraw, aby były one pomocą dla naszego posłuszeństwa Twoim przykazaniom. Przez Chrystusa, Pana naszego.',
    communionAntiphon: 'Amen, powiadam wam: O cokolwiek prosicie na modlitwie, wierzcie, że otrzymacie, a stanie się wam. (Mk 11, 24)',
    prayerAfterCommunion: 'Wszechmogący Boże, pokornie Cię błagamy, abyś tych, których karmisz świętymi sakramentami, zachował od wszelkiej rozłąki z Tobą i napełnił pokojem. Przez Chrystusa, Pana naszego.',
  },
  33: {
    entranceAntiphon: 'Pan jest moją siłą i moją tarczą; Jemu zaufało moje serce i doznałem pomocy. (Ps 28, 7)',
    collect: 'Panie, nasz Boże, daj nam zawsze radować się z oddania Tobie, gdyż pełne i trwałe szczęście polega na nieustannej służbie Tobie, Stwórcy wszelkiego dobra. Przez Chrystusa, Pana naszego.',
    prayerOverOfferings: 'Spraw, Panie, aby ta Ofiara przyniosła Ci chwałę i wyjednała nam dar wytrwania w miłości aż do końca. Przez Chrystusa, Pana naszego.',
    communionAntiphon: 'Dobrze jest dla mnie przylgnąć do Boga, w Panu Bogu złożyć moją nadzieję. (Ps 73, 28)',
    prayerAfterCommunion: 'Ojcze święty, przyjęliśmy dary tego świętego obrzędu i pokornie prosimy, aby to, co Syn Twój nakazał nam czynić na swoją pamiątkę, umacniało w nas miłość ku Tobie i bliźnim. Przez Chrystusa, Pana naszego.',
  },
};

export function getFormularyForDay(day: LiturgicalDay, overrideFormularyKey?: string): MassFormulary {
  const key = overrideFormularyKey || day.formularyKey;
  if (FORMULARIES[key]) {
    return FORMULARIES[key];
  }

  // Advent Weekdays 1-3
  if (day.season === 'ADVENT') {
    const sunKey = `ADVENT_SUN_${Math.min(4, Math.max(1, day.seasonWeek))}`;
    return {
      ...FORMULARIES[sunKey],
      key,
      title: day.title,
      recommendedPrefaceId: day.recommendedPrefaceId,
    };
  }

  // Lent Weekdays 1-5
  if (day.season === 'LENT') {
    const week = Math.min(5, Math.max(1, day.seasonWeek));
    return {
      key,
      title: day.title,
      entranceAntiphon: 'Wspomnij, Panie, na Twoje miłosierdzie i Twoją łaskawość, które trwają od wieków; niech nie panoszą się nad nami nasi wrogowie. (Ps 25, 6. 2)',
      collect: `Boże, Ty w czasie ${week}. tygodnia Wielkiego Postu wzywasz swój lud do nawrócenia serca; wspieraj nasze posty, modlitwy i jałmużnę, abyśmy odnowieni w duchu przygotowali się na radość Paschy. Przez Chrystusa, Pana naszego.`,
      prayerOverOfferings: 'Przyjmij, Panie, nasze pokorne ofiary i przez ten Najświętszy Sakrament ulecz nasze słabości oraz skieruj nasze pragnienia ku Tobie. Przez Chrystusa, Pana naszego.',
      communionAntiphon: 'Stwórz, o Boże, we mnie serce czyste i odnów we mnie moc ducha. (Ps 51, 12)',
      prayerAfterCommunion: 'Nasyceni zbawiennym darem, prosimy Cię, Panie, aby udział w tej Ofierze oczyścił nasze serca i umocnił nas na drodze wielkopostnej odnowy. Przez Chrystusa, Pana naszego.',
      recommendedPrefaceId: day.recommendedPrefaceId,
    };
  }

  // Eastertide Weeks 2-7
  if (day.season === 'EASTER') {
    return {
      key,
      title: day.title,
      entranceAntiphon: 'Śpiewajcie Panu pieśń nową, bo uczynił cuda; objawił swoją sprawiedliwość na oczach narodów, alleluja. (Ps 98, 1-2)',
      collect: 'Boże, Ty przez zmartwychwstanie Chrystusa otworzyłeś nam bramy życia wiecznego; spraw, abyśmy w radości paschalnej wiernie świadczyli o Twojej miłości wśród świata. Przez Chrystusa, Pana naszego.',
      prayerOverOfferings: 'Przyjmij, Panie, dary pełnego radości Kościoła i daj nam udział w wiecznym weselu Twojego Królestwa. Przez Chrystusa, Pana naszego.',
      communionAntiphon: 'Chrystus zmartwychwstał i oświecił nas wszystkich, których odkupił swoją Krwią, alleluja.',
      prayerAfterCommunion: 'Wszechmogący Boże, zachowaj w nas owoce łaski paschalnej, abyśmy żyli w nowości Ducha Zmartwychwstałego Pana. Który żyje i króluje na wieki wieków.',
      recommendedPrefaceId: day.recommendedPrefaceId,
    };
  }

  // Ordinary Time Weeks 1-34
  const specificWeek = ORDINARY_WEEK_COLLECTS[day.seasonWeek];
  if (specificWeek) {
    return {
      key,
      title: day.title,
      ...specificWeek,
      recommendedPrefaceId: day.recommendedPrefaceId,
    };
  }

  return {
    key,
    title: day.title,
    entranceAntiphon: 'Przyjdźcie, uwielbiajmy Boga i padnijmy przed Nim; wznośmy okrzyki ku Panu, który nas stworzył, bo On jest naszym Bogiem. (Ps 95, 6-7)',
    collect: `Wszechmogący i miłosierny Boże, spraw w ${day.seasonWeek}. tygodniu Okresu Zwykłego, abyśmy kierowali swoje myśli i czyny według Twojej świętej woli oraz z wdzięcznością służyli Tobie czystym sercem. Przez naszego Pana Jezusa Chrystusa, Twojego Syna, który z Tobą żyje i króluje w jedności Ducha Świętego, Bóg, przez wszystkie wieki wieków.`,
    prayerOverOfferings: 'Spójrz łaskawie, Panie, na tę Ofiarę, którą składamy Twojemu majestatowi, i spraw, aby stała się dla nas źródłem pokoju i łaski. Przez Chrystusa, Pana naszego.',
    communionAntiphon: 'Skosztujcie i zobaczcie, jak dobry jest Pan; szczęśliwy człowiek, który szuka w Nim schronienia. (Ps 34, 9)',
    prayerAfterCommunion: 'Ojcze święty, posileni Ciałem i Krwią Twojego Syna, prosimy Cię o łaskę wierności w codziennym życiu i o udział w chwale Twoich wybranych. Przez Chrystusa, Pana naszego.',
    recommendedPrefaceId: day.recommendedPrefaceId,
  };
}
