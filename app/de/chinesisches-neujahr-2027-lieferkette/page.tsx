import type { Metadata } from "next";
import Link from "next/link";
import styles from "../../blog/calculate-reorder-window/article.module.css";
import GermanArticleStructuredData from "../../components/GermanArticleStructuredData";

const pageTitle = "Chinesisches Neujahr 2027: Lieferkette und Bestellschluss";
const faqs = [
  {
    question: "Ist Luftfracht vor dem Neujahr immer die sichere Wahl?",
    answer:
      "Nein. Sie verkürzt die Transportzeit, aber die Fabrik muss geöffnet sein, und der Preis steigt, wenn alle gleichzeitig umstellen. Sicher ist sie nur, wenn die Rechnung einen Termin ergibt, den Sie tatsächlich halten können.",
  },
  {
    question: "Kann ich die Feiertage als Bestellschluss verwenden?",
    answer:
      "Nur als Ausgangspunkt. Die Feiertage liegen 2027 vom 5. bis 13. Februar, aber jeder Lieferant setzt eigenen Bestellschluss und eigenen Wiederanlauf – davon hängt Ihre Bestellung ab.",
  },
  {
    question: "Sollte ich einfach alles früher bestellen?",
    answer:
      "Das bindet Kapital und Lagerplatz in SKUs, die es nicht gebraucht hätten. Die Rechnung pro SKU existiert, damit Sie den Frühbestell-Aufpreis nur dort zahlen, wo der Termin es verlangt.",
  },
];

export const metadata: Metadata = {
  title: "Chinesisches Neujahr 2027: Lieferkette und Bestellschluss",
  description:
    "Chinesisches Neujahr 2027 (6. Februar, Feiertage 5.–13. Februar): spätester Bestelltermin je SKU aus Lieferzeit, Transport und Puffer – mit Rechenbeispiel.",
  alternates: {
    canonical: "/de/chinesisches-neujahr-2027-lieferkette/",
    languages: {
      de: "/de/chinesisches-neujahr-2027-lieferkette/",
      en: "/blog/chinese-new-year-2027/",
    },
  },
  openGraph: {
    locale: "de_DE",
    type: "article",
    title: "Chinesisches Neujahr 2027: Lieferkette und Bestellschluss",
    description:
      "Der Stichtag ist nicht der Feiertag, sondern der letzte Tag, an dem Sie bestellen können und trotzdem verkaufsfähige Ware haben. Rechenweg, Eingaben und ein Beispiel.",
    url: "/de/chinesisches-neujahr-2027-lieferkette/",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Chinesisches Neujahr 2027 und Bestellschluss für Shopify-Shops",
      },
    ],
  },
};

