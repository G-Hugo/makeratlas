---
slug: infrared-laser-modules-explained
title: "Infrarot-Module (1064 nm) erklärt: Nicht dasselbe wie ein Faserlaser"
description: "Optionale IR-Köpfe für xTool S1 und ähnliche Geräte: was ein 2-W-Infrarotmodul tatsächlich markiert und warum es kein Faserlaser ist."
category: specialty
readTime: 20 min
lastUpdated: "2026-06-02"
status: published
---

Manche **Diodenplattformen** bieten ein optionales **Infrarotmodul mit 1064 nm** an, oft in der Größenordnung von **2 W**. Dieselbe Wellenlänge wie bei Faserlasern, aber eine völlig andere Maschine: geringe Leistung, andere Optik, andere Obergrenze für die Produktion.

Käufer, die von einem 2-W-IR-Kopf die Edelstahl-Leistung eines ComMarker erwarten, werden schnell enttäuscht. Die vollständige Übersicht der Technologien finden Sie unter [Laserarten verstehen](/guides/understanding-laser-types). Im Folgenden geht es **ausschließlich um leistungsschwaches IR-Zubehör** in Dioden-Ökosystemen.


## Kurzüberblick

| Thema | IR-Modul in der Praxis |
|-------|-------------------|
| Wellenlänge | ~1064 nm (gleiche nm wie Faser, andere Maschine) |
| Typische Leistung | ~2-W-Klasse |
| Plattform | Gehäuse für Diodenlaser, austauschbarer Kopf |
| Ideal für | Kunststofftests, leichte Markierungen, IR-Experimente |
| Nicht geeignet für | Edelstahl in der Produktion, MOPA-Farben, tiefes Metall |
| Verkauft als | Diodenplattform + IR-Zubehör |
| vs. Faser | 20-W-60-W+-Galvo, auf Metall optimierte Kette |

---

## Warum die Wellenlänge allein Käufer in die Irre führt

Laserangebote lieben eine einzelne Zahl: **1064 nm**. Faser-Galvo-Maschinen, MOPA-Quellen und optionale IR-Köpfe tragen alle dieses Wellenlängenlabel. Die Absorption in Metall bei 1064 nm ist real. Was sich ändert, ist, **wie viel Leistung** auf **wie großem Fleck** für **wie lange** ankommt, geliefert durch **welche Optik und welches Bewegungssystem**.

Ein **2-W-IR-Modul** an einem Gehäuse der xTool-S1-Klasse ist gebaut für:

- Kopftausch auf einem **Dioden-Tisch mit Portal**
- Geringes Leistungsbudget und kompakte Optik
- Besitzer, die bereits mit blauer Diode auf Holz und Leder arbeiten

Ein **20-W-Faser-Galvo** ist gebaut für:

- Spiegelscannen mit hoher Geschwindigkeit über ein kompaktes Metallfeld
- Leistungs- und Pulssteuerung für den Durchsatz auf blankem Edelstahl
- Wirtschaftlichkeit im Tagesbetrieb

Dieselben nm im Datenblatt. Eine völlig andere **Maschinenklasse**.

→ [Faserlaser erklärt](/guides/fiber-lasers-explained) für Metall in der Produktion  
→ [Austauschbare Lasermodule erklärt](/guides/swappable-laser-modules-explained) für Muster beim Kopftausch

### Leistungsdichte auf Metall: warum sich 2 W schwach anfühlen

Das Markieren von Edelstahl erfordert genug **Leistungsdichte** (Watt pro Flächeneinheit), um die Oberfläche zu verändern. Faser-Galvo-Systeme kombinieren hohe Ausgangsleistung mit einem eng fokussierten Spot und schnellem Scannen, abgestimmt auf Metall. Ein 2-W-IR-Kopf an einem Dioden-Portal bringt insgesamt weniger Energie ein und bewegt den Spot mit einem schwereren Bewegungssystem.

Auf manchen Oberflächen erhalten Sie eine sichtbare Markierung. Tiefe, Geschwindigkeit oder Seriengenauigkeit auf Faserniveau erreichen Sie nicht, ohne lange Zykluszeiten und enge Prozessfenster zu akzeptieren.

---

## IR-Modul vs. Faser-Galvo: nicht verwechseln

| | IR-Modul (z. B. S1 2W IR) | Faser- / MOPA-Galvo |
|---|---------------------------|-------------------|
| **Plattform** | Gehäuse für Diodenlaser, austauschbarer Kopf | Eigene Metall-Workstation |
| **Leistung** | Niedrig (~2-W-Klasse) | 20-60 W+ typisch |
| **Hauptzweck** | Kunststoffe, leichte Metalltests | Metallmarkierung in der Produktion |
| **Geschwindigkeit / Feld** | Tisch wie bei Dioden, auf Metall langsamer | Schneller Galvo-Scan |
| **Pulssteuerung** | Nicht MOPA-Klasse | MOPA bei hochwertigen Faserlasern |
| **Marktkategorie** | Diode + IR-Zubehör | Faserlaser |

