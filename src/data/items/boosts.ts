import { text, type CatalogItem } from "@/data/types";

function boost(
  slug: string,
  name: string,
  rarity: CatalogItem["rarity"],
  paintable: boolean,
  description: CatalogItem["description"],
): CatalogItem {
  return {
    id: slug,
    slug,
    category: "boosts",
    name,
    rarity,
    paintable,
    description,
  };
}

export const boosts: CatalogItem[] = [
  boost(
    "standard",
    "Standard",
    "import",
    true,
    text(
      "The stock boost flame. A plain copy sits at Sport, and the painted import is the one marked paintable here.",
      "A chama de boost original. Uma cópia simples fica em Sport, e o import pintado é o que está marcado como pintável aqui.",
      "La llama de boost de serie. Una copia simple queda en Sport, y el import pintado es el que está marcado como pintable aquí.",
      "La flamme de boost d'origine. Une copie simple est en Sport, et l'import peint est celui marqué peignable ici.",
    ),
  ),
  boost(
    "thermal",
    "Thermal",
    "import",
    true,
    text(
      "A heat-haze boost. The painted version is Import; an unpainted Sport copy also exists.",
      "Um boost de névoa de calor. A versão pintada é Import; também existe uma cópia Sport sem pintura.",
      "Un boost de velo de calor. La versión pintada es Import; también existe una copia Sport sin pintura.",
      "Un boost de halo de chaleur. La version peinte est Import ; une copie Sport non peinte existe aussi.",
    ),
  ),
  boost(
    "ion",
    "Ion",
    "import",
    true,
    text(
      "A bright particle boost. Painted Ions are Import, with a separate unpainted Sport copy.",
      "Um boost de partículas brilhantes. Ions pintados são Import, com uma cópia Sport sem pintura à parte.",
      "Un boost de partículas brillantes. Los Ion pintados son Import, con una copia Sport sin pintura aparte.",
      "Un boost de particules lumineuses. Les Ion peints sont Import, avec une copie Sport non peinte à part.",
    ),
  ),
  boost(
    "sacred",
    "Sacred",
    "import",
    true,
    text(
      "A boost of rising light. The painted Sacred is Import and can use the standard finishes.",
      "Um boost de luz ascendente. O Sacred pintado é Import e pode usar os acabamentos padrão.",
      "Un boost de luz ascendente. El Sacred pintado es Import y puede usar los acabados estándar.",
      "Un boost de lumière montante. Le Sacred peint est Import et peut utiliser les teintes standard.",
    ),
  ),
  boost(
    "plasma",
    "Plasma",
    "import",
    true,
    text(
      "A soft glowing trail of boost. Painted Plasma is Import; a Special unpainted copy is listed separately in drops.",
      "Um rastro de boost com brilho suave. Plasma pintado é Import; uma cópia Special sem pintura aparece à parte nos drops.",
      "Un rastro de boost con brillo suave. El Plasma pintado es Import; una copia Special sin pintura aparece aparte en los drops.",
      "Une traînée de boost à la lueur douce. Le Plasma peint est Import ; une copie Special non peinte est listée à part dans les drops.",
    ),
  ),
  boost(
    "lightning",
    "Lightning",
    "import",
    true,
    text(
      "A boost that cracks like lightning. The painted import is paintable; a Deluxe unpainted Lightning is a different row.",
      "Um boost que estala como raio. O import pintado é pintável; um Lightning Deluxe sem pintura é outra linha.",
      "Un boost que chispea como un rayo. El import pintado es pintable; un Lightning Deluxe sin pintura es otra fila.",
      "Un boost qui claque comme l'éclair. L'import peint est peignable ; un Lightning Deluxe non peint est une autre ligne.",
    ),
  ),
  boost(
    "flamethrower",
    "Flamethrower",
    "import",
    true,
    text(
      "A boost shaped as a throw of fire. Painted Flamethrowers are Import.",
      "Um boost em forma de jato de fogo. Flamethrowers pintados são Import.",
      "Un boost en forma de chorro de fuego. Los Flamethrower pintados son Import.",
      "Un boost en jet de feu. Les Flamethrower peints sont Import.",
    ),
  ),
  boost(
    "datastream",
    "Datastream",
    "import",
    true,
    text(
      "A digital stream behind the car. The painted Datastream is Import and uses the standard paint list.",
      "Um fluxo digital atrás do carro. O Datastream pintado é Import e usa a lista padrão de tintas.",
      "Un flujo digital detrás del auto. El Datastream pintado es Import y usa la lista estándar de pinturas.",
      "Un flux numérique derrière la voiture. Le Datastream peint est Import et utilise la liste de teintes standard.",
    ),
  ),
  boost(
    "tachyon",
    "Tachyon",
    "import",
    false,
    text(
      "An import boost of fast concentric rings. The drop list does not mark it as paintable.",
      "Um boost import de anéis concêntricos rápidos. A lista de drops não o marca como pintável.",
      "Un boost import de anillos concéntricos rápidos. La lista de drops no lo marca como pintable.",
      "Un boost import d'anneaux concentriques rapides. La liste de drops ne le marque pas comme peignable.",
    ),
  ),
  boost(
    "hypernova",
    "Hypernova",
    "import",
    false,
    text(
      "An import boost with a burst of stellar particles. It is not paintable in the current drop list.",
      "Um boost import com uma explosão de partículas estelares. Não é pintável na lista atual de drops.",
      "Un boost import con un estallido de partículas estelares. No es pintable en la lista actual de drops.",
      "Un boost import avec une gerbe de particules stellaires. Il n'est pas peignable dans la liste de drops actuelle.",
    ),
  ),
  boost(
    "dark-matter",
    "Dark Matter",
    "import",
    false,
    text(
      "An import boost of dark swirling energy. No painted finish is listed for it.",
      "Um boost import de energia escura em espiral. Nenhum acabamento pintado está listado para ele.",
      "Un boost import de energía oscura en espiral. No hay un acabado pintado listado para él.",
      "Un boost import d'énergie sombre en spirale. Aucune teinte peinte n'est listée pour lui.",
    ),
  ),
  boost(
    "frostbite",
    "Frostbite",
    "deluxe",
    false,
    text(
      "A Deluxe boost of ice crystals. It is not marked paintable.",
      "Um boost Deluxe de cristais de gelo. Não está marcado como pintável.",
      "Un boost Deluxe de cristales de hielo. No está marcado como pintable.",
      "Un boost Deluxe de cristaux de glace. Il n'est pas marqué comme peignable.",
    ),
  ),
];
