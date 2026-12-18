import type { FaqItem } from "@/components/seo/SeoFaqSection";
import type { Localized } from "@/i18n/localized";

/**
 * Hand-written take for duels that people actually search for (Search Console),
 * shown under the generated intro. Facts must match the machine profiles.
 */
export interface DuelNote {
  /** One or two short paragraphs: what really separates the two machines. */
  take: Localized<string[]>;
  /** Questions searchers type for this pair, placed before the generated ones. */
  faq?: Localized<FaqItem[]>;
  /** Another duel people confuse with this one (duel param). */
  seeAlso?: string;
}

export const DUEL_NOTES: Record<string, DuelNote> = {
  "xtool-m2-vs-xtool-s1-20w": {
    take: {
      en: [
        "Both are enclosed xTool diode lasers, but they answer different needs. The M2 (May 2026) adds inkjet color printing to the laser in a compact cabinet with a 426 × 320 mm bed: 10W from $499, 20W from $899, 40W from $1,299 on xTool's store. The S1 20W has no printer, but a larger 498 × 330 mm bed and a cabinet built for longer cutting sessions. It sold from $1,299, but xTool no longer lists it new on its US store (December 2026): it is now a used or refurbished buy.",
        "Pick the M2 if you sell printed, personalised items (cards, tags, coasters with color). Pick a used S1 if you mostly engrave large panels or cut basswood up to about 8 mm; new, the M2 40W ($1,299) cuts thicker wood (xTool rates it for 15 mm basswood plywood) on a slightly smaller bed.",
      ],
      fr: [
        "Ce sont deux lasers à diode fermés de xTool, mais ils ne répondent pas au même besoin. La M2 (mai 2026) ajoute l'impression couleur à jet d'encre au laser, dans un caisson compact avec un plateau de 426 × 320 mm : 10 W dès 499 $, 20 W dès 899 $, 40 W dès 1 299 $ sur la boutique xTool. La S1 20 W n'imprime pas, mais elle a un plateau plus grand (498 × 330 mm) et un caisson fait pour de longues découpes. Elle se vendait dès 1 299 $, mais xTool ne la propose plus neuve sur sa boutique US (décembre 2026) : elle s'achète désormais d'occasion ou reconditionnée.",
        "Prenez la M2 si vous vendez des objets personnalisés imprimés (cartes, étiquettes, dessous de verre en couleur). Prenez une S1 d'occasion si vous gravez surtout de grands panneaux ou découpez du tilleul jusqu'à 8 mm environ ; en neuf, la M2 40 W (1 299 $) découpe plus épais (xTool l'annonce à 15 mm de contreplaqué de tilleul) sur un plateau un peu plus petit.",
      ],
      de: [
        "Beide sind Diodenlaser von xTool mit Gehäuse, decken aber unterschiedliche Bedürfnisse ab. Der M2 (Mai 2026) ergänzt den Laser um einen Farbdruck per Tintenstrahl, in einem kompakten Gehäuse mit 426 × 320 mm Arbeitsfläche: 10 W ab 499 $, 20 W ab 899 $, 40 W ab 1.299 $ im xTool-Shop. Der S1 20W hat keinen Drucker, dafür eine größere Arbeitsfläche von 498 × 330 mm und ein Gehäuse, das für längere Schneidarbeiten gebaut ist. Er war ab 1.299 $ erhältlich, doch xTool führt ihn in seinem US-Shop nicht mehr als Neugerät (Dezember 2026): Er ist jetzt nur noch gebraucht oder generalüberholt zu haben.",
        "Nehmen Sie den M2, wenn Sie bedruckte, personalisierte Artikel verkaufen (Karten, Anhänger, farbige Untersetzer). Nehmen Sie einen gebrauchten S1, wenn Sie vor allem große Platten gravieren oder Lindenholz bis etwa 8 mm schneiden; als Neugerät schneidet der M2 40W (1.299 $) dickeres Holz (xTool gibt 15 mm Sperrholz aus Lindenholz an), auf einer etwas kleineren Arbeitsfläche.",
      ],
    },
    faq: {
      en: [
        {
          question: "Does the xTool S1 print in color like the M2?",
          answer:
            "No. The S1 is a laser only. Color printing comes from the M2's built-in inkjet module, which is the main reason to choose the M2 over a larger diode laser.",
        },
        {
          question: "xTool M2 10W vs 20W: which one?",
          answer:
            "The 10W ($499) is enough for engraving and cutting 3 mm basswood in a few passes. The 20W ($899) cuts the same wood faster and handles thicker stock. If cutting matters more than printing, look at the M2 40W ($1,299, rated for 15 mm basswood plywood) or a used S1 20W, which keeps a larger bed.",
        },
      ],
      fr: [
        {
          question: "La xTool S1 imprime-t-elle en couleur comme la M2 ?",
          answer:
            "Non. La S1 est uniquement un laser. L'impression couleur vient du module jet d'encre intégré à la M2, et c'est la principale raison de la préférer à une diode plus grande.",
        },
        {
          question: "xTool M2 10 W ou 20 W : laquelle choisir ?",
          answer:
            "La 10 W (499 $) suffit pour graver et découper du tilleul de 3 mm en quelques passes. La 20 W (899 $) découpe le même bois plus vite et passe des épaisseurs plus fortes. Si la découpe compte plus que l'impression, regardez la M2 40 W (1 299 $, annoncée à 15 mm de contreplaqué de tilleul) ou une S1 20 W d'occasion, qui garde un plus grand plateau.",
        },
      ],
      de: [
        {
          question: "Druckt der xTool S1 in Farbe wie der M2?",
          answer:
            "Nein. Der S1 ist ein reiner Laser. Der Farbdruck stammt vom integrierten Tintenstrahlmodul des M2, und das ist der Hauptgrund, den M2 einem größeren Diodenlaser vorzuziehen.",
        },
        {
          question: "xTool M2 10W vs. 20W: Welcher ist der richtige?",
          answer:
            "Die 10-W-Variante (499 $) reicht zum Gravieren und zum Schneiden von 3 mm Lindenholz in wenigen Durchgängen. Die 20-W-Variante (899 $) schneidet dasselbe Holz schneller und schafft dickeres Material. Wenn Ihnen das Schneiden wichtiger ist als das Drucken, sehen Sie sich den M2 40W an (1.299 $, ausgelegt für 15 mm Sperrholz aus Lindenholz) oder einen gebrauchten S1 20W, der die größere Arbeitsfläche bietet.",
        },
      ],
    },
  },
  "xtool-f2-vs-xtool-f1-ultra": {
    take: {
      en: [
        "Both are compact xTool galvo lasers, but they mark metal with different sources. The F1 Ultra pairs a 20W fiber with a 20W diode over a 100 × 100 mm field, from $2,999: the fiber engraves bare stainless steel, aluminum and brass deeply. The F2 pairs a 15W diode with a 5W infrared (1064 nm) over a 220 × 220 mm field with a 50 MP camera, from $1,299: the infrared marks metal, but more lightly than a 20W fiber.",
        "Pick the F1 Ultra for jewelry, knives and deep metal work. Pick the F2 for mixed wood, leather and light metal marking at less than half the price, with a field twice as wide.",
      ],
      fr: [
        "Ce sont deux lasers galvo compacts de xTool, mais ils marquent le métal avec des sources différentes. La F1 Ultra associe une fibre de 20 W à une diode de 20 W sur un champ de 100 × 100 mm, dès 2 999 $ : la fibre grave en profondeur l'inox, l'aluminium et le laiton nus. La F2 associe une diode de 15 W à un infrarouge de 5 W (1 064 nm) sur un champ de 220 × 220 mm, avec une caméra de 50 Mpx, dès 1 299 $ : l'infrarouge marque le métal, mais plus légèrement qu'une fibre de 20 W.",
        "Prenez la F1 Ultra pour les bijoux, les couteaux et le métal en profondeur. Prenez la F2 pour le bois, le cuir et le marquage léger du métal, à moins de la moitié du prix et avec un champ deux fois plus large.",
      ],
      de: [
        "Beide sind kompakte Galvo-Laser von xTool, markieren Metall aber mit unterschiedlichen Quellen. Der F1 Ultra kombiniert einen 20-W-Faserlaser mit einem 20-W-Diodenlaser auf einem Arbeitsfeld von 100 × 100 mm, ab 2.999 $: Der Faserlaser graviert blanken Edelstahl, Aluminium und Messing tief. Der F2 kombiniert einen 15-W-Diodenlaser mit einem 5-W-Infrarotlaser (1064 nm) auf einem Arbeitsfeld von 220 × 220 mm, mit einer 50-MP-Kamera, ab 1.299 $: Der Infrarotlaser markiert Metall, aber schwächer als ein 20-W-Faserlaser.",
        "Nehmen Sie den F1 Ultra für Schmuck, Messer und tiefe Metallgravuren. Nehmen Sie den F2 für eine Mischung aus Holz, Leder und leichter Metallmarkierung, zu weniger als dem halben Preis und mit einem doppelt so breiten Arbeitsfeld.",
      ],
    },
    faq: {
      en: [
        {
          question: "Is the xTool F2 Ultra the same machine as the F2?",
          answer:
            "No. The F2 Ultra (from $4,299) has a 60W MOPA fiber and a 40W diode; the F2 (from $1,299) has a 15W diode and a 5W infrared. If you are weighing the F1 Ultra against the F2 Ultra, see that duel instead.",
        },
      ],
      fr: [
        {
          question: "La xTool F2 Ultra est-elle la même machine que la F2 ?",
          answer:
            "Non. La F2 Ultra (dès 4 299 $) a une fibre MOPA de 60 W et une diode de 40 W ; la F2 (dès 1 299 $) a une diode de 15 W et un infrarouge de 5 W. Si vous hésitez entre la F1 Ultra et la F2 Ultra, voyez plutôt ce duel-là.",
        },
      ],
      de: [
        {
          question: "Ist der xTool F2 Ultra dieselbe Maschine wie der F2?",
          answer:
            "Nein. Der F2 Ultra (ab 4.299 $) hat einen 60-W-MOPA-Faserlaser und einen 40-W-Diodenlaser; der F2 (ab 1.299 $) hat einen 15-W-Diodenlaser und einen 5-W-Infrarotlaser. Wenn Sie zwischen dem F1 Ultra und dem F2 Ultra schwanken, sehen Sie sich stattdessen diesen Vergleich an.",
        },
      ],
    },
    seeAlso: "xtool-f2-ultra-vs-xtool-f1-ultra",
  },
  "xtool-f2-ultra-vs-xtool-f1-ultra": {
    take: {
      en: [
        "The F2 Ultra is the step up from the F1 Ultra in every number: a 60W MOPA fiber and a 40W diode over a 220 × 220 mm field, against a 20W fiber and a 20W diode over 100 × 100 mm. MOPA lets you tune the pulse, which gives more control over color marking on stainless steel and deeper engraving, and the wider field takes larger plates without the conveyor.",
        "The F1 Ultra starts at $2,999. The F2 Ultra starts at $4,299 with the MOPA source only, or $5,299 with the 40W diode as well. For gifts and jewelry, the F1 Ultra already does the job; the F2 Ultra pays off for a small business that marks metal every day.",
      ],
      fr: [
        "La F2 Ultra dépasse la F1 Ultra sur tous les chiffres : une fibre MOPA de 60 W et une diode de 40 W sur un champ de 220 × 220 mm, contre une fibre de 20 W et une diode de 20 W sur 100 × 100 mm. La MOPA permet de régler l'impulsion, ce qui donne plus de contrôle sur le marquage couleur de l'inox et la gravure profonde, et le champ plus large accepte de plus grandes plaques sans convoyeur.",
        "La F1 Ultra démarre à 2 999 $. La F2 Ultra démarre à 4 299 $ avec la seule source MOPA, ou 5 299 $ avec la diode de 40 W en plus. Pour des cadeaux et des bijoux, la F1 Ultra suffit ; la F2 Ultra se rentabilise dans une petite entreprise qui marque du métal tous les jours.",
      ],
      de: [
        "Der F2 Ultra übertrifft den F1 Ultra in jeder Kennzahl: ein 60-W-MOPA-Faserlaser und ein 40-W-Diodenlaser auf einem Arbeitsfeld von 220 × 220 mm, gegenüber einem 20-W-Faserlaser und einem 20-W-Diodenlaser auf 100 × 100 mm. Mit MOPA lässt sich der Puls einstellen, was mehr Kontrolle über Farbmarkierungen auf Edelstahl und tiefere Gravuren gibt, und das breitere Arbeitsfeld nimmt größere Platten ohne das Förderband auf.",
        "Der F1 Ultra kostet ab 2.999 $. Der F2 Ultra kostet ab 4.299 $ nur mit der MOPA-Quelle oder ab 5.299 $ zusätzlich mit dem 40-W-Diodenlaser. Für Geschenke und Schmuck reicht bereits der F1 Ultra; der F2 Ultra rechnet sich für ein kleines Unternehmen, das jeden Tag Metall markiert.",
      ],
    },
    faq: {
      en: [
        {
          question: "xTool F2 Ultra single or dual laser?",
          answer:
            "The MOPA-only version ($4,299) marks metal and plastics. The dual version ($5,299) adds the 40W diode for wood, leather and other organic materials. Take the dual only if those materials are part of your regular work.",
        },
      ],
      fr: [
        {
          question: "xTool F2 Ultra : simple ou double laser ?",
          answer:
            "La version MOPA seule (4 299 $) marque le métal et les plastiques. La version double (5 299 $) ajoute la diode de 40 W pour le bois, le cuir et les autres matières organiques. Ne prenez la double que si ces matières font partie de votre travail courant.",
        },
      ],
      de: [
        {
          question: "xTool F2 Ultra: Einzel- oder Doppellaser?",
          answer:
            "Die reine MOPA-Version (4.299 $) markiert Metall und Kunststoffe. Die Dual-Version (5.299 $) ergänzt den 40-W-Diodenlaser für Holz, Leder und andere organische Materialien. Nehmen Sie die Dual-Version nur, wenn diese Materialien zu Ihrer regelmäßigen Arbeit gehören.",
        },
      ],
    },
    seeAlso: "xtool-f2-vs-xtool-f1-ultra",
  },
  "sculpfun-g20-vs-commarker-b4-20w": {
    take: {
      en: [
        "Same class on paper: two open 20W fiber galvos (1064 nm) for marking and engraving stainless steel, aluminum, brass and gold. The Sculpfun G20 (August 2026, $1,499) has the larger 150 × 150 mm field, a motorized Z column, dual red-dot focusing and Wi-Fi. The ComMarker B4 20W (from $1,399) has a 110 × 110 mm field, but years of user settings and reviews behind it.",
        "Pick the G20 for larger plates and less manual focusing. Pick the B4 if you want a machine whose results are already well documented by its users. On either one, wear goggles rated for 1064 nm: fiber light is invisible and reflects off metal.",
      ],
      fr: [
        "Même catégorie sur le papier : deux galvos fibre ouvertes de 20 W (1 064 nm) pour marquer et graver l'inox, l'aluminium, le laiton et l'or. La Sculpfun G20 (août 2026, 1 499 $) a le champ le plus grand (150 × 150 mm), une colonne Z motorisée, une double visée laser rouge et le Wi-Fi. La ComMarker B4 20 W (dès 1 399 $) a un champ de 110 × 110 mm, mais des années de réglages et d'avis d'utilisateurs derrière elle.",
        "Prenez la G20 pour de plus grandes plaques et moins de mise au point à la main. Prenez la B4 si vous voulez une machine dont les résultats sont déjà bien documentés par ses utilisateurs. Sur l'une comme sur l'autre, portez des lunettes prévues pour le 1 064 nm : la lumière de la fibre est invisible et se reflète sur le métal.",
      ],
      de: [
        "Auf dem Papier dieselbe Klasse: zwei offene 20-W-Faser-Galvos (1064 nm) zum Markieren und Gravieren von Edelstahl, Aluminium, Messing und Gold. Der Sculpfun G20 (August 2026, 1.499 $) hat das größere Arbeitsfeld von 150 × 150 mm, eine motorisierte Z-Säule, eine Fokussierung mit zwei roten Zielpunkten und WLAN. Der ComMarker B4 20W (ab 1.399 $) hat ein Arbeitsfeld von 110 × 110 mm, dafür aber Jahre an Einstellungen und Erfahrungsberichten seiner Nutzer im Rücken.",
        "Nehmen Sie den G20 für größere Platten und weniger manuelles Fokussieren. Nehmen Sie den B4, wenn Sie eine Maschine wollen, deren Ergebnisse von ihren Nutzern bereits gut dokumentiert sind. Tragen Sie bei beiden eine Laserschutzbrille für 1064 nm: Das Licht des Faserlasers ist unsichtbar und wird von Metall reflektiert.",
      ],
    },
    faq: {
      en: [
        {
          question: "Can the G20 or the B4 cut metal?",
          answer:
            "No. Both mark and engrave metal; Sculpfun claims engraving up to 1.5 mm deep with the G20. Cutting sheet metal takes a much more powerful fiber cutter.",
        },
      ],
      fr: [
        {
          question: "La G20 ou la B4 peuvent-elles découper du métal ?",
          answer:
            "Non. Les deux marquent et gravent le métal ; Sculpfun annonce une gravure jusqu'à 1,5 mm de profondeur avec la G20. Découper de la tôle demande une découpeuse fibre bien plus puissante.",
        },
      ],
      de: [
        {
          question: "Können der G20 oder der B4 Metall schneiden?",
          answer:
            "Nein. Beide markieren und gravieren Metall; Sculpfun gibt für den G20 Gravuren bis 1,5 mm Tiefe an. Zum Schneiden von Blech braucht es einen deutlich stärkeren Faserlaser-Schneider.",
        },
      ],
    },
  },
  "xtool-f2-ultra-uv-vs-creality-falcon-t1-5w-uv": {
    take: {
      en: [
        "Two 5W UV galvo lasers for cold marking: glass, crystal, plastics and ceramics that burn or melt under other lasers. The xTool F2 Ultra UV ($4,299) is a dedicated enclosed machine with a 200 × 200 mm field, two 48 MP cameras and a second lens for 3D images inside crystal blocks up to 70 × 70 mm. The Creality Falcon T1 UV ($3,999, or $2,599 as a module for an existing T1) has a 220 × 220 mm field and also ships with an internal-engraving lens.",
        "Pick the F2 Ultra UV if crystal and glass are your main product and you want the most documented workflow. Pick the T1 UV if you already own a Falcon T1, or if UV is one job among others in your shop.",
      ],
      fr: [
        "Deux lasers galvo UV de 5 W pour le marquage à froid : verre, cristal, plastiques et céramiques qui brûlent ou fondent sous les autres lasers. La xTool F2 Ultra UV (4 299 $) est une machine fermée dédiée, avec un champ de 200 × 200 mm, deux caméras de 48 Mpx et une seconde lentille pour graver des images en 3D dans des blocs de cristal jusqu'à 70 × 70 mm. La Creality Falcon T1 UV (3 999 $, ou 2 599 $ en module pour une T1 déjà achetée) a un champ de 220 × 220 mm et est elle aussi livrée avec une lentille de gravure interne.",
        "Prenez la F2 Ultra UV si le cristal et le verre sont votre produit principal et que vous voulez la méthode la mieux documentée. Prenez la T1 UV si vous avez déjà une Falcon T1, ou si l'UV n'est qu'un travail parmi d'autres dans votre atelier.",
      ],
      de: [
        "Zwei 5-W-UV-Galvo-Laser für die Kaltmarkierung: Glas, Kristall, Kunststoffe und Keramik, die unter anderen Lasern verbrennen oder schmelzen. Der xTool F2 Ultra UV (4.299 $) ist eine spezialisierte Maschine mit Gehäuse, mit einem Arbeitsfeld von 200 × 200 mm, zwei 48-MP-Kameras und einer zweiten Linse für 3D-Bilder im Inneren von Kristallblöcken bis 70 × 70 mm. Der Creality Falcon T1 UV (3.999 $ oder 2.599 $ als Modul für einen vorhandenen T1) hat ein Arbeitsfeld von 220 × 220 mm und wird ebenfalls mit einer Linse für Innengravur geliefert.",
        "Nehmen Sie den F2 Ultra UV, wenn Kristall und Glas Ihr Hauptprodukt sind und Sie den am besten dokumentierten Workflow wollen. Nehmen Sie den T1 UV, wenn Sie bereits einen Falcon T1 besitzen oder UV in Ihrer Werkstatt nur eine Aufgabe unter vielen ist.",
      ],
    },
  },
};

export function getDuelNote(param: string): DuelNote | undefined {
  return DUEL_NOTES[param];
}