export default function ChinesischesNeujahr2027Lieferkette() {
  return (
    <main className={styles.page}>
      <article className={styles.article}>
        <GermanArticleStructuredData
          path="/de/chinesisches-neujahr-2027-lieferkette/"
          title={pageTitle}
          description="Chinesisches Neujahr 2027 (6. Februar, Feiertage 5.–13. Februar): spätester Bestelltermin je SKU aus Lieferzeit, Transport und Puffer – mit Rechenbeispiel."
          datePublished="2026-12-27"
          dateModified="2026-12-28"
          faqs={faqs}
        />
        <p className={styles.eyebrow}>CHINESISCHES NEUJAHR 2027</p>
        <h1>
          {"Chinesisches Neujahr 2027: Was die Lieferkette bestimmt – und wann Sie bestellen müssen"}
        </h1>
        <p>
          {"Das chinesische Neujahr 2027 fällt auf den 6. Februar, die öffentlichen Feiertage laufen vom 5. bis 13. Februar. Fabriken schließen jedoch früher und fahren danach gestaffelt wieder hoch – die genauen Daten legt jeder Lieferant selbst fest. Für Händler ist deshalb nicht der Feiertag der entscheidende Termin, sondern der letzte Tag, an dem eine Bestellung noch verkaufsfähige Ware vor dem Stillstand bringt."}
        </p>
        <p>
          {"Dieser Artikel zeigt den Rechenweg, die vier Eingaben, die Sie wirklich brauchen, und die Stellen, an denen Planungen typischerweise zu optimistisch werden. Alle Zahlen im Beispiel sind erfundene Planungsannahmen, keine Benchmarks."}
        </p>

        <h2>{"Die eine Zahl, um die es geht"}</h2>
        <p>
          {""}
          <strong>
            {"Spätester Bestelltermin = (erster Tag, an dem Sie nicht ausverkauft sein dürfen) − Transportzeit bis verkaufsfähig − Ihr Puffer."}
          </strong>
          {""}
        </p>
        <p>
          {"Die Produktionszeit steckt bereits in der Lieferzeit des Lieferanten. Addieren Sie sie nicht ein zweites Mal – das ist der häufigste Fehler in Neujahrsplanungen. Was See- und Luftfracht unterscheidet, ist allein die Transportzeit und die Art, wie sie schiefgeht."}
        </p>

        <h2>{"Vier Eingaben, mehr braucht die Rechnung nicht"}</h2>
        <div className={styles.tableWrap}>
          <table>
            <thead>
              <tr>
                <th scope="col">{"Eingabe"}</th>
                <th scope="col">{"Woher sie kommt"}</th>
                <th scope="col">{"Was schiefgeht"}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>{"Bestellschluss der Fabrik"}</td>
                <td>{"Schriftliche Bestätigung des Lieferanten"}</td>
                <td>{"Aus dem Vorjahr oder aus dem Kalender eines anderen Lieferanten übernommen"}</td>
              </tr>
              <tr>
                <td>{"Produktionstage bis Ware bereit"}</td>
                <td>{"Angebot des Lieferanten, in Tagen ab Anzahlung"}</td>
                <td>{"Als komplette Lieferzeit gelesen, danach wird der Transport doppelt gerechnet"}</td>
              </tr>
              <tr>
                <td>{"Transportzeit bis verkaufsfähig"}</td>
                <td>{"Angebot Ihrer Spedition für diese Strecke"}</td>
                <td>{"Hafen zu Hafen kalkuliert, obwohl Sie Regal zu Regal planen"}</td>
              </tr>
              <tr>
                <td>{"Prüf- und Buchungspuffer"}</td>
                <td>{"Ihre eigene Regel, schriftlich festgehalten"}</td>
                <td>{"Von einem anderen Shop kopiert, ohne Begründung"}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2>{"Rechenbeispiel mit erfundenen Zahlen"}</h2>
        <p>
          {"Angenommen, ein SKU darf vor dem 20. Februar 2027 nicht ausverkauft sein, der Lieferant braucht 25 Tage ab Anzahlung, und Sie planen einen Puffer von 7 Tagen."}
        </p>
        <ul>
          <li>
            {"Seefracht, 38 Tage bis verkaufsfähig: 20. Februar − 38 − 7 = "}
            <strong>{"6. Januar 2027"}</strong>
            {". Der Termin liegt vor dem Stillstand, die Bestellung ist also normal und nicht dringend."}
          </li>
          <li>
            {"Luftfracht, 12 Tage bis verkaufsfähig: 20. Februar − 12 − 7 = "}
            <strong>{"1. Februar 2027"}</strong>
            {". Später – aber die Fabrik steht möglicherweise schon still, und die Frachtrate von heute gilt dann nicht mehr."}
          </li>
        </ul>
        <p>
          {"Interessant ist der Bereich dazwischen: Ist der Seenachbestelltermin vorbei und der Lufttermin noch nicht, lautet die Frage nicht „Luft ist schneller“, sondern ob die zusätzlichen Frachtkosten kleiner sind als die Marge, die Ihnen ein Ausverkauf kostet. Diese Entscheidung ist eine Kostenrechnung, keine Logistikfrage."}
        </p>

        <h2>{"Warum der Seetermin stärker rutscht als der Kalender vermuten lässt"}</h2>
        <p>
          {"In den Wochen vor dem Fest wirken drei Effekte gleichzeitig, und keiner davon steht in einer Transitzeit:"}
        </p>
        <ol>
          <li>{"Buchungskapazität: Alle verschiffen gleichzeitig, gebuchte Segel werden verschoben."}</li>
          <li>{"Stau und Zoll an beiden Enden, auch nach der Ankunft."}</li>
          <li>{"Wiederanlauf: Eine Fabrik, die laut Plan öffnet, ist in den ersten Tagen oft noch unterbesetzt – das trifft die nächste Bestellung, nicht diese."}</li>
        </ol>
        <p>
          {"Ein Puffer deckt diese drei Effekte nur, wenn er dafür dimensioniert wurde. Ein Puffer aus einem Februar ohne Feiertag deckt sie nicht."}
        </p>

        <h2>{"Was Sie beim Lieferanten schriftlich abfragen"}</h2>
        <p>
          {"Eine kurze Nachricht pro Warengruppe, mit Fragen, deren Antworten ein Datum tragen:"}
        </p>
        <ul>
          <li>{"Letzter Tag, an dem Sie vor dem Neujahr 2027 Bestellungen annehmen, und Tag des Wiederanlaufs."}</li>
          <li>{"Tage von Anzahlung bis Ware bereit – und ob sich das im Januar ändert."}</li>
          <li>{"Ob Teillieferungen vor dem Stillstand möglich sind und zu welchem Aufpreis."}</li>
        </ul>
        <p>
          {"Die vollständige Fragenliste steht in der "}
          <Link href="/blog/supplier-lead-time-checklist/">
            {"Checkliste zur Lieferanten-Lieferzeit"}
          </Link>
          {". Bleibt eine Antwort vage, behandeln Sie das Datum als unbestätigt, statt eine Schätzung einzusetzen."}
        </p>

        <h2>{"Nachbestellmenge: der Bestand am Wareneingang zählt, nicht der von heute"}</h2>
        <p>
          {"Der Bestellschluss sagt, wann Sie bestellen. Er sagt nicht, wie viel. Wer die Menge aus dem heutigen Bestand ableitet, rechnet systematisch zu klein, weil während der kompletten Lieferzeit weiter verkauft wird. Rechnen Sie mit dem Bestand, den Sie bei Ankunft noch haben:"}
        </p>
        <p>
          {""}
          <strong>
            {"Menge = Tagesabsatz × (Lieferzeit + Puffer) − (verfügbarer Bestand − Tagesabsatz × Lieferzeit)."}
          </strong>
          {""}
        </p>
        <p>
          {"Danach folgen die Einschränkungen, die in der Praxis den Ausschlag geben: Mindestbestellmenge, Staffelpreise, Karton- oder Containerfüllung, Cashflow und Haltbarkeit. Der ausführliche Rechenweg mit drei Mengenvarianten steht im Artikel "}
          <Link href="/blog/choose-reorder-quantity/">
            {"Nachbestellmenge berechnen"}
          </Link>
          {"."}
        </p>

        <h2>{"Wo das im Shopify-Alltag sitzt"}</h2>
        <ol>
          <li>{"Legen Sie je SKU den Tag fest, an dem Sie nicht ausverkauft sein dürfen."}</li>
          <li>{"Holen Sie die Transportzeit für diese Strecke bei Ihrer Spedition, Regal zu Regal."}</li>
          <li>{"Ziehen Sie Transport und Puffer ab – das ergibt den spätesten Bestelltermin."}</li>
          <li>{"Vergleichen Sie diesen Termin mit dem schriftlichen Bestellschluss des Lieferanten. Liegt er danach, brauchen Sie eine andere Frachtart, eine Teillieferung oder eine frühere Bestellung."}</li>
        </ol>
        <p>
          {"Zum Ausprobieren, ohne Anmeldung: der "}
          <Link href="/tools/holiday-calculator/">{"Feiertags-Rechner"}</Link>
          {" und der "}
          <Link href="/tools/reorder-calculator/">{"Nachbestell-Rechner"}</Link>
          {". Wenn Lieferzeit und Puffer bereits in Shopify hinterlegt sind, schätzt "}
          <Link href="/shopify/">{"China Supply Radar für Shopify"}</Link>
          {" aus einer für die Variante gespeicherten Lieferanten-Lieferzeit und einem Puffer, wann nachbestellt werden sollte. Die App wählt keine Frachtart und bucht nichts."}
        </p>

        <h2>{"Häufige Fragen"}</h2>
        <p>
          {""}
          <strong>{"Ist Luftfracht vor dem Neujahr immer die sichere Wahl?"}</strong>
          {""}
        </p>
        <p>
          {"Nein. Sie verkürzt die Transportzeit, aber die Fabrik muss geöffnet sein, und der Preis steigt, wenn alle gleichzeitig umstellen. Sicher ist sie nur, wenn die Rechnung einen Termin ergibt, den Sie tatsächlich halten können."}
        </p>
        <p>
          {""}
          <strong>{"Kann ich die Feiertage als Bestellschluss verwenden?"}</strong>
          {""}
        </p>
        <p>
          {"Nur als Ausgangspunkt. Die Feiertage liegen 2027 vom 5. bis 13. Februar, aber jeder Lieferant setzt eigenen Bestellschluss und eigenen Wiederanlauf – davon hängt Ihre Bestellung ab."}
        </p>
        <p>
          {""}
          <strong>{"Sollte ich einfach alles früher bestellen?"}</strong>
          {""}
        </p>
        <p>
          {"Das bindet Kapital und Lagerplatz in SKUs, die es nicht gebraucht hätten. Die Rechnung pro SKU existiert, damit Sie den Frühbestell-Aufpreis nur dort zahlen, wo der Termin es verlangt."}
        </p>
        <p>
          {"Alle Zahlen in diesem Artikel sind erfundene Planungsannahmen, die den Rechenweg zeigen. Sie sind keine Kundenergebnisse, keine Frachtraten und keine Branchendurchschnitte."}
        </p>
        <p>
          {"Welche Angaben Sie vorher vom Lieferanten brauchen, steht in der "}
          <Link href="/de/lieferzeiten-checkliste/">{"Lieferzeiten-Checkliste"}</Link>
          {"."}
        </p>
      </article>
    </main>
  );
}
