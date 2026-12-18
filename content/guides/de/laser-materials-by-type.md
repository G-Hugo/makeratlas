---
slug: laser-materials-by-type
title: "Materialien nach Lasertyp: ehrliche Kurzübersicht"
description: Was Diode, CO₂, Faser, UV und Hybrid tatsächlich gut bearbeiten und welche Materialien Sie nie mit dem Laser bearbeiten sollten.
category: specialty
readTime: 22 min
lastUpdated: "2026-06-02"
status: published
---

Nutzen Sie diese Tabelle, bevor Sie ein Gerät für ein **bestimmtes Material** kaufen. Die Wattzahl allein hebelt die Physik der Wellenlänge nicht aus. Ein Diodenlaser mit 40 W kann transparentes Acryl trotzdem nicht ehrlich schneiden. Ein CO₂-Laser mit 55 W kann blanken Edelstahl trotzdem nicht wie ein Faserlaser markieren.

Die Matrix unten ist eine **ehrliche Kurzübersicht**, ergänzt um ausführlichere Erklärungen, **warum** jedes Symbol gilt, typische Arbeitsabläufe und Käuferfehler. Vertiefungen zu jeder Technologie: [Diode](/guides/diode-lasers-explained) · [CO₂](/guides/co2-lasers-explained) · [Faser](/guides/fiber-lasers-explained) · [UV](/guides/uv-lasers-explained) · [Hybrid](/guides/hybrid-lasers-explained)


## Legende

| Symbol | Bedeutung |
|--------|---------|
| **✓** | Üblich, ehrlich geeignet |
| **~** | Mit Tricks möglich, langsam oder mit schwachem Ergebnis |
| **✗** | Falsches Werkzeug oder unsicher |

---

## Die physikalische Regel hinter der Tabelle

Laserbearbeitung beruht auf **Absorption**: Photonen müssen lange genug im Material bleiben, um es zu erhitzen, abzutragen oder zu markieren. Die Wellenlänge bestimmt die Absorption stärker als die Wattzahl auf der Verpackung.

| Wellenlängenklasse | Typische Quelle | Absorption |
|------------------|----------------|------------------|
| ~450 nm blau | Diode | Stark bei dunklen organischen Materialien, Eloxalfarbstoff; schwach bei transparentem Acryl, blankem Metall |
| ~10.600 nm IR | CO₂ | Stark bei organischen Materialien und vielen Kunststoffen; schwach bei blankem Metall |
| ~1064 nm nahes IR | Faser, IR-Modul | Stark bei Metallen; schwach bei transparenten organischen Materialien |
| ~355 nm UV | UV-Galvo | Kalte Markierung auf einigen Kunststoffen und Glas; Spezialanwendung |

**Hybridgeräte** schalten zwischen Quellen um; sie schaffen keine neue Materialzeile. Wählen Sie den Fasermodus für Metall, den Diodenmodus für Holz.

→ [Hybridlaser erklärt](/guides/hybrid-lasers-explained)

### Fallen bei Reflexion und Transmission

Materialien können **durchlassen** (transparentes Acryl bei blauem Licht), **reflektieren** (blankes, poliertes Metall) oder **absorbieren** (dunkles Holz, Eloxalfarbstoff). Ein Gerät mit hoher Wattzahl kann Transmission oder Reflexion nicht beheben. Sie brauchen eine Wellenlänge, die im Zielmaterial ankommt.

---

## Organische Materialien und Schildermaterialien

| Material | Diode | CO₂ | Faser | UV | Hinweise |
|----------|-------|-----|-------|-----|-------|
| Holz / Sperrholz | ✓ | ✓ | ✗ | ✗ | CO₂ schneidet dickeres Material schneller |
| Leder | ✓ | ✓ | ✗ | ~ | Leder kräftig belüften |
| Papier / Karton | ✓ | ✓ | ✗ | ~ | Beim Schneiden auf Brandgefahr achten |
| Transparentes Acryl | ✗ | ✓ | ✗ | ~ | Der Diodenstrahl geht hindurch |
| Farbiges / schwarzes Acryl | ~ | ✓ | ✗ | ~ | Diode nur bei absorbierenden Farben |
| Gummistempelplatte | ~ | ✓ | ✗ | ✗ | Klassiker für CO₂ |

