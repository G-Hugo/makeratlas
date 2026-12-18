---
slug: understanding-laser-types
title: "Lasertypen im Überblick: CO₂, Diode, Faser und UV erklärt"
description: Ein klarer, ehrlicher Leitfaden zu allen wichtigen Lasertypen in Desktop-Gravierern. Erfahren Sie, was jeder Typ tatsächlich kann, für wen er gedacht ist und was das Marketing verschweigt.
category: laser-types
readTime: 26 min
lastUpdated: "2026-06-02"
status: published
---

Wer einen Lasergravierer kaufen will, muss zuerst eine Entscheidung treffen, die viele falsch angehen: **Welchen Lasertyp brauchen Sie tatsächlich?**

Hersteller lieben große Wattzahlen und vage Versprechen. Nachfolgend: wie jede Technologie im Material wirkt, für wen sie gedacht ist und welche Marketingfallen Käufer zum falschen Gerät führen.


## Hier beginnen, dann tiefer einsteigen

Diese Seite ist der **Überblick**. Für Kaufentscheidungen zu einer einzelnen Technologie lesen Sie die jeweiligen Vertiefungsguides:

| Typ | Vertiefungsguide |
|------|-----------------|
| **Diode** | [Diodenlaser erklärt](/guides/diode-lasers-explained) |
| **CO₂** | [CO₂-Laser erklärt](/guides/co2-lasers-explained) |
| **Faser** (+ MOPA im Katalog) | [Faserlaser erklärt](/guides/fiber-lasers-explained) |
| **UV** | [UV-Laser erklärt](/guides/uv-lasers-explained) |
| **Hybrid** | [Hybridlaser erklärt](/guides/hybrid-lasers-explained) |

**Verwandte Spezialthemen** (gleiches Umfeld, andere Technik):

- [MOPA-Faserlaser](/guides/mopa-fiber-lasers-explained): Pulssteuerung und farbiger Edelstahl (im Katalog unter Faserlaser geführt)
- [Galvo-Workstations](/guides/galvo-laser-workstations-explained): spiegelgesteuerte Faser-, UV- und Hybridgeräte
- [Infrarotmodule](/guides/infrared-laser-modules-explained): 1064-nm-Köpfe an Diodengeräten (kein Faserlaser)
- [Wechselbare Module oder Hybrid](/guides/swappable-laser-modules-explained): S1, T1, F1: was Sie tatsächlich wechseln
- [Optische Leistung und Marketing-Watt](/guides/laser-wattage-marketing-explained): warum „40 W“ in die Irre führt
- [Metall ohne Faserlaser](/guides/metal-marking-without-fiber): Spray, eloxiertes Aluminium, CerMark
- [Offener Rahmen oder Gehäuse](/guides/open-frame-vs-enclosed-lasers): Laserklasse 1 und Rauch
- [Materialien nach Lasertyp](/guides/laser-materials-by-type): Kurzübersicht als Tabelle
- [LightBurn oder Hersteller-Software](/guides/lightburn-vs-maker-software): wann sich der Umstieg lohnt
- [Gravieren mit Drehachse](/guides/rotary-laser-engraving): Trinkbecher und Zylinder
- [CO₂-Röhrentypen](/guides/co2-laser-tubes-explained): Glas oder RF
- [Air Assist und Wabentisch](/guides/air-assist-honeycomb-setup) · [Abluftfilter](/guides/laser-exhaust-filters-explained)

---

## Die vier Lasertypen, die Ihnen begegnen

| Typ | Wellenlänge | Stark bei | Schwach bei | Typischer Preis |
|------|-----------|---------|---------|---------------|
| **Diode** | ~450 nm (blau) | Holz, Leder, dunkle Materialien | Transparentes Acryl, blankes Metall, dicke Schnitte | 200 – 1.000 $ |
| **CO₂** | ~10.600 nm (Infrarot) | Acryl, Holz, Leder, Schneiden | Blankes Metall, Glas (ohne Tricks) | 500 – 5.000+ $ |
| **Faser** | ~1.064 nm (Infrarot) | Metallmarkierung und tiefe Gravur | Holz, Acryl, Schneiden organischer Materialien | 1.500 – 10.000+ $ |
| **UV** | ~355 nm (Ultraviolett) | Kunststoffe, Glas, feine Details | Dicke Schnitte, große Flächen | 2.000 – 15.000+ $ |

