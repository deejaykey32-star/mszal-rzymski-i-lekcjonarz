import { useEffect, useState } from 'react';
import { Check, Copy, Download, Printer, X } from 'lucide-react';
import {
  ACCLAMATION_FORMS,
  BLESSING_FORMS,
  CREED_FORMS,
  DISMISSAL_FORMS,
  EUCHARISTIC_PRAYERS,
  GREETING_FORMS,
  LORDS_PRAYER_INTROS,
  PENITENTIAL_FORMS,
  PREFACES,
  PRIEST_COMMUNION_PRAYERS,
} from '../data/ordoMissae';
import { ADDITIONAL_PRAYERS } from '../data/additionalPrayers';
import {
  ActiveSectionTab,
  LectionaryDayReadings,
  LiturgicalDay,
  MassFormulary,
  OrdoFormSelections,
} from '../types/liturgy';

interface PrintPreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  activeTab: ActiveSectionTab;
  day: LiturgicalDay;
  formulary: MassFormulary;
  readings: LectionaryDayReadings;
  ordoForms: OrdoFormSelections;
  showRubrics: boolean;
}

function buildPrintableSections(
  activeTab: ActiveSectionTab,
  day: LiturgicalDay,
  formulary: MassFormulary,
  readings: LectionaryDayReadings,
  ordoForms: OrdoFormSelections,
  showRubrics: boolean
): {
  documentTitle: string;
  subtitle: string;
  blocks: Array<{ heading: string; paragraphs: string[]; isRubric?: boolean }>;
} {
  if (activeTab === 'ADDITIONAL_PRAYERS') {
    return {
      documentTitle: 'Dodatkowe modlitwy i hymny liturgiczne',
      subtitle: 'Mszał Rzymski i Lekcjonarz',
      blocks: ADDITIONAL_PRAYERS.map((p) => ({
        heading: `${p.categoryLabel} — ${p.title}`,
        paragraphs: [
          ...(showRubrics && p.rubric ? [`[Rubryka: ${p.rubric}]`] : []),
          ...p.paragraphs,
        ],
      })),
    };
  }

  const greeting =
    GREETING_FORMS.find((g) => g.id === ordoForms.greetingId) || GREETING_FORMS[0];
  const penitential =
    PENITENTIAL_FORMS.find((p) => p.id === ordoForms.penitentialId) || PENITENTIAL_FORMS[0];
  const creed =
    CREED_FORMS.find((c) => c.id === ordoForms.creedId) || CREED_FORMS[0];
  const preface =
    PREFACES.find((p) => p.id === ordoForms.prefaceId) || PREFACES[0];
  const ep =
    EUCHARISTIC_PRAYERS.find((e) => e.id === ordoForms.eucharisticPrayerId) ||
    EUCHARISTIC_PRAYERS[0];
  const acclamation =
    ACCLAMATION_FORMS.find((a) => a.id === ordoForms.acclamationId) ||
    ACCLAMATION_FORMS[0];
  const lordsIntro =
    LORDS_PRAYER_INTROS.find((l) => l.id === ordoForms.lordsPrayerIntroId) ||
    LORDS_PRAYER_INTROS[0];
  const priestComm =
    PRIEST_COMMUNION_PRAYERS.find((p) => p.id === ordoForms.priestCommunionPrayerId) ||
    PRIEST_COMMUNION_PRAYERS[0];
  const blessing =
    BLESSING_FORMS.find((b) => b.id === ordoForms.blessingId) || BLESSING_FORMS[0];
  const dismissal =
    DISMISSAL_FORMS.find((d) => d.id === ordoForms.dismissalId) || DISMISSAL_FORMS[0];

  const blocks: Array<{ heading: string; paragraphs: string[] }> = [];

  if (activeTab !== 'READINGS' && activeTab !== 'EUCHARISTIC_LITURGY') {
    blocks.push({
      heading: '01. Obrzędy wstępne',
      paragraphs: [
        `Antyfona na wejście: ${formulary.entranceAntiphon}`,
        'K: W imię Ojca i Syna, † i Ducha Świętego. W: Amen.',
        ...greeting.lines
          .filter((l) => showRubrics || l.speaker !== 'RUBRYKA')
          .map((l) => (l.speaker ? `${l.speaker}: ${l.text}` : l.text)),
        ...penitential.lines
          .filter((l) => showRubrics || l.speaker !== 'RUBRYKA')
          .map((l) => (l.speaker ? `${l.speaker}: ${l.text}` : l.text)),
        ...(penitential.id !== 'penitential-3'
          ? [
              'K: Panie, zmiłuj się nad nami. W: Panie, zmiłuj się nad nami. K: Chryste, zmiłuj się nad nami. W: Chryste, zmiłuj się nad nami. K: Panie, zmiłuj się nad nami. W: Panie, zmiłuj się nad nami.',
            ]
          : []),
        `Chwała na wysokości Bogu${day.hasGloria ? '' : ' (w dni powszednie opuszcza się)'}: Chwała na wysokości Bogu, a na ziemi pokój ludziom dobrej woli. Chwalimy Cię, błogosławimy Cię, wielbimy Cię, wysławiamy Cię, dzięki Ci składamy, bo wielka jest chwała Twoja, Panie Boże, Królu nieba, Boże Ojcze wszechmogący. Panie, Synu Jednorodzony, Jezu Chryste, Panie Boże, Baranku Boży, Synu Ojca, który gładzisz grzechy świata, zmiłuj się nad nami; który gładzisz grzechy świata, przyjmij błaganie nasze; który siedzisz po prawicy Ojca, zmiłuj się nad nami. Albowiem tylko Tyś jest święty, tylko Tyś jest Panem, tylko Tyś Najwyższy, Jezu Chryste, z Duchem Świętym w chwale Boga Ojca. Amen.`,
        `Kolekta: ${formulary.collect} W: Amen.`,
      ],
    });
  }

  if (activeTab !== 'EUCHARISTIC_LITURGY') {
    blocks.push({
      heading: `Pierwsze czytanie (${readings.firstReading.siglum})`,
      paragraphs: [
        readings.firstReading.intro,
        ...readings.firstReading.text,
        `${readings.firstReading.acclamation} — Bogu niech będą dzięki.`,
      ],
    });
    blocks.push({
      heading: `Psalm responsoryjny (${readings.psalm.siglum})`,
      paragraphs: [
        `Refren: ${readings.psalm.refrain}`,
        ...readings.psalm.stanzas,
      ],
    });
    if (readings.secondReading) {
      blocks.push({
        heading: `Drugie czytanie (${readings.secondReading.siglum})`,
        paragraphs: [
          readings.secondReading.intro,
          ...readings.secondReading.text,
          `${readings.secondReading.acclamation} — Bogu niech będą dzięki.`,
        ],
      });
    }
    blocks.push({
      heading: `Śpiew przed Ewangelią i Ewangelia (${readings.gospel.siglum})`,
      paragraphs: [
        `${readings.gospelAcclamation.refrain} — ${readings.gospelAcclamation.verse}`,
        readings.gospel.intro,
        ...readings.gospel.text,
        `${readings.gospel.acclamation} — Chwała Tobie, Chryste.`,
      ],
    });

    blocks.push({
      heading: `Wyznanie wiary (${creed.shortLabel})${day.hasCredo ? '' : ' — w dni powszednie opuszcza się'}`,
      paragraphs: creed.lines.map((l) => l.text),
    });
    blocks.push({
      heading: 'Modlitwa powszechna',
      paragraphs: [
        'K: Z ufnością zanieśmy do Boga Ojca wszechmogącego nasze wspólne prośby za Kościół święty i cały świat:',
        'L: Módlmy się za cały Kościół święty, aby umocniony Słowem Bożym i Eucharystią wiernie głosił Ewangelię wszystkim narodom. Ciebie prosimy… W: Wysłuchaj nas, Panie.',
        'L: Módlmy się o pokój na świecie i mądrość dla rządzących państwami, aby troszczyli się o sprawiedliwość, wolność i godność każdego człowieka. Ciebie prosimy… W: Wysłuchaj nas, Panie.',
        'L: Módlmy się za chorych, ubogich, cierpiących i samotnych, aby doznali pocieszenia i braterskiej pomocy. Ciebie prosimy… W: Wysłuchaj nas, Panie.',
        'L: Módlmy się za naszą wspólnotę oraz za naszych zmarłych braci i siostry, aby Pan przyjął ich do chwały swojego Królestwa. Ciebie prosimy… W: Wysłuchaj nas, Panie.',
        'K: Wszechmogący, wieczny Boże, wysłuchaj łaskawie pokorne modlitwy swojego ludu i udziel nam tego, o co z wiarą prosimy. Przez Chrystusa, Pana naszego. W: Amen.',
      ],
    });
  }

  if (activeTab !== 'READINGS') {
    blocks.push({
      heading: 'Liturgia Eucharystyczna — Przygotowanie darów i Prefacja',
      paragraphs: [
        'K: Błogosławiony jesteś, Panie, Boże wszechświata, bo dzięki Twojej hojności otrzymaliśmy chleb, który jest owocem ziemi i pracy rąk ludzkich; Tobie go przynosimy, aby stał się dla nas chlebem życia. W: Błogosławiony jesteś, Boże, na wieki.',
        'K (po cichu): Przez to misterium wody i wina daj nam, Boże, udział w bóstwie Chrystusa, który przyjął nasze człowieczeństwo.',
        'K: Błogosławiony jesteś, Panie, Boże wszechświata, bo dzięki Twojej hojności otrzymaliśmy wino, które jest owocem winnego krzewu i pracy rąk ludzkich; Tobie je przynosimy, aby stał się dla nas napojem duchowym. W: Błogosławiony jesteś, Boże, na wieki.',
        'K (po cichu): Przyjmij nas, Panie, stojących przed Tobą w duchu pokory i z sercem skruszonym; niech nasza ofiara tak się dziś dokona przed Twoim obliczem, aby się Tobie podobała, Panie Boże.',
        'K (po cichu): Obmyj mnie, Panie, z mojej winy i oczyść mnie z grzechu mojego.',
        'K: Módlcie się, aby moją i waszą Ofiarę przyjął Bóg, Ojciec wszechmogący. W: Niech Pan przyjmie Ofiarę z rąk twoich na cześć i chwałę swojego imienia, a także na pożytek nasz i całego Kościoła świętego.',
        `Modlitwa nad darami: ${formulary.prayerOverOfferings} W: Amen.`,
        'K: Pan z wami. W: I z duchem twoim. K: W górę serca. W: Wznosimy je do Pana. K: Dzięki składajmy Panu Bogu naszemu. W: Godne to i sprawiedliwe.',
        preface.title,
        ...preface.text,
        preface.sanctusLead,
        'Święty, Święty, Święty, Pan Bóg Zastępów. Pełne są niebiosa i ziemia chwały Twojej. Hosanna na wysokości. Błogosławiony, który idzie w imię Pańskie. Hosanna na wysokości.',
      ],
    });

    blocks.push({
      heading: ep.title,
      paragraphs: [
        ...ep.sections.flatMap((s) => [
          ...(s.heading ? [s.heading] : []),
          ...s.paragraphs,
          ...(s.insertAcclamationHere
            ? acclamation.lines.map((l) => `${l.speaker}: ${l.text}`)
            : []),
        ]),
        'K: Przez Chrystusa, z Chrystusem i w Chrystusie, Tobie, Boże, Ojcze wszechmogący, w jedności Ducha Świętego, wszelka cześć i chwała przez wszystkie wieki wieków. W: Amen.',
      ],
    });

    blocks.push({
      heading: 'Obrzędy Komunii i Zakończenia',
      paragraphs: [
        ...lordsIntro.lines.map((l) => `${l.speaker}: ${l.text}`),
        'W: Ojcze nasz, któryś jest w niebie, święć się imię Twoje; przyjdź królestwo Twoje; bądź wola Twoja jako w niebie, tak i na ziemi. Chleba naszego powszedniego daj nam dzisiaj; i odpuść nam nasze winy, jako i my odpuszczamy naszym winowajcom; i nie wódź nas na pokuszenie, ale nas zbaw ode złego.',
        'K: Wybaw nas, Panie, od zła wszelkiego i obdarz nasze czasy pokojem. Wspomóż nas w swoim miłosierdziu, abyśmy zawsze wolni od grzechu i bezpieczni od wszelkiego zamętu, pełni nadziei oczekiwali przyjścia naszego Zbawiciela, Jezusa Chrystusa. W: Bo Twoje jest królestwo i potęga, i chwała na wieki.',
        'K: Panie Jezu Chryste, Ty powiedziałeś swoim Apostołom: „Pokój wam zostawiam, pokój mój wam daję”. Prosimy Cię, nie zważaj na grzechy nasze, lecz na wiarę swojego Kościoła i zgodnie z Twoją wolą napełniaj go pokojem i doprowadź do pełnej jedności. Który żyjesz i królujesz na wieki wieków. W: Amen.',
        'K: Pokój Pański niech zawsze będzie z wami. W: I z duchem twoim. D: Przekażcie sobie znak pokoju.',
        'Baranku Boży, który gładzisz grzechy świata, zmiłuj się nad nami. Baranku Boży, który gładzisz grzechy świata, zmiłuj się nad nami. Baranku Boży, który gładzisz grzechy świata, obdarz nas pokojem.',
        'K (po cichu): Ciało i Krew naszego Pana Jezusa Chrystusa, które łączymy w tym kielichu, niech nam, przyjmującym je, posłużą ku życiu wiecznemu.',
        ...priestComm.lines.map((l) => `K (po cichu): ${l.text}`),
        'K: Oto Baranek Boży, który gładzi grzechy świata. Błogosławieni, którzy zostali wezwani na Jego ucztę. W: Panie, nie jestem godzien, abyś przyszedł do mnie, ale powiedz tylko słowo, a będzie uzdrowiona dusza moja.',
        'K: Ciało Chrystusa. W: Amen.',
        `Antyfona na Komunię: ${formulary.communionAntiphon}`,
        'K (po cichu): Co przyjęliśmy ustami, Panie, niech zachowamy czystym sercem, a dar doczesny niech stanie się dla nas lekarstwem na wieczność.',
        `Modlitwa po Komunii: ${formulary.prayerAfterCommunion} W: Amen.`,
        ...blessing.lines.map((l) => `${l.speaker}: ${l.text}`),
        ...dismissal.lines.map((l) => `${l.speaker}: ${l.text}`),
      ],
    });
  }

  return {
    documentTitle: day.title,
    subtitle: `${day.formattedDatePl} · ${day.seasonNamePl} · Rok ${day.sundayCycle}/${day.weekdayCycle} · Kolor ${day.colorNamePl}`,
    blocks,
  };
}

