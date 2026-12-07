import { text, type CatalogItem } from "@/data/types";

function trail(
  slug: string,
  name: string,
  description: CatalogItem["description"],
): CatalogItem {
  return {
    id: slug,
    slug,
    category: "trails",
    name,
    rarity: "deluxe",
    paintable: false,
    description,
  };
}

export const trails: CatalogItem[] = [
  trail(
    "lightning-trail",
    "Lightning",
    text(
      "A Deluxe trail of electric streaks behind the car. The drop list does not include a painted Lightning trail.",
      "Um rastro Deluxe de faixas elétricas atrás do carro. A lista de drops não inclui um rastro Lightning pintado.",
      "Un estela Deluxe de rayas eléctricas detrás del auto. La lista de drops no incluye una estela Lightning pintada.",
      "Une traînée Deluxe d'éclairs derrière la voiture. La liste de drops n'inclut pas de traînée Lightning peinte.",
    ),
  ),
  trail(
    "hot-rocks",
    "Hot Rocks",
    text(
      "A Deluxe trail of glowing stones. It is not paintable.",
      "Um rastro Deluxe de pedras incandescentes. Não é pintável.",
      "Una estela Deluxe de piedras incandescentes. No es pintable.",
      "Une traînée Deluxe de pierres incandescentes. Elle n'est pas peignable.",
    ),
  ),
  trail(
    "discotheque",
    "Discotheque",
    text(
      "A Deluxe trail of flashing tiles. This is the trail, not the wheel of the same name, and it is not paintable.",
      "Um rastro Deluxe de ladrilhos piscando. Este é o rastro, não a roda de mesmo nome, e não é pintável.",
      "Una estela Deluxe de baldosas parpadeantes. Esta es la estela, no la rueda del mismo nombre, y no es pintable.",
      "Une traînée Deluxe de dalles clignotantes. C'est la traînée, pas la roue du même nom, et elle n'est pas peignable.",
    ),
  ),
  trail(
    "lightspeed",
    "Lightspeed",
    text(
      "A Deluxe trail of stretched speed lines. No paint finish is listed.",
      "Um rastro Deluxe de linhas de velocidade esticadas. Nenhum acabamento de tinta está listado.",
      "Una estela Deluxe de líneas de velocidad estiradas. No hay un acabado de pintura listado.",
      "Une traînée Deluxe de lignes de vitesse étirées. Aucune teinte n'est listée.",
    ),
  ),
  trail(
    "blazer",
    "Blazer",
    text(
      "A Deluxe trail with a hard bright edge. It is not paintable.",
      "Um rastro Deluxe com uma borda clara e dura. Não é pintável.",
      "Una estela Deluxe con un borde claro y duro. No es pintable.",
      "Une traînée Deluxe avec un bord clair et net. Elle n'est pas peignable.",
    ),
  ),
  trail(
    "friction",
    "Friction",
    text(
      "A Deluxe trail that reads as sparks off the ground line. Paint finishes are not listed.",
      "Um rastro Deluxe que parece faíscas na linha do chão. Acabamentos de tinta não estão listados.",
      "Una estela Deluxe que parece chispas en la línea del suelo. No hay acabados de pintura listados.",
      "Une traînée Deluxe qui se lit comme des étincelles sur la ligne du sol. Les teintes ne sont pas listées.",
    ),
  ),
  trail(
    "ekg-omg",
    "EKG-OMG",
    text(
      "A Deluxe trail shaped like a heartbeat trace. It is not paintable.",
      "Um rastro Deluxe em forma de traçado de batimento. Não é pintável.",
      "Una estela Deluxe en forma de trazo de latido. No es pintable.",
      "Une traînée Deluxe en forme de tracé cardiaque. Elle n'est pas peignable.",
    ),
  ),
  trail(
    "zigzag",
    "Zigzag",
    text(
      "A Deluxe trail of sharp turns in the ribbon. No painted Zigzag trail is listed.",
      "Um rastro Deluxe de curvas fechadas na fita. Nenhum rastro Zigzag pintado está listado.",
      "Una estela Deluxe de giros cerrados en la cinta. No hay una estela Zigzag pintada listada.",
      "Une traînée Deluxe de virages secs dans le ruban. Aucune traînée Zigzag peinte n'est listée.",
    ),
  ),
  trail(
    "luminous",
    "Luminous",
    text(
      "A Deluxe trail of soft light. It does not come in the standard paints.",
      "Um rastro Deluxe de luz suave. Não vem nas tintas padrão.",
      "Una estela Deluxe de luz suave. No viene en las pinturas estándar.",
      "Une traînée Deluxe de lumière douce. Elle ne sort pas dans les teintes standard.",
    ),
  ),
  trail(
    "binary",
    "Binary",
    text(
      "A Deluxe trail of digits in the wake. It is not paintable.",
      "Um rastro Deluxe de dígitos no rastro. Não é pintável.",
      "Una estela Deluxe de dígitos en la estela. No es pintable.",
      "Une traînée Deluxe de chiffres dans le sillage. Elle n'est pas peignable.",
    ),
  ),
];
