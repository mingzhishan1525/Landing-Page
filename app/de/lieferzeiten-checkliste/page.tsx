import type { Metadata } from "next";
import Link from "next/link";
import { languageAlternates } from "../../../lib/i18n";
import styles from "../../blog/calculate-reorder-window/article.module.css";
import GermanArticleStructuredData from "../../components/GermanArticleStructuredData";

const title = "Lieferzeiten-Checkliste: 8 Fragen vor der Bestellung";
const description =
  "Bevor Sie mit der Lieferzeit rechnen: acht Fragen zu Produktionsstart, Ware-fertig-Datum, Transport und Puffer – mit Rechenbeispiel und Nachrichtenvorlage.";

const faqs = [
  {
    question: "Kann ich für jede Bestellung dieselbe Lieferzeit verwenden?",
    answer:
      "Behandeln Sie sie als Startannahme. Bestätigen Sie sie erneut, wenn Menge, Spezifikation, Produktionskapazität, Transportweg oder Schließzeiten sich ändern.",
  },
  {
    question: "Sagt mir ein Feiertagskalender, wann mein Lieferant schließt?",
    answer:
      "Er ist der Einstieg ins Gespräch. Fragen Sie den Lieferanten nach seinen eigenen Schließdaten, seinem Bestellschluss und der erwarteten Anlaufkapazität.",
  },
  {
    question: "Bedeutet ein negatives Bestellfenster, dass ich mehr bestellen soll?",
    answer:
      "Es markiert einen Terminproblem unter Ihren Annahmen. Die Menge ist eine separate Entscheidung mit Absatz, offenen Bestellungen, Budget und Mindestbestellmengen.",
  },
];

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/de/lieferzeiten-checkliste/",
    languages: languageAlternates({
      en: "/blog/supplier-lead-time-checklist/",
      de: "/de/lieferzeiten-checkliste/",
    }),
  },
  openGraph: {
    locale: "de_DE",
    type: "article",
    title,
    description,
    url: "/de/lieferzeiten-checkliste/",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Lieferzeiten-Checkliste für Shopify-Shops mit Lieferanten in China",
      },
    ],
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: title,
  inLanguage: "de",
  description,
  mainEntityOfPage: "https://chinasupplyradar.com/de/lieferzeiten-checkliste/",
  about: "Lieferzeit von Lieferanten aus China für Shopify-Shops",
};