export function PrintPreviewModal({
  isOpen,
  onClose,
  activeTab,
  day,
  formulary,
  readings,
  ordoForms,
  showRubrics,
}: PrintPreviewModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.classList.add('printing-modal');
    } else {
      document.body.classList.remove('printing-modal');
    }
    return () => {
      document.body.classList.remove('printing-modal');
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const doc = buildPrintableSections(
    activeTab,
    day,
    formulary,
    readings,
    ordoForms,
    showRubrics
  );

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadHtml = () => {
    const escapeHtml = (str: string) =>
      str
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');

    const bodyHtml = doc.blocks
      .map(
        (b) => `
      <section>
        <h2>${escapeHtml(b.heading)}</h2>
        ${b.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('\n')}
      </section>`
      )
      .join('\n');

    const html = `<!doctype html>
<html lang="pl">
<head>
  <meta charset="utf-8" />
  <title>${escapeHtml(doc.documentTitle)} — Mszał Rzymski</title>
  <style>
    body { font-family: Georgia, "Times New Roman", serif; max-width: 720px; margin: 40px auto; padding: 0 24px; color: #1c1917; line-height: 1.7; }
    header { border-bottom: 1px solid #d6cebe; padding-bottom: 16px; margin-bottom: 28px; }
    .meta { font-family: system-ui, sans-serif; font-size: 12px; color: #57534e; margin-bottom: 8px; }
    h1 { font-size: 28px; margin: 0; color: #1c1917; }
    h2 { font-family: system-ui, sans-serif; font-size: 14px; text-transform: uppercase; letter-spacing: 0.05em; color: #991b1b; margin-top: 28px; margin-bottom: 10px; border-bottom: 1px solid #e7e5e4; padding-bottom: 4px; }
    p { margin: 0 0 10px 0; font-size: 16px; }
    @media print { body { margin: 16mm; } }
  </style>
</head>
<body>
  <header>
    <div class="meta">${escapeHtml(doc.subtitle)}</div>
    <h1>${escapeHtml(doc.documentTitle)}</h1>
  </header>
  ${bodyHtml}
</body>
</html>`;

    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `mszal-${day.dateIso}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleCopyText = async () => {
    const plain = [
      doc.documentTitle,
      doc.subtitle,
      '',
      ...doc.blocks.flatMap((b) => [b.heading.toUpperCase(), ...b.paragraphs, '']),
    ].join('\n');

    try {
      await navigator.clipboard.writeText(plain);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback copy via textarea
      const ta = document.createElement('textarea');
      ta.value = plain;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Podgląd wydruku Mszału"
      className="print-modal-portal fixed inset-0 z-50 bg-stone-950/60 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
    >
      <div className="bg-[var(--missal-paper)] text-[var(--missal-ink)] border border-stone-300 dark:border-stone-700 rounded-lg shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col print-full">
        {/* Modal Action Toolbar (hidden during physical print) */}
        <div className="px-5 py-3.5 border-b border-stone-200 dark:border-stone-800 flex flex-wrap items-center justify-between gap-3 no-print bg-[var(--missal-surface)]/70">
          <div>
            <h2 className="font-display text-xl font-semibold">
              Podgląd wydruku
            </h2>
            <p className="text-xs text-stone-500 dark:text-stone-400">
              Możesz wydrukować bezpośrednio, pobrać gotowy plik HTML do druku lub skopiować tekst.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded text-xs font-semibold bg-red-800 hover:bg-red-900 text-white cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Drukuj teraz</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadHtml}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-medium border border-stone-300 dark:border-stone-700 hover:bg-stone-200/70 dark:hover:bg-stone-800 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Pobierz (.html)</span>
            </button>

            <button
              type="button"
              onClick={() => void handleCopyText()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-medium border border-stone-300 dark:border-stone-700 hover:bg-stone-200/70 dark:hover:bg-stone-800 cursor-pointer"
            >
              {copied ? (
                <Check className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
              ) : (
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
              )}
              <span>{copied ? 'Skopiowano' : 'Kopiuj tekst'}</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Zamknij podgląd wydruku"
              className="p-1.5 rounded text-stone-500 hover:text-stone-900 dark:hover:text-stone-100 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Printable Sheet Content */}
        <div className="p-6 sm:p-10 overflow-y-auto space-y-6 font-liturgy print-full">
          <div className="pb-4 border-b border-stone-300 dark:border-stone-700">
            <p className="font-ui text-xs text-stone-500 dark:text-stone-400">
              {doc.subtitle}
            </p>
            <h1 className="font-display text-3xl font-semibold mt-1">
              {doc.documentTitle}
            </h1>
          </div>

          <div className="space-y-6">
            {doc.blocks.map((block, i) => (
              <section key={i} className="space-y-2">
                <h3 className="font-ui text-xs font-semibold uppercase tracking-wider rubric border-b border-stone-200 dark:border-stone-800 pb-1">
                  {block.heading}
                </h3>
                <div className="space-y-2 text-[15px] leading-relaxed">
                  {block.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