1064 nm auf dem Papier macht einen S1+IR **nicht** zum Faserlaser. Es ist eine leistungsschwache Erweiterung eines Ökosystems, das für die blaue Diode gebaut wurde.

---

## Wie das IR-Modul physisch in die Diodenplattform passt

Plattformen wie **xTool S1** nutzen eine Architektur mit **austauschbarem Kopf**. Sie entfernen das blaue Diodenmodul und setzen das IR-Modul ein. Firmware und Softwareprofile ändern sich. Fokushöhe, Geschwindigkeiten und Materialbibliotheken sind **nicht übertragbar** vom 450-nm-Kopf.

Der Tausch kostet echte Werkstattzeit:

- Ausschalten und Kopf nach Herstellerverfahren tauschen
- Fokus und Ausrichtung auf dem Tisch neu prüfen
- **Getrennte** Einstellungsbibliotheken in LightBurn oder der Hersteller-App pflegen

Für **Experimente** ist das akzeptabel. Für die **tägliche Metallproduktion** ist es mühsam im Vergleich zu einem eigenen Galvo, der nie die Werkbank verlässt.

→ [Diodenlaser erklärt](/guides/diode-lasers-explained) für die Basisplattform

---

## Was IR-Module gut können

### Kunststoffe, mit denen blaue Dioden Probleme haben

Manche technischen Kunststoffe absorbieren 1064 nm anders als blaue 450 nm. Ein IR-Kopf kann das richtige **Testwerkzeug** sein, wenn die Markierungen der blauen Diode schwach oder uneinheitlich sind. Bestätigen Sie immer die Kunststoffart; schneiden Sie niemals unbekanntes Vinyl oder PVC.

→ [Materialien nach Laserart](/guides/laser-materials-by-type)

### Leichte Markierungen auf manchen Metallen

Mit Abstimmung erzielen Sie auf bestimmten Metallen und Oberflächen **leichte Markierungen**. Die Ergebnisse hängen von Legierung, Politur und Beschichtung ab. Tiefe und Geschwindigkeit erreichen nicht die eines 20-W-Faserlasers auf Edelstahl.

### Risikoarme Experimente mit 1064 nm

**S1-Besitzer**, die 1064 nm ausprobieren wollen, bevor sie eine Faserlaser-Box kaufen, können IR als **Probeschritt vor der Festlegung** nutzen. Betrachten Sie die Ergebnisse als Forschung und Entwicklung, nicht als SLA-Zusagen an Kunden.

### Kleine Serien ohne Kapital für einen Faserlaser

Gelegentliche Markierungen, bei denen Faser-Tiefe und -Geschwindigkeit nicht nötig sind, bleiben eventuell mit IR plus Spray oder beschichteten Rohlingen möglich. Kennen Sie die Grenzen der Haltbarkeit.

→ [Metall markieren ohne Faserlaser](/guides/metal-marking-without-fiber)

---

## Was sie ehrlich gesagt nicht können

- **Edelstahl** schnell und tief gravieren wie ein 20-W-Faser-Galvo
- Stabile **Farben im MOPA-Stil** auf Edelstahl erzeugen ([MOPA erklärt](/guides/mopa-fiber-lasers-explained))
- Einen ComMarker oder Omtech FC für den täglichen Etsy-Metalldurchsatz ersetzen
- Metall schneiden (liegt bei den meisten Desktop-Faserlasern ebenfalls außerhalb des Rahmens; IR ist noch weiter vom Schneiden entfernt)
- Die **Galvo-Serienleistung** bei zehn Anhängern in einer Vorrichtung erreichen

Wenn Metall Ihr Kernumsatz ist, lesen Sie [Faser](/guides/fiber-lasers-explained) und [Metall ohne Faserlaser](/guides/metal-marking-without-fiber), bevor Sie IR als Notlösung ergänzen.

---

## IR-Modul vs. MOPA vs. Standard-Faserlaser

**Standard-Faserlaser** liefern hohe Leistung über eine Galvo-Kette, die für graue Markierungen und Tiefe auf Metall optimiert ist.

**MOPA** ist eine **Hochleistungs-Faserquelle** mit einstellbarer Pulsbreite und Frequenz für farbigen Edelstahl und breitere Prozessfenster.

Ein **IR-Modul** ist ein **leistungsschwacher Zubehörkopf** in einem Dioden-Ökosystem. Keine vergleichbare Pulsabstimmung, keine auf Metall optimierte Galvo-Kette, keine Annahmen zur Einschaltdauer in der Produktion.

| Frage | IR-Modul | Standard-Faserlaser | MOPA |
|----------|-----------|----------------|------|
| Täglich Anhänger aus blankem Edelstahl? | Nein | Ja | Ja |
| Farbiges Branding auf Edelstahl? | Nein | Nur Grau, begrenzt | Ja |
| Holz gravieren? | Falsches Werkzeug (blaue Diode nutzen) | Falsches Werkzeug | Falsches Werkzeug |
| 1064 nm günstig ausprobieren? | Ja | Nein (eigene Maschine) | Nein |

