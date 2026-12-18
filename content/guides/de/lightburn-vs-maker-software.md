---
slug: lightburn-vs-maker-software
title: "LightBurn vs. Hersteller-Software: Wann sich Bezahlen lohnt und wann kostenlos reicht"
description: "Vollständiger Ratgeber: XCS, LaserGRBL, LightBurn-Ebenen, Drehachse, Hybrid-Workflows, Kompatibilität der Steuerungen und der richtige Zeitpunkt zum Umstieg."
category: specialty
readTime: 20 min
lastUpdated: "2026-06-02"
status: published
---

Hersteller-Apps bringen Sie schon am ersten Tag zum Schneiden. **LightBurn** ist das, worauf die meisten ernsthaften Werkstätten für Layout, Ebenen und Kamera-Workflows umsteigen – sofern Ihre Steuerung es unterstützt.

Was Sie durch Bezahlen gewinnen, was Sie verlieren, wenn Sie für immer nur bei der Hersteller-Software bleiben, und wie Sie vermeiden, eine Lizenz für eine Maschine zu kaufen, die LightBurn nicht gut ansteuert.


## Kurzüberblick

| Werkzeug | Ideal für | Schwach bei |
|------|----------|----------|
| Hersteller-App (XCS usw.) | Erste Einrichtung, Kamera, Voreinstellungen | Tiefgehende Automatisierung in der Produktion |
| LaserGRBL | Kostenloses Lernen an offenen GRBL-Rahmen | Komfortable Bedienung, Tiefe bei der Drehachse |
| LightBurn | Ebenen, Bibliothek, Drehachse, Serien | Proprietäre Kamerasysteme |

---

## Was Hersteller-Software gut kann

**Beispiele:** xTool Creative Space (XCS), Ortur Laser Explorer, Apps von Atomstack / Sculpfun, Werkzeuge von Gweike oder Creality je nach Modell.

Gebaut für den **ersten Kontakt** mit der Hardware:

- **Materialvoreinstellungen**, abgestimmt auf die mitgelieferte Wattzahl des Kopfes  
- **Kameraausrichtung** bei unterstützten Modellen (P2, P3, manche CO₂-Geräte)  
- **Firmware-Updates** und Kalibrierassistenten  
- Geführter Weg: SVG importieren, platzieren, starten

Gravuren für Geschenke am Wochenende können monatelang hier laufen. Viele Etsy-Verkäufer bleiben bei Hersteller-Apps, solange die Aufträge einfache flache Teile bleiben.

### Grenzen, die im Produktionsmaßstab auftreten

- Weniger Kontrolle über **Schnitte mit mehreren Durchgängen**, Fugenversatz und Strategien für Füllschraffuren  
- Workflows **an ein Markenökosystem gebunden**  
- Begrenzte Variablen, Barcodes und Verschachtelung für Serien mit vielen Artikelnummern  
- Späterer Markenwechsel = **von vorn neu lernen**

**Bleiben Sie bei der Hersteller-Software, wenn:** Sie lernen, die Aufträge einfache flache Teile aus Holz/Leder sind und die Kameraplatzierung bei jedem Auftrag zentral ist.

---

## LightBurn: warum Werkstätten umsteigen

LightBurn ist das Standard-Upgrade für viele **GRBL**-, **Smoothieware**- und **Ruida**-Steuerungen. Prüfen Sie die LightBurn-Kompatibilität im Datenblatt, bevor Sie eine Lizenz kaufen.

### Vorteile im Alltag

- **Ebenen** mit getrennten Einstellungen für Gravur / Schnitt / Linie  
- Eine Materialbibliothek, die **Ihnen gehört** und die Sie zwischen Maschinen klonen  
- Bereinigung beim Vektorimport aus AI / SVG / PDF  
- Strukturierter **Drehachsen**-Modus (Rollen, Spannfutter, Durchmesserberechnung)  
- Skripte, Variablen und Duplizieren für kleine Serien  
- Besseres Rückgängigmachen komplexer Auftragsbäume als in vielen Hersteller-Apps

Die Lizenzkosten (grob 60–120 $, je nach Stufe) amortisieren sich oft nach **zehn wiederholten Aufträgen** durch eingesparte Klicks.

### Was LightBurn nicht ersetzt

- **Kameravorschau von xTool** bei P2/P3: Viele behalten XCS für die Platzierung und nutzen LightBurn für Produktionsgeschwindigkeiten  
- Proprietäre **Relief- / Kurven**-Funktionen, die manche Hersteller mitliefern  
- Firmware-Wiederherstellung durch den Hersteller, wenn die Maschine per USB nicht mehr erscheint

Prüfen Sie vor dem Kauf die Geräteliste von LightBurn und die Foren zu Ihrer **genauen Steuerung**.

→ [Gravieren mit der Drehachse](/guides/rotary-laser-engraving) zum Ablauf mit der Durchmesser-Testlinie

---

## LaserGRBL: der kostenlose Einstieg

Bei Ortur LM3, Atomstack A5, Comgrow Z1 und unzähligen offenen Rahmen bleibt **LaserGRBL** der übliche kostenlose Weg. Weniger komfortabel, aber genug, um:

- Den Zusammenhang von Geschwindigkeit / Leistung / Durchgängen zu lernen  
- Schnitte an Restmaterial zu testen  
- Zu entscheiden, ob Laserarbeit zu Ihnen passt, bevor Sie für Software zahlen

Typischer Weg: Entwurf in Inkscape → LaserGRBL → LightBurn, sobald die ersten Rechnungen geschrieben werden.

---

## Kompatibilität der Steuerungen in der Realität (Desktop-Markt 2026)

Nicht jedes geschlossene Gerät ist am ersten Tag nativ mit LightBurn nutzbar. Manche neueren Hersteller-Ökosysteme bleiben **App-zentriert** mit eingeschränktem GRBL-Zugang.

**Bevor Sie LightBurn kaufen:**

1. Lesen Sie die Hinweise zur Software im [Maschinenprofil](/lasers)  
2. Suchen Sie in Besitzer-Foren nach Ihrer Variante + LightBurn  
3. Fahren Sie einen Test mit einer Gravur und einem Schnitt an Restmaterial  
4. Bestätigen Sie den Firmware-Modus (manche Maschinen brauchen ein bestimmtes GRBL-Profil als Export)

LightBurn zu kaufen und danach die Bindung an den Hersteller zu entdecken, ist ein häufiger Ärger von 60–120 $.

---

## Hybrid-Workflow (reale Werkstätten)

1. **Entwurf** in Inkscape, Affinity, Illustrator  
2. **Kameraplatzierung** in der Hersteller-App, falls vorhanden  
3. **Produktion** in LightBurn für Ebenen-Geschwindigkeiten und Drehachse  
4. **Firmware / Kalibrierung** in der Hersteller-App

Jedes Werkzeug dort einzusetzen, wo es am stärksten ist, ist normal und keine Notlösung.

### Muster mit zwei Apps bei xTool

Besitzer von P2/P3 richten oft visuell in XCS aus und exportieren oder wechseln zu LightBurn für Schraffurfüllungen und Produktionsebenen bei wiederkehrenden Artikeln. Dokumentieren Sie, welche App welchen Schritt besitzt, damit Bediener nicht raten müssen.

---

## Drehachse und LightBurn im Besonderen

Der Drehachsen-Modus braucht den richtigen **Rollendurchmesser** und **Objektdurchmesser**. LightBurn zeigt das klar an; Hersteller-Apps sind unterschiedlich.

Brennen Sie vor Kundenbechern eine horizontale Testlinie. Siehe [Drehachsen-Ratgeber](/guides/rotary-laser-engraving).

Ein falscher Durchmesser staucht Logos. Keine Software-Marke behebt eine übersprungene Messung.

---

## Wann Sie umsteigen sollten: Entscheidungssignale

Steigen Sie auf LightBurn um, wenn:

- Sie dieselben Materialien **wöchentlich** wiederholen und Einstellungen von Hand neu eingeben  
- Sie **Fugenversatz** für Passteile brauchen (Boxen, Einlagen)  
- Sie **Drehachsen**-Trinkgefäße als Produktlinie fahren  
- Sie eine Bibliothek für zwei GRBL-Maschinen wollen

Warten Sie mit dem Umstieg, wenn:

- Die Maschine **an den Hersteller gebunden** ist und kein Community-Profil existiert  
- Die Aufträge gelegentlich einfache Gravuren sind  
- Die Kameraausrichtung in der Hersteller-App 80 % Ihres Nutzens ausmacht  
- Das Budget besser in [Abluft](/guides/laser-ventilation-setup) oder [Air Assist](/guides/air-assist-honeycomb-setup) fließt

---

## Häufige Fehler

| Fehler | Ergebnis |
|---------|--------|
| LightBurn vor der Prüfung der Steuerung | Tote Lizenz im ersten Monat |
| YouTube-Einstellungen bei falscher optischer Wattzahl übernehmen | Verbrannte oder schwache Schnitte |
| Testlinie für die Drehachse überspringen | Gestreckte Motive auf Bechern |
| Erwarten, dass Software die falsche Laserart ausgleicht | Transparentes Acryl braucht weiterhin CO₂ |
| Keine Disziplin bei der Materialbibliothek | Jeder Auftrag fühlt sich an wie der erste Tag |

---

## Vor dem Kauf: Checkliste

1. Lesen Sie das Feld **Software** im Maschinenprofil  
2. Testen Sie LightBurn: eine Füllgravur + ein Schnitt  
3. Entscheiden Sie, ob die **Kamera** des Herstellers täglich zwingend ist  
4. Vergleichen Sie bei einer Budget-Diode die Lizenzkosten mit fehlender Abluft oder fehlendem Air Assist  
5. Dokumentieren Sie den Exportweg für Voreinstellungen, falls die Hersteller-App ihn erlaubt

---

## Wie geht es weiter?

- [Laser-Kaufberatung 2026](/guides/laser-buying-guide-2026)  
- [Diodenlaser erklärt](/guides/diode-lasers-explained)  
- [Gravieren mit der Drehachse](/guides/rotary-laser-engraving)  
- [Katalog](/lasers)