### Holz und Sperrholz

**Diode (✓):** Hervorragend zum Gravieren von Geschenkartikeln: Schneidbretter, Ornamente, Bambus. Dünne Schnitte (3-6 mm) sind mit Air Assist und mehreren Durchgängen bei höherer optischer Leistung möglich.

**CO₂ (✓):** Der Produktionsweg für dickeres Sperrholz, schnellere Schnitte und tiefere Gravuren. Standard in Schilderwerkstätten.

**Faser (✗):** 1064 nm koppeln nicht so in Holz ein, dass sich damit sinnvoll schneiden ließe. Ein Faserlaser für Holz ist ein Fehlkauf.

**Tipp für den Ablauf:** Ölhaltige Hölzer (Kirsche, einige Exoten) brauchen bei der Diode mehr Air Assist und niedrigere Geschwindigkeiten, damit die Verkohlung unter Kontrolle bleibt.

→ [Air Assist und Wabentisch einrichten](/guides/air-assist-honeycomb-setup)

### Leder

Diode und CO₂ gravieren und schneiden Leder mit Belüftung. Leder setzt starken Geruch und Partikel frei. Gehen Sie **nie** davon aus, dass ein geschlossenes Gerät beim Lederschneiden keine Abluft braucht.

### Papier und Karton

Diode und CO₂ schneiden Papier bei geringer Leistung sauber. Beim Schneiden ist **Brandwache** Pflicht, vor allem weil bei offenen Rahmen die Versuchung groß ist, das Gerät unbeaufsichtigt laufen zu lassen.

### Acryl: die deutlichste Diodenfalle

**Transparentes Acryl (✗ bei Diode):** Blaues Licht geht hindurch. Möglicherweise beschädigen Sie den Tisch, bevor die Platte etwas abbekommt.

**CO₂ (✓):** Die Kategorie der Acrylschilder für den Schreibtisch gibt es dank der CO₂-Absorption bei 10,6 µm.

**Farbiges/schwarzes Acryl (~ bei Diode):** Dunkle Pigmente absorbieren Blau; die Ergebnisse schwanken je nach Marke und Dicke. Für Schilderwerkstätten nicht verlässlich.

---

## Metalle und Beschichtungen

| Material | Diode | CO₂ | Faser | UV | Hinweise |
|----------|-------|-----|-------|-----|-------|
| Eloxiertes Aluminium | ✓ | ~ | ✓ | ~ | Favorit der Diode für Trinkbecher |
| Blanker Edelstahl | ~ | ~ | ✓ | ~ | Diode braucht [Spray](/guides/metal-marking-without-fiber) |
| Blankes Messing / Kupfer | ~ | ✗ | ✓ | ~ | Faser als Hauptweg |
| Lackiertes / beschichtetes Metall | ~ | ✓ | ✓ | ~ | CerMark mit CO₂ |
| Tiefe Metallbearbeitung | ✗ | ✗ | ~ | ✗ | Nur gravieren, keine CNC-Tiefe |

### Eloxiertes Aluminium

**Diode (✓):** Die ehrliche „Metall“-Demo für blaue Laser. Sie markieren die Farbstoffschicht auf Trinkbechern und farbigem Aluminium ohne Spray.

**Faser (✓):** Markierung in der Produktion, Seriennummern, tiefere Markierungen an Vorrichtungen.

**CO₂ (~):** Kann mit Beschichtungen wechselwirken; nicht der übliche Weg für Metall.

### Blanker Edelstahl, Messing, Kupfer

**Faser (✓):** Das wichtigste Produktionswerkzeug für Markierungen auf blankem Metall bei hoher Geschwindigkeit.

**Diode (~):** Erfordert [Markierspray oder Markierpasten](/guides/metal-marking-without-fiber). Geeignet für Geschenke; schwach bei Gegenständen mit täglicher Beanspruchung.