---

## Typischer Werkstattablauf mit S1 + IR

### Woche eins: Ausgangsbasis mit blauer Diode

1. Holz und Leder mit dem Standard-Diodenkopf gravieren  
2. Gewohnheiten für Abluft und Air Assist aufbauen ([Belüftung](/guides/laser-ventilation-setup), [Air Assist](/guides/air-assist-honeycomb-setup))  
3. Geschwindigkeiten und Leistung für Ihre wichtigsten Materialien dokumentieren  

### Wenn IR eintrifft: tauschen und Einstellungen trennen

1. Kopf nach Herstellerschritten tauschen  
2. Fokustests an Restmaterial fahren (die IR-Fokushöhe unterscheidet sich von der blauen)  
3. Eine **eigene** Materialbibliothek anlegen; Werte der blauen Diode nicht kopieren  
4. Kunststoffe und eine Metalloberfläche testen, die Sie tatsächlich verkaufen  

### Entscheidungspunkt nach 30 Tagen

Wenn Metallaufträge wöchentlich anfallen und IR sich langsam anfühlt: Planen Sie einen **echten Faser-Galvo**, nicht mehr IR-Durchgänge. Bleibt Metall gelegentlich: IR plus Eloxal oder Spray kann weiter genügen.

→ [Laser-Kaufberatung 2026](/guides/laser-buying-guide-2026)

---

## Welche Maschinen bieten IR?

Prüfen Sie Profile mit Hinweisen zum **Infrarotmodul**:

- xTool S1 2W IR-Variante
- P3-IR-Konfigurationen und ähnliche Varianten des Ökosystems

Nutzen Sie den [Diodenlaser-Katalog](/lasers/type/diode) und filtern Sie nach besonderen Merkmalen für IR. Suchen Sie im [Faserlaser-Katalog](/lasers/type/fiber) nicht nach IR-Modulen; das sind andere Angebote.

---

## Wer sollte IR ergänzen?

**Gut geeignet:**

- **Bestehende S1-Besitzer**, die ihre Materialauswahl erweitern, noch ohne zweite Maschine
- Experimentierer vor der Investition in einen Faserlaser
- Gelegentliches Markieren, bei dem Tiefe und Geschwindigkeit nicht vertraglich zugesichert sind

**Schlecht geeignet:**

- S1 **nur** wegen des IR-Moduls kaufen, obwohl Metall den Wochenumsatz dominiert (kaufen Sie direkt [Faser](/guides/fiber-lasers-explained))
- Die Metallleistung eines Hybrid-F1-Ultra von einem austauschbaren IR-Kopf erwarten
- Betriebe, die MOPA-Farbeffekte für ihre Markenidentität brauchen

---

## Wirtschaftlichkeit, die Käufer übersehen

Der Preis des IR-Moduls ist nur ein Teil der Kosten:

- Arbeitszeit für den Kopftausch bei jedem Materialwechsel
- Zweiter Satz Verbrauchsmaterial und Testrohlinge
- Kundenrisiko, wenn Sie die Haltbarkeit auf Metall zu großzügig zusagen
- Opportunitätskosten, wenn Sie den Kauf eines Faserlasers aufschieben, während die Nachfrage wächst

Erstellen Sie eine einfache Tabelle: **Aufträge pro Monat**, **Minuten pro Teil mit IR**, **angegebene Faserlaser-Zeit aus einer Beispielwerkstatt**. Spart ein Faserlaser monatlich Stunden, kann das Aufschieben mehr kosten, als das Modul gespart hat.

---

## Häufige Fehler (und warum sie passieren)

| Fehler | Warum es scheitert |
|---------|--------------|
| Angaben zu „1064 nm“ zwischen IR und Faser vergleichen, ohne die Watt zu lesen | Das Wellenlängenlabel verbirgt einen Leistungsunterschied von 10× und mehr |
| MOPA-Farbeffekte von 2-W-IR erwarten | Keine Pulsarchitektur und keine Leistungsreserve |
| Vergessen, dass Kopftausch Werkstattzeit und Neukalibrierung kostet | Hybrid- oder Zwei-Maschinen-Lösungen gibt es aus gutem Grund |
| Einstellungen der blauen Diode für IR verwenden | Andere Einkopplung und anderer Fokus |
| Edelstahlanhänger in der Produktion mit IR verkaufen | Durchsatz und Abriebfestigkeit reichen nicht |
| Kunststoffbestimmung überspringen | IR macht unbekannte Kunststoffe nicht sicher |

---

## Wie geht es weiter?

- [Diodenlaser erklärt](/guides/diode-lasers-explained)
- [MOPA-Faserlaser erklärt](/guides/mopa-fiber-lasers-explained)
- [Galvo-Laser-Workstations erklärt](/guides/galvo-laser-workstations-explained)
- [Laserarten verstehen](/guides/understanding-laser-types)
