import type { AccessoryAvailability } from "@/types/machine";
import type { AccessoryCategory } from "@/lib/machine-accessories";

export type AccessoriesCopy = {
  title: string;
  subtitle: string;
  tabsAriaLabel: string;
  footnote: string;
  ventilationGuide: string;
  safetyGuide: string;
  availability: Record<AccessoryAvailability, string>;
  categories: Record<AccessoryCategory, string>;
  items: Record<
    string,
    {
      name: string;
      description: string;
    }
  >;
};

const item = (name: string, description: string) => ({ name, description });

export const accessoriesEn: AccessoriesCopy = {
  title: "Accessories & add-ons",
  subtitle: "Typical inclusions and add-ons for this profile : confirm your SKU.",
  tabsAriaLabel: "Accessory categories",
  footnote: "Editorial guidance : not a live parts list. See also:",
  ventilationGuide: "Ventilation setup",
  safetyGuide: "Safety basics",
  availability: {
    included: "Included",
    optional: "Optional",
    recommended: "Recommended",
    not_applicable: "—",
  },
  categories: {
    safety: "Safety",
    exhaust: "Ventilation & fumes",
    workflow: "Cutting & marking",
    expansion: "Expansion",
    software: "Software",
  },
  items: {
    enclosure: item(
      "Enclosure / cabinet",
      "Contains smoke and reduces accidental beam exposure.",
    ),
    "safety-glasses": item(
      "Laser safety glasses",
      "Must match laser wavelength and optical density (OD).",
    ),
    "fire-extinguisher": item(
      "Fire extinguisher",
      "Keep within reach whenever cutting combustible materials.",
    ),
    "exhaust-vent": item(
      "Outdoor exhaust / ducting",
      "Inline fan + hose to window or wall cap : see ventilation guide.",
    ),
    "smoke-filter": item(
      "Smoke filter / cartridge packs",
      "HEPA + carbon stages for enclosed or apartment setups.",
    ),
    "fume-extractor": item(
      "Dedicated fume extractor",
      "Standalone unit when outdoor venting is difficult.",
    ),
    "air-assist": item(
      "Air assist",
      "Compressed air at the nozzle : cleaner cuts, less char.",
    ),
    "honeycomb-bed": item(
      "Honeycomb cutting bed",
      "Reduces flashback when cutting sheet goods.",
    ),
    camera: item(
      "Alignment camera",
      "Visual placement and batch alignment in software.",
    ),
    "rotary-roller": item(
      "Rotary roller",
      "Tumblers, mugs, and cylindrical blanks.",
    ),
    "rotary-chuck": item(
      "Rotary chuck",
      "Rings and small cylinders : verify mount compatibility.",
    ),
    "extension-rail": item(
      "Extension rails / pass-through",
      "Longer workpieces on open-frame machines.",
    ),
    "marking-spray": item(
      "Metal marking spray",
      "For diode lasers marking stainless without fiber.",
    ),
    lightburn: item(
      "LightBurn license",
      "Advanced control software : check controller compatibility.",
    ),
  },
};

export const accessoriesFr: AccessoriesCopy = {
  title: "Accessoires et options",
  subtitle: "Inclus / options courantes pour ce profil : vérifiez votre référence.",
  tabsAriaLabel: "Catégories d’accessoires",
  footnote: "Repères éditoriaux : pas une liste stock en temps réel. Voir aussi :",
  ventilationGuide: "Guide ventilation",
  safetyGuide: "Bases sécurité",
  availability: {
    included: "Inclus",
    optional: "En option",
    recommended: "Recommandé",
    not_applicable: "—",
  },
  categories: {
    safety: "Sécurité",
    exhaust: "Ventilation et fumées",
    workflow: "Découpe et marquage",
    expansion: "Extensions",
    software: "Logiciels",
  },
  items: {
    enclosure: item(
      "Enceinte / cabine",
      "Contient les fumées et limite l’exposition au faisceau.",
    ),
    "safety-glasses": item(
      "Lunettes de protection laser",
      "Doivent correspondre à la longueur d’onde et à l’OD indiqués.",
    ),
    "fire-extinguisher": item(
      "Extincteur",
      "À portée de main dès que vous découpez des matériaux combustibles.",
    ),
    "exhaust-vent": item(
      "Évacuation vers l’extérieur",
      "Ventilateur inline + gaine vers fenêtre ou sortie murale.",
    ),
    "smoke-filter": item(
      "Filtre à fumée / cartouches",
      "Étages HEPA + charbon pour appartement ou machine fermée.",
    ),
    "fume-extractor": item(
      "Extracteur de fumées dédié",
      "Unité autonome quand l’évacuation extérieure est difficile.",
    ),
    "air-assist": item(
      "Assist air",
      "Air comprimé à la buse : coupes plus propres, moins de charbon.",
    ),
    "honeycomb-bed": item(
      "Plateau nid d’abeille",
      "Limite le flashback en découpe de plaques.",
    ),
    camera: item(
      "Caméra d’alignement",
      "Placement visuel et séries en logiciel.",
    ),
    "rotary-roller": item(
      "Rouleau rotatif",
      "Gobelets, mugs et pièces cylindriques.",
    ),
    "rotary-chuck": item(
      "Mandrin rotatif",
      "Bagues et petits cylindres : vérifier la compatibilité du montage.",
    ),
    "extension-rail": item(
      "Rails d’extension / pass-through",
      "Pièces longues sur machines open-frame.",
    ),
    "marking-spray": item(
      "Spray de marquage métal",
      "Pour diodes sur inox sans fibre.",
    ),
    lightburn: item(
      "Licence LightBurn",
      "Logiciel avancé : vérifier la compatibilité de la carte.",
    ),
  },
};

