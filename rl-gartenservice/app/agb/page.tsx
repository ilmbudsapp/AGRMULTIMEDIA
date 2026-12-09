import { Crumbs } from "@/components/Crumbs";
import { JsonLd } from "@/components/JsonLd";
import { site } from "@/content/site";
import { breadcrumbNode, businessNode, graph, webPageNode, websiteNode } from "@/lib/jsonld";
import { simpleMetadata } from "@/lib/page-meta";

const title = "AGB / Nutzungsbedingungen | RL Gartenservice";
const description = "Allgemeine Geschäftsbedingungen und Nutzungsbedingungen von RL Gartenservice, Rakip Lleshi, Gersthofen.";

export const metadata = simpleMetadata(title, description, "/agb");

export default function TermsPage() {
  return (
    <main id="inhalt">
      <JsonLd
        data={graph([
          businessNode(),
          websiteNode(),
          webPageNode("/agb", title, description),
          breadcrumbNode("/agb", [
            { name: "Startseite", path: "/" },
            { name: "AGB / Nutzungsbedingungen", path: "/agb" },
          ]),
        ])}
      />
      <div data-reveal="card">
        <div className="legal card-motion">
          <Crumbs items={[{ href: "/", label: "Startseite" }, { label: "AGB" }]} />
          <h1>AGB / Nutzungsbedingungen</h1>
          <p>
            Diese Bedingungen gelten für Verträge von {site.name}, {site.owner}, über Gartenpflege, Gartenbau,
            Hausmeisterservice, Reinigung und Bodenbelagsarbeiten. Sie gelten außerdem für die Nutzung dieser
            Website.
          </p>

          <h2>Anbieter</h2>
          <p>
            {site.name}
            <br />
            {site.owner}
            <br />
            {site.address.street}
            <br />
            {site.address.postalCode} {site.address.city}
            <br />
            {site.address.country}
            <br />
            Telefon: <a href={site.phoneTel}>{site.phoneDisplay}</a>
            <br />
            E-Mail: <a href={`mailto:${site.email}`}>{site.email}</a>
          </p>

          <h2>Nutzung der Website</h2>
          <p>
            Die Website stellt die angebotenen Leistungen vor. Ein Besuch der Seite, das Ansehen von Bildern
            oder das Folgen eines Links schließt keinen Vertrag. Anfragen per Telefon, E-Mail oder WhatsApp
            sind kostenlos und unverbindlich, bis ein Angebot angenommen wird.
          </p>
          <p>
            Bilder auf der Website können auch digital erstellte Symbolbilder sein. Sie veranschaulichen das
            Angebot und sind keine Dokumentation eines bestimmten Kundenauftrags. Einzelheiten stehen im
            Impressum.
          </p>

          <h2>Vertragsschluss</h2>
          <p>
            Ein Vertrag kommt zustande, wenn Sie ein Angebot von {site.name} annehmen oder wenn {site.name}{" "}
            Ihren Auftrag bestätigt. Maßgeblich ist der Inhalt des Angebots oder der Bestätigung, auch wenn
            das per E-Mail oder WhatsApp geschieht. Mündliche Absprachen gelten mit, sobald sie festgehalten
            sind.
          </p>
          <p>
            Abweichende Bedingungen des Kunden werden nur Vertragsinhalt, wenn {site.name} ihnen ausdrücklich
            zustimmt.
          </p>

          <h2>Leistung und Termine</h2>
          <p>
            Geschuldet ist die im Angebot beschriebene Leistung. Zusätzliche Arbeiten werden nur nach
            Absprache ausgeführt und gesondert berechnet, soweit sie nicht schon im Angebot stehen.
          </p>
          <p>
            Arbeiten im Freien hängen von Wetter, Boden und Zugang ab. Genannte Termine sind Planungstermine.
            Ein fester Fertigstellungstermin gilt nur, wenn er ausdrücklich als solcher vereinbart ist.{" "}
            {site.name} darf einen Termin verschieben, wenn Wetter, ein fehlender Zugang oder ein Umstand
            außerhalb des eigenen Einflusses die Arbeit verhindert, und nennt dann einen neuen Termin.
          </p>

          <h2>Mitwirkung</h2>
          <p>
            Der Kunde sorgt dafür, dass die Arbeitsfläche erreichbar ist und die Arbeit begonnen werden kann.
            Bekannte Leitungen, Grenzen und Besonderheiten des Grundstücks sind vor Beginn mitzuteilen. Wartet{" "}
            {site.name} wegen eines fehlenden Zugangs oder einer fehlenden Mitteilung, kann die dadurch
            entstandene Zeit berechnet werden, soweit sie im Angebot oder bei der Absprache genannt wurde.
          </p>

          <h2>Preise und Zahlung</h2>
          <p>
            Es gilt der im Angebot genannte Preis. Wird Umsatzsteuer berechnet, ist sie im Angebot und auf der
            Rechnung ausgewiesen. Auf dieser Website gibt es keinen Online-Kauf und keine Online-Zahlung.
          </p>
          <p>
            Der Rechnungsbetrag ist innerhalb der auf der Rechnung genannten Frist ohne Abzug zu zahlen. Ist
            dort keine Frist genannt, beträgt sie 14 Tage nach Zugang der Rechnung.
          </p>

          <h2>Widerruf für Verbraucher</h2>
          <p>
            Schließen Sie als Verbraucher einen Fernabsatzvertrag oder einen Vertrag außerhalb von
            Geschäftsräumen, gilt das folgende Widerrufsrecht. Bei anderen Verträgen richten sich Ihre Rechte
            nach dem Gesetz. Ein Verbraucher ist jede natürliche Person, die den Vertrag zu Zwecken abschließt,
            die überwiegend weder ihrer gewerblichen noch ihrer selbständigen beruflichen Tätigkeit zugerechnet
            werden können.
          </p>
          <h3>Widerrufsbelehrung</h3>
          <p>
            <strong>Widerrufsrecht.</strong> Sie haben das Recht, binnen vierzehn Tagen ohne Angabe von Gründen
            diesen Vertrag zu widerrufen. Die Widerrufsfrist beträgt vierzehn Tage ab dem Tag des
            Vertragsschlusses.
          </p>
          <p>
            Um Ihr Widerrufsrecht auszuüben, müssen Sie uns ({site.name}, {site.owner}, {site.address.street},{" "}
            {site.address.postalCode} {site.address.city}, Telefon: {site.phoneDisplay}, E-Mail: {site.email})
            mittels einer eindeutigen Erklärung (zum Beispiel ein mit der Post versandter Brief oder eine
            E-Mail) über Ihren Entschluss, diesen Vertrag zu widerrufen, informieren. Sie können dafür das
            unten stehende Muster-Widerrufsformular verwenden, das jedoch nicht vorgeschrieben ist.
          </p>
          <p>
            Zur Wahrung der Widerrufsfrist reicht es aus, dass Sie die Mitteilung über die Ausübung des
            Widerrufsrechts vor Ablauf der Widerrufsfrist absenden.
          </p>
          <p>
            <strong>Folgen des Widerrufs.</strong> Wenn Sie diesen Vertrag widerrufen, haben wir Ihnen alle
            Zahlungen, die wir von Ihnen erhalten haben, unverzüglich und spätestens binnen vierzehn Tagen ab
            dem Tag zurückzuzahlen, an dem die Mitteilung über Ihren Widerruf dieses Vertrags bei uns
            eingegangen ist. Für diese Rückzahlung verwenden wir dasselbe Zahlungsmittel, das Sie bei der
            ursprünglichen Transaktion eingesetzt haben, es sei denn, mit Ihnen wurde ausdrücklich etwas
            anderes vereinbart; in keinem Fall werden Ihnen wegen dieser Rückzahlung Entgelte berechnet.
          </p>
          <p>
            Haben Sie verlangt, dass die Dienstleistungen während der Widerrufsfrist beginnen sollen, so haben
            Sie uns einen angemessenen Betrag zu zahlen, der dem Anteil der bis zu dem Zeitpunkt, zu dem Sie
            uns von der Ausübung des Widerrufsrechts hinsichtlich dieses Vertrags unterrichten, bereits
            erbrachten Dienstleistungen im Vergleich zum Gesamtumfang der im Vertrag vorgesehenen
            Dienstleistungen entspricht.
          </p>
          <p>
            <strong>Erlöschen.</strong> Das Widerrufsrecht erlischt bei einem Vertrag zur Erbringung von
            Dienstleistungen, wenn die Leistung vollständig erbracht ist und mit der Ausführung erst begonnen
            wurde, nachdem Sie dazu Ihre ausdrückliche Zustimmung gegeben und gleichzeitig bestätigt haben,
            dass Sie Ihr Widerrufsrecht bei vollständiger Vertragserfüllung verlieren.
          </p>
          <h3>Muster-Widerrufsformular</h3>
          <p>
            An {site.name}, {site.owner}, {site.address.street}, {site.address.postalCode} {site.address.city},{" "}
            <a href={`mailto:${site.email}`}>{site.email}</a>:
          </p>
          <p>
            Hiermit widerrufe(n) ich/wir (*) den von mir/uns (*) abgeschlossenen Vertrag über die Erbringung
            der folgenden Dienstleistung: …
            <br />
            Bestellt am: …
            <br />
            Name des/der Verbraucher(s): …
            <br />
            Anschrift des/der Verbraucher(s): …
            <br />
            Datum: …
          </p>
          <p>(*) Unzutreffendes streichen.</p>

          <h2>Gewährleistung</h2>
          <p>
            Für Mängel gelten die gesetzlichen Rechte. Eine kürzere Frist als die gesetzliche wird nicht
            vereinbart.
          </p>

          <h2>Haftung</h2>
          <p>
            {site.name} haftet unbeschränkt bei Vorsatz und grober Fahrlässigkeit, bei Verletzung von Leben,
            Körper oder Gesundheit und nach dem Produkthaftungsgesetz.
          </p>
          <p>
            Bei leichter Fahrlässigkeit haftet {site.name} nur bei Verletzung einer Pflicht, deren Erfüllung
            die ordnungsgemäße Durchführung des Vertrags überhaupt erst ermöglicht und auf deren Einhaltung der
            Kunde regelmäßig vertrauen darf. Die Haftung ist dann auf den vorhersehbaren, vertragstypischen
            Schaden begrenzt. Im Übrigen ist die Haftung bei leichter Fahrlässigkeit ausgeschlossen.
          </p>

          <h2>Schlussbestimmungen</h2>
          <p>
            Es gilt das Recht der Bundesrepublik Deutschland. Gegenüber Verbrauchern gilt diese Rechtswahl nur,
            soweit ihnen nicht der Schutz zwingender Vorschriften des Staates entzogen wird, in dem sie ihren
            gewöhnlichen Aufenthalt haben.
          </p>
          <p>
            Ist der Kunde Kaufmann, juristische Person des öffentlichen Rechts oder öffentlich-rechtliches
            Sondervermögen, ist Gerichtsstand der Sitz von {site.name} in {site.address.city}. Für Verbraucher
            gelten die gesetzlichen Gerichtsstände.
          </p>
          <p>
            Sollte eine Bestimmung unwirksam sein, bleibt der Vertrag im Übrigen wirksam. An die Stelle der
            unwirksamen Bestimmung tritt die gesetzliche Regelung.
          </p>
        </div>
      </div>
    </main>
  );
}
