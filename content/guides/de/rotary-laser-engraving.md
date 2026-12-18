---
slug: rotary-laser-engraving
title: "Gravieren mit Drehachse: Trinkbecher, Ringe und zylindrische Teile"
description: "Der vollständige Guide: Rollen oder Spannfutter, Einrichtung der Drehachse in LightBurn, konische Becher, Ablauf mit Eloxal und Fehler in der Produktion."
category: specialty
readTime: 20 min
lastUpdated: "2026-06-02"
status: published
---

Trinkgefäße und zylindrische Geschenke sehen in Demovideos einfach aus. In der Praxis ruinieren konische Becher, Rutschen auf den Rollen und Fokusdrift ganze Chargen.

Rollen oder Spannfutter, was LightBurn und die Apps der Hersteller verlangen, die Physik konischer Becher und die Fehler, wegen derer Werkstätten das Geschäft mit Trinkgefäßen nach einer frustrierenden Woche aufgeben.


## Kurzübersicht

| Thema | Drehachse in der Praxis |
|-------|----------------|
| Die meisten Sets | Rollen-Drehachse (Räder) |
| Software-Anforderung | Korrekter Durchmesser / Umfang |
| Klassisches Material | Eloxierte Aluminiumbecher |
| Einrichtungszeit am Anfang | 5–15 Min. pro Becher |
| Bringt nicht | Optische Watt oder einen neuen Lasertyp |

---

## Rollen-Drehachse oder Spannfutter

| Typ | So wird gehalten | Ideal für | Schwach bei |
|------|--------------|----------|---------|
| **Rolle** | Zylinder auf motorisierten Rädern | Gerade Becher, gleichmäßige Flaschen | Starker Konus, Henkel |
| **Spannfutter** | Backen greifen das Ende des Teils | Stifte, Ringe, kleine Stäbe | Schwere Tassen, schlechte Zentrierung |

Die meisten „Laser-Drehachsen-Sets“ auf Marktplätzen sind **Rollen**. Spannfutter findet man eher bei Schmuck oder auf Metall ausgerichteten Aufbauten.

### Warum Rollen bei Trinkgefäßen dominieren

Becher sind glatte Zylinder mit relativ gleichmäßigem Durchmesser. Die Rollen drehen den Becher, während der Laser in Flachbett-Koordinaten feuert, die der Drehung zugeordnet sind. Einfache Mechanik, erschwingliche Sets.

Spannfutter glänzen, wenn das Teil **klein, massiv und greifbar** ist (Stifthülse, Ringdorn). Für Standardbecher mit 20 oz sind sie überdimensioniert und für Tassen mit Henkel unpraktisch.

---

## Was die Software leisten muss (und nicht erraten kann)

Der Drehachsenmodus ordnet die **Y-Achse** der Maschine Drehgraden zu. Stimmt der Durchmesser nicht, wird das Motiv um den Becher gestreckt oder gestaucht.

### Ablauf der Drehachse in LightBurn

1. Drehachse in den Geräteeinstellungen aktivieren  
2. Typ **Rolle** oder **Spannfutter** wählen  
3. **Rollendurchmesser** (Raddurchmesser) und **Objektdurchmesser** oder Umfang eingeben  
4. Eine dünne **horizontale Testlinie** auf Ausschuss oder den Becherboden brennen  
5. Länge der Linie mit dem erwarteten Umfang vergleichen; Durchmesser anpassen, bis es passt  
6. Erst dann das Motiv des Kunden fahren

Wer Schritt 4 überspringt, lernt auf einem Rohling für 25 $.

→ [LightBurn oder Hersteller-Software](/guides/lightburn-vs-maker-software)

### Apps der Hersteller (xTool, Ortur usw.)

Einige geschlossene Geräte (Klasse P2/P3) enthalten Drehachsen-Assistenten mit Kameraausrichtung. Andere haben nur einfache Felder für den Durchmesser. Lesen Sie die **Kompatibilitätsliste**, bevor Sie das Set kaufen.

Die Unterstützung der Drehachse ist nicht über alle Firmware-Versionen hinweg gegeben.

---

## Materialien und passende Lasertypen

| Projekt | Typischer Laser | Hinweis |
|---------|---------------|------|
| **Eloxierte** Becher | Blaue Diode | Klassischer Ablauf für Etsy |
| Trinkgefäße mit Pulverbeschichtung | Diode, wenn die Beschichtung absorbiert | Zuerst den Kontrast testen |
| Zylinder aus Glas | CO₂ mit Abdeckung oder UV | Nicht das erste Projekt mit Drehachse |
| Gebürsteter blanker Edelstahl | Faser oder Spray + Diode | Andere Budgetklasse |