export default function LieferzeitenCheckliste() {
  return (
    <main className={styles.page}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <article className={styles.article}>
        <GermanArticleStructuredData
          path="/de/lieferzeiten-checkliste/"
          title={title}
          description={description}
          datePublished="2026-12-28"
          dateModified="2026-12-28"
          faqs={faqs}
        />
        <p className={styles.eyebrow}>LIEFERANTEN-PLANUNG</p>
        <p>{"Read in English: "}<Link href="/blog/supplier-lead-time-checklist/">{"Supplier lead time checklist"}</Link>{"."}</p>
        <h1>{"Lieferzeiten-Checkliste: was Sie vor der Bestellung klären sollten"}</h1>
        <p>
          {"Bevor eine Lieferzeit in Ihre Nachbestellrechnung einfließt, muss klar sein, wann die Uhr startet, wann die Ware fertig ist und ab wann sie verkaufsfähig im Lager liegt. Fragen Sie nach Kalenderdaten, nach den Schritten, die in jeder Schätzung enthalten sind, und nach der Person, die Ihnen Änderungen meldet."}
        </p>
        <p>
          {"„Zwei Wochen“ klingt eindeutig – bis man erfährt, dass die Frist erst nach der Freigabe der Verpackung beginnt oder am Werktor endet."}
        </p>

        <h2>{"Acht Fragen, die Sie stellen sollten"}</h2>
        <div className={styles.tableWrap}>
          <table>
            <thead>
              <tr>
                <th scope="col">{"Frage"}</th>
                <th scope="col">{"Was Sie notieren"}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>{"Was startet die Produktionsuhr: Anzahlung, freigegebenes Muster, Druckdaten oder etwas anderes?"}</td>
                <td>{"Der Auslöser und ob Sie ihn bereits erfüllt haben"}</td>
              </tr>
              <tr>
                <td>{"Was ist der früheste Produktionsstart und das Ware-fertig-Datum für diese Menge?"}</td>
                <td>{"Beide Daten und die Menge, für die sie gelten"}</td>
              </tr>
              <tr>
                <td>{"Sind die Angaben Arbeits- oder Kalendertage?"}</td>
                <td>{"Konkrete Daten inklusive Wochenenden und Schließzeiten"}</td>
              </tr>
              <tr>
                <td>{"Enthält „Ware fertig“ auch Prüfung, Verpackung und mögliche Nacharbeit?"}</td>
                <td>{"Was vor der Abholung passiert sein muss"}</td>
              </tr>
              <tr>
                <td>{"Wann kann der Spediteur abholen, und auf welcher Abfahrt beruht die Schätzung?"}</td>
                <td>{"Abholung, geplante Abfahrt und Buchungsstatus"}</td>
              </tr>
              <tr>
                <td>{"Endet die „Transportzeit“ im Zielhafen oder in Ihrem Lager?"}</td>
                <td>{"Endpunkt der Strecke und fehlende Etappen"}</td>
              </tr>
              <tr>
                <td>{"Sind vor Abschluss dieser Bestellung Schließzeiten oder Kapazitätsgrenzen zu erwarten?"}</td>
                <td>{"Bestellschluss, Schließung und erwarteter Wiederanlauf"}</td>
              </tr>
              <tr>
                <td>{"Wer meldet Ihnen Änderungen, und wann ist das nächste Update fällig?"}</td>
                <td>{"Ansprechpartner, Datum und revidierte Schätzung"}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          {"Kann Ihr Lieferant eine Transportetappe nicht bestätigen, fragen Sie den Spediteur. Endet die Sendung erst in Ihrem Lager, klären Sie zusätzlich Wareneingang und Bearbeitungszeit mit dem Lager. Planen Sie bis zu dem Punkt, an dem Einheiten tatsächlich Bestellungen erfüllen können."}
        </p>

        <h2>{"Transportzeit und Verfügbarkeitszeit sind zwei verschiedene Dinge"}</h2>
        <p>
          {"Maersk weist darauf hin, dass Seetransit und Tür-zu-Tür-Zeit nicht identisch sind: Dokumente, Zoll und Umschlag kommen rund um die Überfahrt hinzu. Eine Transitangabe braucht deshalb einen benannten Start- und Endpunkt. "}
          <a href="https://www.maersk.com/support/faqs/how-long-does-ocean-freight-take">{"Quelle: Maersk"}</a>
          {"."}
        </p>
        <p>
          {"Klären Sie außerdem, wer welche Etappe verantwortet. Incoterms regeln Pflichten, Kosten und Risiken von Käufer und Verkäufer – der Begriff allein ist noch kein terminierter Nachschubplan. Notieren Sie die vereinbarte Klausel samt Ort neben den tatsächlichen Meilensteinen. "}
          <a href="https://www.trade.gov/know-your-incoterms">
            {"Quelle: U.S. International Trade Administration"}
          </a>
          {"."}
        </p>

        <h2>{"Ein kleines Beispiel: wie fehlende Tage das Bestellfenster verschieben"}</h2>
        <p>{"Die Zahlen sind erfundene Planungsannahmen – keine typischen China-Transportzeiten und kein Kundenergebnis."}</p>
        <p>
          {"Sie haben 300 verkaufsfähige Einheiten und unterstellen einen Absatz von 10 Einheiten pro Tag. Daraus folgen 30 Tage Bestandsdeckung. Ihre ursprünglichen Annahmen: 14 Tage Produktion, 7 Tage Transport, 7 Tage Puffer:"}
        </p>
        <p>
          <strong>{"30 − 14 − 7 − 7 = 2 Tage bis zum geplanten Bestellpunkt."}</strong>
        </p>
        <p>
          {"Dann erfahren Sie, dass in den 7 Tagen Transport weder die 3 zusätzlichen Kalendertage Zustellung noch der Wareneingang im Lager stecken. Unterstellen Sie, dass diese Etappen nacheinander ablaufen, nicht bereits anderswo enthalten sind und der Puffer von 7 Tagen weiterhin nötig ist:"}
        </p>
        <p>
          <strong>{"30 − 14 − (7 + 3) − 7 = −1 Tag."}</strong>
        </p>
        <p>
          {"Unter diesen Annahmen lag der geplante Bestellpunkt einen Tag zurück. Das heißt nicht, dass Sie bereits ausverkauft sind. Es heißt, dass Ihr Nachschubplan jetzt überprüft werden muss."}
        </p>
        <p>
          {"Halten Sie bekannte Prozesszeit und Puffer getrennt. Vermeiden Sie, dieselbe Verzögerung in Produktion, Transport und Puffer mehrfach zu zählen. Wo Schritte parallel laufen, nutzen Sie die realistische Zeitachse statt stumpf Summen zu bilden. Dieses Beispiel unterstellt gleichmäßigen Absatz und keinen Bestand im Zulauf; Bestellmenge und statistisch abgeleiteter Sicherheitsbestand werden hier nicht berechnet."}
        </p>

        <h2>{"Eine Nachricht, die Sie anpassen können"}</h2>
        <blockquote>
          <p>
            {"Hallo [Name], wir planen die nächste Bestellung für [SKU und Menge]. Können Sie den Auslöser für den Produktionsstart, das früheste Startdatum und das Ware-fertig-Datum bestätigen? Bitte sagen Sie uns, ob Prüfung und Verpackung enthalten sind und ob die Schätzung mit Arbeits- oder Kalendertagen rechnet."}
          </p>
          <p>
            {"Welche Abhol- und Ankunftsmeilensteine deckt die Transportangabe ab? Bitte markieren Sie Schritte, die wir separat mit Spediteur oder Lager klären müssen, sowie geplante Schließzeiten, die diese Bestellung betreffen."}
          </p>
          <p>
            {"Wen fragen wir bei Änderungen, und welches Datum passt für das nächste Update? Danke – das hilft uns, die Nachbestellung realistisch zu planen."}
          </p>
        </blockquote>

        <h2>{"Antworten in einer Planungsnotiz festhalten"}</h2>
        <p>
          {"Bewahren Sie die Antwort des Lieferanten zusammen mit SKU, Menge, Bestätigungsdatum, Annahmen und dem nächsten Prüftermin auf. Kennzeichnen Sie Schätzungen als Schätzungen; eine leere Etappe bedeutet unbekannt, nicht null Tage. Aktualisieren Sie den Plan, sobald sich ein Meilenstein ändert."}
        </p>
        <p>
          {"Rechnen Sie anschließend mit den bestätigten Eingaben die "}
          <Link href="/blog/calculate-reorder-window/">{"Bestellfenster-Rechnung"}</Link>
          {" durch. Die kostenlosen Rechner lassen sich mit Beispielzahlen ausprobieren; ein Shopify-Konto ist nicht nötig. Starten Sie mit einem SKU und prüfen Sie, ob das Ergebnis zu Ihrem tatsächlichen Nachschubprozess passt."}
        </p>
        <p>
          {"Wenn Sie die bestätigten Eingaben in Shopify pflegen, speichert der "}
          <Link href="/shopify/">{"Shopify-Reorder-Rechner"}</Link>
          {" Lieferzeit und Puffer je Variante und schätzt den Bestellzeitpunkt."}
        </p>

        <h2>{"Häufige Fragen"}</h2>
        <p>
          <strong>{"Kann ich für jede Bestellung dieselbe Lieferzeit verwenden?"}</strong>
        </p>
        <p>
          {"Behandeln Sie sie als Startannahme. Bestätigen Sie sie erneut, wenn Menge, Spezifikation, Produktionskapazität, Transportweg oder Schließzeiten sich ändern."}
        </p>
        <p>
          <strong>{"Sagt mir ein Feiertagskalender, wann mein Lieferant schließt?"}</strong>
        </p>
        <p>
          {"Er ist der Einstieg ins Gespräch. Fragen Sie den Lieferanten nach seinen eigenen Schließdaten, seinem Bestellschluss und der erwarteten Anlaufkapazität."}
        </p>
        <p>
          <strong>{"Bedeutet ein negatives Bestellfenster, dass ich mehr bestellen soll?"}</strong>
        </p>
        <p>
          {"Es markiert einen Terminproblem unter Ihren Annahmen. Die Menge ist eine separate Entscheidung mit Absatz, offenen Bestellungen, Budget und Mindestbestellmengen."}
        </p>
        <p>
          {"Quellen geprüft am 11. Oktober 2026. Checkliste und Rechenbeispiel sind redaktionelle Planungshilfen; die Quellen stützen die Unterscheidungen zu Transport und Verantwortlichkeiten."}
        </p>

        <h2>{"Bestellung schon unterwegs?"}</h2>
        <p>
          {"Nutzen Sie die "}
          <Link href="/blog/inbound-inventory-reorder-timeline/">
            {"Zeitachse für Bestand im Zulauf"}
          </Link>
          {" (englisch), um zu prüfen, ob der aktuelle Bestand bis zur Nutzbarkeit der Lieferung reicht."}
        </p>
        <p>
          {"Zum chinesischen Neujahr 2027 mit Feiertagen vom 5. bis 13. Februar: "}
          <Link href="/de/chinesisches-neujahr-2027-lieferkette/">
            {"Lieferkette und Bestellschluss im Rechenweg"}
          </Link>
          {"."}
        </p>
      </article>
    </main>
  );
}
