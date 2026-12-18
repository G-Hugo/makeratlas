import type { Localized } from "@/i18n/localized";
import type { FaqItem } from "@/components/seo/SeoFaqSection";

/**
 * Sale tracker for the Black Friday / Cyber Monday window.
 *
 * `usualPrice` is the official-store price we recorded in October 2026, before
 * the sale season. The saving shown on the page is measured against it, never
 * against the store's own crossed-out "was" price, which is often inflated.
 */
export const DEALS_CHECKED_ON = "2026-12-09";

export interface Deal {
  slug: string;
  /** Official-store price on DEALS_CHECKED_ON, USD. */
  price: number;
  /** Official-store price we recorded in October 2026, USD. */
  usualPrice: number;
  /** The crossed-out price the store displays next to the sale price. */
  storeWasPrice?: number;
  storeUrl: string;
  store: string;
  configuration: Localized<string>;
}

export const DEALS: Deal[] = [
  {
    slug: "algolaser-diy-kit-mk3-8w",
    price: 189,
    usualPrice: 259,
    storeWasPrice: 299,
    store: "AlgoLaser",
    storeUrl: "https://algolaser.com/products/algolaser-diy-kit-mk3-diode-laser-engraver",
    configuration: { en: "8W, machine only", fr: "8 W, machine seule", de: "8 W, nur Maschine" },
  },
  {
    slug: "creality-falcon-a1-pro-20w",
    price: 835,
    usualPrice: 1099,
    storeWasPrice: 1099,
    store: "Creality Falcon",
    storeUrl: "https://www.crealityfalcon.com/products/falcon-a1-pro-20w-dual-laser-engraver",
    configuration: { en: "20W, machine only", fr: "20 W, machine seule", de: "20 W, nur Maschine" },
  },
  {
    slug: "creality-falcon-a1-10w",
    price: 439,
    usualPrice: 549,
    storeWasPrice: 599,
    store: "Creality Falcon",
    storeUrl: "https://www.crealityfalcon.com/products/falcon-a1-10w-enclosed-laser-engraver-and-cutter",
    configuration: { en: "10W, machine only", fr: "10 W, machine seule", de: "10 W, nur Maschine" },
  },
  {
    slug: "creality-falcon-t1",
    price: 1999,
    usualPrice: 2499,
    storeWasPrice: 2499,
    store: "Creality Falcon",
    storeUrl: "https://www.crealityfalcon.com/products/creality-falcon-t1-5-in-1-laser-engraver",
    configuration: { en: "20W diode, complete machine", fr: "Diode 20 W, machine complète", de: "20-W-Diode, komplette Maschine" },
  },
  {
    slug: "longer-nano-duo-ai",
    price: 1219.99,
    usualPrice: 1519.99,
    store: "Longer",
    storeUrl: "https://www.longer.net/products/longer-nano-duo-ai-laser-engraver",
    configuration: { en: "Basic set", fr: "Version de base", de: "Basis-Set" },
  },
  {
    slug: "creality-falcon-a1c-10w",
    price: 332,
    usualPrice: 369,
    storeWasPrice: 369,
    store: "Creality Falcon",
    storeUrl: "https://www.crealityfalcon.com/products/creality-falcon-a1c-laser-engraver",
    configuration: { en: "10W, machine only, without AI camera", fr: "10 W, machine seule, sans caméra IA", de: "10 W, nur Maschine, ohne KI-Kamera" },
  },
  {
    slug: "acmer-s2-pro-48w",
    price: 699,
    usualPrice: 799,
    storeWasPrice: 1099,
    store: "Acmer",
    storeUrl: "https://www.acmerlaser.com/products/acmer-s2-pro-laser-engraver",
    configuration: { en: "48W Basic Pack", fr: "Pack Basic 48 W", de: "Basic Pack mit 48 W" },
  },
  {
    slug: "longer-ray5-40w",
    price: 599,
    usualPrice: 680,
    store: "Longer",
    storeUrl: "https://www.longer.net/products/longer-ray5-40w-laser-engraver",
    configuration: { en: "Basic set", fr: "Version de base", de: "Basis-Set" },
  },
  {
    slug: "creality-falcon-a1c-5w",
    price: 242,
    usualPrice: 269,
    storeWasPrice: 269,
    store: "Creality Falcon",
    storeUrl: "https://www.crealityfalcon.com/products/creality-falcon-a1c-laser-engraver",
    configuration: { en: "5W, machine only, without AI camera", fr: "5 W, machine seule, sans caméra IA", de: "5 W, nur Maschine, ohne KI-Kamera" },
  },
  {
    slug: "longer-nano-6w",
    price: 359.99,
    usualPrice: 400,
    store: "Longer",
    storeUrl: "https://www.longer.net/products/longer-nano-6w-12w-laser-engraving-machine",
    configuration: { en: "Nano 6W, Basic set", fr: "Nano 6 W, version de base", de: "Nano 6 W, Basis-Set" },
  },
  {
    slug: "monport-gt-50w-fiber",
    price: 3199,
    usualPrice: 3530,
    storeWasPrice: 4999.99,
    store: "Monport",
    storeUrl: "https://monportlaser.com/products/gt-50w-autofocus-fiber-laser-engraver",
    configuration: { en: "GT 50W with autofocus, machine only", fr: "GT 50 W autofocus, machine seule", de: "GT 50 W mit Autofokus, nur Maschine" },
  },
];