### Den Typ nach Material wählen (Ablauf)

```
Ihr Hauptmaterial?
├─ Geschenke aus Holz / Leder     -> Diode (~450 nm)
├─ Schilder aus klarem Acryl      -> CO₂ (~10.600 nm)
├─ Täglich blanker Stahl / Messing -> Faser (~1.064 nm)
├─ Hitzeempfindlicher Kunststoff  -> UV (~355 nm)
└─ Wenig Metall + Holz in einem Gerät -> Hybrid (Faser- + Diodenmodus)
```

Die Maschinenprofile nennen pro Artikel **cutExample** und **engraveExample**: Beginnen Sie dort, sobald Sie sich für eine Zeile entschieden haben. Siehe [Laser-Kaufberatung 2026](/guides/laser-buying-guide-2026).

---

## Diodenlaser: der beliebte Einstieg

**So funktioniert er:** Eine Halbleiter-Laserdiode (ähnlich einem leistungsstarken Laserpointer) sendet einen gebündelten blauen Strahl aus. Geräte mit offenem Rahmen dominieren diese Kategorie.

### Was Diodenlaser gut können

- Holz, Leder, Schiefer und dunklen Stein gravieren
- Eloxiertes Aluminium direkt markieren
- Edelstahl **mit** Markierspray markieren (LaserBond, Brilliance usw.)
- Dünnes Lindenholz, schwarzes Acryl, Papier und Stoff schneiden (mehrere Durchgänge)

### Was sie ehrlicherweise nicht können

- **Transparentes Acryl schneiden**: Der Strahl geht hindurch, statt absorbiert zu werden
- **Blankes Metall zuverlässig markieren**, ohne chemisches Spray oder spezielle Beschichtungen
- **Mit der Schneidgeschwindigkeit und -tiefe eines CO₂-Lasers mithalten**, wenn das Material dick ist
- **Im geschlossenen Serienbetrieb laufen**, ohne dass Sie selbst Schutzausrüstung ergänzen (die meisten haben einen offenen Rahmen)

### Die Verwirrung um die Wattzahl (unbedingt lesen)

Wenn bei einem Diodenlaser „20 W“ oder „40 W“ steht, prüfen Sie, ob es sich um Folgendes handelt:

- **Optische Leistung / Ausgangsleistung** (das ist die entscheidende Zahl), oder
- **Kombinierte / elektrische Leistung** (Marketingzahl, oft das 2-Fache der tatsächlichen Ausgangsleistung)

Ein „40-W“-Diodenmodul kann etwa 10–15 W optische Leistung haben. Suchen Sie in den Daten immer nach der **optischen Leistung**, oder sehen Sie sich unabhängige Schneidtests an.

### Wer sollte einen Diodenlaser kaufen?

- Hobby-Anwender, die das Handwerk lernen
- Personalisierte Geschenke (Holz, Leder)
- Maker mit knappem Budget
- Alle, die **nicht** täglich dickes Acryl schneiden müssen

**Verzichten Sie auf Diode, wenn:** Ihre Hauptarbeit blanker Metallschmuck, transparente Acrylprodukte oder das Schneiden von Schildern in Serie ist.

---

## CO₂-Laser: das Arbeitstier fürs Schneiden

**So funktioniert er:** Eine mit CO₂-Gas gefüllte Glasröhre erzeugt einen unsichtbaren Infrarotstrahl. Diese Technik kommt in professionellen Schilderwerkstätten zum Einsatz, hier für den Schreibtisch verkleinert.

### Was CO₂-Laser gut können

- **Acryl** schneiden und gravieren (auch transparent und farbig)
- **Holz** deutlich schneller und tiefer schneiden als Dioden
- Leder, Gummistempel, Glas (mit Abdeckung) und beschichtete Metalle gravieren
- Serienfertigung mit organischen Materialien bewältigen

### Was sie ehrlicherweise nicht können

- **Blankes Metall markieren** (sie entfernen nur Beschichtungen oder markieren behandelte Oberflächen)
- **Ohne Belüftung auf einen kleinen Schreibtisch passen** (die meisten brauchen eine Abluft nach draußen)
- **Leise oder sicher laufen** ohne Gehäuse und geeignete Absaugung
- **Ewig halten**: Röhren verschleißen (~1.000–2.000 Stunden), der Ersatz kostet 100–300 $

