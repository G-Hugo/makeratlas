---
slug: swappable-laser-modules-explained
title: "Wechselmodule, Hybrid und Leistungsvarianten: Was Sie tatsächlich ändern"
description: "S1, Falcon T1, F1 Ultra, D1 Pro: gleiches Chassis oder anderer Lasertyp? Eine klare Tabelle, damit Sie nicht das falsche Gerät kaufen."
category: specialty
readTime: 21 min
lastUpdated: "2026-06-02"
status: published
---

**xTool S1**, **Falcon T1**, **F1 Ultra**, **D1 Pro**, Artikel mit Leistungsstufen wie der Comgrow Z1: Jedes dieser Muster verändert, was Sie markieren können, was Sie wechseln und was Sie über die Zeit bezahlen. Die falsche Wahl kostet Geld und Platz im Regal.

Zur Physik von Wellenlänge und Material siehe [Lasertypen im Überblick](/guides/understanding-laser-types). Nachfolgend: **was sich physisch ändert**, wenn Sie kaufen oder aufrüsten, nicht, was die Katalogbezeichnung verspricht.


## Kurzübersicht

| Muster | Was sich ändert | Aktive Quellen | Einordnung im Handel |
|---------|--------------|----------------|--------------|
| **Leistungsvariante** | Wattzahl ab Werk beim Kauf | Eine Diode | `diode` pro Artikel |
| **Wechselmodul** | Physischer Kopf am Chassis | Immer nur eine | Je nach aktivem Modul |
| **Hybrid (zwei Quellen)** | Softwaremodus | Zwei eingebaut | `hybrid` |

**Regel:** Wenn Sie **immer nur einen Kopf** anschrauben, ist das Gerät wechselbar, nicht hybrid. Hybrid bedeutet: **Zwei Lasertechnologien stecken im Gehäuse**, und Sie schalten den Modus in der Software um.

```
DREI MUSTER (was im Gehäuse steckt)

LEISTUNGSVARIANTE (Z1 5 W oder 20 W)   Eine Diode, ab Werk fest. Kein Wechsel.

WECHSELMODUL (S1, T1)                  [ EIN aktiver Kopf/ein Modul montiert ]
                                       Physisch tauschen -> Diode ODER IR ODER Fasermodul

HYBRID (F1 Ultra, LP5)                 [ Faserquelle ] + [ Diodenquelle ]
                                       Beide eingebaut -> Umschalten per Software
```

→ [Hybridlaser erklärt](/guides/hybrid-lasers-explained) zu den Abläufen beim F1 Ultra

---

## Warum die Namen selbst erfahrene Maker verwirren

Ein Angebot spricht vielleicht von „40-W-Modul“, „Ultra-Combo“ oder „Upgrade-Kopf“. Ohne Klarheit über das Muster könnten Sie:

- Eine **Dioden-Leistungsvariante** kaufen und glauben, Sie könnten später am selben Rahmen einen Faserlaser ergänzen
- Eine **modulare Galvo-Basis** kaufen, ohne das Fasermodul einzuplanen, das Sie tatsächlich brauchen
- Den **F1 Ultra Hybrid** mit dem **wechselbaren S1 mit Diode + optionalem IR** verwechseln

Die Werbung verwischt vier verschiedene technische Muster. Die Tabelle unten ordnet die **Sprache der Hersteller** dem zu, was sich tatsächlich ändert: Wellenlänge, Wechselmechanik und was Sie markieren können.

### Die Regel der einen Quelle

Ein wechselbares oder modulares Gerät betreibt zu jedem Zeitpunkt **einen aktiven Laserpfad**. Hybridgeräte feuern ebenfalls **eine Quelle pro Auftrag**, aber beide Quellen sind eingebaut, und Sie wählen in der Software. Bei modularen Geräten ist ein physischer Wechsel nötig, um die Wellenlängenklasse zu ändern.

---

## Die drei Muster im Detail

| Muster | Was Sie ändern | Lasertypen | Einordnung im Handel | Beispiele |
|---------|-----------------|-------------|--------------|----------|
| **Leistungsvariante** | Wattzahl ab Werk beim Kauf | Ein Typ (meist Diode) | `diode` pro Artikel | Comgrow Z1 5 W / 10 W / 20 W |
| **Wechselmodul** | Physischer Kopf am selben Chassis | Meist ein Typ gleichzeitig; T1 wechselt den Typ | `diode`, `fiber` usw. je nach aktivem Modul | xTool S1, D1 Pro, Ortur H20, Creality Falcon T1 |
| **Hybrid (zwei Quellen)** | Softwaremodus | Zwei Typen eingebaut | `hybrid` | xTool F1 Ultra, F2 Ultra, LaserPecker LP5 |

---

## Leistungsvarianten (10 W oder 40 W in derselben Reihe)

Jede Wattzahl ist oft ein **eigener Produktartikel**: Sie kaufen das komplette Gerät mit dieser Leistung ab Werk.