/** Crossed-out prices that have nothing to do with what the machine actually sold for. */
export interface InflatedWasPrice {
  slug: string;
  storeWasPrice: number;
  octoberPrice: number;
  price: number;
}

export const INFLATED_WAS_PRICES: InflatedWasPrice[] = [
  { slug: "monport-ga-100w-fiber", storeWasPrice: 12199.99, octoberPrice: 5000, price: 4979 },
  { slug: "acmer-p3-48w", storeWasPrice: 2299, octoberPrice: 1149, price: 1099 },
  { slug: "acmer-p2-33w", storeWasPrice: 1599, octoberPrice: 609, price: 589 },
  { slug: "two-trees-ts2-20w", storeWasPrice: 1134, octoberPrice: 499, price: 499 },
];

export interface DealsCopy {
  metaTitle: string;
  metaDescription: string;
  breadcrumb: string;
  title: string;
  intro: string;
  checkedOn: string;
  dropsTitle: string;
  dropsIntro: string;
  dealPrice: string;
  usualPrice: string;
  storeWas: string;
  saving: string;
  viewProfile: string;
  viewStore: string;
  affiliateLink: string;
  inflatedTitle: string;
  inflatedIntro: string;
  inflatedRow: string;
  datesTitle: string;
  dates: { label: string; date: string }[];
  datesNote: string;
  tipsTitle: string;
  tips: string[];
  faqTitle: string;
  faq: FaqItem[];
}