/** French for accessory notes (JSON profiles and machine-accessories.ts), keyed by the English text. */
export const accessoryNotesFr: Record<string, string> = {
  "Often bundled; verify listing": "Souvent inclus dans un pack : vérifiez l’annonce",
  "Class 1 enclosure with lid interlock": "Caisson classe 1 avec verrouillage du capot",
  "AI camera version only: cannot be added after purchase": "Version avec caméra IA uniquement : impossible à ajouter après l’achat",
  "Sold in Creality's Home Clean Kit bundles": "Vendu dans les packs Home Clean Kit de Creality",
  "16 MP full-bed camera, ±1 mm positioning (OMTech figure)": "Caméra 16 Mpx sur tout le plateau, positionnement à ±1 mm (chiffre OMTech)",
  "Built-in pump, 14–17 L/min": "Pompe intégrée, 14 à 17 L/min",
  "Integrated exhaust fan and pipe: duct it outside": "Ventilateur et gaine d’extraction intégrés : évacuez vers l’extérieur",
  "Standard rotary in the package": "Module rotatif standard inclus",
  "LightBurn key in the OMTech package": "Licence LightBurn incluse dans le pack OMTech",
  "16 MP full-bed camera": "Caméra 16 Mpx sur tout le plateau",
  "16 MP camera": "Caméra 16 Mpx",
  "$130 more in the rotary package": "130 $ de plus dans le pack avec module rotatif",
  "LightBurn in both OMTech packages": "LightBurn inclus dans les deux packs OMTech",
  "In the $1,659.99 package with LightBurn": "Dans le pack à 1 659,99 $ avec LightBurn",
  "$200 more in the LightBurn package": "200 $ de plus dans le pack avec LightBurn",
  "450 nm diode: verify OD with seller": "Diode 450 nm : vérifiez la densité optique auprès du vendeur",
  "Class 1 enclosure with Hall-sensor lid stop": "Caisson classe 1 avec arrêt du capot par capteur à effet Hall",
  "Air pump in the box": "Pompe à air fournie",
  "Pre-installed": "Préinstallé",
  "Sculpfun SP1 purifier": "Purificateur Sculpfun SP1",
  "Compressor + air assist strongly recommended for acrylic": "Compresseur et assistance d’air vivement conseillés pour l’acrylique",
  "Filter cartridge packs: confirm bundle (Basic vs Pro)": "Cartouches filtrantes : vérifiez le pack (Basic ou Pro)",
  "RA2-class roller sold by xTool for S1": "Rouleau de type RA2 vendu par xTool pour la S1",
  "Apartment setups: enclosure + cartridge packs": "En appartement : caisson et cartouches filtrantes",
  "CO₂ wavelength: match OD rating for 10.6 µm if required by manual": "Longueur d’onde CO₂ : densité optique adaptée à 10,6 µm si le manuel l’exige",
  "Cabinet reduces beam exposure vs open-frame": "Le caisson limite l’exposition au faisceau par rapport à un modèle ouvert",
  "Compressor + nozzle: cleaner acrylic edges": "Compresseur et buse : bords d’acrylique plus nets",
  "Dedicated extractor if you cannot vent outside": "Extracteur dédié si vous ne pouvez pas évacuer dehors",
  "Filter handles light work; vent outside for heavy cutting": "Le filtre suffit pour les petits travaux ; évacuez dehors pour la découpe intensive",
  "Helps engraving clarity; strongly recommended if you cut": "Améliore la netteté de gravure ; vivement conseillé si vous découpez",
  "IR module option for some metals: check bundle": "Module IR en option pour certains métaux : vérifiez le pack",
  "Inline fan + outdoor vent still preferred for production": "Ventilateur en ligne et sortie extérieure restent préférables en production",
  "Often sold as alignment / batch accessory": "Souvent vendu comme accessoire d’alignement ou de production en série",
  "Rings and small cylinders: check thread mount": "Bagues et petits cylindres : vérifiez la fixation filetée",
  "Route hose outdoors for cutting, especially acrylic": "Faites sortir la gaine dehors pour la découpe, surtout l’acrylique",
  "Still useful when servicing or with lid open": "Toujours utiles pour l’entretien ou capot ouvert",
  "~450 nm diode: OD rated for your wavelength": "Diode vers 450 nm : densité optique (OD) prévue pour cette longueur d’onde",
  "~$60–120 license: worth it for most open-frame and CO₂ workflows": "Licence d’environ 60 à 120 $ : rentable pour la plupart des machines ouvertes et des CO₂",
  "Third-party enclosure improves smoke control and safety": "Un caisson tiers améliore l’évacuation des fumées et la sécurité",
  "Tumblers, mugs, cylindrical blanks": "Gobelets, mugs, objets cylindriques",
  "Uses manufacturer app as primary control": "Se pilote d’abord avec l’appli du fabricant",
};

