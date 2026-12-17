/** Impressum page sections (client text, Stand Dezember 2026). */

const de = (value) => ({ de: value, en: value })

const PHOTO = "/images/impressum/photo.jpg"
const EMAIL = "info@bhend-architektur.ch"
const PHONE = "+41 62 798 00 00"
const PHONE_TEL = "tel:+41627980000"

export function impressumSections() {
  return [
    {
      id: "impressum",
      image: PHOTO,
      imageAlt: de("Gebäudeecke mit blauem Himmel — Bhend Architektur"),
      contactHeading: de("Betreiberin der Website"),
      address: de(
        "Bhend Architektur AG\nZofingerstrasse 43\n4665 Oftringen, Schweiz",
      ),
      email: EMAIL,
      phone: PHONE,
      phoneTel: PHONE_TEL,
      blocks: [
        {
          id: "website",
          body: de(
            '<p>Website: <a href="https://www.bhend-architektur.ch">www.bhend-architektur.ch</a></p>',
          ),
        },
        {
          id: "handelsregister",
          heading: de("Handelsregister und Steuern"),
          body: de(
            "UID: CHE-443.394.873\nHandelsregister: Kanton Aargau, Sitz Oftringen\nMWST-Nr.: CHE-443.394.873 MWST",
          ),
        },
        {
          id: "vertretung",
          heading: de("Vertretungsberechtigte Personen"),
          body: de(
            "Ulrich Bhend, Präsident des Verwaltungsrates\nMicha Bhend\nThomas Schweizer\nPatrick Zingg",
          ),
        },
        {
          id: "umsetzung",
          heading: de("Umsetzung und Betreuung der Website"),
          body: de(
            '<p>Betreuung der Website und des Online-Marketings: Bexolutions Marketing und Vertrieb AG, Fabrikweg 1a, 5502 Hunzenschwil, <a href="https://www.bexolutions.ch">www.bexolutions.ch</a>.</p><p>Bexolutions unterstützt Unternehmen in der Schweiz dabei, online gefunden zu werden und Anfragen zu gewinnen: mit Websites, Suchmaschinenoptimierung (SEO) und Sichtbarkeit in KI-Antworten (GEO), Fachbeiträgen, dem Google-Unternehmensprofil und LinkedIn.</p>',
          ),
        },
        {
          id: "haftung",
          heading: de("Haftung für Inhalte"),
          body: de(
            "Die Bhend Architektur AG erstellt die Inhalte dieser Website mit Sorgfalt. Für Richtigkeit, Vollständigkeit und Aktualität können wir keine Gewähr übernehmen. Angaben zu Projekten, Leistungen und Terminen sind unverbindlich, sofern sie nicht ausdrücklich als verbindlich bezeichnet sind.",
          ),
        },
        {
          id: "links",
          heading: de("Haftung für Links"),
          body: de(
            "Unsere Website enthält Links zu Seiten Dritter, zum Beispiel zu Facebook, Instagram, LinkedIn und WhatsApp. Auf deren Inhalte haben wir keinen Einfluss. Verantwortlich ist jeweils der Anbieter der verlinkten Seite. Zum Zeitpunkt der Verlinkung waren uns keine Rechtsverstösse bekannt.",
          ),
        },
        {
          id: "urheberrechte",
          heading: de("Urheberrecht und Bildnachweis"),
          body: de(
            "Texte, Pläne, Visualisierungen und Fotos dieser Website sind urheberrechtlich geschützt und gehören der Bhend Architektur AG oder den genannten Urhebern. Eine Verwendung, Vervielfältigung oder Weitergabe braucht unsere vorherige schriftliche Zustimmung.",
          ),
        },
        {
          id: "datenschutz",
          heading: de("Datenschutz"),
          body: de(
            '<p>Wie wir Personendaten bearbeiten, steht in unserer <a href="/datenschutz">Datenschutzerklärung</a>.</p><p>Stand: Dezember 2026.</p>',
          ),
        },
      ],
      _orbi: { component: "SectionImpressum" },
    },
  ]
}
