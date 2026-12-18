import type { Dictionary } from "@/i18n/dictionaries/types";

/** Extended copy for info & legal pages (DE). */
export const pagesContentDe: Pick<
  Dictionary,
  "infoPage" | "aboutContent" | "methodologyContent" | "transparencyContent" | "legal"
> = {
  infoPage: {
    breadcrumbHome: "Startseite",
    relatedTitle: "Zum Thema",
    relatedMethodology: "Wie Profile und Benchmarks entstehen",
    relatedTransparency: "Unabhängigkeit, Affiliate-Links und Korrekturen",
    relatedAbout: "Mission und redaktionelle Grundsätze",
    relatedLegal: "Herausgeber, Hosting-Anbieter und Haftung",
    relatedPrivacy: "Personenbezogene Daten und Ihre Rechte",
    relatedCookies: "Cookies und ähnliche Technologien",
  },
  aboutContent: {
    whyTitle: "Warum es Maker Atlas gibt",
    whyBody:
      "Der Kauf eines Lasergravierers sollte nicht zehn offene Browser-Tabs, widersprüchliche YouTube-Tests und Rätselraten bedeuten, ob „40 W“ optische Leistung oder Marketing ist. Maker Atlas ist das strukturierte Nachschlagewerk, das wir uns selbst gewünscht hätten: ehrliche Grenzen, vergleichbare Benchmarks und Ratgeber, die für echte Werkstätten geschrieben sind, keine aufgewärmten Datenblätter.",
    principlesTitle: "Redaktionelle Grundsätze",
    principles: [
      "Ehrliche Grenzen zuerst: Jedes Profil nennt, was die Maschine nicht gut kann",
      "Klare Sprache: „Kurz gesagt“ und Zusammenfassungen am Anfang, technische Tiefe, wenn Sie sie brauchen",
      "Fairer Vergleich: dieselben Größen für Referenzaufträge, damit die Zeiten zwischen Modellen vergleichbar sind",
      "Breite Abdeckung: relevante Marken und Leistungsvarianten, nicht nur Modelle, die sich für Affiliate-Links anbieten",
      "Transparente Methodik: Wie wir bewerten, Preise angeben und aktualisieren, ist öffentlich",
    ],
    whoTitle: "Für wen Maker Atlas gedacht ist",
    whoBody:
      "Für Hobby-Maker, kleine Kunsthandwerker und Werkstattbesitzer, die einen verlässlichen Überblick brauchen, bevor sie Hunderte oder Tausende für eine Maschine ausgeben. Wir sind kein Händler und ersetzen weder den Kundendienst des Herstellers noch eine Sicherheitsschulung.",
    coverageTitle: "Was wir derzeit abdecken",
    coverageBody:
      "Lasergravierer und verwandte Maker-Maschinen (Diode, CO₂, Faser, UV, Hybrid-Modellreihen) mit mehreren Leistungsvarianten, wenn Hersteller separate Module verkaufen. Die Ratgeber behandeln den Kauf, die Lasertypen und die Grundlagen der Sicherheit.",
    ctaTitle: "Hier beginnen",
    ctaBody: "Neu beim Thema Laser? Lesen Sie diese Seiten, bevor Sie Maschinen vergleichen:",
    ctaBuying: "Laser-Kaufberatung 2026",
    ctaTypes: "Lasertypen verstehen",
    ctaCatalog: "Den gesamten Katalog durchsuchen",
  },
  methodologyContent: {
    profileTitle: "Was jedes Maschinenprofil enthält",
    profileItems: [
      "Ehrliche Materialgrenzen: Listen zu Gravieren, Schneiden und „nicht möglich“",
      "Leistungsvarianten: eigene Seiten pro Werksmodul, wenn eine Modellreihe mit mehreren Wattzahlen ausgeliefert wird",
      "Referenz-Benchmarks: beispielhafte Gravur- und Schnittzeiten für einen festen Auftrag von 10×10 cm, für einen fairen Vergleich",
      "Redaktionelle Bewertungen (1–10): Gesamtwertung, Preis-Leistung, Bedienfreundlichkeit, Leistungsfähigkeit, Verarbeitungsqualität",
      "Spotgröße vs. Bewegungsgenauigkeit: optisches Detail vs. Positioniergenauigkeit des Rahmens",
      "Datum der letzten Aktualisierung in jedem Profil",
    ],
    powerTitle: "Modellreihen mit mehreren Leistungsvarianten",
    powerBody:
      "Wenn Sie auf der Seite einer Produktreihe die Leistung wechseln, werden die vom Lasermodul abhängigen Daten aktualisiert: Benchmark-Zeiten, Spotgröße, Wertung der Leistungsfähigkeit und schneidbare Materialien. Die Genauigkeit des Rahmens und die Arbeitsfläche bleiben beim selben Chassis meist gleich.",
    pricesTitle: "Preise (USD und EUR)",
    pricesBody:
      "Die Preise werden in USD erfasst. Die auf der Website angezeigten EUR-Beträge beruhen auf einem festen Richtkurs von 1 USD ≈ {rate} EUR, nicht auf tagesaktuellen Wechselkursen, und verstehen sich ohne Mehrwertsteuer, Versand und Einfuhrzölle. Prüfen Sie Preis und Artikelnummer (SKU) vor der Bestellung immer beim Verkäufer.",
    benchmarkTitle: "Leistungs-Benchmarks",
    benchmarkBody:
      "Die Zeiten sind redaktionelle Schätzungen für standardisierte Referenzaufträge, keine Laborzertifikate. Sie helfen, Maschinen fair zu vergleichen; Ihre Materialien, Optiken und Einstellungen verändern die Ergebnisse in der Praxis.",
    precisionTitle: "Angaben zur Genauigkeit",
    precisionBody:
      "Die Spotgröße des Lasers beeinflusst feine Details bei der Gravur und ändert sich meist mit der optischen Leistung. Die Bewegungsgenauigkeit (z. B. 0,01 mm) beschreibt den Rahmen und ist innerhalb einer Modellreihe über die Leistungsvarianten hinweg oft identisch.",
    ratingsTitle: "Bewertungen (1–10)",
    ratingsBody:
      "Die Wertungen sind redaktionell und beziehen sich auf den Lasertyp und den Richtpreis: Die Leistungsfähigkeit steigt innerhalb einer Produktreihe mit der Leistung, bei Preis-Leistung schneiden günstigere Geräte derselben Kategorie besser ab, und die Gesamtwertung verbindet diese Kriterien mit Bedienfreundlichkeit und Verarbeitung. Eine 7/10 steht für eine solide Maschine mit klaren Kompromissen, nicht für eine Schulnote.",
    updatesTitle: "Aktualisierungen",
    updatesBody:
      "Profile werden überarbeitet, wenn sich Modellreihen, Module oder wichtige technische Daten ändern. Das angezeigte Datum „Zuletzt aktualisiert“ gibt die inhaltliche Prüfung wieder, keine tägliche automatische Preisabfrage.",
    correctionsTitle: "Korrekturen",
    correctionsBody: "Fehler gefunden? Hinweise dazu finden Sie unter",
    disclaimer:
      "Maker Atlas bietet Informationsinhalte und keine professionelle Beratung in Fragen der Sicherheit, des Rechts oder der Technik. Befolgen Sie immer die Handbücher der Hersteller und die örtlichen Vorschriften.",
  },
  transparencyContent: {
    affiliateTitle: "Affiliate-Links",
    affiliateBody:
      "Stand heute: keine Affiliate-Links auf der Website. Die Schaltflächen „Ansehen bei …“ führen einfach zum offiziellen Shop der Marke. Wenn wir Affiliate-Links einführen, werden sie deutlich gekennzeichnet und ändern weder die Bestenlisten noch die Auswahl der Maschinen, die wir behandeln.",
    affiliateBodyActive:
      "Einige Schaltflächen „Ansehen bei …“ sind Affiliate-Links: Wenn Sie nach dem Klick kaufen, zahlt uns die Marke eine kleine Provision, ohne dass Ihnen zusätzliche Kosten entstehen. Diese Links sind mit „Affiliate-Link“ gekennzeichnet. Sie ändern weder Wertungen noch Bestenlisten noch die Auswahl der Maschinen, die wir behandeln: Eingestellte Maschinen und Marken ohne Partnerprogramm bleiben auf der Website.",
    independenceTitle: "Wie wir unabhängig bleiben",
    independenceItems: [
      "Redaktionelle Wertungen werden festgelegt, bevor eine Seite in irgendeiner Form monetarisiert wird",
      "Wir behandeln auch eingestellte Marken und Marken ohne Partnerprogramm, wenn Maker noch nach ihnen suchen",
      "Marketingangaben der Hersteller werden mit der optischen Leistung und dem Lasertyp abgeglichen",
    ],
    refuseTitle: "Was wir nicht veröffentlichen",
    refuseItems: [
      "Eine kombinierte Wattzahl ohne entsprechenden Hinweis als optische Leistung darstellen",
      "Schnitte oder Materialien versprechen, ohne die Grenzen bei Materialdicke und Lasertyp zu nennen",
      "Falsche Behauptungen über „Praxistests“, wenn die Inhalte redaktionell sind und auf technischen Daten beruhen",
      "Hybrid- oder Mehrmodul-Konfigurationen hinter einer einzigen Leistungsangabe verstecken",
    ],
    correctionsTitle: "Korrekturen und Kontakt",
    correctionsBody:
      "Melden Sie Fehler bitte mit der URL der Seite und nach Möglichkeit einer Quelle (Handbuch, Produktangebot, Foto). E-Mail:",
    safetyTitle: "Sicherheit",
    safetyBody:
      "Lasermaschinen können Verletzungen verursachen, Materialien entzünden und giftigen Rauch erzeugen. Lesen Sie unseren Ratgeber:",
    legalHintTitle: "Rechtliche Hinweise",
    legalHintBody: "Angaben zum Herausgeber, zum Datenschutz und zu Cookies finden Sie unter",
  },
  legal: {
    lastUpdatedLabel: "Zuletzt aktualisiert: {date}",
    notice: {
      title: "Impressum",
      subtitle: "Herausgeber, Hosting und Haftung für maker-atlas.com.",
      sections: [
        {
          title: "Herausgeber der Website",
          paragraphs: [
            "Website: {url}",
            "Herausgeber: {publisher}",
            "Kontakt: {email}",
            "Postanschrift: {address}",
            "Land: {country}",
          ],
        },
        {
          title: "Verantwortlich für den Inhalt",
          paragraphs: [
            "Für die redaktionellen Inhalte verantwortlich ist: {publisher}.",
          ],
        },
        {
          title: "Hosting",
          paragraphs: [
            "Hosting-Anbieter: {host}",
            "Anschrift: {hostAddress}",
          ],
        },
        {
          title: "Geistiges Eigentum",
          paragraphs: [
            "Texte, Struktur und eigene Grafiken auf {site} sind urheberrechtlich geschützt. Herstellernamen, Logos und Produktbilder bleiben Eigentum ihrer jeweiligen Inhaber und werden zur Identifizierung und Kommentierung verwendet.",
            "Sie dürfen kurze Auszüge mit einem deutlich erkennbaren Link auf die Quellseite zitieren. Das automatisierte Auslesen (Scraping) des gesamten Katalogs zur erneuten Veröffentlichung ist ohne schriftliche Genehmigung nicht gestattet.",
          ],
        },
        {
          title: "Haftung",
          paragraphs: [
            "Die Inhalte auf {site} dienen ausschließlich der allgemeinen Information. Wir bemühen uns um Richtigkeit, übernehmen jedoch keine Gewähr für Vollständigkeit oder dafür, dass die Angaben jeder Revision einer Artikelnummer (SKU) entsprechen.",
            "Die Nutzung von Lasergeräten erfolgt auf eigene Gefahr. Beachten Sie die Handbücher der Hersteller, die Anforderungen an die Belüftung und die geltenden Sicherheitsvorschriften.",
          ],
        },
      ],
    },
    privacy: {
      title: "Datenschutzerklärung",
      subtitle: "Wie wir mit personenbezogenen Daten umgehen, wenn Sie Maker Atlas nutzen.",
      sections: [
        {
          title: "Verantwortlicher",
          paragraphs: [
            "Verantwortlicher: {publisher}",
            "Kontakt für Datenschutzanfragen: {email}",
          ],
        },
        {
          title: "Welche Daten wir erheben",
          paragraphs: [
            "Wenn Sie die Website besuchen, können unser Hosting-Anbieter und unsere Analysewerkzeuge technische Daten wie IP-Adresse, Browsertyp, aufgerufene Seiten und ungefähre Region verarbeiten, vor allem um den Dienst abzusichern und zu verbessern.",
            "Wenn Sie uns eine E-Mail schreiben, verarbeiten wir Ihre Absenderadresse, den Inhalt Ihrer Nachricht und alle Angaben, die Sie darin selbst mitteilen, um Ihnen zu antworten.",
            "Wir verkaufen Ihre personenbezogenen Daten nicht.",
          ],
        },
        {
          title: "Zwecke und Rechtsgrundlagen (DSGVO)",
          paragraphs: [
            "Berechtigtes Interesse: Betrieb, Absicherung und Verbesserung einer redaktionellen Referenz-Website.",
            "Einwilligung: soweit für nicht notwendige Cookies erforderlich (siehe die Seite „Cookies“).",
            "Vertrag / vorvertragliche Maßnahmen: nur wenn Sie uns wegen eines konkreten Anliegens kontaktieren.",
          ],
        },
        {
          title: "Speicherdauer",
          paragraphs: [
            "Server-Logdateien werden für einen begrenzten, den Sicherheitsanforderungen entsprechenden Zeitraum gespeichert und danach gelöscht oder anonymisiert.",
            "E-Mails werden so lange aufbewahrt, wie es zur Bearbeitung Ihres Anliegens und zur Erfüllung gesetzlicher Pflichten erforderlich ist.",
          ],
        },
        {
          title: "Ihre Rechte",
          paragraphs: [
            "Je nach Ihrem Standort (einschließlich EU/EWR) stehen Ihnen gegebenenfalls folgende Rechte zu: Auskunftsrecht, Recht auf Berichtigung, Recht auf Löschung, Recht auf Einschränkung der Verarbeitung, Widerspruchsrecht und Recht auf Datenübertragbarkeit sowie das Recht, Ihre Einwilligung zu widerrufen, wenn die Verarbeitung auf einer Einwilligung beruht.",
            "Sie können Beschwerde bei Ihrer örtlichen Datenschutz-Aufsichtsbehörde einlegen.",
            "Um Ihre Rechte auszuüben, wenden Sie sich an {email} und machen Sie ausreichende Angaben, damit wir Ihr Anliegen zuordnen können.",
          ],
        },
        {
          title: "Internationale Datenübermittlungen",
          paragraphs: [
            "Unser Hosting-Anbieter kann Daten in den Vereinigten Staaten oder in anderen Ländern verarbeiten. Soweit erforderlich, gelten geeignete Garantien (zum Beispiel Standardvertragsklauseln).",
          ],
        },
      ],
    },
    cookies: {
      title: "Cookie-Richtlinie",
      subtitle: "Welche Cookies und ähnlichen Technologien wir verwenden.",
      sections: [
        {
          title: "Was ist ein Cookie?",
          paragraphs: [
            "Cookies sind kleine Textdateien, die auf Ihrem Gerät gespeichert werden. Zu den ähnlichen Technologien gehören der lokale Speicher und Pixel.",
          ],
        },
        {
          title: "Von uns verwendete Cookies",
          paragraphs: [
            "Notwendige Cookies: erforderlich für den grundlegenden Betrieb (z. B. Spracheinstellung, Sicherheit). Sie erfordern in der EU keine Einwilligung.",
            "Reichweitenmessung: Falls aktiviert, verwenden wir möglicherweise datenschutzfreundliche Webanalyse, um die Zugriffe auf die Website zu verstehen, ohne Werbeprofile zu erstellen. Sie werden informiert, bevor ein nicht notwendiges Cookie gesetzt wird.",
          ],
          list: [
            "Im redaktionellen Katalog verwenden wir derzeit keine Werbe-Cookies und keine Tracking-Cookies sozialer Netzwerke.",
            "Eingebettete Inhalte Dritter (z. B. künftige Videoplayer) können eigene Cookies setzen; wir kennzeichnen sie, sobald sie hinzukommen.",
          ],
        },
        {
          title: "Cookies verwalten",
          paragraphs: [
            "Sie können Cookies in den Einstellungen Ihres Browsers löschen oder blockieren. Das Blockieren notwendiger Cookies kann die Spracheinstellung oder Funktionen der Website beeinträchtigen.",
            "Für Besucher aus der EU erscheint ein Einwilligungsbanner, sobald wir nicht notwendige Cookies aktivieren.",
          ],
        },
      ],
    },
  },
};
