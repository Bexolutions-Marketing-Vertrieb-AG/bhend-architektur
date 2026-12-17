/** Datenschutzerklärung page sections (client text, Stand Dezember 2026). */

const de = (value) => ({ de: value, en: value })

const list = (items) =>
  `<ul>${items.map((item) => `<li>${item}</li>`).join("")}</ul>`

export function datenschutzSections() {
  return [
    {
      id: "datenschutz",
      contactHeading: de("Datenschutzerklärung"),
      blocks: [
        {
          id: "einleitung",
          body: de(
            "Diese Datenschutzerklärung zeigt, welche Personendaten die Bhend Architektur AG auf www.bhend-architektur.ch bearbeitet, wozu und wie lange. Sie richtet sich nach dem Schweizer Datenschutzgesetz (revDSG). Stand: Dezember 2026.",
          ),
        },
        {
          id: "verantwortliche-stelle",
          heading: de("Verantwortliche Stelle"),
          body: de(
            '<p>Verantwortlich für die Datenbearbeitung auf dieser Website ist:</p><p>Bhend Architektur AG<br>Zofingerstrasse 43<br>4665 Oftringen, Schweiz<br>E-Mail: <a href="mailto:info@bhend-architektur.ch">info@bhend-architektur.ch</a><br>Telefon: <a href="tel:+41627980000">+41 62 798 00 00</a><br>UID: CHE-443.394.873</p><p>Fragen zum Datenschutz richten Sie bitte an die oben genannte E-Mail-Adresse.</p>',
          ),
        },
        {
          id: "besuch-der-website",
          heading: de("Daten beim Besuch der Website"),
          body: de(
            `<p>Beim Aufruf der Website verarbeitet unser Hosting-Anbieter automatisch technische Daten (Server-Logdateien):</p>${list(
              [
                "IP-Adresse des Geräts",
                "Datum und Uhrzeit des Zugriffs",
                "aufgerufene Seite und Statuscode",
                "Browser, Betriebssystem und Gerätetyp",
                "zuvor besuchte Seite (Referrer)",
              ],
            )}<p>Wir bearbeiten diese Daten, um die Website bereitzustellen, die Sicherheit zu gewährleisten und Fehler zu beheben. Auf die Logdaten greifen wir nur bei Störungen oder Missbrauchsverdacht zu. Eine Zusammenführung mit anderen Daten erfolgt nicht.</p>`,
          ),
        },
        {
          id: "hosting",
          heading: de("Hosting"),
          body: de(
            "Die Website wird bei Vercel Inc. gehostet (USA, Auslieferung über ein weltweites Servernetz). Dabei können Daten in Länder ausserhalb der Schweiz gelangen. Vercel Inc. ist unser Auftragsbearbeiter.",
          ),
        },
        {
          id: "speicherung-im-browser",
          heading: de("Speicherung im Browser"),
          body: de(
            "Die Website setzt keine Cookies für Werbung ein. Für die korrekte Darstellung speichert sie einen technischen Hinweis im Browser (Session-Speicher, wird beim Schliessen des Browser-Tabs gelöscht). Cookies für die Reichweitenmessung setzen wir nur mit Ihrer Einwilligung, siehe Abschnitt «Google Analytics».",
          ),
        },
        {
          id: "kontaktformular",
          heading: de("Kontaktformular"),
          body: de(
            "<p>Wenn Sie uns über das Kontaktformular schreiben, bearbeiten wir Ihren Namen, Ihre E-Mail-Adresse, optional Ihre Telefonnummer und Firma sowie den Inhalt Ihrer Nachricht. Wir verwenden die Angaben ausschliesslich, um Ihre Anfrage zu beantworten und allfällige Anschlussfragen zu klären. Pflichtfelder sind im Formular markiert.</p><p>Die Angaben aus dem Formular werden über unsere Website an uns übermittelt und von uns zur Bearbeitung Ihrer Anfrage verwendet.</p><p>Wir bewahren Anfragen so lange auf, wie es zur Bearbeitung nötig ist, und löschen sie danach, spätestens nach Ablauf gesetzlicher Aufbewahrungspflichten. Anfragen löschen wir in der Regel 2 Jahre nach Abschluss der Anfrage.</p>",
          ),
        },
        {
          id: "bewerbungen",
          heading: de("Bewerbungen, Schnuppertage und Lehrstellen"),
          body: de(
            `<p>Unter «Bei uns arbeiten» und «Architektur erleben» können Sie sich für einen Schnuppertag, eine Lehrstelle, eine offene Stelle oder spontan bewerben. Dabei bearbeiten wir:</p>${list(
              [
                "Anrede, Vor- und Nachname, E-Mail-Adresse, optional Telefonnummer",
                "gewünschte Art der Bewerbung und, bei Schnuppertagen, das gewünschte Datum",
                "Ihre Nachricht",
                "Ihren Lebenslauf als PDF und die weiteren Unterlagen, die Sie selbst hochladen",
              ],
            )}<p>Bitte laden Sie nur Angaben hoch, die für Ihre Bewerbung nötig sind. Wir verwenden die Daten allein für das Bewerbungsverfahren und für die Organisation des Schnuppertags. Wir geben die Unterlagen nur an Personen weiter, die am Verfahren beteiligt sind. Wenn Sie unter 18 Jahre alt sind, sprechen Sie die Bewerbung bitte mit Ihren Eltern ab.</p><p>Bei einer Absage oder wenn Sie Ihre Bewerbung zurückziehen, löschen wir Ihre Unterlagen nach spätestens 3 Monaten. Nur mit Ihrer ausdrücklichen Zustimmung bewahren wir Ihre Unterlagen länger auf, damit wir Sie bei einer passenden Stelle kontaktieren können. Wird ein Arbeits- oder Lehrverhältnis begründet, übernehmen wir die Unterlagen in die Personalakte.</p><p>Ihre Bewerbung und die Unterlagen werden über unsere Website an uns übermittelt und nur für das Bewerbungsverfahren verwendet.</p>`,
          ),
        },
        {
          id: "email-telefon-whatsapp",
          heading: de("E-Mail, Telefon und WhatsApp"),
          body: de(
            "<p>Wenn Sie uns per E-Mail oder Telefon kontaktieren, bearbeiten wir Ihre Angaben, um Ihr Anliegen zu beantworten. Normale E-Mails sind auf dem Weg zu uns nicht verschlüsselt und können von Dritten mitgelesen werden. Senden Sie vertrauliche Unterlagen deshalb nur, wenn Sie dieses Risiko akzeptieren.</p><p>Auf der Website steht ein Link zu WhatsApp. Beim blossen Besuch der Seite fliessen keine Daten an WhatsApp. Erst wenn Sie den Link anklicken und uns über WhatsApp schreiben, gelten die Datenschutzbestimmungen von WhatsApp (Meta). Dabei können Daten, insbesondere Ihre Telefonnummer, in die USA gelangen. Wenn Sie das nicht möchten, nutzen Sie bitte E-Mail oder Telefon.</p>",
          ),
        },
        {
          id: "google-maps",
          heading: de("Google Maps"),
          body: de(
            '<p>Auf der Startseite zeigen wir unseren Standort mit einer Karte von Google Maps. Die Karte wird erst geladen, wenn Sie auf «Karte laden» klicken. Vorher werden keine Daten an Google übertragen. Nach dem Klick erhält Google insbesondere Ihre IP-Adresse und Angaben zu Ihrem Browser und kann Cookies setzen. Anbieter ist Google Ireland Limited (Irland) bzw. Google LLC (USA). Mehr dazu in der <a href="https://policies.google.com/privacy">Datenschutzerklärung von Google</a>.</p>',
          ),
        },
        {
          id: "google-analytics",
          heading: de("Google Analytics"),
          body: de(
            `<p>Wir setzen Google Analytics 4 ein, um zu verstehen, wie die Website genutzt wird und wie wir sie verbessern können. Google Analytics ist erst nach Ihrer Einwilligung aktiv. Beim ersten Besuch fragt ein Hinweis (Cookie-Banner) nach Ihrer Wahl. Ohne Zustimmung werden keine Analyse-Cookies gesetzt und keine Daten an Google übertragen.</p><p>Wenn Sie zustimmen, erfasst Google Analytics zum Beispiel:</p>${list(
              [
                "aufgerufene Seiten und Verweildauer",
                "Herkunft des Besuchs (Suchmaschine, Link, direkter Aufruf)",
                "ungefähren Standort (Land, Region), Gerätetyp, Browser und Sprache",
                "Klicks auf E-Mail-, Telefon- und WhatsApp-Links sowie das erfolgreiche Absenden der Formulare (ohne den Inhalt Ihrer Eingaben)",
              ],
            )}<p>Google Analytics verwendet Cookies und Kennungen, um Besuche wiederzuerkennen. Die Auswertungen nutzen wir nur in zusammengefasster Form, wir erstellen keine Profile einzelner Besucherinnen und Besucher.</p><p>Anbieter ist Google Ireland Limited (Irland). Die Daten können an Google LLC in den USA übermittelt werden. Google LLC nimmt am Swiss-U.S. Data Privacy Framework teil, nach eigener Angabe von Google. Die Aufbewahrungsdauer der Analyse-Daten ist auf höchstens 14 Monate eingestellt. Die Weitergabe der Daten an andere Google-Produkte und Support-Dienste ist abgeschaltet.</p><p>Einwilligung widerrufen: Sie können Ihre Wahl jederzeit ändern, indem Sie den Cookie-Banner über den Link «Cookie-Einstellungen» im Fussbereich der Website erneut öffnen. Zusätzlich können Sie Cookies in Ihrem Browser löschen oder blockieren.</p><p>Rechtsgrundlage ist Ihre Einwilligung.</p>`,
          ),
        },
        {
          id: "google-search-console",
          heading: de("Google Search Console"),
          body: de(
            "<p>Wir nutzen die Google Search Console, um zu sehen, wie unsere Website in der Google-Suche erscheint, zum Beispiel mit welchen Suchanfragen sie gefunden wird, wie oft sie angezeigt und angeklickt wird und ob technische Fehler vorliegen.</p><p>Die Search Console arbeitet mit Daten, die Google in der Suche selbst erhebt. Auf unserer Website werden dafür keine Cookies gesetzt und keine Skripte geladen. Wir sehen nur zusammengefasste Werte, keine Angaben zu einzelnen Personen. Zur Einrichtung weisen wir gegenüber Google die Inhaberschaft der Website nach, über einen technischen Eintrag in der Domain (DNS) oder im Seitenquelltext.</p><p>Anbieter ist Google Ireland Limited (Irland) bzw. Google LLC (USA).</p>",
          ),
        },
        {
          id: "social-media",
          heading: de("Links zu Social Media"),
          body: de(
            "Auf der Website verlinken wir unsere Auftritte auf Facebook, Instagram und LinkedIn. Es handelt sich nur um Links, es werden keine Plugins eingebunden. Daten fliessen erst, wenn Sie einen Link anklicken und die Seite des Anbieters öffnen. Dann gelten die Datenschutzbestimmungen des jeweiligen Anbieters (Meta Platforms Ireland Limited für Facebook und Instagram, LinkedIn Ireland Unlimited Company für LinkedIn).",
          ),
        },
        {
          id: "weitergabe-an-dritte",
          heading: de("Weitergabe an Dritte und Bekanntgabe ins Ausland"),
          body: de(
            "<p>Wir geben Personendaten nur weiter, wenn es für den jeweiligen Zweck nötig ist: an Dienstleister, die für uns arbeiten (Hosting, Webentwicklung, Analyse), oder wenn eine gesetzliche Pflicht besteht. Diese Dienstleister dürfen die Daten nur nach unseren Weisungen bearbeiten.</p><p>Einzelne Dienstleister sitzen in den USA oder bearbeiten Daten dort (Vercel Inc., Google LLC). Die USA haben kein mit der Schweiz vergleichbares Datenschutzniveau. Der Bundesrat hat jedoch festgestellt, dass Unternehmen mit Zertifizierung unter dem Swiss-U.S. Data Privacy Framework ein angemessenes Schutzniveau bieten. Wo diese Zertifizierung fehlt, sichern wir die Daten mit Standardvertragsklauseln ab.</p>",
          ),
        },
        {
          id: "aufbewahrung",
          heading: de("Aufbewahrung"),
          body: de(
            "Wir bewahren Personendaten nur so lange auf, wie es der Zweck verlangt oder das Gesetz es vorschreibt. Die Fristen für Anfragen und Bewerbungen finden Sie bei den jeweiligen Abschnitten. Analysedaten werden nach Ablauf der in Google Analytics eingestellten Frist automatisch gelöscht.",
          ),
        },
        {
          id: "ihre-rechte",
          heading: de("Ihre Rechte"),
          body: de(
            `<p>Sie haben nach dem Schweizer Datenschutzgesetz folgende Rechte:</p>${list(
              [
                "Auskunft darüber, ob und welche Personendaten wir von Ihnen bearbeiten",
                "Berichtigung unrichtiger Daten",
                "Löschung oder Vernichtung Ihrer Daten, soweit keine Aufbewahrungspflicht entgegensteht",
                "Widerspruch gegen eine Bearbeitung und Einschränkung der Bearbeitung",
                "Herausgabe Ihrer Daten in einem gängigen elektronischen Format",
                "Widerruf einer Einwilligung, jederzeit mit Wirkung für die Zukunft",
              ],
            )}<p>Schreiben Sie uns dazu an <a href="mailto:info@bhend-architektur.ch">info@bhend-architektur.ch</a>. Zur Beantwortung müssen wir Sie eventuell identifizieren. Wir antworten in der Regel innert 30 Tagen. Sie können sich ausserdem beim Eidgenössischen Datenschutz- und Öffentlichkeitsbeauftragten (EDÖB) beschweren: <a href="https://www.edoeb.admin.ch">edoeb.admin.ch</a>.</p>`,
          ),
        },
        {
          id: "datensicherheit",
          heading: de("Datensicherheit"),
          body: de(
            "Wir treffen angemessene technische und organisatorische Massnahmen, um Ihre Daten vor Verlust, Missbrauch und unbefugtem Zugriff zu schützen. Die Website wird verschlüsselt über HTTPS ausgeliefert und mit gängigen Schutzmassnahmen im Browser (u. a. HSTS und Content-Security-Policy) betrieben. Vollständige Sicherheit können wir im Internet nicht garantieren.",
          ),
        },
        {
          id: "besucher-aus-der-eu",
          heading: de("Besucherinnen und Besucher aus der EU"),
          body: de(
            "Wenn Sie sich im Europäischen Wirtschaftsraum befinden und wir Ihnen gezielt Leistungen anbieten, gelten zusätzlich die Rechte nach der EU-Datenschutz-Grundverordnung (DSGVO). Rechtsgrundlagen sind dann Ihre Einwilligung, die Erfüllung eines Vertrags oder von vorvertraglichen Massnahmen (z. B. Beantwortung Ihrer Anfrage) und unser berechtigtes Interesse an einem sicheren und wirksamen Betrieb der Website. Sie können sich bei Ihrer zuständigen Aufsichtsbehörde beschweren.",
          ),
        },
        {
          id: "aenderungen",
          heading: de("Änderungen dieser Erklärung"),
          body: de(
            "Wir passen diese Datenschutzerklärung an, wenn sich die Website, unsere Dienste oder die Rechtslage ändern. Es gilt die jeweils auf der Website veröffentlichte Fassung. Stand: Dezember 2026.",
          ),
        },
      ],
      _orbi: { component: "SectionImpressum" },
    },
  ]
}
