import { text, type CatalogItem } from "@/data/types";

function explosion(
  slug: string,
  name: string,
  rarity: CatalogItem["rarity"],
  description: CatalogItem["description"],
): CatalogItem {
  return {
    id: slug,
    slug,
    category: "goal-explosions",
    name,
    rarity,
    paintable: false,
    description,
  };
}

export const goalExplosions: CatalogItem[] = [
  explosion(
    "standard-goal",
    "Standard",
    "base",
    text(
      "The default goal burst: a short flash and the ball reset. Every new garage starts with this Base explosion.",
      "A explosão de gol padrão: um clarão curto e o reinício da bola. Toda garagem nova começa com esta explosão Base.",
      "La explosión de gol de serie: un destello corto y el reinicio de la pelota. Todo garaje nuevo empieza con esta explosión Base.",
      "L'explosion de but par défaut : un flash court et la remise en jeu. Chaque garage neuf commence avec cette explosion Base.",
    ),
  ),
  explosion(
    "dueling-dragons",
    "Dueling Dragons",
    "black-market",
    text(
      "A Black Market goal explosion of two dragons. It is not paintable.",
      "Uma explosão de gol Black Market com dois dragões. Não é pintável.",
      "Una explosión de gol Black Market con dos dragones. No es pintable.",
      "Une explosion de but Black Market avec deux dragons. Elle n'est pas peignable.",
    ),
  ),
  explosion(
    "atomizer",
    "Atomizer",
    "black-market",
    text(
      "A Black Market goal explosion that breaks the ball into particles. No paint finish is listed.",
      "Uma explosão de gol Black Market que desfaz a bola em partículas. Nenhum acabamento de tinta está listado.",
      "Una explosión de gol Black Market que deshace la pelota en partículas. No hay un acabado de pintura listado.",
      "Une explosion de but Black Market qui disperse la balle en particules. Aucune teinte n'est listée.",
    ),
  ),
  explosion(
    "singularity",
    "Singularity",
    "black-market",
    text(
      "A Black Market goal explosion built around a collapsing point of light. It is not paintable.",
      "Uma explosão de gol Black Market em torno de um ponto de luz que colapsa. Não é pintável.",
      "Una explosión de gol Black Market alrededor de un punto de luz que colapsa. No es pintable.",
      "Une explosion de but Black Market autour d'un point de lumière qui s'effondre. Elle n'est pas peignable.",
    ),
  ),
  explosion(
    "electroshock",
    "Electroshock",
    "black-market",
    text(
      "A Black Market goal explosion of electric arcs. Paint finishes are not part of this item.",
      "Uma explosão de gol Black Market de arcos elétricos. Acabamentos de tinta não fazem parte deste item.",
      "Una explosión de gol Black Market de arcos eléctricos. Los acabados de pintura no forman parte de este ítem.",
      "Une explosion de but Black Market d'arcs électriques. Les teintes ne font pas partie de cet objet.",
    ),
  ),
  explosion(
    "party-time",
    "Party Time",
    "black-market",
    text(
      "A Black Market goal explosion of celebration effects. It is not paintable.",
      "Uma explosão de gol Black Market de efeitos de festa. Não é pintável.",
      "Una explosión de gol Black Market de efectos de fiesta. No es pintable.",
      "Une explosion de but Black Market d'effets de fête. Elle n'est pas peignable.",
    ),
  ),
  explosion(
    "fireworks",
    "Fireworks",
    "black-market",
    text(
      "A Black Market goal explosion of a firework burst. No painted Fireworks explosion is listed.",
      "Uma explosão de gol Black Market de fogos de artifício. Nenhuma explosão Fireworks pintada está listada.",
      "Una explosión de gol Black Market de fuegos artificiales. No hay una explosión Fireworks pintada listada.",
      "Une explosion de but Black Market de feu d'artifice. Aucune explosion Fireworks peinte n'est listée.",
    ),
  ),
  explosion(
    "hellfire",
    "Hellfire",
    "black-market",
    text(
      "A Black Market goal explosion of a column of fire. It is not paintable.",
      "Uma explosão de gol Black Market de uma coluna de fogo. Não é pintável.",
      "Una explosión de gol Black Market de una columna de fuego. No es pintable.",
      "Une explosion de but Black Market en colonne de feu. Elle n'est pas peignable.",
    ),
  ),
  explosion(
    "poly-pop",
    "Poly Pop",
    "black-market",
    text(
      "A Black Market goal explosion of flat colorful shapes. Paint finishes do not apply.",
      "Uma explosão de gol Black Market de formas coloridas chapadas. Acabamentos de tinta não se aplicam.",
      "Una explosión de gol Black Market de formas de color planas. Los acabados de pintura no aplican.",
      "Une explosion de but Black Market de formes colorées plates. Les teintes ne s'appliquent pas.",
    ),
  ),
  explosion(
    "toon-goal",
    "Toon",
    "black-market",
    text(
      "A Black Market goal explosion in a cartoon puff. This is the goal effect, not the Toon boost or trail, and it is not paintable.",
      "Uma explosão de gol Black Market em um sopro de desenho. Este é o efeito de gol, não o boost ou o rastro Toon, e não é pintável.",
      "Una explosión de gol Black Market en una bocanada de dibujo. Este es el efecto de gol, no el boost ni la estela Toon, y no es pintable.",
      "Une explosion de but Black Market en nuage de dessin animé. C'est l'effet de but, pas le boost ni la traînée Toon, et elle n'est pas peignable.",
    ),
  ),
];
