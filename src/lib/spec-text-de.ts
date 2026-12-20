/**
 * German wording of the short spec strings of the English profiles (work area, speeds, spot size,
 * connectivity, dimensions). The German overlays do not carry them; they follow a few fixed
 * patterns, so a phrase table covers them. Numbers take the German format (1.200 mm/s, 0,08 mm).
 */

/** Whole values that are a phrase rather than a measurement. */
const EXACT_DE: Record<string, string> = {
  "Verify listing: compact hybrid format": "Angebot prüfen: kompaktes Hybridformat",
  "Uses P3 enclosure": "Nutzt das Gehäuse des P3",
  "Large desktop footprint: plan dedicated space": "Große Stellfläche: Planen Sie einen eigenen Platz ein",
  "Module add-on on P3 chassis": "Zusatzmodul für das Gehäuse des P3",
  "~80 kg class (verify SKU)": "~80-kg-Klasse (Variante prüfen)",
  "0.1 mm repositioning": "0,1 mm Wiederholgenauigkeit",
  "Touch screen": "Touchscreen",
  "Offline control screen": "Offline-Bedienbildschirm",
  "SD card": "SD-Karte",
  "U-disk": "USB-Stick",
  "Industrial control": "Industriesteuerung",
  "ACMER app": "ACMER-App",
  "Offline SD (model dependent)": "Offline-SD (modellabhängig)",
  "Module-dependent": "Modulabhängig",
  "Fiber cutting spot": "Schneidspot (Faser)",
  "Cutting head focal spot": "Fokuspunkt des Schneidkopfs",
  "Compressed beam (fine spot)": "Komprimierter Strahl (feiner Spot)",
  "Fiber marking": "Fasermarkierung",
  "Fiber marking speeds": "Markiergeschwindigkeit (Faser)",
  "UV marking speeds": "Markiergeschwindigkeit (UV)",
  "IR marking speeds": "Markiergeschwindigkeit (IR)",
  "MOPA marking": "MOPA-Markierung",
  "MOPA production speeds": "Produktionsgeschwindigkeit (MOPA)",
  "Faster than the entry diode module on fills": "Bei Füllgravuren schneller als das Einstiegs-Diodenmodul",
  "Varies by module": "Je nach Modul",
  "N/A": "k. A.",
  "N/A marking": "k. A. (Markierlaser)",
  "Paper/thin wood only": "Nur Papier/dünnes Holz",
  "Marking only": "Nur Markieren",
  "Diode cutting on wood and dark acrylic": "Diodenschnitt bei Holz und dunklem Acryl",
  "CO₂ cut speeds on acrylic/wood": "CO₂-Schnittgeschwindigkeit bei Acryl/Holz",
  "Diode modules only": "Nur Diodenmodule",
  "Acrylic and wood": "Acryl und Holz",
  "Fiber cut speeds": "Schnittgeschwindigkeit (Faser)",
  "Fiber cutting speeds per material": "Schnittgeschwindigkeit (Faser) je Material",
  Fiber: "Faser",
  "Sheet metal workflows": "Blechbearbeitung",
  "Production cut rates": "Schnittleistung in der Produktion",
  "Limited thin wood/leather (diode)": "Begrenzt: dünnes Holz/Leder (Diode)",
};

/** Applied in order to the other values. */
const PATTERNS_DE: Array<[RegExp, string]> = [
  // Work area
  [/ \(verify module\)$/, " (je nach Modul prüfen)"],
  [/ \(verify\)$/, " (bitte prüfen)"],
  [/ typical \(varies by lens\)$/, " typisch (je nach Objektiv)"],
  [/ \(typical galvo field\)$/, " (typisches Galvo-Feld)"],
  [/ \(galvo field, module-dependent\)$/, " (Galvo-Feld, modulabhängig)"],
  [/ \(galvo field\)$/, " (Galvo-Feld)"],
  [/ \(extendable with slide\)$/, " (mit Schlitten erweiterbar)"],
  [/ \(extendable\)$/, " (erweiterbar)"],
  [/ \(base; extensions available\)$/, " (Basis; Erweiterungen erhältlich)"],
  [/ \(common config\)$/, " (übliche Konfiguration)"],
  [/ \(typical config\)$/, " (typische Konfiguration)"],
  [/ \(expandable with conveyor\)$/, " (mit Förderband erweiterbar)"],
  [/ \(same P3 bed\)$/, " (gleicher Arbeitstisch wie beim P3)"],
  [/ \(approx\.\)$/, " (ca.)"],
  [/ marking field$/, " Markierfeld"],
  [/ typical$/, " typisch"],
  [/ standard; larger with conveyor$/, ", Standard; mit Förderband größer"],
  [/, ([\d ×]+ mm) max$/, ", max. $1"],
  [/ with extension bed$/, " mit Verlängerungstisch"],
  // Speeds
  [/ mm\/s fill\b/, " mm/s Füllgravur"],
  [/ mm\/s marking$/, " mm/s Markieren"],
  [/ claimed$/, " (Herstellerangabe)"],
  [/\(marketing, galvo\)/, "(Herstellerangabe, Galvo)"],
  [/\(galvo, image modes\)/, "(Galvo, Bildmodi)"],
  [/\(marketing\)/, "(Herstellerangabe)"],
  [/ traverse$/, " Eilgang"],
  [/ mm\/s laser$/, " mm/s Laser"],
  [/\(galvo\)/, "(Galvo)"],
  [/^Blade /, "Klinge "],
  [/^Moderate on ([\d–]+ mm) wood$/, "Mäßig bei $1 Holz"],
  [/ on ([\d–]+ mm) plywood/, " bei $1 Sperrholz"],
  [/ on ([\d–]+ mm) wood/, " bei $1 Holz"],
  [/ on ([\d–]+ mm) acrylic/, " bei $1 Acryl"],
  [/ thin wood$/, " dünnes Holz"],
  [/ (\d+) passes\)/, " $1 Durchgänge)"],
  // Spot size
  [/ compressed spot$/, " komprimierter Spot"],
  [/ compressed beam$/, " komprimierter Strahl"],
  [/ diode \/ IR marking spot$/, " Markierspot (Diode/IR)"],
  [/ fiber spot$/, " Faser-Spot"],
  [/ galvo spot$/, " Galvo-Spot"],
  [/ portable spot$/, " Spot (tragbares Gerät)"],
  [/ laser spot$/, " Laserspot"],
  [/ (CO₂|MOPA|UV|IR) spot$/, " $1-Spot"],
  [/ spot$/, " Spot"],
  [/\(diode\)/, "(Diode)"],
  // Connectivity
  [/^Wi-Fi\b/, "WLAN"],
  [/\(some models\)/, "(einige Modelle)"],
  [/\(app\)/, "(App)"],
];

/** German number format inside a spec string: "1,200" → "1.200", "0.08" → "0,08", "20W" → "20 W". */
export function germanSpecNumbers(value: string): string {
  return value
    .replace(/(\d)\.(\d)/g, "$1\u0001$2")
    .replace(/(\d),(\d{3})(?!\d)/g, "$1.$2")
    .replace(/\u0001/g, ",")
    .replace(/(\d)W\b/g, "$1 W");
}

/** German version of one spec string of an English profile. */
export function translateSpecTextDe(value: string): string {
  if (!value) return value;
  const exact = EXACT_DE[value.trim()];
  if (exact) return exact;
  let out = value;
  for (const [pattern, de] of PATTERNS_DE) out = out.replace(pattern, de);
  return germanSpecNumbers(out);
}