### Sicherheit ist Pflicht

CO₂-Laser schneiden brennbare Materialien. Sie brauchen:

1. **Belüftung**: Abluftschlauch zu einem Fenster oder Filter (besser nach draußen)
2. **Brandschutz**: Aufträge nie unbeaufsichtigt lassen; einen Feuerlöscher in Reichweite halten
3. **Gehäuse**: dringend empfohlen; viele moderne Geräte haben eines

### Wer sollte einen CO₂-Laser kaufen?

- Etsy-Verkäufer, die Schilder, Ornamente und Acrylprodukte herstellen
- Kleine Unternehmen, die Leder- oder Holzteile schneiden
- Schulen und Makerspaces (mit geeignetem Sicherheitskonzept)
- Alle, die von den Schneidgrenzen der Diode genervt sind

**Verzichten Sie auf CO₂, wenn:** Sie nur Metall markieren, keine Möglichkeit zur Belüftung haben oder Ihr Budget unter 400 $ liegt.

---

## Faserlaser: der Metallspezialist

**So funktioniert er:** Eine mit Seltenerdelementen dotierte Glasfaser erzeugt einen Strahl, der auf die Absorption in Metall optimiert ist. Faserlaser für den Schreibtisch sind vor allem für Schmuck und Werkzeugmarkierung stark gefragt.

**MOPA-Varianten** haben dieselbe Wellenlänge von 1064 nm wie Standard-Faserlaser, bieten aber einstellbare Pulse für farbigen Edelstahl und eine feinere Prozesssteuerung, siehe [MOPA-Faserlaser erklärt](/guides/mopa-fiber-lasers-explained). Die meisten Faserlaser für den Schreibtisch nutzen einen **Galvo**-Scankopf; siehe [Galvo-Workstations](/guides/galvo-laser-workstations-explained).

### Was Faserlaser gut können

- **Edelstahl, Aluminium, Messing, Kupfer** ohne Spray markieren und gravieren
- Extrem schnelle flache Markierung (Barcodes, Logos, Seriennummern)
- Feine Details auf kleinen Metallteilen
- Lange Lebensdauer (typischerweise 20.000+ Stunden)

### Was sie ehrlicherweise nicht können

- Holz oder Acryl schneiden (falsche Wellenlänge: schlechte Absorption)
- Einen CO₂-Laser beim Schneiden von Schildern ersetzen
- Große Arbeitsflächen günstig abdecken (auf Metall ausgelegte Geräte sind oft kompakt)
- Metall „tief schneiden“ wie eine CNC-Fräse: Die Gravurtiefe ist begrenzt

### Wer sollte einen Faserlaser kaufen?

- Schmuckhersteller, die Ringe und Anhänger markieren
- Messerbauer, Büchsenmacher, Werkzeugmarkierung
- Unternehmen mit Werbeartikeln aus Metall
- Alle, deren Hauptmaterial **Metall** ist

**Verzichten Sie auf Faser, wenn:** Sie hauptsächlich mit Holz, Acryl oder Leder arbeiten.

---

## UV-Laser: Präzision bei empfindlichen Materialien

**So funktioniert er:** Ein Ultraviolettlaser bewirkt eine kalte Ablation: Er bricht molekulare Bindungen auf, ohne viel Wärme zu erzeugen. Verbreitet ist er in der Elektronik und bei der Markierung medizinischer Geräte.

### Was UV-Laser gut können

- Kunststoffe markieren, die andere Laser verbrennen oder schmelzen
- Glas mit feinen Details gravieren
- Leiterplatten und empfindliche Elektronik markieren
- Extrem feine Linien (High-End-Anwendungen)

### Was sie ehrlicherweise nicht können

- Dicke Materialien schneiden
- Für den allgemeinen Hobbygebrauch ein gutes Preis-Leistungs-Verhältnis bieten
- Einen Faserlaser bei tiefer Metallbearbeitung ersetzen

### Wer sollte einen UV-Laser kaufen?

- Industrielle oder spezialisierte Anwendungen
- Markierung von Glas- und Kunststoffprodukten mit hoher Präzision
- **Nicht** die typischen Käufer eines ersten Lasers

---

## Hybridgeräte: Faser und Diode in einem Gehäuse