export const accessoriesDe: AccessoriesCopy = {
  title: "Zubehör & Erweiterungen",
  subtitle: "Typischer Lieferumfang und Erweiterungen für dieses Profil: Prüfen Sie Ihre genaue Ausführung.",
  tabsAriaLabel: "Zubehörkategorien",
  footnote: "Redaktionelle Hinweise, keine aktuelle Teileliste. Siehe auch:",
  ventilationGuide: "Belüftung einrichten",
  safetyGuide: "Sicherheitsgrundlagen",
  availability: {
    included: "Enthalten",
    optional: "Optional",
    recommended: "Empfohlen",
    not_applicable: "—",
  },
  categories: {
    safety: "Sicherheit",
    exhaust: "Abluft & Rauch",
    workflow: "Schneiden & Markieren",
    expansion: "Erweiterungen",
    software: "Software",
  },
  items: {
    enclosure: item(
      "Gehäuse / Schutzkabine",
      "Hält Rauch zurück und senkt das Risiko, versehentlich dem Laserstrahl ausgesetzt zu sein.",
    ),
    "safety-glasses": item(
      "Laserschutzbrille",
      "Muss zur Wellenlänge des Lasers und zur optischen Dichte (OD) passen.",
    ),
    "fire-extinguisher": item(
      "Feuerlöscher",
      "Immer in Reichweite halten, wenn Sie brennbare Materialien schneiden.",
    ),
    "exhaust-vent": item(
      "Abluft nach außen / Abluftschlauch",
      "Rohrventilator + Schlauch zum Fenster oder zur Wanddurchführung: siehe Ratgeber zur Belüftung.",
    ),
    "smoke-filter": item(
      "Rauchfilter / Filterkartuschen",
      "HEPA- und Aktivkohlestufen für geschlossene Laser oder den Einsatz in der Wohnung.",
    ),
    "fume-extractor": item(
      "Separate Rauchabsaugung",
      "Eigenständiges Gerät, wenn die Abluft nach außen schwierig ist.",
    ),
    "air-assist": item(
      "Air Assist",
      "Druckluft an der Düse: sauberere Schnitte, weniger Verkohlung.",
    ),
    "honeycomb-bed": item(
      "Wabentisch",
      "Verringert Brandspuren durch Rückreflexion beim Schneiden von Plattenmaterial.",
    ),
    camera: item(
      "Ausrichtungskamera",
      "Visuelle Platzierung und Ausrichtung von Serien in der Software.",
    ),
    "rotary-roller": item(
      "Rollen-Drehachse",
      "Becher, Tassen und zylindrische Rohlinge.",
    ),
    "rotary-chuck": item(
      "Spannfutter-Drehachse",
      "Ringe und kleine Zylinder: Prüfen Sie, ob die Halterung passt.",
    ),
    "extension-rail": item(
      "Verlängerungsschienen / Durchreiche",
      "Längere Werkstücke auf Maschinen mit offenem Rahmen.",
    ),
    "marking-spray": item(
      "Markierspray für Metall",
      "Für Diodenlaser, die Edelstahl ohne Faserlaser markieren sollen.",
    ),
    lightburn: item(
      "LightBurn-Lizenz",
      "Fortgeschrittene Steuerungssoftware: Prüfen Sie, ob Ihr Controller kompatibel ist.",
    ),
  },
};