**CO₂ (~ bei beschichtet, ✗ bei blankem Messing/Kupfer):** Abläufe im CerMark-Stil auf beschichteten Platten, wenn Sie ohnehin einen CO₂-Laser für Acryl betreiben.

**Hinweis zum IR-Modul:** 1064 nm beim S1 IR haben nicht den Durchsatz der Faserklasse. Siehe [Infrarotmodule](/guides/infrared-laser-modules-explained).

### Tiefe Metall-„Bearbeitung“

Ein Faserlaser für den Schreibtisch **graviert**. Er ersetzt nicht die Frästiefe einer CNC-Fräse. (~) beim Faserlaser bedeutet flache Gravuren in der Produktion, nicht das Ausfräsen von Taschen in Stahl.

---

## Kunststoffe, Glas, Spezialmaterialien

| Material | Diode | CO₂ | Faser | UV | Hinweise |
|----------|-------|-----|-------|-----|-------|
| ABS / einige Kunststoffe | ~ | ~ | ~ | ✓ | Kalte Markierung mit UV |
| Glas | ✗ | ~ | ✗ | ✓ | CO₂ mit Abdeckung; UV für feine Markierung |
| Schiefer / Stein (dunkel) | ✓ | ~ | ✗ | ✗ | Diode mit Kontrast auf dunklem Stein |
| Leiterplatten / Elektronik markieren | ✗ | ✗ | ~ | ✓ | Industrielles UV/Faser |

### ABS und technische Kunststoffe

Bestimmen Sie den Kunststoff, bevor Sie ihn lasern. **Unbekannter Kunststoff = nicht schneiden.**

**UV (✓)** für einige Markierungsfälle mit geringerem Wärmeeintrag. **CO₂ (~)** kann je nach Rezeptur schmelzen oder die Kanten verschmutzen.

### Glas

**Diode (✗):** Schlechte Einkopplung, kein brauchbares Ergebnis.

**CO₂ (~):** Es gibt Techniken mit Abdeckung und Bruchlinien; für Maker heikel.

**UV (✓):** Feine Oberflächenmarkierung ohne Erwärmung des ganzen Körpers, bei vielen Glasmarkierungen.

### Schiefer und dunkler Stein

**Diode (✓):** Untersetzer und Pokale aus dunklem Stein zeigen guten Kontrast.

---

## Nie lasern (bei keinem Typ)

| Material | Grund |
|----------|-----|
| **PVC / Vinyl** | Chlordämpfe, giftig |
| **Polycarbonat** | Üble Dämpfe, schmierige Schmelze |
| **Unbekannte Kunststoffe** | Als giftig betrachten, bis das Sicherheitsdatenblatt etwas anderes sagt |
| **Verspiegeltes Acryl zum Strahl hin** | Gefahr durch Reflexion |

Wenn ein Profil **Materialgrenzen** nennt, behandeln Sie diese als feste Leitplanken, nicht als Vorschläge.

### PVC und Vinyl

Chlorhaltige Materialien können beim Erhitzen **giftige Dämpfe** freisetzen. Dazu zählen viele „Mystery“-Flexmaterialien und manches Kunstleder. Fordern Sie das Sicherheitsdatenblatt oder ein Laser-Sicherheitsschreiben des Lieferanten an.

### Polycarbonat

Lässt sich mit CO₂ schlecht schneiden (schmelzige Kanten, je nach Rezeptur gefährliche Dämpfe). Gehen Sie nicht davon aus, dass „Kunststoff gleich Kunststoff“ ist.

### Verspiegelte und reflektierende Flächen

Die Reflexion des Strahls birgt die Gefahr von Geräteschäden und Augenverletzungen. Drehen Sie die Teile schräg oder lassen Sie Oberflächen mit Spiegelseite zum Strahl ungelasert.

---

## Hybridgeräte: so lesen Sie die Matrix

**Hybride** (Faser + Diode) folgen den **gleichen Materialzeilen**: Sie wählen, welche Quelle aktiv ist.

| Aufgabe | Aktive Quelle |
|-----|---------------|
| Geschenkbox aus Holz | Diodenmodus |
| Marke aus Edelstahl | Fasermodus |
| Schild aus transparentem Acryl | Kein Hybridmodus hilft Ihnen; Sie brauchen CO₂ |