**Feste Hybride** vereinen **zwei Lasertechnologien** in einem Chassis: meist Faser für Metall und Diode für Holz und Acryl. Sie schalten den Modus in der Software um; beide Strahlen verschmelzen nicht zu einer Superquelle.

**Wechselbare Einzelkopf-Systeme** sind etwas anderes: Es ist immer nur ein physisches Modul montiert, meist Dioden der höheren Leistungsstufen, manchmal ein optionales IR-Zubehör mit geringer Leistung. Gleiches Gehäuse, anderer Steckkopf; es bleibt eine aktive Quelle.

| | Fester Hybrid | Wechselbarer Einzelkopf |
|---|--------------|----------------------|
| **Lasertypen** | Faser + Diode integriert | Meist nur Diode (+ optionales IR-Zubehör) |
| **Was Sie wechseln** | Softwaremodus / interne Quelle | Physischer Laserkopf |
| **Einordnung im Handel** | Hybrid (zwei Quellen) | Diode |

Konkrete Produktvergleiche (welches Angebot was ist): [Hybridlaser](/guides/hybrid-lasers-explained) · [wechselbare Module](/guides/swappable-laser-modules-explained)

**Ehrliche Einschätzung:** Hybride lohnen sich, wenn Sie Metall **und** Holz am selben Arbeitsplatz bearbeiten und eine kleine Arbeitsfläche akzeptieren. Sie sind teuer. Die meisten Einsteiger sollten einen Lasertyp kaufen, der 80 % ihrer Arbeit abdeckt.

---

## Gravieren oder Schneiden: der Unterschied

| | Gravieren | Schneiden |
|---|-----------|---------|
| **Ziel** | Oberflächenmaterial abtragen, um eine Markierung zu erzeugen | Das Material durchtrennen, um Teile zu trennen |
| **Leistungsbedarf** | Geringer | Höher |
| **Durchgänge** | Oft 1 | Oft mehrere |
| **Mit Diode möglich?** | Ja, weit verbreitet | Begrenzte Dicke |
| **Mit CO₂ möglich?** | Ja | Ja, die Hauptstärke |

Viele Käufer wollen „gravieren“, wählen aber Geräte zum „Schneiden“. Legen Sie zuerst fest, was Ihre typischen Projekte sind:

- **Untersetzer mit Namen** → Gravur, Diode genügt
- **Hochzeitsschilder aus Acryl** → Schneiden, Sie brauchen CO₂
- **Hundemarken aus Metall** → Faser oder Diode + Spray

---

## Kurzer Entscheidungsbaum

```
Was ist Ihr Hauptmaterial?
│
├─ Holz / Leder (überwiegend gravieren)
│   └─ Budget? → Diode (300–700 $)
│
├─ Holz / Acryl (regelmäßig schneiden)
│   └─ CO₂ (500–5000 $)
│
├─ Blankes Metall (Ringe, Werkzeuge, Marken)
│   └─ Faser oder Hybrid (1500+ $)
│
└─ Noch unsicher
    └─ Mit Diode starten ODER vor dem Kauf einen CO₂ im Makerspace nutzen/mieten
```

---

## Glossar

| Begriff | Bedeutung |
|------|---------|
| **Optische Leistung** | Tatsächliche Laserleistung an der Linse: die Zahl, auf die es ankommt |
| **Arbeitsfläche** | Maximale Materialgröße, die Sie in einem Auftrag bearbeiten können |
| **Air Assist** | Druckluft an der Düse: sauberere Schnitte, weniger Verkohlung |
| **LightBurn** | Standard-Steuerungssoftware der Branche (kostenpflichtig, für die meisten Anwender lohnenswert) |
| **Durchgang** | Ein vollständiger Lauf des Lasers über denselben Pfad |
| **Fokus** | Abstand, in dem der Strahl am kleinsten ist: entscheidend für saubere Ergebnisse |

---

## Wie geht es weiter?

Lesen Sie unsere [Laser-Kaufberatung 2026](/guides/laser-buying-guide-2026) mit konkreten Empfehlungen nach Budget und Einsatzzweck. Planen Sie die [Belüftung, bevor das Gerät ankommt](/guides/laser-ventilation-setup), oder stöbern Sie in [allen Laserprofilen](/lasers) mit direktem Datenvergleich.

**Denken Sie daran:** Der beste Laser ist der, der zu Ihren **tatsächlichen Materialien und Projekten** passt: nicht die höchste Wattzahl auf einer Produktseite.