/** German for accessory notes (JSON profiles and machine-accessories.ts), keyed by the English text. */
export const accessoryNotesDe: Record<string, string> = {
  "Often bundled; verify listing": "Oft im Bundle enthalten; prüfen Sie das Angebot",
  "Class 1 enclosure with lid interlock": "Gehäuse nach Laserklasse 1 mit Deckelverriegelung",
  "AI camera version only: cannot be added after purchase": "Nur bei der Version mit KI-Kamera: lässt sich nach dem Kauf nicht nachrüsten",
  "Sold in Creality's Home Clean Kit bundles": "Erhältlich in den Home-Clean-Kit-Bundles von Creality",
  "16 MP full-bed camera, ±1 mm positioning (OMTech figure)": "16-MP-Kamera über die gesamte Arbeitsfläche, Positionierung auf ±1 mm (Angabe von OMTech)",
  "Built-in pump, 14–17 L/min": "Integrierte Pumpe, 14–17 L/min",
  "Integrated exhaust fan and pipe: duct it outside": "Integrierter Abluftventilator mit Rohr: nach außen führen",
  "Standard rotary in the package": "Standard-Drehachse im Paket enthalten",
  "LightBurn key in the OMTech package": "LightBurn-Lizenzschlüssel im OMTech-Paket",
  "16 MP full-bed camera": "16-MP-Kamera über die gesamte Arbeitsfläche",
  "16 MP camera": "16-MP-Kamera",
  "$130 more in the rotary package": "130 $ mehr im Paket mit Drehachse",
  "LightBurn in both OMTech packages": "LightBurn in beiden OMTech-Paketen enthalten",
  "In the $1,659.99 package with LightBurn": "Im Paket für 1.659,99 $ mit LightBurn",
  "$200 more in the LightBurn package": "200 $ mehr im Paket mit LightBurn",
  "450 nm diode: verify OD with seller": "Diode mit 450 nm: Prüfen Sie die OD beim Verkäufer",
  "Class 1 enclosure with Hall-sensor lid stop": "Gehäuse nach Laserklasse 1 mit Deckelabschaltung per Hall-Sensor",
  "Air pump in the box": "Luftpumpe im Lieferumfang",
  "Pre-installed": "Vorinstalliert",
  "Sculpfun SP1 purifier": "Luftreiniger Sculpfun SP1",
  "Compressor + air assist strongly recommended for acrylic": "Kompressor + Air Assist für Acryl dringend empfohlen",
  "Filter cartridge packs: confirm bundle (Basic vs Pro)": "Filterkartuschen: Prüfen Sie das Bundle (Basic oder Pro)",
  "RA2-class roller sold by xTool for S1": "Rollen-Drehachse der RA2-Klasse, von xTool für den S1 angeboten",
  "Apartment setups: enclosure + cartridge packs": "In der Wohnung: Gehäuse + Filterkartuschen",
  "CO₂ wavelength: match OD rating for 10.6 µm if required by manual": "CO₂-Wellenlänge: OD passend für 10,6 µm wählen, falls im Handbuch gefordert",
  "Cabinet reduces beam exposure vs open-frame": "Das Gehäuse verringert die Strahlenexposition gegenüber einem offenen Rahmen",
  "Compressor + nozzle: cleaner acrylic edges": "Kompressor + Düse: sauberere Acrylkanten",
  "Dedicated extractor if you cannot vent outside": "Separate Absaugung, wenn Sie nicht nach außen entlüften können",
  "Filter handles light work; vent outside for heavy cutting": "Der Filter reicht für leichte Arbeiten; bei intensivem Schneiden nach außen entlüften",
  "Helps engraving clarity; strongly recommended if you cut": "Sorgt für klarere Gravuren; dringend empfohlen, wenn Sie schneiden",
  "IR module option for some metals: check bundle": "Optionales IR-Modul für einige Metalle: Prüfen Sie das Bundle",
  "Inline fan + outdoor vent still preferred for production": "Für die Produktion bleiben Rohrventilator + Abluft nach außen die bessere Wahl",
  "Often sold as alignment / batch accessory": "Oft als Zubehör für Ausrichtung / Serienfertigung verkauft",
  "Rings and small cylinders: check thread mount": "Ringe und kleine Zylinder: Prüfen Sie die Gewindeaufnahme",
  "Route hose outdoors for cutting, especially acrylic": "Beim Schneiden den Schlauch nach außen führen, besonders bei Acryl",
  "Still useful when servicing or with lid open": "Weiterhin sinnvoll bei Wartung oder geöffnetem Deckel",
  "~450 nm diode: OD rated for your wavelength": "Diode mit ~450 nm: OD passend zu Ihrer Wellenlänge",
  "~$60–120 license: worth it for most open-frame and CO₂ workflows": "Lizenz für ~60–120 $: lohnt sich bei den meisten Lasern mit offenem Rahmen und bei CO₂-Lasern",
  "Third-party enclosure improves smoke control and safety": "Ein Gehäuse von Drittanbietern verbessert Rauchkontrolle und Sicherheit",
  "Tumblers, mugs, cylindrical blanks": "Becher, Tassen, zylindrische Rohlinge",
  "Uses manufacturer app as primary control": "Wird hauptsächlich über die App des Herstellers gesteuert",
};