Die Drehachse **ersetzt keinen** Faserlaser für die Produktion von Stahlringen. Sie **richtet** das Teil unter dem Strahl aus, den Sie ohnehin besitzen.

### Warum eloxiertes Aluminium der ideale Fall ist

Das blaue Diodenlicht wird von der **eloxierten Farbstoffschicht** absorbiert. Sie markieren Trinkgefäße ohne Spray. Zusammen mit der Drehachse ist das einer der Wege mit dem höchsten ROI vom Hobby zum Nebengewerbe bei Desktoplasern.

---

## Physischer Aufbau: Höhe, Fokus und Rutschen

### Z-Höhe und Erhöhungen

Zylinder heben die Arbeitsfläche an. Geräte mit offenem Rahmen (D1, Ortur) brauchen oft **Erhöhungsblöcke** oder L-Winkel, damit die Düse über die Becherkrone kommt, während der Fokus auf dem Gravurband bleibt.

Geschlossene Geräte (S1) haben engere Grenzen bei der Innenhöhe. Prüfen Sie im Handbuch den maximalen Becherdurchmesser, bevor Sie Rohlinge in großer Zahl kaufen.

### Rutschen beim Gravieren verhindern

- Nutzen Sie **gummierte Rollenringe** oder Haftbänder, sofern die Sets sie enthalten  
- Halten Sie die Geschwindigkeit bei den ersten Durchgängen moderat  
- Gravieren Sie nicht zu nah am Henkelansatz (Drehmoment auf den Becher)

Rutschen zeigt sich als **Geisterbild** oder doppelte Linien. Kunden bemerken das sofort.

---

## Konische Becher: ehrliche Grenzen

Beliebte Becherformen der Kaffeeketten verjüngen sich zum Boden. Der Durchmesser ist im Gravurband **nicht konstant**.

Folgen:
- Der Fokus ändert sich von oben nach unten leicht  
- Die Software geht von einem Durchmesser aus: die Breite des Motivs driftet  
- Henkel verändern die effektive Geometrie

**Vorgehen in der Produktion:** Setzen Sie auf **einen Rohling eines Lieferanten** mit minimaler Verjüngung. Testen Sie die Gravurzone an günstigen Bechern, bevor Sie Becher mit eigener konischer Form anbieten.

Die Drehachse macht einen Kegel nicht auf magische Weise flach. Sie dreht einen Kegel.

---

## Werkstattablauf, der den Kundenkontakt übersteht

1. **Ein validierter Tassenlieferant** (stabile Charge der Eloxalfarbe)  
2. SVG-Motiv mit getesteter Sicherheitszone (Höhe in mm auf dem Becher)  
3. Einstellblatt pro **Eloxalfarbe** (Schwarz und Blau unterscheiden sich)  
4. Testlinie bei jeder neuen Charge  
5. Leichter **Air Assist** + **Abluft** auch bei „nur Gravur“  
6. Identische Modelle in Serie: einmal einrichten, sechs Becher fahren

### Zeitbudget für Angebote

Neue Werkstätten unterschätzen die Einrichtung. Planen Sie **5–15 Minuten pro Becherform** ein, bis Vorrichtungen und Presets vorhanden sind. Produktionswerkstätten verkürzen das mit eigenen Vorrichtungen und einem einzigen Becher.

---

## Geräte und Zubehör im Katalog

Achten Sie auf Profile, die Folgendes erwähnen:

- **Rollen-Drehachsen** im Bundle (xTool P2, P3, einige Sets)  
- **Erhöhungen / L-Winkel** für die Z-Höhe  
- Offene Rahmen mit Kompatibilität zu Drehachsen von Drittanbietern

Prüfen Sie die Kompatibilität der Drehachse mit Ihrem genauen Artikel und Hersteller, bevor Sie Rohlinge in großer Zahl bestellen.

---

## Häufige Fehler

| Fehler | Folge |
|---------|--------|
| Drehachse kaufen, bevor der Fokus auf der Fläche funktioniert | Doppelter Frust |
| Falscher Durchmesser, keine Testlinie | Gestreckte Logos |
| Dicke des Henkels ignorieren | Schiefe Abwicklung |
| Unbekannte Beschichtung, Lasersicherheit unklar | Gesundheitsrisiko, schlechte Markierung |
| Termine versprechen, ohne die Einrichtung zu messen | Verpasste Versandtermine |
| Erwarten, dass die Drehachse Watt hinzufügt | Optische Leistung bleibt gleich |

---

## Wie geht es weiter?

- [Air Assist und Wabentisch](/guides/air-assist-honeycomb-setup)  
- [Diodenlaser erklärt](/guides/diode-lasers-explained)  
- [Belüftung einrichten](/guides/laser-ventilation-setup)