- Gleiche Rahmenfamilie, anderes optisches Modul, bei der Montage eingebaut
- Sie rüsten **üblicherweise nicht** später von 10 W auf 40 W auf, indem Sie einen Kopf für 200 $ tauschen (Ausnahmen: S1 und D1 Pro unterstützen den Kopfwechsel innerhalb der Diodenfamilie)

### Wann Leistungsvarianten passen

Sie kennen Ihre Wattzahl beim Kauf und wollen den **günstigsten Einstieg** (5 W/10 W). Geschenkgravuren auf Holz und Leder gelingen mit etwas Geduld oft schon in der Klasse mit 10 W optischer Leistung.

### Wann Leistungsvarianten scheitern

Sie kaufen 10 W und planen, „später aufzurüsten“, bei einer Reihe, die **keine** wechselbaren Köpfe verkauft. Am Ende verkaufen Sie das ganze Gerät und kaufen neu.

→ Vergleichen Sie die Stufen einer Reihe in den [Maschinenprofilen](/lasers) (z. B. xTool S1 10 W gegen 40 W)  
→ [Wattzahlen im Laser-Marketing erklärt](/guides/laser-wattage-marketing-explained), bevor Sie den Wattangaben auf Bannern trauen

### Was zusätzliche Diodenwatt bringen

Auf **derselben 450-nm-Plattform** bedeutet mehr optische Leistung schnellere Gravuren und weniger Durchgänge bei dünnem Holz. Das Gerät wird dadurch **nicht** zum CO₂-Laser für transparentes Acryl oder zum Faserlaser für blanken Edelstahl.

→ [Diodenlaser erklärt](/guides/diode-lasers-explained)

---

## Wechselmodule (S1, D1 Pro, H20, Falcon T1)

Ein **Chassis**, mehrere **optionale oder wechselbare Köpfe**:

| Gerät | Modultypen | Gleichzeitig aktiv |
|---------|--------------|----------------|
| **xTool S1** | Diode mit 10 W / 20 W / 40 W, optional 2 W IR | Ein Dioden- oder IR-Kopf |
| **xTool D1 Pro** | Diodenstufen von 5 W bis 40 W | Ein Kopf |
| **Ortur H20** | Dioden-Leistungsstufen | Ein Kopf |
| **Creality Falcon T1** | Dioden-, Faser-, MOPA- und UV-Module | **Ein WaveSync-Modul** |

### Wechsel der Dioden-Einhausung (S1, D1)

Sie bleiben bei der **Dioden**-Wellenlänge, es sei denn, Sie ergänzen das **IR-Modul** (weiterhin kein Faser-Galvo). Der Wechsel zwischen Diodenköpfen mit 10 W und 40 W ändert die Geschwindigkeitsreserve, nicht die Materialkategorie.

Das optionale **IR-Modul mit 2 W** hat dieselben 1064 nm wie ein Faserlaser, ist aber kein Faser-Galvo. Siehe [Infrarot-Lasermodule erklärt](/guides/infrared-laser-modules-explained).

### Modularer Galvo (Falcon T1)

Der T1 ist ein **Galvo-Chassis**. WaveSync-Module können Diode, Faser, MOPA mit 60 W oder UV sein. Es ist immer nur **ein Modul eingebaut**. Der Wechsel des Modultyps ist eine **große** Änderung: andere Materialien, andere Software und oft andere Sicherheitsgewohnheiten.

**Ehrliche Einschätzung:** Modulare Plattformen (vor allem der T1) lassen Sie in **Metall oder UV hineinwachsen**, ohne das Gehäuse zu ersetzen. Kalkulieren Sie die **gesamte Modul-Roadmap**, bevor Sie die Basis allein kaufen.

→ [Galvo-Laser-Workstations erklärt](/guides/galvo-laser-workstations-explained)  
→ [MOPA-Faserlaser erklärt](/guides/mopa-fiber-lasers-explained) zum MOPA-Modul des T1

---

## Echter Hybrid (Faser + Diode in einem Gehäuse)

Geräte der Klasse **xTool F1 Ultra / F2 Ultra** und **LaserPecker LP5** vereinen **Faser für Metall** und **Diode für Holz** (oder eine gleichwertige Konstruktion mit zwei Quellen). Sie schalten den **Modus in der Software** um. Beide Quellen sind eingebaut. Kein Kopfwechsel.

**Kein Hybrid sind:**

- Der Tausch eines Diodenkopfs mit 40 W am S1 (weiterhin eine Diodenquelle)
- Ein T1-Fasermodul in der Schublade, während ein Diodenmodul eingebaut ist (modular, aber **nur eines aktiv**)

→ [Hybridlaser erklärt](/guides/hybrid-lasers-explained) zu Abläufen und Grenzen

### Hybrid oder modular: die Entscheidung

