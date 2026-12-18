import type { Localized } from "@/i18n/localized";

export interface BuyingGuideSection {
  heading: string;
  body: string;
}

/**
 * Buying guide shown under each best-of ranking: what to look for, price tiers and
 * pitfalls for that kind of laser. Keyed by BEST_OF_CATEGORIES slug.
 */
export const BEST_OF_GUIDES: Partial<Record<string, Localized<BuyingGuideSection[]>>> = {
  "diode-lasers": {
    en: [
      {
        heading: "Optical or electrical watts: what does the number on a diode laser mean?",
        body: "Diode lasers should be sold by optical output, the light that actually reaches the material, but some listings still quote electrical input, which is four to six times higher. A '40W' machine that draws 40W at the wall only delivers about 5 to 6W of light. Look for 'optical power' or 'output power' on the spec sheet. In our catalog the usual steps are 5W, 10W, 20W and 40W optical, plus a few 70W multi-diode modules. For engraving wood, leather and slate, 5 to 10W is plenty; extra power mainly buys cutting speed and thickness. A small spot (under 0.1 mm on recent 10W modules) matters more for fine engraving than raw power.",
      },
      {
        heading: "What can a diode laser cut and engrave?",
        body: "Blue diode light at around 450 nm is absorbed well by wood, leather, cardboard, cork, fabric and dark or opaque acrylic. It passes through clear and blue acrylic and glass, so those cannot be cut, and it does not mark bare metal, apart from a slow dark mark on stainless steel, coated or anodized metal, or metal treated with a marking spray. As a rough guide, a 10W module cuts 3 mm plywood in one or two passes, a 20W module 5 to 6 mm, and a 40W module around 10 mm in several passes. Plywood quality matters as much as power: glue voids in cheap sheets stop the beam. If clear acrylic or bare metal is central to your plans, look at CO₂ or fiber instead.",
      },
      {
        heading: "How much does a good diode laser cost in 2026?",
        body: "Under $250 buys a 5W or 10W open frame such as the Creality Falcon 5W or Sculpfun S10: good for engraving, slow for cutting. Between $250 and $600 you get 20W modules with air assist and limit switches, like the Acmer P1 20W, Longer Ray5 20W or Sculpfun S30 Pro Max. From $600 to $1,100, 40W open frames such as the Algolaser Alpha MK2 40W or Longer Ray5 40W cut thicker stock much faster. Enclosed diodes start around $500 for 12W (Sculpfun E1) and pass $1,500 for the xTool S1 40W. Above roughly $1,500 for an open frame, a desktop CO₂ usually becomes the better buy.",
      },
      {
        heading: "Which extras do you actually need with a diode laser?",
        body: "Air assist is not optional for cutting: it clears smoke from the kerf, limits charring and protects the lens. Most 2026 machines include a pump; if not, budget $50 to $120. A honeycomb bed ($30 to $70) lifts the work so the underside does not scorch. A rotary roller or chuck ($80 to $250) is needed for tumblers and glasses. An open frame needs a way to send smoke outdoors, either an enclosure tent with an inline fan or a window duct. The glasses shipped in the box are often thin; buy a pair rated OD5+ at 445 to 450 nm from a known brand. On software, LightBurn costs about $99 for diode lasers, LaserGRBL is free, and most brands ship their own app.",
      },
      {
        heading: "Buying a used or discontinued diode laser",
        body: "Popular discontinued models such as the xTool D1 Pro, Sculpfun S9 or Atomstack A5 Pro still sell well second-hand, and parts remain easy to find because the frames are simple. Ask for the module's optical power and how much it has been used, and check that the lens or protective window is not pitted or smoked. Run a fine test engraving: fuzzy edges usually mean a dirty lens or a tired diode. Check the belts, the gantry wheels and the limit switches. A used 10W frame at $150 can make sense, and many frames accept a newer module later, but compare with a new 10W at $200 to $250 before paying close to the original price.",
      },
    ],
    fr: [
      {
        heading: "Watts optiques ou électriques : que veut dire la puissance d’un laser diode ?",
        body: "Un laser diode devrait être vendu sur sa puissance optique, la lumière qui atteint réellement le matériau, mais certaines annonces affichent encore la puissance électrique, quatre à six fois plus élevée. Une machine « 40W » qui consomme 40W à la prise ne délivre qu’environ 5 à 6W de lumière. Cherchez la mention « optical power » ou « output power » dans la fiche. Dans notre catalogue, les paliers courants sont 5W, 10W, 20W et 40W optiques, plus quelques modules multi-diodes de 70W. Pour graver le bois, le cuir ou l’ardoise, 5 à 10W suffisent largement ; la puissance sert surtout à découper plus vite et plus épais. Un point fin (moins de 0,1 mm sur les modules 10W récents) compte davantage pour la gravure fine.",
      },
      {
        heading: "Que peut découper et graver un laser diode ?",
        body: "La lumière bleue d’une diode, vers 450 nm, est bien absorbée par le bois, le cuir, le carton, le liège, le tissu et l’acrylique foncé ou opaque. Elle traverse l’acrylique transparent ou bleu et le verre, qui ne se découpent donc pas, et elle ne marque pas le métal nu, hormis l’inox (marquage sombre et lent), le métal peint ou anodisé, ou un métal traité au spray de marquage. En gros, un module 10W découpe du contreplaqué de 3 mm en une ou deux passes, un 20W 5 à 6 mm, un 40W environ 10 mm en plusieurs passes. La qualité du contreplaqué compte autant que la puissance : les poches de colle des panneaux bon marché arrêtent le faisceau. Si l’acrylique transparent ou le métal nu sont essentiels pour vous, regardez plutôt le CO₂ ou la fibre.",
      },
      {
        heading: "Combien coûte un bon laser diode en 2026 ?",
        body: "Sous 250 $, on trouve des cadres ouverts 5W ou 10W comme le Creality Falcon 5W ou le Sculpfun S10 : bons en gravure, lents en découpe. Entre 250 et 600 $, on passe aux modules 20W avec assistance d’air et capteurs de fin de course, comme l’Acmer P1 20W, le Longer Ray5 20W ou le Sculpfun S30 Pro Max. De 600 à 1 100 $, les cadres ouverts 40W comme l’Algolaser Alpha MK2 40W ou le Longer Ray5 40W découpent nettement plus vite et plus épais. Les diodes fermées commencent vers 500 $ en 12W (Sculpfun E1) et dépassent 1 500 $ pour le xTool S1 40W. Au-delà d’environ 1 500 $ pour un cadre ouvert, un CO₂ de bureau devient généralement le meilleur achat.",
      },
      {
        heading: "Quels accessoires sont vraiment nécessaires avec un laser diode ?",
        body: "L’assistance d’air n’est pas facultative pour découper : elle chasse la fumée de la saignée, limite le noircissement et protège la lentille. La plupart des machines de 2026 incluent une pompe ; sinon, comptez 50 à 120 $. Un plateau nid d’abeille (30 à 70 $) surélève la pièce pour que le dessous ne brûle pas. Un module rotatif à rouleaux ou à mandrin (80 à 250 $) est indispensable pour les gobelets et les verres. Un cadre ouvert demande d’évacuer la fumée dehors, avec une tente et un extracteur en ligne ou une gaine par la fenêtre. Les lunettes fournies sont souvent légères : achetez une paire OD5+ à 445-450 nm d’une marque connue. Côté logiciel, LightBurn coûte environ 99 $ pour les diodes, LaserGRBL est gratuit et la plupart des marques fournissent leur propre appli.",
      },
      {
        heading: "Acheter un laser diode d’occasion ou arrêté",
        body: "Des modèles arrêtés et répandus comme le xTool D1 Pro, le Sculpfun S9 ou l’Atomstack A5 Pro se revendent bien d’occasion, et les pièces restent faciles à trouver car les cadres sont simples. Demandez la puissance optique du module et son niveau d’utilisation, et vérifiez que la lentille ou la vitre de protection n’est ni piquée ni encrassée. Faites une gravure fine de test : des bords flous signalent souvent une lentille sale ou une diode fatiguée. Contrôlez les courroies, les roues du portique et les capteurs de fin de course. Un cadre 10W d’occasion à 150 $ peut valoir le coup, et beaucoup acceptent un module plus récent plus tard, mais comparez avec un 10W neuf à 200-250 $ avant de payer presque le prix d’origine.",
      },
    ],
    de: [
      {
        heading: "Optische oder elektrische Watt: Was bedeutet die Zahl auf einem Diodenlaser?",
        body: "Diodenlaser sollten nach ihrer optischen Leistung verkauft werden, also nach dem Licht, das tatsächlich auf dem Material ankommt. Manche Angebote nennen aber noch die elektrische Eingangsleistung, die vier- bis sechsmal höher liegt. Eine „40W“-Maschine, die 40 W aus der Steckdose zieht, liefert nur etwa 5 bis 6 W Licht. Achten Sie im Datenblatt auf „optische Leistung“ oder „Ausgangsleistung“ („optical power“, „output power“). In unserem Katalog sind die üblichen Stufen 5 W, 10 W, 20 W und 40 W optisch, dazu einige Multi-Dioden-Module mit 70 W. Zum Gravieren von Holz, Leder und Schiefer reichen 5 bis 10 W völlig aus; mehr Leistung bringt vor allem Schneidgeschwindigkeit und Materialstärke. Ein kleiner Fokuspunkt (unter 0,1 mm bei aktuellen 10-W-Modulen) zählt für feine Gravuren mehr als die reine Leistung.",
      },
      {
        heading: "Was kann ein Diodenlaser schneiden und gravieren?",
        body: "Das blaue Licht eines Diodenlasers um 450 nm wird von Holz, Leder, Karton, Kork, Stoff und dunklem oder undurchsichtigem Acryl gut absorbiert. Durch transparentes und blaues Acryl sowie Glas geht es hindurch, deshalb lassen sich diese nicht schneiden. Blankes Metall markiert es nicht, abgesehen von einer langsamen dunklen Markierung auf Edelstahl, von beschichtetem oder eloxiertem Metall und von Metall, das mit Markierspray behandelt wurde. Als grobe Orientierung: Ein 10-W-Modul schneidet 3 mm Sperrholz in ein oder zwei Durchgängen, ein 20-W-Modul 5 bis 6 mm und ein 40-W-Modul etwa 10 mm in mehreren Durchgängen. Die Qualität des Sperrholzes zählt so viel wie die Leistung: Leimnester in billigen Platten stoppen den Strahl. Wenn transparentes Acryl oder blankes Metall im Mittelpunkt Ihrer Pläne stehen, sehen Sie sich besser CO₂- oder Faserlaser an.",
      },
      {
        heading: "Was kostet ein guter Diodenlaser 2026?",
        body: "Unter 250 $ bekommen Sie einen offenen Rahmen mit 5 W oder 10 W wie den Creality Falcon 5W oder den Sculpfun S10: gut zum Gravieren, langsam beim Schneiden. Zwischen 250 und 600 $ gibt es 20-W-Module mit Air Assist (Luftunterstützung) und Endschaltern, etwa den Acmer P1 20W, den Longer Ray5 20W oder den Sculpfun S30 Pro Max. Von 600 bis 1.100 $ schneiden offene 40-W-Rahmen wie der Algolaser Alpha MK2 40W oder der Longer Ray5 40W dickeres Material deutlich schneller. Diodenlaser mit Gehäuse beginnen bei etwa 500 $ für 12 W (Sculpfun E1) und übersteigen 1.500 $ beim xTool S1 40W. Ab etwa 1.500 $ für einen offenen Rahmen ist ein CO₂-Desktop-Laser meist der bessere Kauf.",
      },
      {
        heading: "Welches Zubehör brauchen Sie bei einem Diodenlaser wirklich?",
        body: "Air Assist ist beim Schneiden kein optionales Extra: Es bläst den Rauch aus der Schnittfuge, begrenzt das Verkohlen und schützt die Linse. Die meisten Maschinen von 2026 haben eine Pumpe dabei; falls nicht, planen Sie 50 bis 120 $ ein. Ein Wabentisch (30 bis 70 $) hebt das Werkstück an, damit die Unterseite nicht verbrennt. Für Becher und Gläser brauchen Sie eine Drehachse mit Rollen oder Spannfutter (80 bis 250 $). Ein offener Rahmen braucht einen Weg, den Rauch nach draußen zu leiten, entweder ein Abluftzelt mit Rohrventilator oder einen Abluftschlauch zum Fenster. Die mitgelieferten Brillen sind oft dünn; kaufen Sie eine Laserschutzbrille mit OD5+ für 445 bis 450 nm von einer bekannten Marke. Bei der Software kostet LightBurn für Diodenlaser etwa 99 $, LaserGRBL ist kostenlos, und die meisten Marken liefern eine eigene App mit.",
      },
      {
        heading: "Einen gebrauchten oder eingestellten Diodenlaser kaufen",
        body: "Beliebte eingestellte Modelle wie der xTool D1 Pro, der Sculpfun S9 oder der Atomstack A5 Pro verkaufen sich gebraucht weiterhin gut, und Ersatzteile sind leicht zu finden, weil die Rahmen einfach aufgebaut sind. Fragen Sie nach der optischen Leistung des Moduls und danach, wie viel es genutzt wurde, und prüfen Sie, ob Linse oder Schutzglas angefressen oder verrußt sind. Machen Sie eine feine Testgravur: Unscharfe Kanten deuten meist auf eine verschmutzte Linse oder eine nachlassende Diode hin. Kontrollieren Sie Riemen, Portalrollen und Endschalter. Ein gebrauchter 10-W-Rahmen für 150 $ kann sinnvoll sein, und viele Rahmen nehmen später ein neueres Modul auf. Vergleichen Sie aber mit einem neuen 10-W-Gerät für 200 bis 250 $, bevor Sie fast den ursprünglichen Preis zahlen.",
      },
    ],
  },

  "co2-lasers": {
    en: [
      {
        heading: "Glass tube or RF tube: which CO₂ laser should you buy?",
        body: "Nearly all CO₂ machines under $4,000 use a sealed glass tube. It is cheap to replace but wears out: expect roughly 1,000 to 3,000 hours depending on tube quality and how hard it is driven, and a replacement 40 to 80W tube costs about $150 to $500 plus the risk of shipping glass. RF metal tubes, as in the OMTech Polar 2 50W RF, last much longer, pulse faster and give sharper photo engraving, but at equal power they push the price up by more than $1,000. For hobby use or occasional sales, glass is the sensible choice; for heavy daily engraving, RF pays back over time.",
      },
      {
        heading: "How many watts do you need to cut acrylic and wood?",
        body: "CO₂ tube ratings are output powers, but budget 40W tubes usually behave more like 30 to 35W. That class cuts 3 to 5 mm acrylic and plywood comfortably. 50 to 60W tubes, as in the xTool P2S, Gweike Cloud or Atomstack Hurricane, cut 6 to 8 mm acrylic in one pass and around 10 mm at slower speed. 80 to 100W machines handle 12 to 15 mm and cut thin stock much faster. Unlike blue diodes, CO₂ light at 10.6 µm is absorbed by clear acrylic, glass, stone and fabric, and cast acrylic comes out with a polished edge. It still cannot cut or mark bare metal without a marking spray.",
      },
      {
        heading: "What do CO₂ lasers cost, and what changes at each price level?",
        body: "The cheapest are the 40W blue-box machines from OMTech and Monport at $600 to $1,300: a small 300 × 200 mm bed, manual focus and mirror alignment to learn. Between $1,600 and $3,000 you reach finished desktop machines with cameras, autofocus and simpler software, such as the Gweike Cloud ($1,650 to $2,540) or Monport Reno 65 ($1,600 to $2,750). From $3,000 to $5,000, the xTool P2S and OMTech Polar 2 add larger beds (600 × 300 to 710 × 360 mm), pass-through doors and better extraction. Above that, the xTool P3 (80W, 915 × 458 mm) and 80 to 100W cabinets such as the OMTech 90W target production work.",
      },
      {
        heading: "The hidden costs of a CO₂ laser",
        body: "The tube needs water cooling. A bucket and pump works on a 40W machine but is risky in summer; a CW-3000 style passive chiller costs $150 to $250, and 60W tubes and up really need a compressor chiller of the CW-5200 class, around $400 to $650. Some desktop machines, like the xTool P2S, have cooling built in. Exhaust is mandatory: CO₂ cutting produces a lot of smoke, so plan a 4-inch duct to a window and often a stronger inline fan. Add a new tube every few years, lenses and mirrors ($20 to $60 each), a compressor if the air pump is weak, and a LightBurn license (about $200 for Ruida controllers) if the bundled software is limited.",
      },
      {
        heading: "Used CO₂ lasers: what to check before buying",
        body: "Discontinued machines like the Glowforge Pro, xTool P2 or OMTech Polar remain good buys second-hand, but the tube is the main unknown. Ask for its age and hours, and test cut a known material at a known power: if 3 mm acrylic needs far more power than expected, the tube is fading. Look for cracks or white deposits in the tube, scratches on the lens and corrosion in the cooling loop. Check that the mirrors align and that the controller is supported by LightBurn or current vendor software. A Glowforge depends on its cloud service, so confirm the account transfer works. Price in a new tube ($200 to $500) when you negotiate.",
      },
    ],
    fr: [
      {
        heading: "Tube en verre ou tube RF : quel laser CO₂ choisir ?",
        body: "Presque toutes les machines CO₂ sous 4 000 $ utilisent un tube en verre scellé. Il coûte peu à remplacer mais s’use : comptez environ 1 000 à 3 000 heures selon sa qualité et la puissance à laquelle on le pousse, et un tube de rechange de 40 à 80W coûte de 150 à 500 $, plus le risque de casse au transport. Les tubes RF métalliques, comme sur l’OMTech Polar 2 50W RF, durent beaucoup plus longtemps, pulsent plus vite et donnent des gravures photo plus nettes, mais à puissance égale ils ajoutent plus de 1 000 $ au prix. Pour un usage loisir ou des ventes occasionnelles, le verre est le choix raisonnable ; pour de la gravure intensive au quotidien, le RF se rentabilise.",
      },
      {
        heading: "Quelle puissance pour découper l’acrylique et le bois ?",
        body: "La puissance d’un tube CO₂ est une puissance de sortie, mais les tubes 40W d’entrée de gamme se comportent plutôt comme des 30 à 35W. Cette classe découpe sans peine l’acrylique et le contreplaqué de 3 à 5 mm. Les tubes de 50 à 60W, comme sur le xTool P2S, le Gweike Cloud ou l’Atomstack Hurricane, découpent 6 à 8 mm d’acrylique en une passe et environ 10 mm en ralentissant. Les machines de 80 à 100W passent 12 à 15 mm et découpent les faibles épaisseurs bien plus vite. Contrairement à la diode bleue, la lumière CO₂ à 10,6 µm est absorbée par l’acrylique transparent, le verre, la pierre et le tissu, et l’acrylique coulé ressort avec un chant poli. Elle ne découpe ni ne marque le métal nu sans spray de marquage.",
      },
      {
        heading: "Combien coûte un laser CO₂, et que gagne-t-on à chaque palier ?",
        body: "Les moins chers sont les machines 40W de type K40 d’OMTech et Monport, de 600 à 1 300 $ : petit plateau de 300 × 200 mm, mise au point manuelle et alignement des miroirs à apprendre. Entre 1 600 et 3 000 $, on passe à des machines de bureau abouties avec caméra, mise au point automatique et logiciel plus simple, comme le Gweike Cloud (1 650 à 2 540 $) ou le Monport Reno 65 (1 600 à 2 750 $). De 3 000 à 5 000 $, le xTool P2S et l’OMTech Polar 2 offrent des plateaux plus grands (600 × 300 à 710 × 360 mm), une trappe traversante et une meilleure extraction. Au-delà, le xTool P3 (80W, 915 × 458 mm) et les armoires de 80 à 100W comme l’OMTech 90W visent la production.",
      },
      {
        heading: "Les coûts cachés d’un laser CO₂",
        body: "Le tube doit être refroidi à l’eau. Un seau et une pompe suffisent sur un 40W mais deviennent risqués l’été ; un refroidisseur passif type CW-3000 coûte 150 à 250 $, et dès 60W il faut vraiment un refroidisseur à compresseur de classe CW-5200, autour de 400 à 650 $. Certaines machines de bureau, comme le xTool P2S, intègrent le refroidissement. L’extraction est obligatoire : la découpe CO₂ produit beaucoup de fumée, prévoyez une gaine de 100 mm vers une fenêtre et souvent un extracteur en ligne plus puissant. Ajoutez un tube neuf tous les quelques ans, lentilles et miroirs (20 à 60 $ pièce), un compresseur si la pompe d’air est faible, et une licence LightBurn (environ 200 $ pour les contrôleurs Ruida) si le logiciel fourni est limité.",
      },
      {
        heading: "Laser CO₂ d’occasion : que vérifier avant d’acheter ?",
        body: "Les machines arrêtées comme le Glowforge Pro, le xTool P2 ou l’OMTech Polar restent de bons achats d’occasion, mais le tube est la grande inconnue. Demandez son âge et ses heures, et faites découper un matériau connu à une puissance connue : si l’acrylique de 3 mm demande bien plus de puissance que prévu, le tube faiblit. Cherchez fissures ou dépôts blancs dans le tube, rayures sur la lentille et corrosion dans le circuit d’eau. Vérifiez que les miroirs s’alignent et que le contrôleur est pris en charge par LightBurn ou par le logiciel actuel de la marque. Un Glowforge dépend de son service en ligne : assurez-vous que le transfert du compte fonctionne. Intégrez un tube neuf (200 à 500 $) dans la négociation.",
      },
    ],
    de: [
      {
        heading: "Glasröhre oder RF-Röhre: Welchen CO₂-Laser sollten Sie kaufen?",
        body: "Fast alle CO₂-Maschinen unter 4.000 $ nutzen eine versiegelte Glasröhre. Sie ist günstig zu ersetzen, verschleißt aber: Rechnen Sie je nach Röhrenqualität und Belastung mit etwa 1.000 bis 3.000 Stunden. Eine Ersatzröhre mit 40 bis 80 W kostet rund 150 bis 500 $, dazu kommt das Risiko, Glas zu verschicken. RF-Metallröhren wie im OMTech Polar 2 50W RF halten viel länger, pulsen schneller und liefern schärfere Fotogravuren, treiben den Preis bei gleicher Leistung aber um mehr als 1.000 $ nach oben. Für Hobby oder gelegentliche Verkäufe ist Glas die vernünftige Wahl; bei intensiver täglicher Gravur macht sich RF mit der Zeit bezahlt.",
      },
      {
        heading: "Wie viel Watt brauchen Sie zum Schneiden von Acryl und Holz?",
        body: "Die Angaben für CO₂-Röhren sind Ausgangsleistungen, doch günstige 40-W-Röhren verhalten sich meist eher wie 30 bis 35 W. Diese Klasse schneidet 3 bis 5 mm Acryl und Sperrholz problemlos. Röhren mit 50 bis 60 W, wie im xTool P2S, im Gweike Cloud oder im Atomstack Hurricane, schneiden 6 bis 8 mm Acryl in einem Durchgang und etwa 10 mm bei geringerer Geschwindigkeit. Maschinen mit 80 bis 100 W schaffen 12 bis 15 mm und schneiden dünnes Material viel schneller. Anders als das Licht blauer Diodenlaser wird CO₂-Licht mit 10,6 µm von transparentem Acryl, Glas, Stein und Stoff absorbiert, und gegossenes Acryl erhält eine polierte Schnittkante. Blankes Metall kann es ohne Markierspray aber weder schneiden noch markieren.",
      },
      {
        heading: "Was kosten CO₂-Laser, und was ändert sich in jeder Preisklasse?",
        body: "Am günstigsten sind die blauen 40-W-Kästen von OMTech und Monport für 600 bis 1.300 $: ein kleiner Arbeitstisch mit 300 × 200 mm, manueller Fokus und eine Spiegeljustage, die man erst lernen muss. Zwischen 1.600 und 3.000 $ bekommen Sie ausgereifte Desktop-Maschinen mit Kamera, Autofokus und einfacherer Software, etwa den Gweike Cloud (1.650 bis 2.540 $) oder den Monport Reno 65 (1.600 bis 2.750 $). Von 3.000 bis 5.000 $ bieten der xTool P2S und der OMTech Polar 2 größere Arbeitstische (600 × 300 bis 710 × 360 mm), Durchreicheklappen und eine bessere Absaugung. Darüber zielen der xTool P3 (80 W, 915 × 458 mm) und Gehäusemaschinen mit 80 bis 100 W wie der OMTech 90W auf die Produktion.",
      },
      {
        heading: "Die versteckten Kosten eines CO₂-Lasers",
        body: "Die Röhre braucht eine Wasserkühlung. Eimer und Pumpe funktionieren bei einer 40-W-Maschine, sind im Sommer aber riskant; ein passiver Kühler vom Typ CW-3000 kostet 150 bis 250 $, und Röhren ab 60 W brauchen wirklich einen Kompressorkühler der CW-5200-Klasse für etwa 400 bis 650 $. Manche Desktop-Maschinen wie der xTool P2S haben die Kühlung bereits eingebaut. Abluft ist Pflicht: Beim CO₂-Schneiden entsteht viel Rauch, planen Sie also einen 4-Zoll-Abluftschlauch zum Fenster und oft einen stärkeren Rohrventilator ein. Hinzu kommen alle paar Jahre eine neue Röhre, Linsen und Spiegel (je 20 bis 60 $), ein Kompressor, falls die Luftpumpe schwach ist, und eine LightBurn-Lizenz (etwa 200 $ für Ruida-Controller), wenn die mitgelieferte Software eingeschränkt ist.",
      },
      {
        heading: "Gebrauchte CO₂-Laser: Was Sie vor dem Kauf prüfen sollten",
        body: "Eingestellte Maschinen wie der Glowforge Pro, der xTool P2 oder der OMTech Polar bleiben gebraucht ein guter Kauf, doch die Röhre ist die große Unbekannte. Fragen Sie nach ihrem Alter und den Betriebsstunden, und machen Sie einen Testschnitt in einem bekannten Material mit bekannter Leistung: Braucht 3 mm Acryl deutlich mehr Leistung als erwartet, lässt die Röhre nach. Achten Sie auf Risse oder weiße Ablagerungen in der Röhre, Kratzer auf der Linse und Korrosion im Kühlkreislauf. Prüfen Sie, ob sich die Spiegel justieren lassen und ob der Controller von LightBurn oder der aktuellen Herstellersoftware unterstützt wird. Ein Glowforge hängt von seinem Cloud-Dienst ab, stellen Sie also sicher, dass die Kontoübertragung funktioniert. Rechnen Sie bei der Verhandlung eine neue Röhre (200 bis 500 $) mit ein.",
      },
    ],
  },

  "metal-engraving": {
    en: [
      {
        heading: "Which laser can actually mark metal?",
        body: "Bare metal reflects most blue diode and CO₂ light, so the real tool is a 1064 nm source: a fiber laser, a MOPA fiber, or the small infrared module found in hybrid machines. A diode or CO₂ can still mark metal in three cases: anodized or painted metal, where the coating is removed; steel coated with a marking spray such as Cermark or LaserBond, which fuses a black layer; or a slow, dark mark on stainless from a powerful diode. These methods work for occasional gifts but are slower and the result varies. If metal is a regular job, buy a 1064 nm source from the start.",
      },
      {
        heading: "How much power do you need to engrave metal?",
        body: "Surface marking of text, logos and serial numbers on stainless, tools and anodized aluminum needs little power: the 2W infrared module of an xTool F1 or Acmer GE1 does it, slowly. A 20W fiber marks the same parts in seconds and can engrave shallow depth in brass and steel. For deep engraving, relief, coin-style work or cutting thin silver and gold sheet, 50W is the realistic floor, and even then deep work takes many passes. Copper, gold and silver reflect strongly and need more power or slower settings than steel. Lens size matters too: the same source is less punchy on a 300 mm field than on a 110 mm field.",
      },
      {
        heading: "Price ranges for metal marking lasers in 2026",
        body: "Hybrids with a small infrared source cost $800 to $2,200: the Acmer GE1, the Acmer P3 10W + IR, or the xTool F2 with 5W infrared from $1,299. They suit occasional metal alongside wood. Desktop 20W fibers run about $900 to $1,600, such as the Atomstack A20 Pro 1064nm, Gweike G2 20W or Commarker B4. Q-switched fibers of 30 to 60W sit between $1,600 and $5,000. MOPA sources, which add color on stainless and black on anodized aluminum, start around $3,100 with the 30W Commarker B6 MOPA. Kilowatt sheet-metal cutters are another world, from about $57,000.",
      },
      {
        heading: "Fiber, MOPA or hybrid: which suits your work?",
        body: "Jewelry makers, knife makers and tumbler sellers who mostly mark stainless and anodized aluminum are well served by a 20 to 30W Q-switched fiber. Pick a MOPA if you want color on stainless, deep black on anodized aluminum or cleaner marks on plastics. A hybrid such as the xTool F2 or Longer Nano Duo AI suits people who engrave wood, leather and metal in small quantities and want one compact machine. To engrave around rings or tumblers, budget a rotary for galvo machines (roughly $150 to $400) and check that the software supports it.",
      },
      {
        heading: "Eye safety and fumes when marking metal",
        body: "1064 nm light is invisible, and many fiber galvos are open, with nothing between the beam and your eyes. Wear glasses rated for 1064 nm at OD5 or higher; the glasses sold for blue diode lasers do not protect against infrared. Shields or an enclosure matter if other people share the room. Marking anodized aluminum, coated tumblers and plated metals produces fine fumes, so extraction or a duct outside is still needed even when the smoke looks light. Keep shiny parts flat and in focus to limit stray reflections.",
      },
    ],
    fr: [
      {
        heading: "Quel laser peut vraiment marquer le métal ?",
        body: "Le métal nu réfléchit l’essentiel de la lumière d’une diode bleue ou d’un CO₂ : le véritable outil est une source 1064 nm, c’est-à-dire un laser fibre, une fibre MOPA ou le petit module infrarouge des machines hybrides. Une diode ou un CO₂ peuvent tout de même marquer le métal dans trois cas : le métal anodisé ou peint, dont on retire le revêtement ; l’acier recouvert d’un spray de marquage comme Cermark ou LaserBond, qui fusionne une couche noire ; ou un marquage sombre et lent sur l’inox avec une diode puissante. Ces méthodes conviennent pour des cadeaux ponctuels, mais elles sont lentes et le résultat varie. Si le métal est un travail régulier, partez directement sur une source 1064 nm.",
      },
      {
        heading: "Quelle puissance pour graver le métal ?",
        body: "Marquer en surface du texte, des logos ou des numéros de série sur l’inox, les outils et l’aluminium anodisé demande peu de puissance : le module infrarouge 2W d’un xTool F1 ou d’un Acmer GE1 le fait, lentement. Une fibre 20W marque les mêmes pièces en quelques secondes et grave une faible profondeur dans le laiton et l’acier. Pour la gravure profonde, le relief, les médailles ou la découpe de fines feuilles d’argent et d’or, 50W est le minimum réaliste, et il faut encore de nombreuses passes. Le cuivre, l’or et l’argent réfléchissent fortement et demandent plus de puissance ou des réglages plus lents que l’acier. La lentille compte aussi : la même source est moins incisive sur un champ de 300 mm que sur un champ de 110 mm.",
      },
      {
        heading: "Les gammes de prix des lasers pour le métal en 2026",
        body: "Les hybrides avec une petite source infrarouge coûtent de 800 à 2 200 $ : l’Acmer GE1, l’Acmer P3 10W + IR, ou le xTool F2 avec 5W infrarouge dès 1 299 $. Ils conviennent pour du métal occasionnel à côté du bois. Les fibres 20W de bureau tournent autour de 900 à 1 600 $, comme l’Atomstack A20 Pro 1064nm, le Gweike G2 20W ou le Commarker B4. Les fibres Q-switch de 30 à 60W se situent entre 1 600 et 5 000 $. Les sources MOPA, qui ajoutent la couleur sur l’inox et le noir sur l’aluminium anodisé, commencent vers 3 100 $ avec le Commarker B6 MOPA 30W. Les découpeuses de tôle de plusieurs kilowatts sont un autre monde, à partir d’environ 57 000 $.",
      },
      {
        heading: "Fibre, MOPA ou hybride : laquelle pour votre activité ?",
        body: "Bijoutiers, couteliers et vendeurs de gobelets qui marquent surtout l’inox et l’aluminium anodisé sont bien servis par une fibre Q-switch de 20 à 30W. Prenez une MOPA si vous voulez de la couleur sur l’inox, un noir profond sur l’aluminium anodisé ou des marquages plus propres sur les plastiques. Un hybride comme le xTool F2 ou le Longer Nano Duo AI convient à ceux qui gravent bois, cuir et métal en petites quantités et veulent une seule machine compacte. Pour graver le tour d’une bague ou d’un gobelet, prévoyez un module rotatif pour galvo (environ 150 à 400 $) et vérifiez que le logiciel le gère.",
      },
      {
        heading: "Protection des yeux et fumées sur le métal",
        body: "La lumière à 1064 nm est invisible, et beaucoup de galvos fibre sont ouverts, sans rien entre le faisceau et vos yeux. Portez des lunettes certifiées pour 1064 nm, OD5 ou plus ; les lunettes vendues pour les diodes bleues ne protègent pas de l’infrarouge. Un écran ou un caisson s’impose si d’autres personnes partagent la pièce. Le marquage de l’aluminium anodisé, des gobelets revêtus et des métaux plaqués dégage des fumées fines : une extraction ou une gaine vers l’extérieur reste nécessaire même quand la fumée paraît légère. Gardez les pièces brillantes à plat et bien au point pour limiter les reflets parasites.",
      },
    ],
    de: [
      {
        heading: "Welcher Laser kann Metall wirklich markieren?",
        body: "Blankes Metall reflektiert den Großteil des Lichts von blauen Diodenlasern und CO₂-Lasern. Das eigentliche Werkzeug ist daher eine 1064-nm-Quelle: ein Faserlaser, ein MOPA-Faserlaser oder das kleine Infrarotmodul in Hybridmaschinen. Ein Diodenlaser oder CO₂-Laser kann Metall dennoch in drei Fällen markieren: eloxiertes oder lackiertes Metall, bei dem die Beschichtung abgetragen wird; Stahl mit einem Markierspray wie Cermark oder LaserBond, das eine schwarze Schicht aufschmilzt; oder eine langsame, dunkle Markierung auf Edelstahl mit einem starken Diodenlaser. Diese Methoden funktionieren für gelegentliche Geschenke, sind aber langsamer, und das Ergebnis schwankt. Wenn Metall regelmäßig dazugehört, kaufen Sie von Anfang an eine 1064-nm-Quelle.",
      },
      {
        heading: "Wie viel Leistung brauchen Sie zum Gravieren von Metall?",
        body: "Für Oberflächenmarkierungen von Text, Logos und Seriennummern auf Edelstahl, Werkzeugen und eloxiertem Aluminium braucht es wenig Leistung: Das 2-W-Infrarotmodul eines xTool F1 oder Acmer GE1 schafft das, wenn auch langsam. Ein 20-W-Faserlaser markiert dieselben Teile in Sekunden und kann in Messing und Stahl flach gravieren. Für Tiefengravur, Reliefs, Arbeiten im Münzstil oder das Schneiden dünner Silber- und Goldbleche sind 50 W die realistische Untergrenze, und selbst dann braucht tiefe Arbeit viele Durchgänge. Kupfer, Gold und Silber reflektieren stark und benötigen mehr Leistung oder langsamere Einstellungen als Stahl. Auch die Linse spielt eine Rolle: Dieselbe Quelle wirkt auf einem 300-mm-Feld schwächer als auf einem 110-mm-Feld.",
      },
      {
        heading: "Preisklassen für Laser zur Metallmarkierung 2026",
        body: "Hybride mit kleiner Infrarotquelle kosten 800 bis 2.200 $: der Acmer GE1, der Acmer P3 10W + IR oder der xTool F2 mit 5 W Infrarot ab 1.299 $. Sie eignen sich für gelegentliche Metallarbeiten neben Holz. Desktop-Faserlaser mit 20 W liegen bei etwa 900 bis 1.600 $, etwa der Atomstack A20 Pro 1064nm, der Gweike G2 20W oder der Commarker B4. Q-Switch-Faserlaser mit 30 bis 60 W kosten zwischen 1.600 und 5.000 $. MOPA-Quellen, die Farbe auf Edelstahl und Schwarz auf eloxiertem Aluminium ermöglichen, beginnen bei etwa 3.100 $ mit dem Commarker B6 MOPA mit 30 W. Blechschneider im Kilowattbereich sind eine andere Welt, ab etwa 57.000 $.",
      },
      {
        heading: "Faserlaser, MOPA oder Hybrid: Was passt zu Ihrer Arbeit?",
        body: "Schmuckhersteller, Messermacher und Verkäufer von Bechern, die vor allem Edelstahl und eloxiertes Aluminium markieren, sind mit einem Q-Switch-Faserlaser mit 20 bis 30 W gut bedient. Wählen Sie einen MOPA, wenn Sie Farbe auf Edelstahl, tiefes Schwarz auf eloxiertem Aluminium oder sauberere Markierungen auf Kunststoffen wollen. Ein Hybrid wie der xTool F2 oder der Longer Nano Duo AI passt zu allen, die Holz, Leder und Metall in kleinen Mengen gravieren und eine einzige kompakte Maschine wollen. Um rund um Ringe oder Becher zu gravieren, planen Sie eine Drehachse für Galvo-Maschinen ein (etwa 150 bis 400 $) und prüfen Sie, ob die Software sie unterstützt.",
      },
      {
        heading: "Augenschutz und Dämpfe beim Markieren von Metall",
        body: "Licht mit 1064 nm ist unsichtbar, und viele Faser-Galvos sind offen, ohne etwas zwischen Strahl und Ihren Augen. Tragen Sie eine Laserschutzbrille für 1064 nm mit OD5 oder höher; Brillen für blaue Diodenlaser schützen nicht vor Infrarot. Abschirmungen oder ein Gehäuse sind wichtig, wenn andere Personen im Raum sind. Beim Markieren von eloxiertem Aluminium, beschichteten Bechern und galvanisierten Metallen entstehen feine Dämpfe, daher brauchen Sie auch dann eine Absaugung oder einen Abluftschlauch nach draußen, wenn der Rauch gering wirkt. Legen Sie glänzende Teile flach und im Fokus, um Streureflexionen zu begrenzen.",
      },
    ],
  },

  beginners: {
    en: [
      {
        heading: "What makes a laser engraver easy for a beginner?",
        body: "Ease comes from three things: setup, focus and software. Pre-assembled or enclosed machines like the Creality Falcon A1C, Acmer K1 or Sculpfun iCube Ultra are running within half an hour, while open frames take one to two hours of assembly and belt adjustment. Autofocus or a simple focus gauge avoids the most common failure, a blurry engraving. Software matters most over time: a phone or desktop app with a material library is enough to start, and LightBurn becomes worth its price once you design your own projects. A camera for positioning removes much of the trial and error.",
      },
      {
        heading: "Diode or CO₂ for a first laser?",
        body: "Within a beginner budget of about $1,200, a 10 to 20W diode is the safer start. It needs no water cooling, no mirror alignment and no tube replacement, and it engraves wood, leather, slate and coated tumblers very well. A 40W CO₂ from OMTech or Monport costs about the same ($600 to $1,300) and cuts clear acrylic and thicker wood faster, but asks you to manage water cooling, align mirrors and vent much more smoke. Choose CO₂ only if acrylic signs or regular cutting are the reason you are buying. Neither will properly mark bare metal.",
      },
      {
        heading: "How much should you budget for a first laser?",
        body: "Count the whole setup, not just the machine. A capable first open-frame diode costs $200 to $450 for 10 to 20W (Ortur Laser Master 3, Acmer P1, Creality Falcon 10W). Add $30 to $70 for a honeycomb bed, $50 to $150 for an exhaust fan and duct, $40 or more for proper safety glasses and $50 to $100 of practice material such as basswood, plywood and leather offcuts. A rotary for tumblers adds $80 to $200. Small enclosed machines at $200 to $400 include the cover and often a fan, but their 150 × 150 mm area limits projects. A realistic first budget is $350 to $700 all in.",
      },
      {
        heading: "Beginner mistakes to avoid",
        body: "Never laser PVC, vinyl or anything containing chlorine: it releases a toxic, corrosive gas that also damages the machine. Avoid ABS and polycarbonate, which melt and burn badly. Do not leave a cutting job unattended, even briefly: flare-ups on plywood are common, so keep a fire extinguisher within reach. Running without ventilation in a bedroom or living room is a health risk. Many beginners also buy on advertised watts; on cheap marketplace listings, '80W' can mean 5W of light. Finally, test settings on scrap before each new material, since two sheets of the same plywood can behave differently.",
      },
      {
        heading: "Safety basics before your first engraving",
        body: "With an open diode, wear glasses certified for the laser's wavelength (around 450 nm, OD5 or higher), and so should anyone else in the room. An enclosed machine with a filtered window lets you watch without glasses, but check that opening the lid stops the laser. Place the machine on a non-flammable surface, away from curtains and paper. Smoke must go outside through a window duct or into a filter unit designed for laser fumes; a kitchen hood is not enough. Children should not run a laser on their own, and pets are better kept out of the room during jobs.",
      },
    ],
    fr: [
      {
        heading: "Qu’est-ce qui rend un graveur laser simple pour débuter ?",
        body: "La simplicité tient à trois choses : l’installation, la mise au point et le logiciel. Les machines préassemblées ou fermées comme le Creality Falcon A1C, l’Acmer K1 ou le Sculpfun iCube Ultra tournent en une demi-heure, alors qu’un cadre ouvert demande une à deux heures de montage et de réglage des courroies. Une mise au point automatique ou une simple cale évite l’échec le plus fréquent : la gravure floue. Le logiciel compte le plus sur la durée : une appli mobile ou de bureau avec une bibliothèque de matériaux suffit pour commencer, et LightBurn vaut son prix dès qu’on dessine ses propres projets. Une caméra de positionnement supprime une bonne partie des essais ratés.",
      },
      {
        heading: "Diode ou CO₂ pour un premier laser ?",
        body: "Avec un budget de débutant d’environ 1 200 $, une diode de 10 à 20W est le départ le plus sûr. Pas de refroidissement à eau, pas d’alignement de miroirs, pas de tube à remplacer, et elle grave très bien le bois, le cuir, l’ardoise et les gobelets revêtus. Un CO₂ 40W d’OMTech ou de Monport coûte à peu près autant (600 à 1 300 $) et découpe plus vite l’acrylique transparent et le bois épais, mais il faut gérer le refroidissement, aligner les miroirs et évacuer beaucoup plus de fumée. Ne choisissez le CO₂ que si les enseignes en acrylique ou la découpe régulière sont la raison de l’achat. Aucun des deux ne marque correctement le métal nu.",
      },
      {
        heading: "Quel budget prévoir pour un premier laser ?",
        body: "Comptez l’installation complète, pas seulement la machine. Une première diode à cadre ouvert correcte coûte 200 à 450 $ en 10 à 20W (Ortur Laser Master 3, Acmer P1, Creality Falcon 10W). Ajoutez 30 à 70 $ pour un plateau nid d’abeille, 50 à 150 $ pour un extracteur et sa gaine, 40 $ ou plus pour de vraies lunettes de protection et 50 à 100 $ de matériaux d’entraînement : tilleul, contreplaqué, chutes de cuir. Un module rotatif pour les gobelets ajoute 80 à 200 $. Les petites machines fermées à 200-400 $ incluent le capot et souvent un ventilateur, mais leur surface de 150 × 150 mm limite les projets. Un premier budget réaliste se situe entre 350 et 700 $ tout compris.",
      },
      {
        heading: "Les erreurs de débutant à éviter",
        body: "Ne passez jamais au laser du PVC, du vinyle ou quoi que ce soit contenant du chlore : cela dégage un gaz toxique et corrosif qui abîme aussi la machine. Évitez l’ABS et le polycarbonate, qui fondent et brûlent mal. Ne laissez jamais une découpe sans surveillance, même un instant : les flammes sur le contreplaqué sont fréquentes, gardez un extincteur à portée de main. Travailler sans ventilation dans une chambre ou un salon est un risque pour la santé. Beaucoup de débutants achètent aussi sur la foi des watts affichés : sur les places de marché bon marché, « 80W » peut signifier 5W de lumière. Enfin, testez vos réglages sur une chute avant chaque nouveau matériau, car deux panneaux du même contreplaqué peuvent réagir différemment.",
      },
      {
        heading: "Les règles de sécurité avant la première gravure",
        body: "Avec une diode à cadre ouvert, portez des lunettes certifiées pour la longueur d’onde du laser (environ 450 nm, OD5 ou plus), comme toute autre personne présente dans la pièce. Une machine fermée avec une vitre filtrante permet de regarder sans lunettes, mais vérifiez que l’ouverture du capot coupe le laser. Posez la machine sur une surface ininflammable, loin des rideaux et du papier. La fumée doit partir dehors par une gaine à la fenêtre, ou dans un purificateur prévu pour les fumées laser ; une hotte de cuisine ne suffit pas. Un enfant ne doit pas utiliser un laser seul, et mieux vaut sortir les animaux de la pièce pendant les travaux.",
      },
    ],
    de: [
      {
        heading: "Was macht einen Lasergravierer einsteigerfreundlich?",
        body: "Einfachheit hängt an drei Dingen: Einrichtung, Fokus und Software. Vormontierte oder geschlossene Maschinen wie der Creality Falcon A1C, der Acmer K1 oder der Sculpfun iCube Ultra laufen innerhalb einer halben Stunde, während offene Rahmen ein bis zwei Stunden Montage und Riemeneinstellung brauchen. Autofokus oder eine einfache Fokuslehre verhindert den häufigsten Fehler: eine unscharfe Gravur. Auf Dauer zählt die Software am meisten: Eine Smartphone- oder Desktop-App mit Materialbibliothek reicht für den Anfang, und LightBurn ist seinen Preis wert, sobald Sie eigene Projekte entwerfen. Eine Kamera zur Positionierung erspart viel Ausprobieren.",
      },
      {
        heading: "Diodenlaser oder CO₂-Laser als erster Laser?",
        body: "Bei einem Einsteigerbudget von etwa 1.200 $ ist ein Diodenlaser mit 10 bis 20 W der sicherere Start. Er braucht keine Wasserkühlung, keine Spiegeljustage und keinen Röhrenwechsel, und er graviert Holz, Leder, Schiefer und beschichtete Becher sehr gut. Ein CO₂-Laser mit 40 W von OMTech oder Monport kostet ungefähr gleich viel (600 bis 1.300 $) und schneidet transparentes Acryl und dickeres Holz schneller, verlangt aber, dass Sie sich um die Wasserkühlung kümmern, Spiegel justieren und deutlich mehr Rauch ableiten. Wählen Sie CO₂ nur, wenn Acrylschilder oder regelmäßiges Schneiden der Grund für den Kauf sind. Blankes Metall markiert keiner von beiden richtig.",
      },
      {
        heading: "Wie viel Budget sollten Sie für den ersten Laser einplanen?",
        body: "Rechnen Sie mit der gesamten Ausstattung, nicht nur mit der Maschine. Ein brauchbarer erster Diodenlaser mit offenem Rahmen kostet 200 bis 450 $ bei 10 bis 20 W (Ortur Laser Master 3, Acmer P1, Creality Falcon 10W). Dazu kommen 30 bis 70 $ für einen Wabentisch, 50 bis 150 $ für Abluftventilator und Schlauch, 40 $ oder mehr für eine ordentliche Laserschutzbrille und 50 bis 100 $ für Übungsmaterial wie Lindenholz, Sperrholz und Lederreste. Eine Drehachse für Becher kostet zusätzlich 80 bis 200 $. Kleine geschlossene Maschinen für 200 bis 400 $ haben die Abdeckung und oft einen Lüfter dabei, doch ihre Arbeitsfläche von 150 × 150 mm begrenzt die Projekte. Ein realistisches erstes Budget liegt bei 350 bis 700 $ inklusive allem.",
      },
      {
        heading: "Einsteigerfehler, die Sie vermeiden sollten",
        body: "Lasern Sie niemals PVC, Vinyl oder irgendetwas, das Chlor enthält: Dabei entsteht ein giftiges, ätzendes Gas, das auch die Maschine beschädigt. Meiden Sie ABS und Polycarbonat, die schmelzen und unsauber brennen. Lassen Sie einen Schneidauftrag nie unbeaufsichtigt, auch nicht kurz: Aufflammen bei Sperrholz ist häufig, halten Sie also einen Feuerlöscher griffbereit. Ohne Belüftung im Schlaf- oder Wohnzimmer zu arbeiten, ist ein Gesundheitsrisiko. Viele Einsteiger kaufen außerdem nach der beworbenen Wattzahl; in billigen Marktplatz-Angeboten kann „80W“ für 5 W Licht stehen. Und schließlich: Testen Sie die Einstellungen vor jedem neuen Material an einem Reststück, denn zwei Platten desselben Sperrholzes können sich unterschiedlich verhalten.",
      },
      {
        heading: "Sicherheitsgrundlagen vor der ersten Gravur",
        body: "Tragen Sie bei einem offenen Diodenlaser eine Laserschutzbrille, die für die Wellenlänge des Lasers zertifiziert ist (etwa 450 nm, OD5 oder höher), und das gilt für alle anderen Personen im Raum ebenso. Eine geschlossene Maschine mit Filterfenster erlaubt das Zusehen ohne Brille, prüfen Sie aber, ob das Öffnen des Deckels den Laser stoppt. Stellen Sie die Maschine auf eine nicht brennbare Fläche, weg von Vorhängen und Papier. Der Rauch muss über einen Abluftschlauch durchs Fenster nach draußen oder in ein Filtergerät für Laserrauch; eine Küchenabzugshaube reicht nicht. Kinder sollten einen Laser nicht allein bedienen, und Haustiere bleiben während der Arbeit besser draußen.",
      },
    ],
  },

  budget: {
    en: [
      {
        heading: "What can you really get for under $500?",
        body: "Under $200, you get 5 to 6W diodes like the Creality Falcon 5W, Ortur Aufero AL1 or Acmer S1: excellent for engraving wood, leather and slate, but limited to thin cuts, around 3 mm basswood in several passes. From $200 to $350, 10W machines such as the Sculpfun S10, and a few 20W models like the Comgrow Z1 20W, cut 3 mm plywood in one or two passes. Between $350 and $500, 20W machines such as the Acmer P1 20W or Longer Ray5 20W cut 5 to 6 mm plywood and engrave much faster. Some 40W modules dip under $500, but at that price check the frame and the module cooling carefully.",
      },
      {
        heading: "Where budget lasers cut corners",
        body: "Cheap frames use thinner aluminum profiles and softer wheels, which shows as wavy lines at high speed. Some still skip limit switches, so the machine cannot home itself and repeating a job in the same spot is harder. Air assist may be missing, or limited to a nozzle without a pump. Small enclosed machines under $300 keep a 130 to 150 mm work area. The lens is rarely protected by a replaceable window, so smoke deposits wear it out faster. None of this prevents good results, but plan for upgrades: an air pump ($50 to $100), a honeycomb bed ($30 to $70) and possibly a better exhaust fan.",
      },
      {
        heading: "How to spot fake wattage on cheap lasers",
        body: "The budget segment is where inflated numbers are most common. Marketplace listings advertising 80W, 100W or 130W for under $200 almost always describe electrical input, or simply invent a figure; the real optical output is typically 5 to 6W. Prefer brands that state optical power clearly and publish cutting tests. Another trick is 'equivalent' power: a compressed 10W spot sold as 'comparable to 40W'. Compare results on the same material and thickness instead, ideally from independent reviews, and check the module's model number when the seller gives it.",
      },
      {
        heading: "Is a used laser a better deal than a new cheap one?",
        body: "Often, yes. Discontinued 10 and 20W models like the Sculpfun S9, Atomstack A5 Pro 20W or Ortur Laser Master 2 Pro sell second-hand for roughly $100 to $250 and outperform many new sub-$200 machines. Check that the module engraves a clean test square, the lens is clear, the belts are tight and the controller connects to LightBurn or LaserGRBL. Ask whether the air assist and honeycomb bed are included, since they cost $80 to $170 new. Avoid modules of unknown origin and units with scorched wiring. Replacement modules for these common frames are still easy to buy.",
      },
    ],
    fr: [
      {
        heading: "Que peut-on vraiment avoir pour moins de 500 $ ?",
        body: "Sous 200 $, on trouve des diodes de 5 à 6W comme le Creality Falcon 5W, l’Ortur Aufero AL1 ou l’Acmer S1 : excellentes pour graver le bois, le cuir et l’ardoise, mais limitées en découpe, environ 3 mm de tilleul en plusieurs passes. De 200 à 350 $, les machines 10W comme le Sculpfun S10, et quelques 20W comme le Comgrow Z1 20W, découpent du contreplaqué de 3 mm en une ou deux passes. Entre 350 et 500 $, les 20W comme l’Acmer P1 20W ou le Longer Ray5 20W découpent 5 à 6 mm de contreplaqué et gravent bien plus vite. Certains modules 40W passent sous 500 $, mais à ce prix vérifiez de près le cadre et le refroidissement du module.",
      },
      {
        heading: "Où les lasers pas chers font des économies",
        body: "Les cadres bon marché utilisent des profilés d’aluminium plus fins et des roues plus souples, ce qui se voit en lignes ondulées à grande vitesse. Certains font encore l’impasse sur les capteurs de fin de course : la machine ne peut pas revenir à son origine, et reprendre un travail au même endroit devient plus difficile. L’assistance d’air peut manquer, ou se limiter à une buse sans pompe. Les petites machines fermées sous 300 $ gardent une surface de 130 à 150 mm. La lentille est rarement protégée par une vitre remplaçable, et les dépôts de fumée l’usent plus vite. Rien de tout cela n’empêche de bons résultats, mais prévoyez des améliorations : une pompe à air (50 à 100 $), un plateau nid d’abeille (30 à 70 $) et peut-être un meilleur extracteur.",
      },
      {
        heading: "Comment repérer les faux watts sur les lasers pas chers",
        body: "C’est dans l’entrée de gamme que les chiffres gonflés sont les plus fréquents. Les annonces des places de marché qui affichent 80W, 100W ou 130W pour moins de 200 $ décrivent presque toujours la puissance électrique, quand le chiffre n’est pas simplement inventé ; la puissance optique réelle tourne autour de 5 à 6W. Privilégiez les marques qui indiquent clairement la puissance optique et publient des tests de découpe. Autre astuce : la puissance « équivalente », un point compressé de 10W vendu comme « comparable à 40W ». Comparez plutôt les résultats sur le même matériau et la même épaisseur, idéalement dans des tests indépendants, et vérifiez la référence du module quand le vendeur la donne.",
      },
      {
        heading: "Un laser d’occasion vaut-il mieux qu’un neuf bon marché ?",
        body: "Souvent, oui. Des modèles 10 et 20W arrêtés comme le Sculpfun S9, l’Atomstack A5 Pro 20W ou l’Ortur Laser Master 2 Pro se revendent environ 100 à 250 $ et font mieux que beaucoup de machines neuves à moins de 200 $. Vérifiez que le module grave un carré de test net, que la lentille est propre, que les courroies sont tendues et que le contrôleur se connecte à LightBurn ou LaserGRBL. Demandez si l’assistance d’air et le plateau nid d’abeille sont inclus, car ils coûtent 80 à 170 $ neufs. Fuyez les modules d’origine inconnue et les machines aux câbles brûlés. Les modules de rechange pour ces cadres répandus restent faciles à trouver.",
      },
    ],
    de: [
      {
        heading: "Was bekommen Sie für unter 500 $ wirklich?",
        body: "Unter 200 $ bekommen Sie Diodenlaser mit 5 bis 6 W wie den Creality Falcon 5W, den Ortur Aufero AL1 oder den Acmer S1: hervorragend zum Gravieren von Holz, Leder und Schiefer, beim Schneiden aber auf dünnes Material begrenzt, etwa 3 mm Lindenholz in mehreren Durchgängen. Von 200 bis 350 $ schneiden 10-W-Maschinen wie der Sculpfun S10 und einige 20-W-Modelle wie der Comgrow Z1 20W 3 mm Sperrholz in ein oder zwei Durchgängen. Zwischen 350 und 500 $ schneiden 20-W-Maschinen wie der Acmer P1 20W oder der Longer Ray5 20W 5 bis 6 mm Sperrholz und gravieren deutlich schneller. Manche 40-W-Module fallen unter 500 $, doch prüfen Sie bei diesem Preis Rahmen und Modulkühlung genau.",
      },
      {
        heading: "Wo günstige Laser sparen",
        body: "Günstige Rahmen nutzen dünnere Aluminiumprofile und weichere Rollen, was sich bei hoher Geschwindigkeit in welligen Linien zeigt. Manche verzichten noch auf Endschalter, sodass die Maschine keine Referenzfahrt machen kann und sich ein Auftrag schwerer an derselben Stelle wiederholen lässt. Air Assist (Luftunterstützung) kann fehlen oder sich auf eine Düse ohne Pumpe beschränken. Kleine geschlossene Maschinen unter 300 $ bleiben bei einer Arbeitsfläche von 130 bis 150 mm. Die Linse ist selten durch ein austauschbares Schutzglas geschützt, daher nutzen Rauchablagerungen sie schneller ab. Nichts davon verhindert gute Ergebnisse, aber planen Sie Nachrüstungen ein: eine Luftpumpe (50 bis 100 $), einen Wabentisch (30 bis 70 $) und eventuell einen besseren Abluftventilator.",
      },
      {
        heading: "So erkennen Sie geschönte Wattangaben bei günstigen Lasern",
        body: "Im Budgetsegment sind aufgeblähte Zahlen am häufigsten. Marktplatz-Angebote, die 80 W, 100 W oder 130 W für unter 200 $ bewerben, beschreiben fast immer die elektrische Eingangsleistung oder erfinden schlicht eine Zahl; die echte optische Leistung liegt meist bei 5 bis 6 W. Bevorzugen Sie Marken, die die optische Leistung klar angeben und Schneidtests veröffentlichen. Ein weiterer Trick ist die „äquivalente“ Leistung: ein komprimierter 10-W-Fokuspunkt, der als „vergleichbar mit 40 W“ verkauft wird. Vergleichen Sie stattdessen Ergebnisse auf demselben Material und in derselben Stärke, idealerweise aus unabhängigen Tests, und prüfen Sie die Modellnummer des Moduls, wenn der Verkäufer sie angibt.",
      },
      {
        heading: "Ist ein gebrauchter Laser ein besseres Geschäft als ein neuer günstiger?",
        body: "Oft ja. Eingestellte Modelle mit 10 und 20 W wie der Sculpfun S9, der Atomstack A5 Pro 20W oder der Ortur Laser Master 2 Pro werden gebraucht für etwa 100 bis 250 $ verkauft und übertreffen viele neue Maschinen unter 200 $. Prüfen Sie, ob das Modul ein sauberes Testquadrat graviert, die Linse klar ist, die Riemen straff sitzen und sich der Controller mit LightBurn oder LaserGRBL verbindet. Fragen Sie, ob Air Assist und Wabentisch dabei sind, denn neu kosten sie 80 bis 170 $. Meiden Sie Module unbekannter Herkunft und Geräte mit verschmorter Verkabelung. Ersatzmodule für diese verbreiteten Rahmen sind weiterhin leicht zu bekommen.",
      },
    ],
  },

  cutting: {
    en: [
      {
        heading: "What really determines laser cutting performance?",
        body: "Optical power is the starting point, but three other factors decide how thick and how fast you cut. Wavelength: CO₂ at 10.6 µm cuts acrylic of any color and thick wood faster than a diode of similar power, and diodes cannot cut clear acrylic at all. Beam quality: a compressed diode spot cuts deeper per watt, but the beam cone leaves angled edges on thick stock. Air assist: a strong pump of 30 L/min or more, or a compressor, clears smoke from the kerf and limits charring. The bed and focus matter too: a honeycomb or blade bed, and the option to set focus inside the material, help on thick cuts.",
      },
      {
        heading: "How thick can each type of laser cut?",
        body: "Typical figures on good basswood or birch plywood with air assist, in one to three passes: a 20W diode cuts 5 to 6 mm plywood and 8 to 10 mm basswood. A 40W diode reaches around 10 mm plywood, more in many passes, with darker edges. A 40W CO₂ of the K40 class cuts about 6 mm plywood and 5 to 6 mm acrylic. A 55W CO₂ such as the xTool P2S or Gweike Cloud handles 8 to 10 mm acrylic and 10 mm plywood. 80 to 100W CO₂ machines cut 15 mm acrylic and more in one or two passes. Maximum claims usually assume soft wood and many passes; expect less on hardwood and cheap plywood.",
      },
      {
        heading: "Price and work area for a cutting machine",
        body: "For cutting, bed size counts as much as power, because sheet stock comes in large formats. Open-frame 20 to 40W diodes cost $350 to $1,100 with about 400 × 400 mm areas; large frames like the Sculpfun S30 Ultra (590 × 595 mm) or the Sculpfun S70 Max and Atomstack A70 Max (830 × 800 mm) run from $450 to $3,000. Desktop CO₂ cutters at $1,600 to $5,000 offer 500 × 300 to 710 × 360 mm, often with a pass-through slot for longer pieces. The xTool P3 reaches 915 × 458 mm at 80W. Check whether a riser kit exists if you plan to cut or engrave thick blanks.",
      },
      {
        heading: "Common pitfalls when buying a laser for cutting",
        body: "Maximum cut claims are usually best cases on soft basswood with many passes; look for single-pass figures on plywood. Thick diode cuts are slow: 10 mm in several passes can take many times longer than on a 55W CO₂. Cutting produces far more smoke than engraving, so a weak fan becomes the bottleneck. An aquarium-style air pump is fine for engraving but weak for thick wood. Fire risk rises with cutting: flare-ups happen on plywood and MDF, so stay with the machine and keep an extinguisher close. Plywood and MDF glues vary widely; buy laser-grade sheets for predictable results.",
      },
      {
        heading: "Diode or CO₂ for a cutting-focused workshop?",
        body: "If you mostly cut wood under 6 mm and engrave from time to time, a 20 to 40W diode is cheaper to buy and to run, and easy to set up in a garage. If acrylic signs, earrings or cake toppers in clear or colored acrylic, or regular 6 to 12 mm wood, are part of the work, a 50 to 60W CO₂ pays for itself in time saved and cleaner edges. For large signs or furniture parts, look at bed size first: an 80W CO₂ like the xTool P3 or a 90W OMTech cabinet. Leather and fabric cut well on both; CO₂ leaves less soot on light-colored materials.",
      },
    ],
    fr: [
      {
        heading: "Qu’est-ce qui détermine vraiment les performances de découpe ?",
        body: "La puissance optique est le point de départ, mais trois autres facteurs décident de l’épaisseur et de la vitesse. La longueur d’onde : le CO₂ à 10,6 µm découpe l’acrylique de toutes les couleurs et le bois épais plus vite qu’une diode de puissance comparable, et la diode ne découpe pas du tout l’acrylique transparent. La qualité du faisceau : un point de diode compressé coupe plus profond par watt, mais le cône du faisceau laisse des chants en biais sur les fortes épaisseurs. L’assistance d’air : une pompe puissante de 30 L/min ou plus, ou un compresseur, chasse la fumée de la saignée et limite le noircissement. Le plateau et la mise au point comptent aussi : un nid d’abeille ou des lames, et la possibilité de focaliser dans la matière, aident sur les découpes épaisses.",
      },
      {
        heading: "Quelle épaisseur peut découper chaque type de laser ?",
        body: "Valeurs typiques sur du bon tilleul ou du contreplaqué de bouleau avec assistance d’air, en une à trois passes : une diode 20W découpe 5 à 6 mm de contreplaqué et 8 à 10 mm de tilleul. Une diode 40W atteint environ 10 mm de contreplaqué, davantage en de nombreuses passes, avec des chants plus sombres. Un CO₂ 40W de type K40 découpe environ 6 mm de contreplaqué et 5 à 6 mm d’acrylique. Un CO₂ 55W comme le xTool P2S ou le Gweike Cloud passe 8 à 10 mm d’acrylique et 10 mm de contreplaqué. Les CO₂ de 80 à 100W découpent 15 mm d’acrylique et plus en une ou deux passes. Les maximums annoncés supposent souvent du bois tendre et de nombreuses passes : comptez moins sur bois dur et contreplaqué bas de gamme.",
      },
      {
        heading: "Prix et surface de travail d’une machine de découpe",
        body: "En découpe, la surface compte autant que la puissance, car les panneaux sont vendus en grands formats. Les diodes à cadre ouvert de 20 à 40W coûtent 350 à 1 100 $ pour environ 400 × 400 mm ; les grands cadres comme le Sculpfun S30 Ultra (590 × 595 mm) ou les Sculpfun S70 Max et Atomstack A70 Max (830 × 800 mm) vont de 450 à 3 000 $. Les découpeuses CO₂ de bureau à 1 600-5 000 $ offrent de 500 × 300 à 710 × 360 mm, souvent avec une fente traversante pour les pièces longues. Le xTool P3 atteint 915 × 458 mm en 80W. Vérifiez qu’un kit de rehausse existe si vous comptez découper ou graver des pièces épaisses.",
      },
      {
        heading: "Les pièges fréquents quand on achète pour découper",
        body: "Les épaisseurs maximales annoncées sont en général des cas idéaux, sur du tilleul tendre en de nombreuses passes ; cherchez des résultats en une passe sur du contreplaqué. Une découpe épaisse à la diode est lente : 10 mm en plusieurs passes peut prendre bien plus de temps que sur un CO₂ 55W. La découpe produit beaucoup plus de fumée que la gravure, et un extracteur faible devient le facteur limitant. Une pompe d’aquarium suffit pour graver, pas pour le bois épais. Le risque d’incendie augmente : les flammes sont courantes sur le contreplaqué et le MDF, restez près de la machine et gardez un extincteur à côté. Les colles du contreplaqué et du MDF varient énormément ; achetez des panneaux qualité laser pour des résultats prévisibles.",
      },
      {
        heading: "Diode ou CO₂ pour un atelier tourné vers la découpe ?",
        body: "Si vous découpez surtout du bois de moins de 6 mm et gravez de temps en temps, une diode de 20 à 40W coûte moins cher à l’achat comme à l’usage et s’installe facilement dans un garage. Si les enseignes, boucles d’oreilles ou décorations de gâteau en acrylique transparent ou coloré, ou le bois de 6 à 12 mm, font partie du travail, un CO₂ de 50 à 60W se rentabilise en temps gagné et en chants plus propres. Pour de grandes enseignes ou des pièces de mobilier, regardez d’abord la surface : un CO₂ 80W comme le xTool P3 ou une armoire OMTech 90W. Le cuir et le tissu se découpent bien avec les deux ; le CO₂ laisse moins de suie sur les matières claires.",
      },
    ],
    de: [
      {
        heading: "Was bestimmt die Schneidleistung eines Lasers wirklich?",
        body: "Die optische Leistung ist der Ausgangspunkt, doch drei weitere Faktoren entscheiden, wie dick und wie schnell Sie schneiden. Die Wellenlänge: CO₂ mit 10,6 µm schneidet Acryl jeder Farbe und dickes Holz schneller als ein Diodenlaser ähnlicher Leistung, und Diodenlaser können transparentes Acryl überhaupt nicht schneiden. Die Strahlqualität: Ein komprimierter Dioden-Fokuspunkt schneidet pro Watt tiefer, doch der Strahlkegel hinterlässt bei dickem Material schräge Kanten. Air Assist (Luftunterstützung): Eine kräftige Pumpe mit 30 L/min oder mehr oder ein Kompressor bläst den Rauch aus der Schnittfuge und begrenzt das Verkohlen. Auch Arbeitstisch und Fokus spielen eine Rolle: Ein Waben- oder Lamellentisch und die Möglichkeit, den Fokus ins Material zu legen, helfen bei dicken Schnitten.",
      },
      {
        heading: "Wie dick kann jeder Lasertyp schneiden?",
        body: "Typische Werte bei gutem Lindenholz oder Birkensperrholz mit Air Assist, in ein bis drei Durchgängen: Ein 20-W-Diodenlaser schneidet 5 bis 6 mm Sperrholz und 8 bis 10 mm Lindenholz. Ein 40-W-Diodenlaser schafft etwa 10 mm Sperrholz, mit vielen Durchgängen mehr, bei dunkleren Kanten. Ein 40-W-CO₂-Laser der K40-Klasse schneidet etwa 6 mm Sperrholz und 5 bis 6 mm Acryl. Ein 55-W-CO₂-Laser wie der xTool P2S oder der Gweike Cloud schafft 8 bis 10 mm Acryl und 10 mm Sperrholz. CO₂-Maschinen mit 80 bis 100 W schneiden 15 mm Acryl und mehr in ein oder zwei Durchgängen. Maximalangaben setzen meist Weichholz und viele Durchgänge voraus; bei Hartholz und billigem Sperrholz sollten Sie mit weniger rechnen.",
      },
      {
        heading: "Preis und Arbeitsfläche einer Schneidmaschine",
        body: "Beim Schneiden zählt die Größe des Arbeitstischs so viel wie die Leistung, denn Plattenmaterial gibt es in großen Formaten. Diodenlaser mit offenem Rahmen und 20 bis 40 W kosten 350 bis 1.100 $ bei Arbeitsflächen von etwa 400 × 400 mm; große Rahmen wie der Sculpfun S30 Ultra (590 × 595 mm) oder der Sculpfun S70 Max und der Atomstack A70 Max (830 × 800 mm) liegen zwischen 450 und 3.000 $. Desktop-CO₂-Laserschneider für 1.600 bis 5.000 $ bieten 500 × 300 bis 710 × 360 mm, oft mit einem Durchreicheschlitz für längere Teile. Der xTool P3 erreicht 915 × 458 mm bei 80 W. Prüfen Sie, ob es ein Set mit Erhöhungsfüßen gibt, wenn Sie dicke Rohlinge schneiden oder gravieren wollen.",
      },
      {
        heading: "Häufige Fallstricke beim Kauf eines Lasers zum Schneiden",
        body: "Maximale Schneidangaben sind meist Idealfälle mit weichem Lindenholz und vielen Durchgängen; achten Sie auf Werte für einen einzigen Durchgang in Sperrholz. Dicke Schnitte mit dem Diodenlaser sind langsam: 10 mm in mehreren Durchgängen können ein Vielfaches der Zeit eines 55-W-CO₂-Lasers dauern. Schneiden erzeugt weit mehr Rauch als Gravieren, daher wird ein schwacher Ventilator zum Engpass. Eine Luftpumpe im Aquarium-Stil genügt zum Gravieren, ist für dickes Holz aber zu schwach. Die Brandgefahr steigt beim Schneiden: Bei Sperrholz und MDF kommt es zu Aufflammen, bleiben Sie also bei der Maschine und halten Sie einen Feuerlöscher bereit. Die Leime in Sperrholz und MDF unterscheiden sich stark; kaufen Sie lasergeeignete Platten für vorhersehbare Ergebnisse.",
      },
      {
        heading: "Diodenlaser oder CO₂-Laser für eine Werkstatt mit Schneid-Schwerpunkt?",
        body: "Wenn Sie vor allem Holz unter 6 mm schneiden und hin und wieder gravieren, ist ein Diodenlaser mit 20 bis 40 W günstiger in Anschaffung und Betrieb und lässt sich leicht in einer Garage aufstellen. Gehören Schilder, Ohrringe oder Tortenaufsätze aus transparentem oder farbigem Acryl oder regelmäßig Holz mit 6 bis 12 mm zur Arbeit, macht sich ein CO₂-Laser mit 50 bis 60 W durch Zeitersparnis und sauberere Kanten bezahlt. Bei großen Schildern oder Möbelteilen schauen Sie zuerst auf die Größe des Arbeitstischs: ein CO₂-Laser mit 80 W wie der xTool P3 oder eine OMTech-Gehäusemaschine mit 90 W. Leder und Stoff lassen sich mit beiden gut schneiden; CO₂ hinterlässt auf hellen Materialien weniger Ruß.",
      },
    ],
  },

  "small-business": {
    en: [
      {
        heading: "What matters when a laser has to make money?",
        body: "Throughput, uptime and consistency. A machine that engraves a cutting board in 6 minutes instead of 20 triples your daily capacity. Reliability counts more than peak specs: a stopped laser in the holiday season costs orders. Check spare-parts availability, warranty length and support response, and whether common parts such as the lens, belts, tube or module can be swapped by you. Consistency means the same result on the hundredth piece: a camera for alignment, a repeatable jig and stable focus. The software must also handle batch work: arrays, variable text for names and serial numbers, and saved material settings.",
      },
      {
        heading: "Which laser for which product?",
        body: "Wood signs, coasters and cutting boards: a 20 to 40W enclosed diode or a 50 to 60W CO₂. Acrylic earrings, signs and cake toppers: CO₂, since diodes cannot cut clear acrylic. Tumblers, pet tags, jewelry, knives and tools: a fiber or MOPA galvo, which marks small metal items in seconds rather than minutes. Small leather and wood items in volume: a galvo diode or hybrid like the xTool F2 or F1 Ultra, much faster than a gantry on small engravings. Many shops end up with two machines: a CO₂ or diode for cutting, and a fiber galvo for metal.",
      },
      {
        heading: "Budget and return on investment for a laser business",
        body: "Entry production setups start around $1,300 to $2,500: a 20W fiber like the Commarker B4 or Gweike G2, a Gweike Cloud CO₂, or an enclosed 40W diode. Shops built around one serious machine spend $3,000 to $5,000 on an xTool P2S, an OMTech Polar 2 or a 60W MOPA. Do the math per item: blank, machine time, packaging and platform fees. A $20 engraved tumbler with a $6 blank and 15% fees leaves about $11; a $1,500 fiber is paid back after roughly 140 sales, before counting your time. Design, listing and customer messages are usually the real limit, not the laser.",
      },
      {
        heading: "Hidden costs of running a laser business",
        body: "In a rented space where you cannot duct outside, a fume filter unit costs $400 to $1,000, plus replacement filters. CO₂ tubes, lenses and mirrors are consumables. A rotary attachment is close to mandatory for tumbler and glassware products. Software can add recurring fees: some vendors lock features behind a subscription, such as Glowforge Premium, while LightBurn is a one-time license with optional paid updates. Check insurance and local rules for running a laser at home or in commercial premises, and keep a stock of blanks, since supplier delays often hurt more than a slow machine.",
      },
      {
        heading: "Buying a used laser for a business",
        body: "A used machine can halve the startup cost, but downtime hurts more when orders are waiting. Prefer models with a large owner base and parts still available: the Glowforge Pro, xTool P2 or Monport 55W CO₂ are discontinued but widely used. For fibers, check the source brand and power on its label (JPT, Raycus, MAX), and test a marking across the full field to spot weak corners. For CO₂, assume the tube may need replacing soon. Ask for the original invoice for warranty and resale, and make sure the software account or license transfers with the machine.",
      },
    ],
    fr: [
      {
        heading: "Qu’est-ce qui compte quand un laser doit rapporter de l’argent ?",
        body: "La cadence, la disponibilité et la régularité. Une machine qui grave une planche à découper en 6 minutes au lieu de 20 triple votre capacité journalière. La fiabilité compte plus que les chiffres de pointe : un laser en panne pendant les fêtes, ce sont des commandes perdues. Regardez la disponibilité des pièces, la durée de garantie, la réactivité du support, et si les pièces courantes (lentille, courroies, tube, module) se changent soi-même. La régularité, c’est le même résultat sur la centième pièce : caméra d’alignement, gabarit reproductible, mise au point stable. Le logiciel doit aussi gérer les séries : duplication en grille, texte variable pour les prénoms et numéros de série, réglages de matériaux enregistrés.",
      },
      {
        heading: "Quel laser pour quel produit ?",
        body: "Enseignes en bois, sous-verres et planches à découper : une diode fermée de 20 à 40W ou un CO₂ de 50 à 60W. Boucles d’oreilles, enseignes et décorations de gâteau en acrylique : un CO₂, la diode ne découpant pas l’acrylique transparent. Gobelets, médailles pour animaux, bijoux, couteaux et outils : un galvo fibre ou MOPA, qui marque les petits objets métalliques en secondes plutôt qu’en minutes. Petits objets en cuir et en bois en volume : une diode galvo ou un hybride comme le xTool F2 ou le F1 Ultra, bien plus rapides qu’un portique sur les petites gravures. Beaucoup d’ateliers finissent avec deux machines : un CO₂ ou une diode pour la découpe, et un galvo fibre pour le métal.",
      },
      {
        heading: "Budget et rentabilité d’une activité laser",
        body: "Une première installation de production commence vers 1 300 à 2 500 $ : une fibre 20W comme le Commarker B4 ou le Gweike G2, un CO₂ Gweike Cloud ou une diode fermée 40W. Les ateliers bâtis autour d’une machine sérieuse investissent 3 000 à 5 000 $ dans un xTool P2S, un OMTech Polar 2 ou une MOPA 60W. Faites le calcul à la pièce : support vierge, temps machine, emballage et frais de plateforme. Un gobelet gravé vendu 20 $, avec un support à 6 $ et 15 % de frais, laisse environ 11 $ ; une fibre à 1 500 $ est remboursée après environ 140 ventes, sans compter votre temps. La conception, les annonces et les messages clients sont généralement la vraie limite, pas le laser.",
      },
      {
        heading: "Les coûts cachés d’une activité laser",
        body: "Dans un local loué où l’on ne peut pas évacuer dehors, un purificateur de fumées coûte 400 à 1 000 $, plus les filtres de rechange. Tubes CO₂, lentilles et miroirs sont des consommables. Un module rotatif est presque obligatoire pour les gobelets et la verrerie. Le logiciel peut ajouter des frais récurrents : certaines marques réservent des fonctions à un abonnement, comme Glowforge Premium, alors que LightBurn est une licence à payer une fois, avec mises à jour payantes facultatives. Renseignez-vous sur l’assurance et les règles locales pour faire tourner un laser chez soi ou dans un local commercial, et gardez un stock de supports vierges : les retards fournisseurs pénalisent souvent plus qu’une machine lente.",
      },
      {
        heading: "Acheter d’occasion pour une activité professionnelle",
        body: "Une machine d’occasion peut diviser par deux l’investissement de départ, mais une panne coûte plus cher quand des commandes attendent. Préférez des modèles très répandus dont les pièces restent disponibles : le Glowforge Pro, le xTool P2 ou le Monport 55W CO₂ sont arrêtés mais largement utilisés. Pour une fibre, vérifiez la marque et la puissance de la source sur son étiquette (JPT, Raycus, MAX), et faites un marquage sur tout le champ pour repérer des coins faibles. Pour un CO₂, partez du principe que le tube devra bientôt être changé. Demandez la facture d’origine pour la garantie et la revente, et assurez-vous que le compte logiciel ou la licence suit la machine.",
      },
    ],
    de: [
      {
        heading: "Worauf es ankommt, wenn ein Laser Geld verdienen muss",
        body: "Durchsatz, Verfügbarkeit und gleichbleibende Ergebnisse. Eine Maschine, die ein Schneidebrett in 6 statt 20 Minuten graviert, verdreifacht Ihre Tageskapazität. Zuverlässigkeit zählt mehr als Spitzenwerte im Datenblatt: Ein stillstehender Laser im Weihnachtsgeschäft kostet Aufträge. Prüfen Sie die Verfügbarkeit von Ersatzteilen, die Garantiedauer und die Reaktionszeit des Supports, und ob Sie gängige Teile wie Linse, Riemen, Röhre oder Modul selbst tauschen können. Gleichbleibend heißt: dasselbe Ergebnis beim hundertsten Stück, also eine Kamera zur Ausrichtung, eine wiederholgenaue Vorrichtung und ein stabiler Fokus. Die Software muss außerdem Serienarbeit beherrschen: Anordnungen im Raster, variablen Text für Namen und Seriennummern und gespeicherte Materialeinstellungen.",
      },
      {
        heading: "Welcher Laser für welches Produkt?",
        body: "Holzschilder, Untersetzer und Schneidebretter: ein Diodenlaser mit Gehäuse und 20 bis 40 W oder ein CO₂-Laser mit 50 bis 60 W. Ohrringe, Schilder und Tortenaufsätze aus Acryl: CO₂, da Diodenlaser kein transparentes Acryl schneiden können. Becher, Haustiermarken, Schmuck, Messer und Werkzeuge: ein Faser- oder MOPA-Galvo, der kleine Metallteile in Sekunden statt Minuten markiert. Kleine Leder- und Holzartikel in Stückzahl: ein Galvo-Diodenlaser oder Hybrid wie der xTool F2 oder F1 Ultra, bei kleinen Gravuren viel schneller als ein Portal. Viele Werkstätten landen bei zwei Maschinen: einem CO₂- oder Diodenlaser zum Schneiden und einem Faser-Galvo für Metall.",
      },
      {
        heading: "Budget und Rentabilität eines Lasergeschäfts",
        body: "Ein Einstieg in die Produktion beginnt bei etwa 1.300 bis 2.500 $: ein 20-W-Faserlaser wie der Commarker B4 oder der Gweike G2, ein CO₂-Laser wie der Gweike Cloud oder ein Diodenlaser mit Gehäuse und 40 W. Werkstätten, die auf eine ernsthafte Maschine setzen, geben 3.000 bis 5.000 $ für einen xTool P2S, einen OMTech Polar 2 oder einen MOPA mit 60 W aus. Rechnen Sie pro Stück: Rohling, Maschinenzeit, Verpackung und Plattformgebühren. Ein gravierter Becher für 20 $ mit einem Rohling für 6 $ und 15 % Gebühren lässt etwa 11 $ übrig; ein Faserlaser für 1.500 $ ist nach rund 140 Verkäufen bezahlt, Ihre Zeit noch nicht eingerechnet. Die eigentliche Grenze sind meist Design, Angebotstexte und Kundennachrichten, nicht der Laser.",
      },
      {
        heading: "Versteckte Kosten eines Lasergeschäfts",
        body: "In gemieteten Räumen, in denen Sie keine Abluft nach draußen führen können, kostet ein Rauchfiltergerät 400 bis 1.000 $, dazu kommen Ersatzfilter. CO₂-Röhren, Linsen und Spiegel sind Verbrauchsteile. Ein Rotationsaufsatz ist für Becher und Glaswaren nahezu Pflicht. Software kann laufende Kosten verursachen: Manche Hersteller schalten Funktionen nur im Abo frei, etwa bei Glowforge Premium, während LightBurn eine einmalige Lizenz mit optionalen kostenpflichtigen Updates ist. Klären Sie Versicherung und örtliche Vorschriften für den Laserbetrieb zu Hause oder in Gewerberäumen, und halten Sie einen Vorrat an Rohlingen bereit, denn Lieferverzögerungen schaden oft mehr als eine langsame Maschine.",
      },
      {
        heading: "Einen gebrauchten Laser für das Geschäft kaufen",
        body: "Eine gebrauchte Maschine kann die Startkosten halbieren, doch Ausfallzeiten schmerzen mehr, wenn Aufträge warten. Bevorzugen Sie Modelle mit großer Nutzerbasis, für die es noch Ersatzteile gibt: Der Glowforge Pro, der xTool P2 oder der Monport 55W CO₂ sind eingestellt, aber weit verbreitet. Prüfen Sie bei Faserlasern Marke und Leistung der Quelle auf dem Typenschild (JPT, Raycus, MAX) und testen Sie eine Markierung über das gesamte Feld, um schwache Ecken zu erkennen. Gehen Sie bei CO₂ davon aus, dass die Röhre bald ersetzt werden muss. Lassen Sie sich die Originalrechnung für Garantie und Wiederverkauf geben, und stellen Sie sicher, dass Softwarekonto oder Lizenz mit der Maschine übertragen werden.",
      },
    ],
  },

  "enclosed-lasers": {
    en: [
      {
        heading: "Does an enclosed laser mean Class 1 laser safety?",
        body: "Not always. A true Class 1 machine combines a closed cover, a filtered viewing window and an interlock that cuts the beam when the lid opens; the xTool S1 is sold as Class 1, for example. Many enclosed machines are only partly closed, use a tinted window of unknown rating, or are Class 4 lasers inside a box. Budget 40W CO₂ cabinets from OMTech and Monport have lids, but their interlocks and windows are basic. Check the stated laser class, the presence of a lid switch and an emergency stop. A tent around an open frame helps with smoke, but it is not a safety enclosure.",
      },
      {
        heading: "Do enclosed lasers still need ventilation?",
        body: "Yes. The cover keeps smoke inside, but it still has to go somewhere. Most enclosed machines have an exhaust port for a 4-inch duct to a window, which remains the cheapest and most effective setup. Without a window, a dedicated fume purifier costs roughly $300 to $1,000 and needs replacement filters every few weeks to months depending on use, which becomes a running cost. Several brands sell matching purifiers. Cutting thick wood or acrylic clogs filters much faster than light engraving. In a flat, also consider the noise of the exhaust fan, which runs for the whole job.",
      },
      {
        heading: "Enclosed diode or enclosed CO₂: prices and sizes",
        body: "Small enclosed diodes such as the Acmer K1, Creality Falcon A1C or Sculpfun iCube Ultra cost $180 to $500 and engrave objects up to about 150 × 150 mm. Mid-size enclosed diodes with 400 × 300 to 500 × 330 mm areas run $500 to $2,000: Sculpfun E1, Atezr P2, Acmer P3 and WeCreat Vision, with the xTool S1 at the top ($1,000 to $3,050). Compact CO₂ cabinets start at $600 with 40W blue boxes, then $1,650 to $2,550 for the Gweike Cloud and $2,900 to $5,000 for the Atomstack Hurricane or xTool P2S. For acrylic or production cutting, CO₂ is worth the extra; for engraving gifts, an enclosed diode is enough.",
      },
      {
        heading: "Who should choose an enclosed laser?",
        body: "Anyone working indoors with family, children, pets or housemates nearby. An enclosure contains reflections and flare-ups, keeps smoke under control and lets others watch through a rated window without glasses. It also keeps dust off the rails and lowers noise a little. The trade-offs: a smaller work area for the price, a heavier and bulkier machine, and less room for tall objects unless the base plate can be removed for a riser. If you mostly engrave large panels or need a rotary for long items, check the internal height and pass-through options before buying.",
      },
      {
        heading: "What to check on a mid-range enclosed machine",
        body: "A camera for positioning saves a lot of time when the lid is closed and the work is hard to see. Check the internal clearance, and whether a riser or removable base takes thicker objects. Flame detection with automatic stop is useful on long jobs. Make sure the built-in exhaust fan is strong enough for cutting, or plan an inline booster. Look at the software: brand apps are easy, LightBurn gives more control, and cloud-only software stops working without internet and can change its terms. Finally, the viewing window should state its optical density at the laser's wavelength.",
      },
    ],
    fr: [
      {
        heading: "Un laser fermé est-il forcément un laser de classe 1 ?",
        body: "Pas toujours. Une vraie machine de classe 1 combine un capot fermé, une vitre filtrante et une sécurité qui coupe le faisceau à l’ouverture ; le xTool S1, par exemple, est vendu en classe 1. Beaucoup de machines fermées ne le sont qu’en partie, ont une vitre teintée sans indice déclaré, ou sont des lasers de classe 4 placés dans une boîte. Les armoires CO₂ 40W bon marché d’OMTech et Monport ont un capot, mais leurs sécurités et leur vitre restent basiques. Vérifiez la classe laser annoncée, la présence d’un contacteur de capot et d’un arrêt d’urgence. Une tente autour d’un cadre ouvert aide pour la fumée, mais ce n’est pas un caisson de sécurité.",
      },
      {
        heading: "Un laser fermé a-t-il besoin de ventilation ?",
        body: "Oui. Le capot garde la fumée à l’intérieur, mais elle doit bien sortir quelque part. La plupart des machines fermées ont une sortie pour une gaine de 100 mm vers une fenêtre, qui reste la solution la moins chère et la plus efficace. Sans fenêtre, un purificateur de fumées dédié coûte environ 300 à 1 000 $ et demande des filtres de rechange toutes les quelques semaines à quelques mois selon l’usage, ce qui devient un coût récurrent. Plusieurs marques vendent des purificateurs assortis. La découpe de bois épais ou d’acrylique encrasse les filtres bien plus vite qu’une gravure légère. En appartement, pensez aussi au bruit de l’extracteur, qui tourne pendant toute la durée du travail.",
      },
      {
        heading: "Diode fermée ou CO₂ fermé : prix et tailles",
        body: "Les petites diodes fermées comme l’Acmer K1, le Creality Falcon A1C ou le Sculpfun iCube Ultra coûtent 180 à 500 $ et gravent des objets jusqu’à environ 150 × 150 mm. Les diodes fermées intermédiaires, de 400 × 300 à 500 × 330 mm, vont de 500 à 2 000 $ : Sculpfun E1, Atezr P2, Acmer P3 et WeCreat Vision, avec le xTool S1 en haut de gamme (1 000 à 3 050 $). Les armoires CO₂ compactes commencent à 600 $ avec les « boîtes bleues » 40W, puis 1 650 à 2 550 $ pour le Gweike Cloud et 2 900 à 5 000 $ pour l’Atomstack Hurricane ou le xTool P2S. Pour l’acrylique ou la découpe en série, le CO₂ vaut le surcoût ; pour graver des cadeaux, une diode fermée suffit.",
      },
      {
        heading: "À qui s’adresse un laser fermé ?",
        body: "À tous ceux qui travaillent à l’intérieur avec de la famille, des enfants, des animaux ou des colocataires à proximité. Le caisson contient les reflets et les départs de flamme, maîtrise la fumée et permet de regarder sans lunettes à travers une vitre certifiée. Il protège aussi les rails de la poussière et réduit un peu le bruit. Les contreparties : une surface plus petite pour le prix, une machine plus lourde et encombrante, et moins de place pour les objets hauts, sauf si le fond se retire pour une rehausse. Si vous gravez surtout de grands panneaux ou avez besoin d’un module rotatif pour des objets longs, vérifiez la hauteur intérieure et les options traversantes avant d’acheter.",
      },
      {
        heading: "Que vérifier sur une machine fermée de milieu de gamme ?",
        body: "Une caméra de positionnement fait gagner beaucoup de temps quand le capot est fermé et la pièce peu visible. Vérifiez la hauteur utile, et si une rehausse ou un fond amovible accepte des objets plus épais. La détection de flamme avec arrêt automatique est utile sur les longs travaux. Assurez-vous que l’extracteur intégré suffit pour la découpe, ou prévoyez un extracteur en ligne en renfort. Regardez le logiciel : les applis des marques sont simples, LightBurn offre plus de contrôle, et un logiciel uniquement en ligne cesse de fonctionner sans internet et peut changer ses conditions. Enfin, la vitre doit indiquer sa densité optique à la longueur d’onde du laser.",
      },
    ],
    de: [
      {
        heading: "Bedeutet ein Gehäuse automatisch Laserklasse 1?",
        body: "Nicht immer. Eine echte Maschine der Laserklasse 1 kombiniert eine geschlossene Abdeckung, ein gefiltertes Sichtfenster und eine Sicherheitsverriegelung, die den Strahl beim Öffnen des Deckels abschaltet; der xTool S1 etwa wird als Laserklasse 1 verkauft. Viele Maschinen mit Gehäuse sind nur teilweise geschlossen, haben ein getöntes Fenster ohne bekannte Schutzstufe oder sind Geräte der Laserklasse 4 in einer Box. Günstige 40-W-CO₂-Gehäusemaschinen von OMTech und Monport haben einen Deckel, doch Verriegelung und Fenster sind einfach gehalten. Prüfen Sie die angegebene Laserklasse und ob ein Deckelschalter und ein Not-Aus vorhanden sind. Ein Zelt um einen offenen Rahmen hilft gegen Rauch, ist aber kein Sicherheitsgehäuse.",
      },
      {
        heading: "Brauchen Laser mit Gehäuse trotzdem eine Belüftung?",
        body: "Ja. Die Abdeckung hält den Rauch im Inneren, aber irgendwohin muss er trotzdem. Die meisten Maschinen mit Gehäuse haben einen Abluftanschluss für einen 4-Zoll-Schlauch zum Fenster, und das bleibt die günstigste und wirksamste Lösung. Ohne Fenster kostet ein eigener Rauchfilter etwa 300 bis 1.000 $ und braucht je nach Nutzung alle paar Wochen bis Monate neue Filter, was zu laufenden Kosten wird. Mehrere Marken verkaufen passende Luftreiniger. Das Schneiden von dickem Holz oder Acryl setzt Filter viel schneller zu als leichtes Gravieren. Denken Sie in einer Wohnung auch an das Geräusch des Abluftventilators, der während des gesamten Auftrags läuft.",
      },
      {
        heading: "Diodenlaser oder CO₂-Laser mit Gehäuse: Preise und Größen",
        body: "Kleine Diodenlaser mit Gehäuse wie der Acmer K1, der Creality Falcon A1C oder der Sculpfun iCube Ultra kosten 180 bis 500 $ und gravieren Objekte bis etwa 150 × 150 mm. Mittelgroße Diodenlaser mit Gehäuse und Arbeitsflächen von 400 × 300 bis 500 × 330 mm kosten 500 bis 2.000 $: Sculpfun E1, Atezr P2, Acmer P3 und WeCreat Vision, an der Spitze der xTool S1 (1.000 bis 3.050 $). Kompakte CO₂-Gehäusemaschinen beginnen bei 600 $ mit den blauen 40-W-Kästen, dann folgen 1.650 bis 2.550 $ für den Gweike Cloud und 2.900 bis 5.000 $ für den Atomstack Hurricane oder den xTool P2S. Für Acryl oder das Schneiden in der Produktion lohnt sich der Aufpreis für CO₂; zum Gravieren von Geschenken reicht ein Diodenlaser mit Gehäuse.",
      },
      {
        heading: "Für wen eignet sich ein Laser mit Gehäuse?",
        body: "Für alle, die in Innenräumen mit Familie, Kindern, Haustieren oder Mitbewohnern in der Nähe arbeiten. Ein Gehäuse hält Reflexionen und Aufflammen zurück, hat den Rauch im Griff und lässt andere ohne Brille durch ein zertifiziertes Fenster zusehen. Außerdem hält es Staub von den Schienen fern und senkt den Lärm etwas. Die Kompromisse: eine kleinere Arbeitsfläche für den Preis, eine schwerere und sperrigere Maschine und weniger Platz für hohe Objekte, sofern sich die Bodenplatte nicht für eine Erhöhung entfernen lässt. Wenn Sie vor allem große Platten gravieren oder eine Drehachse für lange Gegenstände brauchen, prüfen Sie vor dem Kauf die Innenhöhe und die Durchreiche-Optionen.",
      },
      {
        heading: "Worauf Sie bei einer Maschine mit Gehäuse der Mittelklasse achten sollten",
        body: "Eine Kamera zur Positionierung spart viel Zeit, wenn der Deckel geschlossen und das Werkstück schlecht zu sehen ist. Prüfen Sie die lichte Höhe im Inneren und ob eine Erhöhung oder ein abnehmbarer Boden dickere Objekte aufnimmt. Eine Flammenerkennung mit automatischem Stopp ist bei langen Aufträgen nützlich. Stellen Sie sicher, dass der eingebaute Abluftventilator stark genug zum Schneiden ist, oder planen Sie einen zusätzlichen Rohrventilator ein. Sehen Sie sich die Software an: Hersteller-Apps sind einfach, LightBurn bietet mehr Kontrolle, und reine Cloud-Software funktioniert ohne Internet nicht und kann ihre Bedingungen ändern. Und schließlich sollte das Sichtfenster seine optische Dichte bei der Wellenlänge des Lasers angeben.",
      },
    ],
  },

  "fiber-lasers": {
    en: [
      {
        heading: "How many watts should a fiber laser have?",
        body: "For marking text, logos and serial numbers on stainless, anodized aluminum and tools, 20W is enough and the cheapest entry point. 30W marks faster and engraves deeper with fewer passes, a sensible middle for jewelry and small production runs. 50 to 60W is where deep engraving, embossing, coin-style relief and cutting thin precious-metal sheet become practical. 100W and above, as on the Monport GT 100W or Gweike G6 Split 100W, targets production deep engraving and faster cutting of thin metal. More power also means more heat in the part, so fine detail needs adjusted settings rather than full power.",
      },
      {
        heading: "Lens, field size and focus on a fiber galvo",
        body: "A galvo fiber marks inside a square field set by its lens: 110 × 110 mm, 150 × 150 mm, 200 × 200 mm or 300 × 300 mm are common. A larger field covers bigger plates but enlarges the spot and lowers energy density, so deep work gets slower. Most buyers are best served by a 110 or 150 mm lens, with a larger one added later if needed. Focus distance must be exact: dual red-dot pointers or a motorized Z axis, as on the Monport GPro Vision, make setup much faster than a hand crank. A camera for alignment is rare on budget units but helpful when marking existing parts.",
      },
      {
        heading: "Fiber laser prices in 2026",
        body: "Compact 20W fibers cost about $900 to $1,600: Atomstack A20 Pro 1064nm, Gweike G2 20W, Sculpfun G20 and Commarker B4. 30W runs $1,600 to $2,700, 50 to 60W Q-switched sources $2,500 to $5,000 (Gweike G2 50W, Monport GT 50W), and 100W $5,000 to $7,000. MOPA versions usually add $1,000 to $2,000 at similar power. All of these are galvo markers with fields of about 220 mm or less. The kilowatt sheet-metal cutters also in our catalog, such as the OMTech FC series from $57,000, are industrial gantry machines that need assist gas, a chiller and a dedicated space.",
      },
      {
        heading: "Fiber laser software and eye safety",
        body: "Most budget fibers ship with EZCAD2 or EZCAD3, which works but is dated and Windows-only. LightBurn supports many galvo controllers through its galvo-capable license, handy if you already use it on another laser. Some brands, such as xTool, provide their own app with presets. On safety, 1064 nm light is invisible and reflects off shiny metal; most desktop fibers are open, so wear OD5+ glasses rated for 1064 nm and consider a shield or enclosure if others share the room. Coated and anodized parts release fumes that need extraction, even when the smoke seems light.",
      },
      {
        heading: "Buying a used fiber laser",
        body: "Fiber sources are rated for very long life, often quoted around 100,000 hours, so a used fiber is a safer bet than a used CO₂. Check the source brand and power on its label (JPT, Raycus, MAX), ask for a test mark across the full field to spot weak corners, and inspect the field lens for scratches or burns. The galvo mirrors should move without noise or jitter. Confirm the controller board is supported by EZCAD or LightBurn, and that any license file or dongle comes with the machine. Ask whether a rotary is included, since buying one later adds a few hundred dollars.",
      },
    ],
    fr: [
      {
        heading: "Quelle puissance choisir pour un laser fibre ?",
        body: "Pour marquer du texte, des logos et des numéros de série sur l’inox, l’aluminium anodisé et les outils, 20W suffisent et constituent l’entrée la moins chère. Un 30W marque plus vite et grave plus profond en moins de passes : un bon compromis pour la bijouterie et les petites séries. À partir de 50 à 60W, la gravure profonde, l’embossage, le relief façon médaille et la découpe de fines feuilles de métal précieux deviennent réalistes. Le 100W et plus, comme sur le Monport GT 100W ou le Gweike G6 Split 100W, vise la gravure profonde en production et la découpe plus rapide du métal fin. Plus de puissance signifie aussi plus de chaleur dans la pièce : le détail fin demande des réglages adaptés plutôt que la pleine puissance.",
      },
      {
        heading: "Lentille, taille de champ et mise au point d’un galvo fibre",
        body: "Un galvo fibre marque à l’intérieur d’un champ carré défini par sa lentille : 110 × 110 mm, 150 × 150 mm, 200 × 200 mm ou 300 × 300 mm sont courants. Un grand champ couvre des plaques plus grandes mais élargit le point et réduit la densité d’énergie, ce qui ralentit la gravure profonde. La plupart des acheteurs sont bien servis par une lentille de 110 ou 150 mm, quitte à en ajouter une plus grande plus tard. La distance de mise au point doit être exacte : un double pointeur rouge ou un axe Z motorisé, comme sur le Monport GPro Vision, accélère beaucoup le réglage par rapport à une manivelle. Une caméra d’alignement est rare en entrée de gamme, mais utile pour marquer des pièces existantes.",
      },
      {
        heading: "Prix des lasers fibre en 2026",
        body: "Les fibres 20W compactes coûtent environ 900 à 1 600 $ : Atomstack A20 Pro 1064nm, Gweike G2 20W, Sculpfun G20 et Commarker B4. Comptez 1 600 à 2 700 $ en 30W, 2 500 à 5 000 $ pour les sources Q-switch de 50 à 60W (Gweike G2 50W, Monport GT 50W), et 5 000 à 7 000 $ en 100W. Les versions MOPA ajoutent en général 1 000 à 2 000 $ à puissance comparable. Ce sont toutes des machines de marquage galvo avec des champs d’environ 220 mm au plus. Les découpeuses de tôle de plusieurs kilowatts aussi présentes dans notre catalogue, comme la série OMTech FC à partir de 57 000 $, sont des machines industrielles à portique qui demandent gaz d’assistance, refroidisseur et local dédié.",
      },
      {
        heading: "Logiciel et protection des yeux sur un laser fibre",
        body: "La plupart des fibres d’entrée de gamme sont livrées avec EZCAD2 ou EZCAD3, fonctionnels mais datés et réservés à Windows. LightBurn prend en charge de nombreux contrôleurs galvo avec sa licence compatible galvo, pratique si vous l’utilisez déjà sur un autre laser. Certaines marques, comme xTool, fournissent leur propre appli avec des préréglages. Côté sécurité, la lumière à 1064 nm est invisible et se réfléchit sur le métal brillant ; la plupart des fibres de bureau sont ouvertes, portez donc des lunettes OD5+ certifiées pour 1064 nm et envisagez un écran ou un caisson si d’autres personnes partagent la pièce. Les pièces revêtues ou anodisées dégagent des fumées à extraire, même quand elles paraissent légères.",
      },
      {
        heading: "Acheter un laser fibre d’occasion",
        body: "Les sources fibre ont une durée de vie très longue, souvent annoncée autour de 100 000 heures : une fibre d’occasion est un pari plus sûr qu’un CO₂ d’occasion. Vérifiez la marque et la puissance de la source sur son étiquette (JPT, Raycus, MAX), demandez un marquage d’essai sur tout le champ pour repérer des coins faibles, et inspectez la lentille de champ à la recherche de rayures ou de brûlures. Les miroirs galvo doivent bouger sans bruit ni tremblement. Assurez-vous que la carte de commande est prise en charge par EZCAD ou LightBurn, et que le fichier de licence ou la clé USB éventuels sont fournis. Demandez si un module rotatif est inclus : l’acheter ensuite ajoute quelques centaines de dollars.",
      },
    ],
    de: [
      {
        heading: "Wie viel Watt sollte ein Faserlaser haben?",
        body: "Zum Markieren von Text, Logos und Seriennummern auf Edelstahl, eloxiertem Aluminium und Werkzeugen reichen 20 W, und das ist der günstigste Einstieg. 30 W markieren schneller und gravieren mit weniger Durchgängen tiefer, eine vernünftige Mitte für Schmuck und kleine Produktionsserien. Ab 50 bis 60 W werden Tiefengravur, Prägungen, Reliefs im Münzstil und das Schneiden dünner Edelmetallbleche praktikabel. 100 W und mehr, wie beim Monport GT 100W oder beim Gweike G6 Split 100W, zielen auf Tiefengravur in der Produktion und schnelleres Schneiden von dünnem Metall. Mehr Leistung bedeutet auch mehr Wärme im Werkstück, daher brauchen feine Details angepasste Einstellungen statt voller Leistung.",
      },
      {
        heading: "Linse, Feldgröße und Fokus bei einem Faser-Galvo",
        body: "Ein Galvo-Faserlaser markiert innerhalb eines quadratischen Feldes, das seine Linse vorgibt: 110 × 110 mm, 150 × 150 mm, 200 × 200 mm oder 300 × 300 mm sind üblich. Ein größeres Feld deckt größere Platten ab, vergrößert aber den Fokuspunkt und senkt die Energiedichte, sodass tiefe Arbeiten langsamer werden. Die meisten Käufer fahren mit einer Linse für 110 oder 150 mm am besten und ergänzen bei Bedarf später eine größere. Der Fokusabstand muss exakt stimmen: Zwei rote Zielpunkte oder eine motorisierte Z-Achse, wie beim Monport GPro Vision, machen die Einrichtung viel schneller als eine Handkurbel. Eine Kamera zur Ausrichtung ist bei günstigen Geräten selten, aber hilfreich, wenn Sie vorhandene Teile markieren.",
      },
      {
        heading: "Preise für Faserlaser 2026",
        body: "Kompakte Faserlaser mit 20 W kosten etwa 900 bis 1.600 $: Atomstack A20 Pro 1064nm, Gweike G2 20W, Sculpfun G20 und Commarker B4. Mit 30 W sind es 1.600 bis 2.700 $, für Q-Switch-Quellen mit 50 bis 60 W 2.500 bis 5.000 $ (Gweike G2 50W, Monport GT 50W) und mit 100 W 5.000 bis 7.000 $. MOPA-Versionen kosten bei ähnlicher Leistung meist 1.000 bis 2.000 $ mehr. All das sind Galvo-Markierlaser mit Feldern von etwa 220 mm oder weniger. Die Blechschneider im Kilowattbereich, die ebenfalls in unserem Katalog stehen, etwa die OMTech-FC-Serie ab 57.000 $, sind industrielle Portalmaschinen, die Prozessgas, einen Kühler und einen eigenen Raum brauchen.",
      },
      {
        heading: "Software und Augenschutz bei Faserlasern",
        body: "Die meisten günstigen Faserlaser werden mit EZCAD2 oder EZCAD3 geliefert, das funktioniert, aber veraltet ist und nur unter Windows läuft. LightBurn unterstützt mit seiner Galvo-fähigen Lizenz viele Galvo-Controller, praktisch, wenn Sie es schon an einem anderen Laser nutzen. Manche Marken wie xTool liefern eine eigene App mit Voreinstellungen. Zur Sicherheit: Licht mit 1064 nm ist unsichtbar und wird von glänzendem Metall reflektiert; die meisten Desktop-Faserlaser sind offen, tragen Sie also eine Laserschutzbrille mit OD5+ für 1064 nm und erwägen Sie eine Abschirmung oder ein Gehäuse, wenn andere Personen im Raum sind. Beschichtete und eloxierte Teile setzen Dämpfe frei, die abgesaugt werden müssen, auch wenn der Rauch gering erscheint.",
      },
      {
        heading: "Einen gebrauchten Faserlaser kaufen",
        body: "Faserquellen sind auf eine sehr lange Lebensdauer ausgelegt, oft mit rund 100.000 Stunden angegeben, daher ist ein gebrauchter Faserlaser eine sicherere Wahl als ein gebrauchter CO₂-Laser. Prüfen Sie Marke und Leistung der Quelle auf dem Typenschild (JPT, Raycus, MAX), lassen Sie sich eine Testmarkierung über das gesamte Feld zeigen, um schwache Ecken zu erkennen, und untersuchen Sie die Feldlinse auf Kratzer oder Brandspuren. Die Galvo-Spiegel sollten sich ohne Geräusche oder Zittern bewegen. Stellen Sie sicher, dass das Controller-Board von EZCAD oder LightBurn unterstützt wird und dass eine eventuelle Lizenzdatei oder ein Dongle mit der Maschine geliefert wird. Fragen Sie, ob eine Drehachse dabei ist, denn ein späterer Kauf kostet einige hundert Dollar zusätzlich.",
      },
    ],
  },

  "portable-metal-markers": {
    en: [
      {
        heading: "What counts as a portable metal marking laser?",
        body: "These are compact galvo machines under $4,000 that mark metal with a fiber, infrared or UV source and fit on a desk or in a car: the xTool F1 Ultra, LaserPecker 5, Acmer GE1, Longer Nano Duo AI, or a small 20W desktop fiber. Portable here means light, quick to set up and powered from a normal outlet, rarely battery operated. The marking field is small, roughly 100 × 100 to 220 × 220 mm, which suits tags, rings, knives, pens and phone cases but not large plates. Some models extend the area with a slide or conveyor accessory.",
      },
      {
        heading: "2W infrared, 20W fiber or UV: which source?",
        body: "A 2W infrared module, as on the Acmer GE1 or xTool F1, marks stainless, painted and anodized metal and some plastics, but slowly and only at the surface. A 20W fiber, as on the xTool F1 Ultra or LaserPecker 5, marks in seconds, engraves shallow depth and handles brass, aluminum and titanium better. A UV source marks plastics, glass and ceramics without melting, but it only marks the surface of metal. Hybrids add a blue diode for wood and leather, which a pure fiber handles poorly. If metal is your main job, a 20W fiber is the better use of money; if it is one material among many, a hybrid makes sense.",
      },
      {
        heading: "Portable metal marker prices: what each level buys",
        body: "$800 to $1,300: diode plus 2W infrared hybrids such as the Acmer GE1, good for gifts and pet tags in small numbers. $900 to $1,600: compact 20W fibers like the Atomstack A20 Pro 1064nm, Commarker B4 or Sculpfun G20, usually open, with EZCAD or LightBurn. $1,300 to $2,100: the xTool F2, with a 15W diode and a 5W infrared source. $2,700 to $4,000: dual-source units like the LaserPecker 5 or xTool F1 Ultra, with a 20W fiber, camera and polished app, aimed at market stalls and small shops. Entry UV, such as the Monport UV Pro 6W, also starts just over $3,000.",
      },
      {
        heading: "Using a metal marker at markets and events",
        body: "On-site personalization is a common reason to buy these machines. Look for an enclosed or shielded design, since passers-by will not wear glasses, and fume filtering, because many venues do not allow smoke. Setup speed matters: autofocus or a fixed focus height, and an app with saved templates for names and dates. Bring jigs to place items consistently, plus spare blanks. Check the power available and whether the venue accepts lasers at all; some require enclosed equipment. A 20W fiber marks a stainless pet tag in well under a minute, which keeps a queue moving.",
      },
      {
        heading: "Pitfalls with compact metal markers",
        body: "Small fields catch buyers out: a 110 × 110 mm lens cannot mark a full cutting board, and accessories that extend the field cost extra. Infrared modules are low power: 2W will not deep-engrave anything. Open fibers need 1064 nm glasses, which many buyers forget. Rotary attachments for rings and tumblers are often sold separately, for roughly $150 to $400. Look at the software too: polished apps make design easy but may hide advanced settings, while EZCAD gives full control at the cost of a steep learning curve. Discontinued units like the xTool F1 or LaserPecker LP3 can be good used buys if the app still supports them.",
      },
    ],
    fr: [
      {
        heading: "Qu’appelle-t-on un marqueur laser métal portable ?",
        body: "Ce sont des machines galvo compactes de moins de 4 000 $ qui marquent le métal avec une source fibre, infrarouge ou UV et tiennent sur un bureau ou dans une voiture : le xTool F1 Ultra, le LaserPecker 5, l’Acmer GE1, le Longer Nano Duo AI ou une petite fibre de bureau 20W. Portable signifie ici léger, rapide à installer et branché sur une prise normale, rarement sur batterie. Le champ de marquage est petit, d’environ 100 × 100 à 220 × 220 mm : parfait pour les médailles, bagues, couteaux, stylos et coques de téléphone, pas pour les grandes plaques. Certains modèles étendent la surface avec une glissière ou un convoyeur en option.",
      },
      {
        heading: "Infrarouge 2W, fibre 20W ou UV : quelle source choisir ?",
        body: "Un module infrarouge 2W, comme sur l’Acmer GE1 ou le xTool F1, marque l’inox, le métal peint ou anodisé et certains plastiques, mais lentement et seulement en surface. Une fibre 20W, comme sur le xTool F1 Ultra ou le LaserPecker 5, marque en quelques secondes, grave une faible profondeur et gère mieux le laiton, l’aluminium et le titane. Une source UV marque les plastiques, le verre et la céramique sans les faire fondre, mais ne fait que marquer la surface du métal. Les hybrides ajoutent une diode bleue pour le bois et le cuir, que la fibre seule travaille mal. Si le métal est votre activité principale, la fibre 20W est le meilleur usage de votre argent ; si c’est un matériau parmi d’autres, un hybride se justifie.",
      },
      {
        heading: "Prix des marqueurs métal portables : que gagne-t-on à chaque palier ?",
        body: "De 800 à 1 300 $ : les hybrides diode et infrarouge 2W comme l’Acmer GE1, bien pour des cadeaux et médailles en petite quantité. De 900 à 1 600 $ : les fibres 20W compactes comme l’Atomstack A20 Pro 1064nm, le Commarker B4 ou le Sculpfun G20, en général ouvertes, avec EZCAD ou LightBurn. De 1 300 à 2 100 $ : le xTool F2, avec une diode 15W et une source infrarouge 5W. De 2 700 à 4 000 $ : les machines bi-source comme le LaserPecker 5 ou le xTool F1 Ultra, avec fibre 20W, caméra et appli soignée, pensées pour les marchés et les petites boutiques. L’UV d’entrée de gamme, comme le Monport UV Pro 6W, démarre aussi juste au-dessus de 3 000 $.",
      },
      {
        heading: "Utiliser un marqueur métal sur les marchés et salons",
        body: "La personnalisation sur place est une raison fréquente d’acheter ces machines. Privilégiez un modèle fermé ou protégé par un écran, car les passants ne porteront pas de lunettes, avec filtration des fumées, que beaucoup de lieux interdisent. La rapidité d’installation compte : mise au point automatique ou hauteur fixe, et une appli avec des modèles enregistrés pour les prénoms et les dates. Prévoyez des gabarits pour placer les objets toujours au même endroit, et des supports vierges en réserve. Vérifiez l’alimentation disponible et si le lieu accepte les lasers ; certains exigent un équipement fermé. Une fibre 20W marque une médaille en inox en bien moins d’une minute, ce qui fait avancer la file.",
      },
      {
        heading: "Les pièges des marqueurs métal compacts",
        body: "Les petits champs piègent les acheteurs : une lentille de 110 × 110 mm ne marque pas une planche à découper entière, et les accessoires qui agrandissent le champ coûtent en plus. Les modules infrarouges sont peu puissants : 2W ne gravent rien en profondeur. Une fibre ouverte impose des lunettes pour 1064 nm, que beaucoup oublient. Les modules rotatifs pour bagues et gobelets sont souvent vendus à part, environ 150 à 400 $. Regardez aussi le logiciel : une appli soignée simplifie la conception mais peut masquer les réglages avancés, alors qu’EZCAD donne tout le contrôle au prix d’un long apprentissage. Les modèles arrêtés comme le xTool F1 ou le LaserPecker LP3 peuvent être de bonnes affaires d’occasion si l’appli les prend encore en charge.",
      },
    ],
    de: [
      {
        heading: "Was zählt als tragbarer Laser zur Metallmarkierung?",
        body: "Gemeint sind kompakte Galvo-Maschinen unter 4.000 $, die Metall mit einer Faser-, Infrarot- oder UV-Quelle markieren und auf einen Schreibtisch oder in ein Auto passen: der xTool F1 Ultra, der LaserPecker 5, der Acmer GE1, der Longer Nano Duo AI oder ein kleiner 20-W-Desktop-Faserlaser. Tragbar heißt hier leicht, schnell aufgebaut und an einer normalen Steckdose betrieben, selten mit Akku. Das Markierfeld ist klein, etwa 100 × 100 bis 220 × 220 mm: passend für Anhänger, Ringe, Messer, Stifte und Handyhüllen, aber nicht für große Platten. Manche Modelle erweitern die Fläche mit einem Schlitten oder einem Förderband als Zubehör.",
      },
      {
        heading: "2 W Infrarot, 20 W Faser oder UV: Welche Quelle?",
        body: "Ein 2-W-Infrarotmodul, wie beim Acmer GE1 oder beim xTool F1, markiert Edelstahl, lackiertes und eloxiertes Metall sowie einige Kunststoffe, aber langsam und nur an der Oberfläche. Ein 20-W-Faserlaser, wie beim xTool F1 Ultra oder beim LaserPecker 5, markiert in Sekunden, graviert flach und kommt mit Messing, Aluminium und Titan besser zurecht. Eine UV-Quelle markiert Kunststoffe, Glas und Keramik, ohne sie zu schmelzen, markiert Metall aber nur an der Oberfläche. Hybride ergänzen einen blauen Diodenlaser für Holz und Leder, mit denen ein reiner Faserlaser schlecht zurechtkommt. Wenn Metall Ihre Hauptarbeit ist, ist ein 20-W-Faserlaser die bessere Investition; ist es ein Material unter vielen, ergibt ein Hybrid Sinn.",
      },
      {
        heading: "Preise für tragbare Laser zur Metallmarkierung: Was jede Preisstufe bietet",
        body: "800 bis 1.300 $: Hybride aus Diodenlaser und 2-W-Infrarotquelle wie der Acmer GE1, gut für Geschenke und Haustiermarken in kleinen Stückzahlen. 900 bis 1.600 $: kompakte 20-W-Faserlaser wie der Atomstack A20 Pro 1064nm, der Commarker B4 oder der Sculpfun G20, meist offen, mit EZCAD oder LightBurn. 1.300 bis 2.100 $: der xTool F2 mit einem 15-W-Diodenlaser und einer 5-W-Infrarotquelle. 2.700 bis 4.000 $: Geräte mit zwei Quellen wie der LaserPecker 5 oder der xTool F1 Ultra, mit 20-W-Faserlaser, Kamera und ausgereifter App, gedacht für Marktstände und kleine Läden. UV-Einstiegsgeräte wie der Monport UV Pro 6W beginnen ebenfalls knapp über 3.000 $.",
      },
      {
        heading: "Metallmarkierung auf Märkten und Veranstaltungen",
        body: "Personalisierung vor Ort ist ein häufiger Grund, solche Maschinen zu kaufen. Achten Sie auf eine geschlossene oder abgeschirmte Bauweise, denn Passanten tragen keine Schutzbrille, und auf eine Rauchfilterung, da viele Veranstaltungsorte keinen Rauch erlauben. Die Aufbauzeit zählt: Autofokus oder eine feste Fokushöhe und eine App mit gespeicherten Vorlagen für Namen und Daten. Nehmen Sie Vorrichtungen mit, um Gegenstände immer gleich zu platzieren, dazu Ersatzrohlinge. Prüfen Sie die verfügbare Stromversorgung und ob der Veranstaltungsort Laser überhaupt zulässt; manche verlangen geschlossene Geräte. Ein 20-W-Faserlaser markiert eine Haustiermarke aus Edelstahl in deutlich unter einer Minute, so bleibt die Warteschlange in Bewegung.",
      },
      {
        heading: "Fallstricke bei kompakten Lasern zur Metallmarkierung",
        body: "Kleine Felder überraschen viele Käufer: Eine Linse mit 110 × 110 mm kann kein ganzes Schneidebrett markieren, und Zubehör, das das Feld erweitert, kostet extra. Infrarotmodule haben wenig Leistung: Mit 2 W lässt sich nichts tief gravieren. Offene Faserlaser erfordern eine Laserschutzbrille für 1064 nm, was viele Käufer vergessen. Rotationsaufsätze für Ringe und Becher werden oft separat verkauft, für etwa 150 bis 400 $. Achten Sie auch auf die Software: Ausgereifte Apps machen das Gestalten leicht, verstecken aber womöglich erweiterte Einstellungen, während EZCAD volle Kontrolle bietet, um den Preis einer steilen Lernkurve. Eingestellte Geräte wie der xTool F1 oder der LaserPecker LP3 können gute Gebrauchtkäufe sein, wenn die App sie noch unterstützt.",
      },
    ],
  },

  "high-power-diodes": {
    en: [
      {
        heading: "How do 40W and higher diode modules work?",
        body: "No single blue diode emits 40W. High-power modules combine several emitters, typically four to eight diodes, through optics into one spot, often marketed as a compressed spot. The combined spot is larger than on a good 10W module, so fine photo engraving is less sharp, although some modules offer a lower-power fine mode. A 40W module cuts 10 mm plywood far faster than a 20W, and the 70W class, as on the Sculpfun S70 Max or Atomstack A70 Max, pushes toward 15 to 20 mm wood in several passes. Heat management inside the module becomes as important as the diodes themselves.",
      },
      {
        heading: "Is a 40W diode laser as good as a CO₂?",
        body: "For wood, close on thickness but not on speed or finish. A 40W diode cuts plywood up to around 10 mm, comparable to an entry 40 to 50W CO₂, but more slowly and with darker, slightly angled edges caused by the beam cone. It still cannot cut clear or blue acrylic. In its favor: no water cooling, no tube to replace, simple repairs and a much lower price, often $400 to $1,100 for an open frame. If you mostly cut wood under 10 mm and want a garage-friendly setup, a high-power diode is a sound choice; for acrylic or volume cutting, CO₂ stays ahead.",
      },
      {
        heading: "Prices of high-power diode lasers in 2026",
        body: "Open-frame 40W machines cost $350 to $1,100: the TwoTrees TTS-55 40W at the low end, the Longer Ray5 40W, Algolaser Alpha MK2 40W and Ortur H10 40W in the middle. Enclosed 40 to 48W models run roughly $1,150 to $3,050, among them the Acmer P3 48W, Ortur H20 40W and xTool S1 40W. Large 48 to 70W frames like the Sculpfun S40 Max, Sculpfun S70 Max and Atomstack A70 Max cost $1,150 to $3,000 with about 830 × 800 mm of work area. The cheapest 40W modules are a gamble: check the brand, the stated spot size and the cooling design before buying.",
      },
      {
        heading: "What you need around a high-power diode laser",
        body: "Air assist becomes essential: a pump of 30 L/min at minimum, or a compressor for deep cuts, to stop flames and keep the lens clean. Smoke volume rises sharply, so plan a real exhaust with an inline fan, or an enclosure with a duct. A honeycomb or blade bed keeps cut parts from burning the table underneath. Fire risk is higher than with a 10W module: never leave a cut running alone, keep an extinguisher close, and prefer a machine with flame detection. Wear glasses rated OD5+ at 450 nm; reflections at this power can injure eyes quickly.",
      },
      {
        heading: "Pitfalls with 40W diode claims",
        body: "Some modules sold as 40W are 40W electrical, delivering 5 to 10W of light; others are genuine 40W optical but with a large spot that cuts less than expected. Look for single-pass cutting results on plywood from independent tests, and for the spot size in millimetres. Heat is another weak point: poorly cooled multi-diode modules can lose power during long jobs. Check the warranty on the module itself, since replacing a 40W head costs a large share of the machine price. Finally, a powerful module on a flimsy frame wastes its potential: look for rigid rails and belts.",
      },
    ],
    fr: [
      {
        heading: "Comment fonctionnent les modules diode de 40W et plus ?",
        body: "Aucune diode bleue n’émet 40W à elle seule. Les modules haute puissance combinent plusieurs émetteurs, généralement quatre à huit diodes, en un seul point grâce à des optiques : c’est le « point compressé » mis en avant par les marques. Ce point combiné est plus large que celui d’un bon module 10W, donc la gravure photo fine est moins nette, même si certains modules proposent un mode fin à puissance réduite. Un module 40W découpe le contreplaqué de 10 mm bien plus vite qu’un 20W, et la classe 70W, comme sur le Sculpfun S70 Max ou l’Atomstack A70 Max, approche 15 à 20 mm de bois en plusieurs passes. La gestion de la chaleur dans le module devient aussi importante que les diodes elles-mêmes.",
      },
      {
        heading: "Une diode 40W vaut-elle un laser CO₂ ?",
        body: "Sur le bois, elle s’en approche en épaisseur, pas en vitesse ni en finition. Une diode 40W découpe le contreplaqué jusqu’à environ 10 mm, comme un CO₂ d’entrée de gamme de 40 à 50W, mais plus lentement et avec des chants plus sombres et légèrement en biais à cause du cône du faisceau. Elle ne découpe toujours pas l’acrylique transparent ou bleu. En sa faveur : pas de refroidissement à eau, pas de tube à remplacer, des réparations simples et un prix bien plus bas, souvent 400 à 1 100 $ en cadre ouvert. Si vous découpez surtout du bois de moins de 10 mm et voulez une installation adaptée au garage, une diode haute puissance est un bon choix ; pour l’acrylique ou la découpe en volume, le CO₂ garde l’avantage.",
      },
      {
        heading: "Prix des lasers diode haute puissance en 2026",
        body: "Les machines 40W à cadre ouvert coûtent 350 à 1 100 $ : la TwoTrees TTS-55 40W en bas de gamme, le Longer Ray5 40W, l’Algolaser Alpha MK2 40W et l’Ortur H10 40W au milieu. Les modèles fermés de 40 à 48W vont d’environ 1 150 à 3 050 $, dont l’Acmer P3 48W, l’Ortur H20 40W et le xTool S1 40W. Les grands cadres de 48 à 70W comme les Sculpfun S40 Max et S70 Max ou l’Atomstack A70 Max coûtent 1 150 à 3 000 $ pour environ 830 × 800 mm de surface. Les modules 40W les moins chers sont un pari : vérifiez la marque, la taille de point annoncée et le refroidissement avant d’acheter.",
      },
      {
        heading: "De quoi s’équiper autour d’une diode haute puissance ?",
        body: "L’assistance d’air devient indispensable : une pompe d’au moins 30 L/min, ou un compresseur pour les découpes profondes, afin d’éviter les flammes et de garder la lentille propre. Le volume de fumée augmente fortement : prévoyez une vraie extraction avec un extracteur en ligne, ou un caisson relié à une gaine. Un plateau nid d’abeille ou à lames évite que les pièces découpées brûlent la table. Le risque d’incendie est plus élevé qu’avec un module 10W : ne laissez jamais une découpe tourner seule, gardez un extincteur à proximité et préférez une machine avec détection de flamme. Portez des lunettes OD5+ à 450 nm ; à cette puissance, un reflet peut blesser l’œil très vite.",
      },
      {
        heading: "Les pièges des diodes annoncées à 40W",
        body: "Certains modules vendus 40W sont des 40W électriques, qui délivrent 5 à 10W de lumière ; d’autres sont de vrais 40W optiques mais avec un point si large qu’ils découpent moins que prévu. Cherchez des résultats de découpe en une passe sur du contreplaqué dans des tests indépendants, et la taille du point en millimètres. La chaleur est l’autre point faible : un module multi-diodes mal refroidi peut perdre de la puissance pendant les longs travaux. Vérifiez la garantie du module lui-même, car remplacer une tête 40W représente une bonne part du prix de la machine. Enfin, un module puissant sur un cadre fragile gâche son potentiel : choisissez des rails et des courroies rigides.",
      },
    ],
    de: [
      {
        heading: "Wie funktionieren Diodenmodule mit 40 W und mehr?",
        body: "Keine einzelne blaue Diode gibt 40 W ab. Leistungsstarke Module bündeln mehrere Emitter, typischerweise vier bis acht Dioden, über eine Optik zu einem Fokuspunkt, der oft als „komprimierter Fokuspunkt“ beworben wird. Dieser kombinierte Fokuspunkt ist größer als bei einem guten 10-W-Modul, daher werden feine Fotogravuren weniger scharf, auch wenn manche Module einen Feinmodus mit geringerer Leistung bieten. Ein 40-W-Modul schneidet 10 mm Sperrholz weit schneller als ein 20-W-Modul, und die 70-W-Klasse, etwa beim Sculpfun S70 Max oder beim Atomstack A70 Max, kommt in mehreren Durchgängen an 15 bis 20 mm Holz heran. Das Wärmemanagement im Modul wird so wichtig wie die Dioden selbst.",
      },
      {
        heading: "Ist ein 40-W-Diodenlaser so gut wie ein CO₂-Laser?",
        body: "Bei Holz kommt er in der Materialstärke nahe heran, nicht aber bei Geschwindigkeit und Schnittbild. Ein 40-W-Diodenlaser schneidet Sperrholz bis etwa 10 mm, vergleichbar mit einem Einstiegs-CO₂-Laser mit 40 bis 50 W, aber langsamer und mit dunkleren, durch den Strahlkegel leicht schrägen Kanten. Transparentes oder blaues Acryl kann er weiterhin nicht schneiden. Für ihn sprechen: keine Wasserkühlung, keine Röhre zum Austauschen, einfache Reparaturen und ein viel niedrigerer Preis, oft 400 bis 1.100 $ für einen offenen Rahmen. Wenn Sie vor allem Holz unter 10 mm schneiden und eine garagentaugliche Ausstattung wollen, ist ein leistungsstarker Diodenlaser eine solide Wahl; für Acryl oder Schneiden in großen Mengen bleibt CO₂ vorn.",
      },
      {
        heading: "Preise für leistungsstarke Diodenlaser 2026",
        body: "40-W-Maschinen mit offenem Rahmen kosten 350 bis 1.100 $: der TwoTrees TTS-55 40W am unteren Ende, der Longer Ray5 40W, der Algolaser Alpha MK2 40W und der Ortur H10 40W in der Mitte. Modelle mit Gehäuse und 40 bis 48 W liegen bei etwa 1.150 bis 3.050 $, darunter der Acmer P3 48W, der Ortur H20 40W und der xTool S1 40W. Große Rahmen mit 48 bis 70 W wie der Sculpfun S40 Max, der Sculpfun S70 Max und der Atomstack A70 Max kosten 1.150 bis 3.000 $ bei etwa 830 × 800 mm Arbeitsfläche. Die billigsten 40-W-Module sind ein Glücksspiel: Prüfen Sie vor dem Kauf Marke, angegebene Spotgröße und Kühlkonzept.",
      },
      {
        heading: "Was Sie rund um einen leistungsstarken Diodenlaser brauchen",
        body: "Air Assist (Luftunterstützung) wird unverzichtbar: eine Pumpe mit mindestens 30 L/min oder ein Kompressor für tiefe Schnitte, um Flammen zu verhindern und die Linse sauber zu halten. Die Rauchmenge steigt stark, planen Sie also eine echte Abluft mit Rohrventilator oder ein Gehäuse mit Abluftschlauch ein. Ein Waben- oder Lamellentisch verhindert, dass ausgeschnittene Teile den Tisch darunter verbrennen. Die Brandgefahr ist höher als bei einem 10-W-Modul: Lassen Sie einen Schnitt nie unbeaufsichtigt laufen, halten Sie einen Feuerlöscher bereit und bevorzugen Sie eine Maschine mit Flammenerkennung. Tragen Sie eine Laserschutzbrille mit OD5+ für 450 nm; Reflexionen bei dieser Leistung können die Augen schnell verletzen.",
      },
      {
        heading: "Fallstricke bei 40-W-Angaben von Diodenlasern",
        body: "Manche als 40W verkaufte Module haben 40 W elektrische Leistung und liefern 5 bis 10 W Licht; andere haben echte 40 W optische Leistung, aber einen großen Fokuspunkt, der weniger schneidet als erwartet. Suchen Sie nach Schneidergebnissen in einem Durchgang bei Sperrholz aus unabhängigen Tests und nach der Spotgröße in Millimetern. Wärme ist ein weiterer Schwachpunkt: Schlecht gekühlte Multi-Dioden-Module können bei langen Aufträgen Leistung verlieren. Prüfen Sie die Garantie auf das Modul selbst, denn der Austausch eines 40-W-Kopfes kostet einen großen Teil des Maschinenpreises. Und schließlich verschenkt ein starkes Modul auf einem wackligen Rahmen sein Potenzial: Achten Sie auf steife Schienen und Riemen.",
      },
    ],
  },

  "uv-lasers": {
    en: [
      {
        heading: "What is a UV laser engraver good at?",
        body: "At 355 nm, UV light is absorbed by many materials that infrared and blue light handle badly, and it marks with very little heat, which is why it is called cold marking. It gives crisp marks on plastics such as ABS, polycarbonate and silicone without melting, frosts the surface of glass and crystal, marks ceramics, and engraves paper and leather without burnt edges. Typical uses are electronics labels, lab and medical plastics, glassware personalization and fine jewelry detail. UV is not a tool for cutting wood or acrylic sheet, and on metal it only marks the surface.",
      },
      {
        heading: "Why UV laser watts are not comparable to other lasers",
        body: "A 5W UV source is not weak. Because the light is absorbed so efficiently and the spot is very small, 3 to 6W of UV handles most marking jobs, and 10 to 12W, as on the Sculpfun V12, mostly adds speed and a little depth. Do not compare UV wattage with diode or fiber numbers. What matters more is the quality of the source, its pulse frequency range, its cooling (air or water) and the field size: 150 × 150 mm is common, 200 × 200 mm on the xTool F2 Ultra UV and Sculpfun V12, which also offers a small 70 mm field for fine work.",
      },
      {
        heading: "How much does a UV laser cost?",
        body: "UV is the most expensive desktop source per watt. Discontinued 3W units like the Commarker Omni 1 now sell second-hand; new, it started around $1,500. Current 5 to 6W machines cost $3,200 to $4,300: the Monport UV Pro 6W, Commarker Omni XE and Omni X 6W, Creality Falcon T1 5W UV and xTool F2 Ultra UV. 10 to 12W models, like the Sculpfun V12 at about $5,500 or the 12W Commarker Omni X, run $5,000 to $7,000. A rotary, enclosure or fume extractor adds several hundred dollars on top.",
      },
      {
        heading: "Who should buy a UV laser rather than a fiber?",
        body: "Choose UV if your products are mostly plastic, glass, ceramic or delicate materials: phone cases, electronics labels, cosmetics packaging, wine glasses and acrylic awards. Choose fiber if most of your work is metal: it is cheaper and faster on stainless, aluminum and brass. For a mix, many sellers pair a UV with a diode or fiber machine rather than forcing one source onto everything. Note that 3D images inside a crystal block are made with dedicated subsurface engraving machines, usually green lasers, not with desktop UV galvos, which only mark the surface.",
      },
      {
        heading: "What to check before buying a UV laser",
        body: "UV sources are sensitive to heat and dust: check the cooling design and how long the warranty covers the source itself, not just the frame. Plastics still release fumes when marked, so extraction is required. Glasses must be rated for 355 nm, and an enclosure is safer since the beam is invisible. Ask for sample marks on your exact material, because results on plastics depend on pigments and additives. Software is usually EZCAD or LightBurn's galvo mode, or the brand's own app on xTool. Some models, like the LaserPecker U1 and Monport UV Pro 10W, are announced but not shipping yet.",
      },
    ],
    fr: [
      {
        heading: "À quoi sert un graveur laser UV ?",
        body: "À 355 nm, la lumière UV est absorbée par beaucoup de matériaux que l’infrarouge et la lumière bleue travaillent mal, et elle marque en chauffant très peu : on parle de marquage à froid. Elle donne des marquages nets sur les plastiques comme l’ABS, le polycarbonate ou le silicone sans les faire fondre, dépolit la surface du verre et du cristal, marque la céramique, et grave le papier et le cuir sans bords brûlés. Usages typiques : étiquettes d’électronique, plastiques de laboratoire et médicaux, personnalisation de verrerie, détails fins en bijouterie. L’UV n’est pas fait pour découper le bois ou les plaques d’acrylique, et sur le métal il ne marque que la surface.",
      },
      {
        heading: "Pourquoi les watts d’un laser UV ne se comparent pas aux autres",
        body: "Une source UV de 5W n’est pas faible. Comme la lumière est absorbée très efficacement et que le point est très petit, 3 à 6W d’UV suffisent pour la plupart des marquages, et 10 à 12W, comme sur le Sculpfun V12, apportent surtout de la vitesse et un peu de profondeur. Ne comparez pas les watts UV avec ceux d’une diode ou d’une fibre. Ce qui compte davantage : la qualité de la source, sa plage de fréquence d’impulsion, son refroidissement (air ou eau) et la taille du champ : 150 × 150 mm est courant, 200 × 200 mm sur le xTool F2 Ultra UV et le Sculpfun V12, qui propose aussi un petit champ de 70 mm pour le travail fin.",
      },
      {
        heading: "Combien coûte un laser UV ?",
        body: "L’UV est la source de bureau la plus chère au watt. Les machines 3W arrêtées comme le Commarker Omni 1 se revendent aujourd’hui d’occasion ; neuve, elle démarrait autour de 1 500 $. Les machines actuelles de 5 à 6W coûtent 3 200 à 4 300 $ : Monport UV Pro 6W, Commarker Omni XE et Omni X 6W, Creality Falcon T1 5W UV et xTool F2 Ultra UV. Les modèles de 10 à 12W, comme le Sculpfun V12 à environ 5 500 $ ou le Commarker Omni X 12W, vont de 5 000 à 7 000 $. Un module rotatif, un caisson ou un extracteur de fumées ajoutent plusieurs centaines de dollars.",
      },
      {
        heading: "Qui devrait choisir un laser UV plutôt qu’une fibre ?",
        body: "Choisissez l’UV si vos produits sont surtout en plastique, en verre, en céramique ou dans des matières délicates : coques de téléphone, étiquettes d’électronique, emballages de cosmétiques, verres à vin, trophées en acrylique. Choisissez la fibre si l’essentiel de votre travail porte sur le métal : elle est moins chère et plus rapide sur l’inox, l’aluminium et le laiton. Pour un mélange, beaucoup de vendeurs associent un UV à une diode ou une fibre plutôt que de forcer une seule source sur tout. Les images 3D à l’intérieur d’un bloc de cristal sont réalisées par des machines de gravure interne dédiées, généralement à laser vert, et non par les galvos UV de bureau, qui ne marquent que la surface.",
      },
      {
        heading: "Que vérifier avant d’acheter un laser UV ?",
        body: "Les sources UV sont sensibles à la chaleur et à la poussière : regardez le refroidissement et la durée pendant laquelle la garantie couvre la source elle-même, pas seulement le châssis. Les plastiques dégagent toujours des fumées au marquage, une extraction est donc nécessaire. Les lunettes doivent être certifiées pour 355 nm, et un caisson est plus sûr puisque le faisceau est invisible. Demandez des échantillons sur votre matériau exact, car les résultats sur plastique dépendent des pigments et des additifs. Le logiciel est en général EZCAD ou le mode galvo de LightBurn, ou l’appli de la marque chez xTool. Certains modèles, comme le LaserPecker U1 et le Monport UV Pro 10W, sont annoncés mais pas encore livrés.",
      },
    ],
    de: [
      {
        heading: "Wofür eignet sich ein UV-Lasergravierer?",
        body: "Bei 355 nm wird UV-Licht von vielen Materialien absorbiert, mit denen Infrarot und blaues Licht schlecht zurechtkommen, und es markiert mit sehr wenig Wärme, daher der Begriff kalte Markierung. Es erzeugt scharfe Markierungen auf Kunststoffen wie ABS, Polycarbonat und Silikon, ohne sie zu schmelzen, mattiert die Oberfläche von Glas und Kristall, markiert Keramik und graviert Papier und Leder ohne verbrannte Ränder. Typische Einsatzbereiche sind Elektronik-Etiketten, Labor- und Medizinkunststoffe, die Personalisierung von Glaswaren und feine Schmuckdetails. UV ist kein Werkzeug zum Schneiden von Holz oder Acrylplatten, und auf Metall markiert es nur die Oberfläche.",
      },
      {
        heading: "Warum sich UV-Watt nicht mit anderen Lasern vergleichen lassen",
        body: "Eine UV-Quelle mit 5 W ist nicht schwach. Weil das Licht so effizient absorbiert wird und der Fokuspunkt sehr klein ist, bewältigen 3 bis 6 W UV die meisten Markieraufgaben, und 10 bis 12 W, wie beim Sculpfun V12, bringen vor allem Geschwindigkeit und etwas Tiefe. Vergleichen Sie UV-Wattzahlen nicht mit den Werten von Dioden- oder Faserlasern. Wichtiger sind die Qualität der Quelle, ihr Pulsfrequenzbereich, ihre Kühlung (Luft oder Wasser) und die Feldgröße: 150 × 150 mm sind üblich, 200 × 200 mm beim xTool F2 Ultra UV und beim Sculpfun V12, der zusätzlich ein kleines 70-mm-Feld für feine Arbeiten bietet.",
      },
      {
        heading: "Was kostet ein UV-Laser?",
        body: "UV ist pro Watt die teuerste Desktop-Quelle. Eingestellte 3-W-Geräte wie der Commarker Omni 1 werden heute gebraucht verkauft; neu begann er bei etwa 1.500 $. Aktuelle Maschinen mit 5 bis 6 W kosten 3.200 bis 4.300 $: der Monport UV Pro 6W, der Commarker Omni XE und Omni X 6W, der Creality Falcon T1 5W UV und der xTool F2 Ultra UV. Modelle mit 10 bis 12 W, etwa der Sculpfun V12 für rund 5.500 $ oder der Commarker Omni X mit 12 W, liegen bei 5.000 bis 7.000 $. Eine Drehachse, ein Gehäuse oder eine Rauchabsaugung kosten zusätzlich mehrere hundert Dollar.",
      },
      {
        heading: "Wer sollte einen UV-Laser statt eines Faserlasers kaufen?",
        body: "Wählen Sie UV, wenn Ihre Produkte überwiegend aus Kunststoff, Glas, Keramik oder empfindlichen Materialien bestehen: Handyhüllen, Elektronik-Etiketten, Kosmetikverpackungen, Weingläser und Acryl-Auszeichnungen. Wählen Sie einen Faserlaser, wenn Sie überwiegend mit Metall arbeiten: Er ist günstiger und schneller bei Edelstahl, Aluminium und Messing. Für eine Mischung kombinieren viele Verkäufer einen UV-Laser mit einem Dioden- oder Faserlaser, statt eine einzige Quelle für alles zu verwenden. Beachten Sie, dass 3D-Bilder im Inneren eines Kristallblocks mit speziellen Innengravur-Maschinen entstehen, meist mit grünen Lasern, und nicht mit Desktop-UV-Galvos, die nur die Oberfläche markieren.",
      },
      {
        heading: "Was Sie vor dem Kauf eines UV-Lasers prüfen sollten",
        body: "UV-Quellen sind empfindlich gegenüber Wärme und Staub: Prüfen Sie das Kühlkonzept und wie lange die Garantie die Quelle selbst abdeckt, nicht nur den Rahmen. Auch beim Markieren setzen Kunststoffe Dämpfe frei, eine Absaugung ist also nötig. Die Laserschutzbrille muss für 355 nm ausgelegt sein, und ein Gehäuse ist sicherer, da der Strahl unsichtbar ist. Fordern Sie Mustermarkierungen auf genau Ihrem Material an, denn die Ergebnisse auf Kunststoff hängen von Pigmenten und Zusätzen ab. Als Software dient meist EZCAD oder der Galvo-Modus von LightBurn, bei xTool die eigene App des Herstellers. Manche Modelle wie der LaserPecker U1 und der Monport UV Pro 10W sind angekündigt, werden aber noch nicht ausgeliefert.",
      },
    ],
  },

  "mopa-fiber": {
    en: [
      {
        heading: "What does a MOPA fiber laser add over a standard fiber?",
        body: "A MOPA (master oscillator power amplifier) source lets you set the pulse width, typically from a few nanoseconds to a few hundred, independently of the pulse frequency. A standard Q-switched fiber has a fixed pulse width. That control enables color marking on stainless steel and titanium, deep black marks on anodized aluminum where a Q-switch gives gray or white, cleaner marks on plastics with less melting, and smooth annealing marks on stainless. For plain text and logos on metal, a Q-switched fiber gives the same result for less money.",
      },
      {
        heading: "How many watts for a MOPA laser?",
        body: "A 30W MOPA, like the Commarker B6 MOPA, is enough for color marking, black on aluminum and jewelry work. 60W, as on the Creality Falcon T1 60W MOPA, Monport GPro Vision 60W or xTool F2 Ultra, adds speed and makes deep engraving more practical. 100W and 200W sources, on the Monport GA 100W or GPro Vision 200W, target production and deep relief. Color marking itself depends on low energy and precise settings rather than raw power, so a 30 to 60W unit covers most small-business needs.",
      },
      {
        heading: "MOPA fiber laser prices in 2026",
        body: "30W MOPA machines start around $3,100 for the Commarker B6 MOPA, up to about $4,000 with accessories. 60W units cost $4,300 to $5,500: the Creality Falcon T1 60W MOPA at $4,299, the Monport GPro Vision 60W, and the xTool F2 Ultra, which pairs a 60W MOPA with a 40W diode from $4,299. 100W MOPA runs $5,000 to $7,100, and 200W about $8,600 to $8,800. At equal power, the gap with a Q-switched fiber is typically $1,000 to $2,000, which is only worth paying if you will use color, black on aluminum or plastics.",
      },
      {
        heading: "Color marking on stainless steel: what to expect",
        body: "Colors on stainless steel come from oxide layers of different thickness, controlled by pulse width, frequency, speed and line spacing. Results depend on the alloy, the surface finish and even the part's temperature, so expect hours of testing and keep a library of saved settings. Colors are not possible on aluminum, brass or copper; on anodized aluminum a MOPA gives black and grays instead. Color marks resist abrasion less than a deep engraving and can locally reduce the corrosion resistance of stainless, so they suit decorative items better than tools used outdoors.",
      },
      {
        heading: "Pitfalls when buying a MOPA fiber laser",
        body: "Some listings put MOPA in the title for a Q-switched source, or describe it as 'MOPA-like', without an adjustable pulse width. Check the source model (the JPT M7 series is a common reference) and the pulse width range in the specifications. Make sure the software actually exposes pulse width, since some simplified apps hide it. For color work, a smaller field lens usually gives more consistent results. A rotary and a motorized Z axis make jewelry and tumbler work easier. Used MOPAs are less common and hold their value; check the hours and test color on a sample plate before buying.",
      },
    ],
    fr: [
      {
        heading: "Qu’apporte un laser fibre MOPA par rapport à une fibre classique ?",
        body: "Une source MOPA (oscillateur maître et amplificateur de puissance) permet de régler la largeur d’impulsion, en général de quelques nanosecondes à quelques centaines, indépendamment de la fréquence. Une fibre Q-switch classique a une largeur d’impulsion fixe. Ce réglage ouvre le marquage couleur sur l’inox et le titane, le noir profond sur l’aluminium anodisé là où un Q-switch donne du gris ou du blanc, des marquages plus propres sur les plastiques avec moins de fusion, et des marquages par recuit bien lisses sur l’inox. Pour du texte et des logos simples sur métal, une fibre Q-switch donne le même résultat pour moins cher.",
      },
      {
        heading: "Quelle puissance pour un laser MOPA ?",
        body: "Une MOPA 30W, comme le Commarker B6 MOPA, suffit pour le marquage couleur, le noir sur aluminium et la bijouterie. Le 60W, comme sur le Creality Falcon T1 60W MOPA, le Monport GPro Vision 60W ou le xTool F2 Ultra, apporte de la vitesse et rend la gravure profonde plus praticable. Les sources de 100W et 200W, sur le Monport GA 100W ou le GPro Vision 200W, visent la production et le relief profond. Le marquage couleur repose sur une faible énergie et des réglages précis plutôt que sur la puissance brute : une machine de 30 à 60W couvre la plupart des besoins d’une petite entreprise.",
      },
      {
        heading: "Prix des lasers fibre MOPA en 2026",
        body: "Les machines MOPA 30W démarrent vers 3 100 $ avec le Commarker B6 MOPA, jusqu’à environ 4 000 $ avec accessoires. Les 60W coûtent 4 300 à 5 500 $ : le Creality Falcon T1 60W MOPA à 4 299 $, le Monport GPro Vision 60W, et le xTool F2 Ultra, qui associe une MOPA 60W à une diode 40W dès 4 299 $. Comptez 5 000 à 7 100 $ en 100W, et environ 8 600 à 8 800 $ en 200W. À puissance égale, l’écart avec une fibre Q-switch tourne autour de 1 000 à 2 000 $, ce qui ne vaut la peine que si vous utiliserez la couleur, le noir sur aluminium ou les plastiques.",
      },
      {
        heading: "Le marquage couleur sur l’inox : à quoi s’attendre ?",
        body: "Les couleurs sur l’inox viennent de couches d’oxyde d’épaisseurs différentes, pilotées par la largeur d’impulsion, la fréquence, la vitesse et l’écart entre les lignes. Le résultat dépend de l’alliage, de l’état de surface et même de la température de la pièce : prévoyez des heures d’essais et gardez une bibliothèque de réglages. La couleur est impossible sur l’aluminium, le laiton ou le cuivre ; sur l’aluminium anodisé, la MOPA donne du noir et des gris. Les marquages couleur résistent moins à l’abrasion qu’une gravure profonde et peuvent réduire localement la résistance à la corrosion de l’inox : ils conviennent mieux aux objets décoratifs qu’aux outils utilisés dehors.",
      },
      {
        heading: "Les pièges à l’achat d’un laser fibre MOPA",
        body: "Certaines annonces mettent MOPA dans le titre pour une source Q-switch, ou parlent de rendu « type MOPA », sans largeur d’impulsion réglable. Vérifiez le modèle de la source (la série JPT M7 est une référence courante) et la plage de largeur d’impulsion dans la fiche technique. Assurez-vous que le logiciel donne réellement accès à ce réglage, certaines applis simplifiées le masquent. Pour la couleur, une lentille à petit champ donne en général des résultats plus réguliers. Un module rotatif et un axe Z motorisé facilitent le travail des bijoux et des gobelets. Les MOPA d’occasion sont plus rares et gardent leur valeur : vérifiez les heures et testez la couleur sur une plaque d’essai avant d’acheter.",
      },
    ],
    de: [
      {
        heading: "Was bietet ein MOPA-Faserlaser gegenüber einem Standard-Faserlaser?",
        body: "Eine MOPA-Quelle (Master Oscillator Power Amplifier) lässt Sie die Pulsbreite einstellen, typischerweise von wenigen Nanosekunden bis zu einigen hundert, unabhängig von der Pulsfrequenz. Ein Standard-Faserlaser mit Q-Switch hat eine feste Pulsbreite. Diese Kontrolle ermöglicht Farbmarkierungen auf Edelstahl und Titan, tiefschwarze Markierungen auf eloxiertem Aluminium, wo ein Q-Switch Grau oder Weiß liefert, sauberere Markierungen auf Kunststoffen mit weniger Schmelzen und gleichmäßige Anlassmarkierungen auf Edelstahl. Für einfachen Text und Logos auf Metall liefert ein Q-Switch-Faserlaser dasselbe Ergebnis für weniger Geld.",
      },
      {
        heading: "Wie viel Watt für einen MOPA-Laser?",
        body: "Ein MOPA mit 30 W wie der Commarker B6 MOPA reicht für Farbmarkierungen, Schwarz auf Aluminium und Schmuckarbeiten. 60 W, wie beim Creality Falcon T1 60W MOPA, beim Monport GPro Vision 60W oder beim xTool F2 Ultra, bringen mehr Geschwindigkeit und machen Tiefengravur praktikabler. Quellen mit 100 W und 200 W, wie beim Monport GA 100W oder beim GPro Vision 200W, zielen auf Produktion und tiefe Reliefs. Die Farbmarkierung selbst hängt von geringer Energie und präzisen Einstellungen ab, nicht von roher Leistung, daher deckt ein Gerät mit 30 bis 60 W die meisten Anforderungen kleiner Unternehmen ab.",
      },
      {
        heading: "Preise für MOPA-Faserlaser 2026",
        body: "MOPA-Maschinen mit 30 W beginnen bei etwa 3.100 $ für den Commarker B6 MOPA, mit Zubehör bis etwa 4.000 $. Geräte mit 60 W kosten 4.300 bis 5.500 $: der Creality Falcon T1 60W MOPA für 4.299 $, der Monport GPro Vision 60W und der xTool F2 Ultra, der ab 4.299 $ einen 60-W-MOPA mit einem 40-W-Diodenlaser kombiniert. MOPA mit 100 W kostet 5.000 bis 7.100 $, mit 200 W etwa 8.600 bis 8.800 $. Bei gleicher Leistung beträgt der Abstand zu einem Q-Switch-Faserlaser meist 1.000 bis 2.000 $, was sich nur lohnt, wenn Sie Farbe, Schwarz auf Aluminium oder Kunststoffe tatsächlich nutzen.",
      },
      {
        heading: "Farbmarkierung auf Edelstahl: Was Sie erwarten können",
        body: "Farben auf Edelstahl entstehen durch Oxidschichten unterschiedlicher Dicke, gesteuert über Pulsbreite, Frequenz, Geschwindigkeit und Linienabstand. Die Ergebnisse hängen von der Legierung, der Oberflächenbeschaffenheit und sogar der Temperatur des Werkstücks ab, rechnen Sie also mit stundenlangen Tests und legen Sie eine Bibliothek gespeicherter Einstellungen an. Auf Aluminium, Messing oder Kupfer sind keine Farben möglich; auf eloxiertem Aluminium liefert ein MOPA stattdessen Schwarz und Grautöne. Farbmarkierungen sind weniger abriebfest als eine Tiefengravur und können die Korrosionsbeständigkeit von Edelstahl lokal verringern, daher eignen sie sich eher für dekorative Gegenstände als für Werkzeuge im Außeneinsatz.",
      },
      {
        heading: "Fallstricke beim Kauf eines MOPA-Faserlasers",
        body: "Manche Angebote schreiben MOPA in den Titel einer Q-Switch-Quelle oder bezeichnen sie als „MOPA-ähnlich“, ohne einstellbare Pulsbreite. Prüfen Sie das Modell der Quelle (die JPT-M7-Serie ist eine gängige Referenz) und den Pulsbreitenbereich im Datenblatt. Stellen Sie sicher, dass die Software die Pulsbreite tatsächlich zugänglich macht, denn manche vereinfachten Apps verstecken sie. Für Farbarbeiten liefert eine Linse mit kleinerem Feld meist gleichmäßigere Ergebnisse. Eine Drehachse und eine motorisierte Z-Achse erleichtern Arbeiten an Schmuck und Bechern. Gebrauchte MOPAs sind seltener und behalten ihren Wert; prüfen Sie die Betriebsstunden und testen Sie die Farbe vor dem Kauf an einer Musterplatte.",
      },
    ],
  },
};
