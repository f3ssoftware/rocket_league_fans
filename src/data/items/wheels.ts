import { text, type CatalogItem } from "@/data/types";

function wheel(
  slug: string,
  name: string,
  rarity: CatalogItem["rarity"],
  paintable: boolean,
  description: CatalogItem["description"],
): CatalogItem {
  return {
    id: slug,
    slug,
    category: "wheels",
    name,
    rarity,
    paintable,
    description,
  };
}

export const wheels: CatalogItem[] = [
  wheel(
    "zomba",
    "Zomba",
    "exotic",
    true,
    text(
      "Exotic wheels with a spoked face. Painted Zombas, including Titanium White, are the versions players look up most often.",
      "Rodas Exotic de face raiada. Zombas pintados, inclusive Titanium White, são as versões que mais se consulta.",
      "Ruedas Exotic de cara radiada. Las Zomba pintadas, incluida Titanium White, son las versiones que más se consultan.",
      "Des roues Exotic à bâtons. Les Zomba peintes, dont Titanium White, sont les versions les plus consultées.",
    ),
  ),
  wheel(
    "draco",
    "Draco",
    "exotic",
    true,
    text(
      "Exotic wheels with a dragon motif in the dish. They can take the standard paint finishes.",
      "Rodas Exotic com um dragão no prato. Podem receber os acabamentos de tinta padrão.",
      "Ruedas Exotic con un dragón en el plato. Pueden llevar los acabados de pintura estándar.",
      "Des roues Exotic avec un dragon dans la jante. Elles acceptent les teintes standard.",
    ),
  ),
  wheel(
    "ara-51",
    "ARA-51",
    "exotic",
    true,
    text(
      "Exotic wheels with a saucer profile. Painted ARA-51s are part of the usual wheel collection.",
      "Rodas Exotic com perfil de disco. ARA-51 pintadas fazem parte da coleção habitual de rodas.",
      "Ruedas Exotic con perfil de platillo. Las ARA-51 pintadas forman parte de la colección habitual de ruedas.",
      "Des roues Exotic au profil de soucoupe. Les ARA-51 peintes font partie de la collection de roues courante.",
    ),
  ),
  wheel(
    "photon",
    "Photon",
    "exotic",
    true,
    text(
      "Exotic wheels built from a bright radial dish. They are paintable.",
      "Rodas Exotic feitas de um prato radial brilhante. São pintáveis.",
      "Ruedas Exotic hechas de un plato radial brillante. Son pintables.",
      "Des roues Exotic faites d'une jante radiale lumineuse. Elles sont peignables.",
    ),
  ),
  wheel(
    "lobo",
    "Lobo",
    "exotic",
    true,
    text(
      "Exotic wheels with a star-like center. Painted Lobos use the standard finish list.",
      "Rodas Exotic com um centro em estrela. Lobos pintados usam a lista padrão de acabamentos.",
      "Ruedas Exotic con un centro en estrella. Las Lobo pintadas usan la lista estándar de acabados.",
      "Des roues Exotic avec un centre en étoile. Les Lobo peintes utilisent la liste de teintes standard.",
    ),
  ),
  wheel(
    "hypnotik",
    "Hypnotik",
    "exotic",
    true,
    text(
      "Exotic wheels with a spiral that reads as motion even when the car is still. They can be painted.",
      "Rodas Exotic com uma espiral que parece movimento mesmo com o carro parado. Podem ser pintadas.",
      "Ruedas Exotic con una espiral que parece movimiento incluso con el auto quieto. Se pueden pintar.",
      "Des roues Exotic avec une spirale qui suggère le mouvement même à l'arrêt. Elles peuvent être peintes.",
    ),
  ),
  wheel(
    "kalos",
    "Kalos",
    "exotic",
    true,
    text(
      "Exotic wheels with a flowered face. Painted Kalos are in the same finish set as other exotic wheels.",
      "Rodas Exotic com uma face floral. Kalos pintadas estão no mesmo conjunto de acabamentos das outras rodas exotic.",
      "Ruedas Exotic con una cara floral. Las Kalos pintadas están en el mismo conjunto de acabados que las otras ruedas exotic.",
      "Des roues Exotic à la face fleurie. Les Kalos peintes sont dans le même set de teintes que les autres roues exotic.",
    ),
  ),
  wheel(
    "cristiano",
    "Cristiano",
    "deluxe",
    true,
    text(
      "Deluxe wheels, formerly filed as Very Rare, with a multi-spoke star. Painted Cristianos are widely collected.",
      "Rodas Deluxe, antes Very Rare, com uma estrela de vários raios. Cristianos pintados são muito colecionados.",
      "Ruedas Deluxe, antes Very Rare, con una estrella de varios radios. Las Cristiano pintadas se coleccionan mucho.",
      "Des roues Deluxe, autrefois Very Rare, avec une étoile à nombreux bâtons. Les Cristiano peintes sont très collectionnées.",
    ),
  ),
  wheel(
    "spiralis",
    "Spiralis",
    "deluxe",
    true,
    text(
      "Deluxe wheels with a twisted spoke. They are paintable, which is why Titanium White Spiralis shows up in garages.",
      "Rodas Deluxe com um raio torcido. São pintáveis, por isso Titanium White Spiralis aparece nas garagens.",
      "Ruedas Deluxe con un radio torcido. Son pintables, por eso Titanium White Spiralis aparece en los garajes.",
      "Des roues Deluxe au bâton torsadé. Elles sont peignables, d'où les Spiralis Titanium White dans les garages.",
    ),
  ),
  wheel(
    "dieci",
    "Dieci",
    "deluxe",
    true,
    text(
      "A ten-spoke wheel. The painted Dieci is Deluxe (formerly Very Rare); an unpainted sport-tier copy also exists.",
      "Uma roda de dez raios. A Dieci pintada é Deluxe (antes Very Rare); também existe uma cópia sport sem pintura.",
      "Una rueda de diez radios. La Dieci pintada es Deluxe (antes Very Rare); también existe una copia sport sin pintura.",
      "Une roue à dix bâtons. La Dieci peinte est Deluxe (autrefois Very Rare) ; une copie sport non peinte existe aussi.",
    ),
  ),
  wheel(
    "tunica",
    "Tunica",
    "deluxe",
    true,
    text(
      "Wheels with a deep outer lip. Painted Tunicas are Deluxe, and an unpainted lower-tier pair also exists.",
      "Rodas com uma borda externa funda. Tunicas pintadas são Deluxe, e também existe um par sem pintura de tier mais baixo.",
      "Ruedas con un labio exterior profundo. Las Tunica pintadas son Deluxe, y también existe un par sin pintura de tier más bajo.",
      "Des roues avec un rebord extérieur profond. Les Tunica peintes sont Deluxe, et une paire non peinte d'un palier plus bas existe aussi.",
    ),
  ),
  wheel(
    "oem",
    "OEM",
    "deluxe",
    true,
    text(
      "Simple five-spoke wheels. The painted OEM is Deluxe; the plain copy sits lower, at Sport (formerly Uncommon).",
      "Rodas simples de cinco raios. A OEM pintada é Deluxe; a cópia lisa fica mais abaixo, em Sport (antes Uncommon).",
      "Ruedas simples de cinco radios. La OEM pintada es Deluxe; la copia lisa queda más abajo, en Sport (antes Uncommon).",
      "Des roues simples à cinq bâtons. L'OEM peinte est Deluxe ; la copie nue est plus bas, en Sport (autrefois Uncommon).",
    ),
  ),
  wheel(
    "stern",
    "Stern",
    "deluxe",
    true,
    text(
      "Star-centered wheels. Painted Sterns are Deluxe, alongside an unpainted Sport version.",
      "Rodas com centro de estrela. Sterns pintadas são Deluxe, ao lado de uma versão Sport sem pintura.",
      "Ruedas con centro de estrella. Las Stern pintadas son Deluxe, junto a una versión Sport sin pintura.",
      "Des roues au centre en étoile. Les Stern peintes sont Deluxe, à côté d'une version Sport non peinte.",
    ),
  ),
  wheel(
    "veloce",
    "Veloce",
    "deluxe",
    true,
    text(
      "Open five-spoke wheels. The painted Veloce is Deluxe, and a Sport unpainted pair exists too.",
      "Rodas abertas de cinco raios. A Veloce pintada é Deluxe, e também existe um par Sport sem pintura.",
      "Ruedas abiertas de cinco radios. La Veloce pintada es Deluxe, y también existe un par Sport sin pintura.",
      "Des roues ouvertes à cinq bâtons. La Veloce peinte est Deluxe, et une paire Sport non peinte existe aussi.",
    ),
  ),
  wheel(
    "alchemist",
    "Alchemist",
    "sport",
    false,
    text(
      "Sport wheels, formerly Uncommon, with a dense geometric cap. The drop list does not mark this copy as paintable.",
      "Rodas Sport, antes Uncommon, com uma calota geométrica densa. A lista de drops não marca esta cópia como pintável.",
      "Ruedas Sport, antes Uncommon, con un tapón geométrico denso. La lista de drops no marca esta copia como pintable.",
      "Des roues Sport, autrefois Uncommon, avec un enjoliveur géométrique dense. La liste de drops ne marque pas cette copie comme peignable.",
    ),
  ),
  wheel(
    "sunburst",
    "Sunburst",
    "deluxe",
    true,
    text(
      "Wheels with a sunburst of thin spokes. Painted Sunbursts are Deluxe; an unpainted Sport pair is separate.",
      "Rodas com um sol de raios finos. Sunbursts pintadas são Deluxe; um par Sport sem pintura é separado.",
      "Ruedas con un sol de radios finos. Las Sunburst pintadas son Deluxe; un par Sport sin pintura es aparte.",
      "Des roues avec un soleil de bâtons fins. Les Sunburst peintes sont Deluxe ; une paire Sport non peinte est distincte.",
    ),
  ),
];