Ein Hybrid fasst **zwei Wellenlängenklassen** in einem Tischgerät mit **kleinem Galvo-Feld** zusammen. Die Fähigkeit, Acryl wie ein CO₂-Laser zu bearbeiten, kommt nicht hinzu.

---

## Gerät nach Material wählen (Abkürzung für den Ablauf)

```
Überwiegend Holz/Leder gravieren → Diode
Acrylschilder + Holzschnitte     → CO₂
Blankes Metall in der Produktion → Faser (+ MOPA bei Farbe)
Hitzeempfindliche Kunststoffe    → UV
Metallmarken + kleine Holzgeschenke → Hybrid oder zwei Geräte
Nur eloxierte Trinkgefäße        → Diode (+ Drehachse)
```

### Szenario: Etsy-Trinkgefäße

Eloxierte Trinkbecher sind das Revier von **Diode + Drehachse**. Wer wöchentlich Hundemarken aus blankem Edelstahl fertigt, sollte zu einem **Faser-Galvo** greifen.

→ [Gravieren mit Drehachse](/guides/rotary-laser-engraving)  
→ [Metall markieren ohne Faserlaser](/guides/metal-marking-without-fiber)

### Szenario: Schilderwerkstatt mit Acryl + Sperrholz

**CO₂** ist das Ankergerät. Die Geschwindigkeit einer Diode bei Acryl wird enttäuschen. Ein Faserlaser schneidet keine Platten.

### Szenario: Markierung von Elektronikgehäusen

**UV** oder Faser zum Markieren bestimmter Kunststoffe; prüfen Sie dies mit Musterteilen und den Vorgaben des Kunden.

---

## Wattzahl oder Wellenlänge (nicht verwechseln)

| Gedanke des Käufers | Realität |
|---------------|---------|
| „40-W-Diode = 40-W-CO₂“ | Andere Wellenlängen, andere Materialien |
| „Mehr Diodenwatt = Acryl“ | Bei transparentem Acryl weiterhin ✗ |
| „Faserwatt schneidet Holz“ | Beim Schneiden von Holz weiterhin ✗ |
| „Hybrid = alle Materialien“ | Keine CO₂-Zeile; die Feldgröße setzt Grenzen |

→ [Wattzahlen im Laser-Marketing erklärt](/guides/laser-wattage-marketing-explained)

---

## Häufige Fehler (und warum sie passieren)

| Fehler | Warum er scheitert |
|---------|--------------|
| Diode für Schilder aus transparentem Acryl kaufen | ✗ in der Tabelle ist Physik, keine Frage der Einstellungen |
| Faserlaser für Schneidbretter kaufen | Falsche Wellenlänge für die Holzproduktion |
| Eine Platte unbekannten Kunststoffs lasern | Gefahr durch giftige Dämpfe |
| Annehmen, ein Hybrid ersetze die CO₂-Werkstatt | Acryl und Materialdicke brauchen CO₂ |
| Bei „~“-Leder die Belüftung weglassen | Geruch und Partikel bleiben ein ernstes Problem |
| Dem Materialnamen im Demovideo trauen | Prüfen Sie das tatsächliche Material Ihres Lieferanten |

---

## Diese Matrix beim Vergleich von Geräten nutzen

Jedes Maschinenprofil kann **Materialgrenzen** und **Schnittbeispiele** nennen. Gleichen Sie diese Hinweise mit dieser Tabelle ab. Warnt ein Profil vor einem Material, ist das für diesen Artikel maßgeblich.

Nach Typ stöbern: [Diode](/lasers/type/diode) · [CO₂](/lasers/type/co2) · [Faser](/lasers/type/fiber) · [UV](/lasers/type/uv) · [Hybrid](/lasers/type/hybrid)

## Wie geht es weiter?

- [Lasertypen im Überblick](/guides/understanding-laser-types)
- [Laser-Kaufberatung 2026](/guides/laser-buying-guide-2026)
- [Geräte vergleichen](/compare)