| Priorität | Tendenz Hybrid | Tendenz modular (T1) |
|----------|-------------|-------------------|
| Platz auf dem Tisch | Ein Gerät | Ein Gerät, Wechsel später |
| Metall + Holz in derselben Woche | Umschalten per Software | Stillstand durch Modulwechsel |
| Budget in Etappen | Hybrid-Aufpreis sofort zahlen | Basis kaufen, Faser später ergänzen |
| UV oder MOPA später | Funktionen des Hybrid-Artikels prüfen | Modulkatalog des T1 |

---

## Ablauf eines physischen Wechsels (was Werkstätten spüren)

### Wechsel der Diodenleistung am S1 (gleicher Typ)

1. Ausschalten, Kopf lösen, neues Leistungsmodul einsetzen  
2. Fokuskalibrierung erneut durchführen  
3. Bibliothek mit Geschwindigkeit/Leistung importieren oder neu aufbauen (Werte für 40 W sind nicht die Werte für 10 W)  

### Wechsel des Modultyps am T1 (Diode zu Faser)

1. Kompletter Modultausch nach dem Verfahren von Creality  
2. Galvo-Software und Metallrezepte neu erlernen  
3. Abluft für Sitzungen zur Metallmarkierung prüfen  
4. Planen Sie einen Nachmittag ein, nicht fünf Minuten  

Wechselbar heißt nicht wechselfrei. Der Aufwand der Modularität ist **echte Arbeitszeit**.

---

## Szenarien: welches Muster gewinnt

### Szenario A: „Für immer Geschenke aus Holz“

Kaufen Sie eine **Diode mit fester Wattzahl** (Variante mit 10 W oder 20 W). Sparen Sie sich den Aufwand der Modularität. Stecken Sie das gesparte Geld in Abluft und Air Assist.

### Szenario B: „Jetzt Holz, in sechs Monaten Metall, falls Etsy läuft“

Vergleichen Sie:

- **T1-Basis + späteres Fasermodul** gesamt gegen einen **gebrauchten oder einfachen Faser-Galvo**  
- **F1 Ultra Hybrid**, wenn die Teile klein bleiben und Sie Wechsel hassen  

Rechnen Sie die Gesamtsumme inklusive Modulen, nicht nur den Basisartikel.

### Szenario C: „Ich will irgendwann MOPA-Farbe“

Der Weg über das **MOPA-Modul mit 60 W** des T1 oder ein eigenes MOPA-Galvo. Erwarten Sie kein MOPA vom S1 IR.

### Szenario D: „Schilder aus transparentem Acryl“

Keines der obigen Muster löst Acryl bei einer Diode. Sie brauchen [CO₂](/guides/co2-lasers-explained). Hybrid und Module ändern nichts an der Physik der Wellenlänge.

→ [Materialien nach Lasertyp](/guides/laser-materials-by-type)

---

## Kurze Checkliste für Käufer

1. **Für immer ein Material?** Kaufen Sie das passende Gerät mit einem Typ und sparen Sie sich den Aufwand der Modularität.  
2. **Jetzt Holz, später Metall?** Modularer Galvo (T1) oder ein zweites Gerät einplanen; Gesamtkosten vergleichen.  
3. **Metall + Holz in derselben Woche, kleine Teile?** Ein fester Hybrid (F1 Ultra) kann beim Platz auf dem Tisch gewinnen.  
4. **Von Watt verwirrt?** Lesen Sie [optische Leistung und Marketing-Watt](/guides/laser-wattage-marketing-explained).  
5. **1064 nm = Faserlaser?** Lesen Sie [IR-Module](/guides/infrared-laser-modules-explained), bevor Sie von Metallproduktion ausgehen.

---

## Häufige Fehler (und warum sie passieren)

| Fehler | Warum er scheitert |
|---------|--------------|
| Den S1 „Hybrid“ nennen, weil es IR gibt | Immer nur ein Kopf = wechselbar |
| T1-Basis kaufen, ohne den Preis des Fasermoduls zu kennen | Die Basis ist noch keine Metallmaschine |
| Modulwechsel wie einen Bohrerwechsel erwarten | Neukalibrierung und neue Softwarebibliothek |
| Diodenwatt für transparentes Acryl aufrüsten | Grenze der Wellenlänge, nicht der Leistung |
| Ungleiche Gerätetypen vergleichen | `diode`-Artikel mit `hybrid`-Geräten verglichen |
| Drei T1-Module besitzen, aber ein Chassis | Nur eines aktiv; Wechsel bedeuten Stillstand |

---

## Wie geht es weiter?

- [Lasertypen im Überblick](/guides/understanding-laser-types)
- [Diodenlaser erklärt](/guides/diode-lasers-explained)
- [Hybridlaser erklärt](/guides/hybrid-lasers-explained)
- Stöbern Sie in den [Hybridprofilen](/lasers/type/hybrid) und den [Diodenreihen mit Modulen](/lasers/type/diode)