export const DEALS_COPY: Localized<DealsCopy> = {
  en: {
    metaTitle: "Laser Engraver Deals December 2026: Real Price Drops",
    metaDescription:
      "Laser engraver deals still running in December 2026, checked against the price each machine sold for in October: Creality Falcon, Longer, Acmer, AlgoLaser, Monport. No inflated list prices.",
    breadcrumb: "Deals",
    title: "Laser engraver deals: December 2026",
    intro:
      "Every price below comes from the brand's official store. We compare it with the price we recorded for the same machine in October, before the sale season, so the saving you see is real money and not a discount off an inflated list price.",
    checkedOn: "Prices checked on {date}. We update this page while the end-of-year sales last.",
    dropsTitle: "Real price drops so far",
    dropsIntro:
      "Machines that cost less today than in October, sorted by the size of the drop. Most Black Friday prices are still running in December; xTool's F1 Ultra is back at its October price.",
    dealPrice: "Now",
    usualPrice: "October price",
    storeWas: "Store's crossed-out price",
    saving: "Real saving",
    viewProfile: "Our review",
    viewStore: "Official store",
    affiliateLink: "Affiliate link",
    inflatedTitle: "Crossed-out prices to ignore",
    inflatedIntro:
      "Many stores show a huge “was” price next to the sale price. On these machines it is not a price anyone paid recently:",
    inflatedRow: ": shown “was {was}”, but it already sold for {october} in October. Today: {now}.",
    datesTitle: "Key dates",
    dates: [
      { label: "Black Friday (over)", date: "Friday, November 27, 2026" },
      { label: "Cyber Monday (over)", date: "Monday, November 30, 2026" },
    ],
    datesNote:
      "Black Friday and Cyber Monday are over, but on December 9 most laser brands still showed their sale prices. Prices usually move again when the holiday sales end.",
    tipsTitle: "How to get a good deal",
    tips: [
      "Compare the machine-only price. Bundles add a rotary, a riser or an air filter at a “bundle price” that is not always cheaper than buying them later.",
      "Ignore the crossed-out price and check the price history instead: the October price on this page is a good reference.",
      "Pick the machine first, then wait for its price. A discount on a machine that does not fit your materials is not a saving.",
      "In Europe, check that the store ships from an EU warehouse: otherwise import VAT and customs fees can cancel the discount.",
      "Discontinued and refurbished machines are often cheaper still, and our reviews stay online for them.",
    ],
    faqTitle: "Laser engraver deals: questions",
    faq: [
      {
        question: "Are laser engravers still on sale after Black Friday?",
        answer:
          "Yes, for most of them. On December 9, 2026, 11 of the 12 real drops we tracked during Black Friday were still running on the official stores, at the same price or close to it. The xTool F1 Ultra is back at its October price ($2,999).",
      },
      {
        question: "Are the crossed-out prices on laser stores real?",
        answer:
          "Often not. Several stores display a list price that the machine has not sold for in months. We measure each saving against the official-store price we recorded in October 2026 instead.",
      },
      {
        question: "Is Black Friday the best time to buy a laser engraver?",
        answer:
          "It is one of the best, together with brand anniversary sales and new-model launches, when the previous generation drops in price. If the machine you want is not discounted, waiting a few weeks rarely saves more than 10 to 15 percent.",
      },
      {
        question: "Should I buy a bundle or the machine alone?",
        answer:
          "Start from the machine-only price. A bundle is worth it only if you need every accessory in it: a rotary for tumblers, an air filter if you work indoors, a riser for thick objects.",
      },
    ],
  },
  fr: {
    metaTitle: "Promos graveur laser décembre 2026 : les vraies baisses de prix",
    metaDescription:
      "Les promos sur les graveurs laser qui durent en décembre 2026, comparées au prix d’octobre de chaque machine : Creality Falcon, Longer, Acmer, AlgoLaser, Monport. Sans faux prix barrés.",
    breadcrumb: "Promos",
    title: "Promos graveur laser : décembre 2026",
    intro:
      "Tous les prix ci-dessous viennent de la boutique officielle de la marque. On les compare au prix relevé pour la même machine en octobre, avant la saison des promos : l’économie affichée est donc réelle, et non une remise sur un prix barré gonflé.",
    checkedOn: "Prix relevés le {date}. Cette page est mise à jour tant que durent les promos de fin d’année.",
    dropsTitle: "Les vraies baisses de prix pour l’instant",
    dropsIntro:
      "Les machines moins chères aujourd’hui qu’en octobre, de la plus forte baisse à la plus faible. La plupart des prix du Black Friday tiennent encore en décembre ; la xTool F1 Ultra est revenue à son prix d’octobre.",
    dealPrice: "Aujourd’hui",
    usualPrice: "Prix en octobre",
    storeWas: "Prix barré par la boutique",
    saving: "Économie réelle",
    viewProfile: "Notre avis",
    viewStore: "Boutique officielle",
    affiliateLink: "Lien affilié",
    inflatedTitle: "Les prix barrés à ignorer",
    inflatedIntro:
      "Beaucoup de boutiques affichent un énorme prix barré à côté du prix promo. Sur ces machines, personne ne l’a payé récemment :",
    inflatedRow: " : barré à {was}, alors qu’elle se vendait déjà {october} en octobre. Aujourd’hui : {now}.",
    datesTitle: "Les dates à retenir",
    dates: [
      { label: "Black Friday (passé)", date: "vendredi 27 novembre 2026" },
      { label: "Cyber Monday (passé)", date: "lundi 30 novembre 2026" },
    ],
    datesNote:
      "Le Black Friday et le Cyber Monday sont passés, mais le 9 décembre la plupart des marques de lasers affichaient encore leurs prix promo. Les prix bougent souvent de nouveau à la fin des promos de fin d’année.",
    tipsTitle: "Comment faire une bonne affaire",
    tips: [
      "Comparez le prix de la machine seule. Les packs ajoutent un rotatif, des rehausses ou un filtre à un « prix pack » qui n’est pas toujours moins cher qu’un achat plus tard.",
      "Ignorez le prix barré et regardez l’historique : le prix d’octobre indiqué sur cette page est une bonne référence.",
      "Choisissez d’abord la machine, puis attendez son prix. Une remise sur une machine qui ne convient pas à vos matériaux n’est pas une économie.",
      "En Europe, vérifiez que la boutique expédie depuis un entrepôt européen : sinon la TVA à l’import et les frais de douane peuvent annuler la remise.",
      "Les machines arrêtées ou reconditionnées sont souvent encore moins chères, et nos avis restent en ligne pour elles.",
    ],
    faqTitle: "Questions sur les promos de graveurs laser",
    faq: [
      {
        question: "Les graveurs laser sont-ils encore en promo après le Black Friday ?",
        answer:
          "Oui, pour la plupart. Le 9 décembre 2026, 11 des 12 vraies baisses suivies pendant le Black Friday tenaient encore sur les boutiques officielles, au même prix ou presque. La xTool F1 Ultra est revenue à son prix d’octobre (2 999 $).",
      },
      {
        question: "Les prix barrés des boutiques de lasers sont-ils réels ?",
        answer:
          "Souvent non. Plusieurs boutiques affichent un prix catalogue auquel la machine ne s’est pas vendue depuis des mois. Nous mesurons chaque économie par rapport au prix de la boutique officielle relevé en octobre 2026.",
      },
      {
        question: "Le Black Friday est-il le meilleur moment pour acheter un graveur laser ?",
        answer:
          "C’est l’un des meilleurs, avec les anniversaires de marque et les sorties de nouveaux modèles, quand la génération précédente baisse. Si la machine voulue n’est pas en promo, attendre quelques semaines fait rarement gagner plus de 10 à 15 %.",
      },
      {
        question: "Faut-il prendre un pack ou la machine seule ?",
        answer:
          "Partez du prix de la machine seule. Un pack ne vaut le coup que si vous avez besoin de chaque accessoire : un rotatif pour les gobelets, un filtre si vous travaillez en intérieur, des rehausses pour les objets épais.",
      },
    ],
  },
  de: {
    metaTitle: "Lasergravierer-Angebote Dezember 2026: echte Preissenkungen",
    metaDescription:
      "Angebote für Lasergravierer, die im Dezember 2026 noch laufen, abgeglichen mit dem Preis jeder Maschine im Oktober: Creality Falcon, Longer, Acmer, AlgoLaser, Monport. Ohne aufgeblähte Listenpreise.",
    breadcrumb: "Angebote",
    title: "Angebote für Lasergravierer: Dezember 2026",
    intro:
      "Alle Preise unten stammen aus dem offiziellen Shop der jeweiligen Marke. Wir vergleichen sie mit dem Preis, den wir für dieselbe Maschine im Oktober erfasst haben, also vor der Rabattsaison. Die angezeigte Ersparnis ist damit echtes Geld und kein Rabatt auf einen aufgeblähten Listenpreis.",
    checkedOn: "Preise geprüft am {date}. Wir aktualisieren diese Seite, solange die Rabattaktionen zum Jahresende laufen.",
    dropsTitle: "Echte Preissenkungen bisher",
    dropsIntro:
      "Maschinen, die heute weniger kosten als im Oktober, sortiert nach der Höhe der Preissenkung. Die meisten Black-Friday-Preise gelten im Dezember noch; der F1 Ultra von xTool liegt wieder bei seinem Oktoberpreis.",
    dealPrice: "Jetzt",
    usualPrice: "Preis im Oktober",
    storeWas: "Durchgestrichener Preis im Shop",
    saving: "Echte Ersparnis",
    viewProfile: "Unsere Bewertung",
    viewStore: "Offizieller Shop",
    affiliateLink: "Affiliate-Link",
    inflatedTitle: "Durchgestrichene Preise, die Sie ignorieren sollten",
    inflatedIntro:
      "Viele Shops zeigen neben dem Aktionspreis einen riesigen „Statt“-Preis. Bei diesen Maschinen hat diesen Preis in letzter Zeit niemand bezahlt:",
    inflatedRow: ": angezeigt wird „statt {was}“, verkauft wurde das Gerät aber schon im Oktober für {october}. Heute: {now}.",
    datesTitle: "Wichtige Termine",
    dates: [
      { label: "Black Friday (vorbei)", date: "Freitag, 27. November 2026" },
      { label: "Cyber Monday (vorbei)", date: "Montag, 30. November 2026" },
    ],
    datesNote:
      "Black Friday und Cyber Monday sind vorbei, doch am 9. Dezember zeigten die meisten Lasermarken noch ihre Aktionspreise. Die Preise ändern sich meist erneut, wenn die Aktionen zu den Feiertagen enden.",
    tipsTitle: "So finden Sie ein gutes Angebot",
    tips: [
      "Vergleichen Sie den Preis der Maschine allein. Bundles enthalten eine Drehachse, eine Erhöhung oder einen Luftfilter zu einem „Bundle-Preis“, der nicht immer günstiger ist als ein späterer Einzelkauf.",
      "Ignorieren Sie den durchgestrichenen Preis und prüfen Sie stattdessen den Preisverlauf: Der Oktoberpreis auf dieser Seite ist ein guter Anhaltspunkt.",
      "Wählen Sie zuerst die Maschine und warten Sie dann auf ihren Preis. Ein Rabatt auf eine Maschine, die nicht zu Ihren Materialien passt, ist keine Ersparnis.",
      "Prüfen Sie in Europa, ob der Shop aus einem EU-Lager versendet: Sonst können Einfuhrumsatzsteuer und Zollgebühren den Rabatt zunichtemachen.",
      "Eingestellte und generalüberholte Maschinen sind oft noch günstiger, und unsere Bewertungen bleiben für sie online.",
    ],
    faqTitle: "Angebote für Lasergravierer: Fragen",
    faq: [
      {
        question: "Sind Lasergravierer nach dem Black Friday noch im Angebot?",
        answer:
          "Ja, die meisten. Am 9. Dezember 2026 liefen 11 der 12 echten Preissenkungen, die wir während des Black Friday verfolgt haben, noch in den offiziellen Shops, zum gleichen oder fast gleichen Preis. Der xTool F1 Ultra liegt wieder bei seinem Oktoberpreis (2.999 $).",
      },
      {
        question: "Sind die durchgestrichenen Preise in Laser-Shops echt?",
        answer:
          "Oft nicht. Mehrere Shops zeigen einen Listenpreis, zu dem die Maschine seit Monaten nicht mehr verkauft wurde. Wir messen jede Ersparnis stattdessen am Preis des offiziellen Shops, den wir im Oktober 2026 erfasst haben.",
      },
      {
        question: "Ist der Black Friday die beste Zeit, um einen Lasergravierer zu kaufen?",
        answer:
          "Er gehört zu den besten, zusammen mit den Jubiläumsaktionen der Marken und der Einführung neuer Modelle, wenn die Vorgängergeneration im Preis sinkt. Ist die gewünschte Maschine nicht reduziert, bringt ein paar Wochen Warten selten mehr als 10 bis 15 Prozent Ersparnis.",
      },
      {
        question: "Sollte ich ein Bundle oder nur die Maschine kaufen?",
        answer:
          "Gehen Sie vom Preis der Maschine allein aus. Ein Bundle lohnt sich nur, wenn Sie jedes enthaltene Zubehör brauchen: eine Drehachse für Becher, einen Luftfilter, wenn Sie in Innenräumen arbeiten, eine Erhöhung für dicke Gegenstände.",
      },
    ],
  },
};
