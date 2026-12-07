import { text, type LocalizedText } from "@/data/types";

export const TRAINING_SKILLS = [
  "shooting",
  "aerials",
  "dribbling",
  "saves",
  "wall",
  "redirects",
  "kickoffs",
  "mixed",
] as const;

export type TrainingSkill = (typeof TRAINING_SKILLS)[number];

export const TRAINING_DIFFICULTIES = [
  "beginner",
  "intermediate",
  "advanced",
] as const;

export type TrainingDifficulty = (typeof TRAINING_DIFFICULTIES)[number];

export function isTrainingSkill(value: string): value is TrainingSkill {
  return (TRAINING_SKILLS as readonly string[]).includes(value);
}

export function isTrainingDifficulty(value: string): value is TrainingDifficulty {
  return (TRAINING_DIFFICULTIES as readonly string[]).includes(value);
}

export const difficultyRank: Record<TrainingDifficulty, number> = {
  beginner: 1,
  intermediate: 2,
  advanced: 3,
};

export type TrainingPack = {
  slug: string;
  name: string;
  code: string;
  skill: TrainingSkill;
  difficulty: TrainingDifficulty;
  creator?: string;
  shots?: number;
  description: LocalizedText;
};

const CODE = /^[0-9A-F]{4}-[0-9A-F]{4}-[0-9A-F]{4}-[0-9A-F]{4}$/;

function pack(
  slug: string,
  name: string,
  code: string,
  skill: TrainingSkill,
  difficulty: TrainingDifficulty,
  description: LocalizedText,
  extra?: { creator?: string; shots?: number },
): TrainingPack {
  if (!CODE.test(code)) throw new Error(`Bad training code for ${slug}`);
  return { slug, name, code, skill, difficulty, description, ...extra };
}

export const trainingPacks: TrainingPack[] = [
  pack(
    "beginner-striker",
    "Beginner Striker",
    "EC70-54C0-9928-E6BC",
    "shooting",
    "beginner",
    text(
      "Open shots that get faster and more angled as you go. Use it to learn which part of the car sends the ball, and to aim for a corner instead of just the net.",
      "Chutes abertos que ficam mais rápidos e mais angulados. Serve para sentir qual parte do carro manda a bola e para mirar um canto, não só o gol.",
      "Tiros abiertos que se vuelven más rápidos y más angulados. Sirve para sentir qué parte del auto manda la pelota y para apuntar a una esquina, no solo al arco.",
      "Des tirs ouverts, de plus en plus rapides et angulés. Utile pour sentir quelle partie de la voiture envoie la balle, et pour viser un coin plutôt que le but entier.",
    ),
  ),
  pack(
    "powershots",
    "Powershots",
    "7028-5E10-88EF-E83E",
    "shooting",
    "beginner",
    text(
      "Ground shots built for pace. The point is a clean, powerful hit while the ball is still low, the kind of shot that beats a late challenge.",
      "Chutes rasteiros feitos para sair com força. O ponto é um contato limpo e potente com a bola ainda baixa, o tipo que passa de uma marcação atrasada.",
      "Tiros rasos pensados para la potencia. La idea es un contacto limpio y fuerte con la pelota todavía baja, el tipo que pasa una marca tardía.",
      "Des tirs au sol pensés pour la puissance. Le but est un contact propre et fort tant que la balle est basse, le genre de tir qui passe une intervention tardive.",
    ),
  ),
  pack(
    "ground-shots",
    "Ground Shots",
    "6EB1-79B2-33B8-681C",
    "shooting",
    "intermediate",
    text(
      "Fifty rolling and bouncing setups you will actually see in a match. Each one gives you about ten seconds to put power and a chosen angle on a ball that is still near the ground.",
      "Cinquenta situações de bola rolando ou quicando que aparecem de verdade numa partida. Cada uma dá cerca de dez segundos para colocar força e um ângulo escolhido numa bola ainda perto do chão.",
      "Cincuenta situaciones de pelota rodando o rebotando que sí aparecen en una partida. Cada una da unos diez segundos para poner potencia y un ángulo elegido en una pelota todavía cerca del suelo.",
      "Cinquante situations de balle qui roule ou rebondit, du genre que l'on voit en match. Chacune laisse une dizaine de secondes pour mettre de la puissance et un angle choisi sur une balle encore près du sol.",
    ),
    { creator: "Poquito", shots: 50 },
  ),
  pack(
    "shots-you-shouldnt-miss",
    "Shots You Shouldn't Miss",
    "42BF-686D-E047-574B",
    "shooting",
    "intermediate",
    text(
      "Ten moving shots with almost no time to set your feet. Score them first time, without letting the ball bounce after your hit. The short window is the whole drill.",
      "Dez chutes em movimento, quase sem tempo para se posicionar. Faça o gol de primeira, sem deixar a bola quicar depois do contato. A janela curta é o treino inteiro.",
      "Diez tiros en movimiento, casi sin tiempo para acomodarte. Márcalos de primera, sin dejar que la pelota rebote después del golpe. La ventana corta es todo el ejercicio.",
      "Dix tirs en mouvement, presque sans temps pour se placer. Marquez du premier contact, sans laisser la balle rebondir après. La fenêtre courte est tout l'exercice.",
    ),
    { creator: "Flickle Platypus", shots: 10 },
  ),
  pack(
    "shooting-consistency",
    "Shooting Consistency",
    "4912-A5C9-9A56-555D",
    "shooting",
    "intermediate",
    text(
      "Twenty shots that mix rebounds and passes into the box, with more time than a first-touch drill and a bounce allowed. They get harder as the pack goes, which makes it a calmer warm-up.",
      "Vinte chutes que misturam rebotes e passes para a área, com mais tempo do que um treino de primeira e com quique permitido. Eles ficam mais difíceis ao longo do pacote, o que deixa o aquecimento mais calmo.",
      "Veinte tiros que mezclan rebotes y pases al área, con más tiempo que un ejercicio de primera y con rebote permitido. Se vuelven más difíciles a lo largo del paquete, así que sirve como un calentamiento más tranquilo.",
      "Vingt tirs qui mêlent rebonds et passes vers la surface, avec plus de temps qu'un exercice de première touche et un rebond autorisé. Ils deviennent plus durs au fil du pack, ce qui en fait un échauffement plus calme.",
    ),
    { creator: "Wayprotein", shots: 20 },
  ),
  pack(
    "basic-rebound-practice",
    "Basic Rebound Practice",
    "3DBA-229E-745C-429C",
    "shooting",
    "intermediate",
    text(
      "Shots where the ball comes back off the goal or the boards. The drill is staying with the second touch instead of watching the first one miss.",
      "Situações em que a bola volta do gol ou das tabelas. O treino é ficar com o segundo toque em vez de só ver o primeiro passar.",
      "Situaciones en las que la pelota vuelve del arco o de las bandas. El ejercicio es quedarse con el segundo toque en lugar de mirar cómo se va el primero.",
      "Des situations où la balle revient du but ou des bandes. L'exercice est de rester sur la deuxième touche au lieu de regarder la première passer.",
    ),
    { creator: "MasonRL" },
  ),
  pack(
    "basic-aerials",
    "Basic Aerials",
    "F0BD-E416-D47D-AF28",
    "aerials",
    "intermediate",
    text(
      "Aerials from the ground at a height you can reach without a fast aerial. Use it when the ball leaves the floor and a single jump plus boost is enough.",
      "Aéreos saindo do chão, numa altura que dá para alcançar sem o fast aerial. Use quando a bola sobe e um pulo mais o boost já chega.",
      "Aéreos desde el suelo, a una altura que se alcanza sin un fast aerial. Úsalo cuando la pelota sube y un salto más el boost alcanzan.",
      "Des aériens depuis le sol, à une hauteur atteignable sans fast aerial. À utiliser quand la balle monte et qu'un saut plus le boost suffisent.",
    ),
  ),
  pack(
    "basic-aerials-wayprotein",
    "Basic Aerials",
    "6972-30F3-7186-922A",
    "aerials",
    "intermediate",
    text(
      "Another ground-to-air pack. The code is not the same as the other Basic Aerials, so both stay in the list. The shots ask for a controlled takeoff and a hit before the ball drops.",
      "Outro pacote de chão para o ar. O código não é o do outro Basic Aerials, então os dois ficam na lista. Os chutes pedem uma decolagem controlada e o contato antes da bola cair.",
      "Otro paquete de suelo al aire. El código no es el del otro Basic Aerials, así que los dos quedan en la lista. Los tiros piden un despegue controlado y el contacto antes de que la pelota caiga.",
      "Un autre pack du sol vers les airs. Le code n'est pas celui de l'autre Basic Aerials, les deux restent donc dans la liste. Les tirs demandent un décollage contrôlé et le contact avant que la balle retombe.",
    ),
    { creator: "Wayprotein" },
  ),
  pack(
    "fast-aerials",
    "Fast Aerials",
    "97B9-5B48-5277-8A85",
    "aerials",
    "intermediate",
    text(
      "Shots that sit too high for a single jump. The drill is the fast aerial: jump, tilt back, and boost so you meet the ball at the top of the arc.",
      "Bolas altas demais para um único pulo. O exercício é o fast aerial: pule, incline para trás e use o boost para encontrar a bola no alto do arco.",
      "Pelotas demasiado altas para un solo salto. El ejercicio es el fast aerial: salta, inclina hacia atrás y usa el boost para encontrar la pelota en lo alto del arco.",
      "Des balles trop hautes pour un seul saut. L'exercice est le fast aerial : sauter, cabrer et booster pour rejoindre la balle en haut de l'arc.",
    ),
    { creator: "Lazord", shots: 15 },
  ),
  pack(
    "aerial-car-control",
    "Aerial Car Control",
    "A3E1-92C2-8757-4195",
    "aerials",
    "intermediate",
    text(
      "Eighteen aerials you can play two ways. Fly straight at the ball and shoot, or catch it and carry it. The same setup gets harder when you change direction in the air.",
      "Dezoito aéreos que dá para jogar de dois jeitos. Vá direto na bola e chute, ou segure e conduza. A mesma bola fica mais difícil quando você muda de direção no ar.",
      "Dieciocho aéreos que se pueden jugar de dos maneras. Ve directo a la pelota y tira, o contrólala y condúcela. La misma pelota se pone más difícil si cambias de dirección en el aire.",
      "Dix-huit aériens que l'on peut jouer de deux façons. Allez droit sur la balle et tirez, ou rattrapez-la et emmenez-la. La même balle devient plus dure si vous changez de direction en l'air.",
    ),
    { creator: "Kevpert", shots: 18 },
  ),
  pack(
    "sideways-aerials",
    "Sideways Aerials",
    "EA43-4BC8-8068-B032",
    "aerials",
    "intermediate",
    text(
      "Aerials where the car is already sideways to the ball. The drill is lining the nose up after the jump, instead of taking off already pointed at the target.",
      "Aéreos em que o carro já está de lado para a bola. O exercício é alinhar o bico depois do pulo, em vez de decolar já apontado para o alvo.",
      "Aéreos en los que el auto ya está de lado respecto a la pelota. El ejercicio es alinear el morro después del salto, en vez de despegar ya apuntando al blanco.",
      "Des aériens où la voiture est déjà de côté par rapport à la balle. L'exercice est d'aligner le nez après le saut, au lieu de décoller déjà pointé vers la cible.",
    ),
    { creator: "tRose888RL" },
  ),
  pack(
    "advanced-ceiling-shots",
    "Advanced Ceiling Shots",
    "86BB-9444-FFD6-D610",
    "aerials",
    "advanced",
    text(
      "Shots that start on the ceiling. Leave the roof with the ball and bring it down toward the goal. This is a late-rank mechanic, not a first aerial pack.",
      "Chutes que começam no teto. Saia do teto com a bola e traga ela para o gol. É uma mecânica de rank alto, não um primeiro pacote de aéreo.",
      "Tiros que empiezan en el techo. Sal del techo con la pelota y bájalá hacia el arco. Es una mecánica de rango alto, no un primer paquete de aéreos.",
      "Des tirs qui partent du plafond. Quittez le toit avec la balle et ramenez-la vers le but. C'est une mécanique de haut rang, pas un premier pack d'aériens.",
    ),
  ),
  pack(
    "dribble-training",
    "Dribble Training",
    "04C1-42C8-6E5D-6F75",
    "dribbling",
    "intermediate",
    text(
      "The ball starts on the roof of the car, then you turn or flick before the shot. Start here when the carry itself is still the hard part.",
      "A bola começa no teto do carro, e depois você curva ou faz um flick antes do chute. Comece aqui quando a condução ainda é a parte difícil.",
      "La pelota empieza en el techo del auto, y después giras o haces un flick antes del tiro. Empieza aquí cuando la conducción todavía es la parte difícil.",
      "La balle commence sur le toit de la voiture, puis vous tournez ou faites un flick avant le tir. Commencez ici tant que la conduite elle-même est la partie difficile.",
    ),
  ),
  pack(
    "dribbling",
    "Dribbling",
    "3CD7-85FA-811B-BC25",
    "dribbling",
    "intermediate",
    text(
      "Carries and flicks at a pace you can reset. The shots stay on the ground long enough to practice matching the ball's speed before you pop it.",
      "Conduções e flicks num ritmo que dá para recomeçar. As bolas ficam no chão tempo suficiente para praticar igualar a velocidade antes de estourar.",
      "Conducciones y flicks a un ritmo que se puede reiniciar. Las pelotas se quedan en el suelo el tiempo suficiente para practicar igualar la velocidad antes de reventarla.",
      "Des portages et des flicks à un rythme que l'on peut recommencer. Les balles restent au sol assez longtemps pour apprendre à coller à leur vitesse avant de les faire sauter.",
    ),
    { creator: "Wayprotein" },
  ),
  pack(
    "ground-air-dribbles",
    "Ground Air Dribbles",
    "BCCA-F2A0-966A-5F96",
    "dribbling",
    "advanced",
    text(
      "A carry that leaves the ground and stays with the car. Pop the ball, follow it up, and keep the touches small instead of booming the first one.",
      "Uma condução que sai do chão e continua com o carro. Estoure a bola, suba atrás dela e mantenha os toques curtos em vez de mandar a primeira embora.",
      "Una conducción que deja el suelo y sigue con el auto. Revienta la pelota, súbela y mantén los toques cortos en vez de mandar el primero lejos.",
      "Une conduite qui quitte le sol et reste avec la voiture. Faites sauter la balle, suivez-la et gardez des touches courtes au lieu d'envoyer la première au loin.",
    ),
    { creator: "Nathz" },
  ),
  pack(
    "air-dribbles",
    "Air Dribbles",
    "234A-26E3-5B71-3C34",
    "dribbling",
    "advanced",
    text(
      "The ball is already in the air and the car has to stay under it across the field. Match the first touch, then add the small corrections that keep it from floating away.",
      "A bola já está no ar e o carro precisa ficar embaixo dela pelo campo. Iguale o primeiro toque e depois faça as correções pequenas que impedem ela de escapar.",
      "La pelota ya está en el aire y el auto tiene que quedarse debajo a lo largo del campo. Iguala el primer toque y luego haz las correcciones pequeñas que evitan que se escape.",
      "La balle est déjà en l'air et la voiture doit rester dessous à travers le terrain. Égalisez la première touche, puis ajoutez les petites corrections qui l'empêchent de partir.",
    ),
  ),
  pack(
    "air-dribble-mastery",
    "Air Dribble Mastery",
    "22C6-636F-E52C-D9E7",
    "dribbling",
    "advanced",
    text(
      "Longer air carries for players who already keep the ball for a touch or two. The work is staying with it until the finish, not just getting the first pop.",
      "Conduções aéreas mais longas para quem já segura a bola por um toque ou dois. O trabalho é continuar com ela até o final, não só estourar a primeira.",
      "Conducciones aéreas más largas para quien ya sostiene la pelota por un toque o dos. El trabajo es seguir con ella hasta el final, no solo reventar la primera.",
      "Des portages aériens plus longs pour qui garde déjà la balle une touche ou deux. Le travail est de rester avec elle jusqu'à la fin, pas seulement de réussir le premier pop.",
    ),
  ),
  pack(
    "shadow-defense",
    "Shadow Defense",
    "5CCE-FB29-7B05-A0B1",
    "saves",
    "intermediate",
    text(
      "Also published as Why You Suck Shadow Defense. Twenty saves taken while you drive back toward your own goal, most of them over the car. Clear the ball somewhere useful, not just off the line.",
      "Também publicado como Why You Suck Shadow Defense. Vinte defesas feitas enquanto você volta para o próprio gol, a maior parte por cima do carro. Afaste para um lugar útil, não só para fora da linha.",
      "También publicado como Why You Suck Shadow Defense. Veinte atajadas hechas mientras vuelves hacia tu propio arco, la mayoría por encima del auto. Despéjalas a un lugar útil, no solo fuera de la línea.",
      "Aussi publié sous le nom Why You Suck Shadow Defense. Vingt arrêts pris en reculant vers son propre but, la plupart au-dessus de la voiture. Dégagez vers un endroit utile, pas seulement hors de la ligne.",
    ),
    { creator: "OrangePie", shots: 20 },
  ),
  pack(
    "uncomfortable-saves",
    "Uncomfortable Saves",
    "5CB2-6D82-1B54-47B7",
    "saves",
    "intermediate",
    text(
      "Sixteen saves where the car is not squared to the ball. Turn, save, and send the clearance far enough that a second attacker would not get the rebound.",
      "Dezesseis defesas em que o carro não está de frente para a bola. Vire, defenda e mande o afastamento longe o bastante para um segundo atacante não pegar o rebote.",
      "Dieciséis atajadas en las que el auto no está de frente a la pelota. Gira, ataja y manda el despeje lo bastante lejos para que un segundo atacante no tome el rebote.",
      "Seize arrêts où la voiture n'est pas face à la balle. Tournez, arrêtez, et envoyez le dégagement assez loin pour qu'un deuxième attaquant ne prenne pas le rebond.",
    ),
    { creator: "Carlos Mailman", shots: 16 },
  ),
  pack(
    "backboard-saves",
    "Backboard Saves",
    "D7F8-FD53-98D1-DAFE",
    "saves",
    "advanced",
    text(
      "Saves that start on your own backboard. Read the bounce, get the touch, and come down with the ball going the other way.",
      "Defesas que começam na sua própria tabela. Leia o quique, faça o toque e desça com a bola indo para o outro lado.",
      "Atajadas que empiezan en tu propia tabla. Lee el rebote, haz el toque y baja con la pelota yendo hacia el otro lado.",
      "Des arrêts qui partent de votre propre panneau. Lisez le rebond, prenez la touche et redescendez avec la balle qui part de l'autre côté.",
    ),
  ),
  pack(
    "protein-goalie",
    "Protein Goalie",
    "776F-E2BB-2993-78D7",
    "saves",
    "intermediate",
    text(
      "A goalie pack that mixes balls you have to leave the ground for. Stay in the net long enough to choose the clear, then go.",
      "Um pacote de goleiro que mistura bolas em que é preciso sair do chão. Fique no gol o tempo de escolher o afastamento e só então vá.",
      "Un paquete de portero que mezcla pelotas para las que hay que dejar el suelo. Quédate en el arco el tiempo de elegir el despeje y recién ahí sal.",
      "Un pack de gardien qui mêle des balles pour lesquelles il faut quitter le sol. Restez dans le but le temps de choisir le dégagement, puis partez.",
    ),
    { creator: "Wayprotein" },
  ),
  pack(
    "no-flip-clears",
    "No Flip Clears",
    "50A0-CCEF-2350-4A46",
    "saves",
    "intermediate",
    text(
      "Clears you take without flipping into the ball. The contact has to be placed, because a dodge would send it somewhere you did not pick.",
      "Afastamentos sem dar o flip na bola. O contato precisa ser colocado, porque uma cambalhota mandaria ela para um lugar que você não escolheu.",
      "Despejes sin hacer el flip a la pelota. El contacto tiene que estar colocado, porque una voltereta la mandaría a un lugar que no elegiste.",
      "Des dégagements sans flip dans la balle. Le contact doit être placé, parce qu'une roulade l'enverrait là où vous ne l'avez pas choisi.",
    ),
    { creator: "Yeeza" },
  ),
  pack(
    "wall-shots",
    "Wall Shots",
    "9F6D-4387-4C57-2E4B",
    "wall",
    "intermediate",
    text(
      "Shots that begin on the side wall. Come off the wall with the nose pointed at the ball and finish before you drop back to the floor.",
      "Chutes que começam na parede lateral. Saia da parede com o bico na bola e finalize antes de cair de volta no chão.",
      "Tiros que empiezan en la pared lateral. Sal de la pared con el morro hacia la pelota y termina antes de volver al suelo.",
      "Des tirs qui partent du mur latéral. Quittez le mur le nez vers la balle et finissez avant de retomber au sol.",
    ),
  ),
  pack(
    "protein-wall-shots",
    "Protein Wall Shots",
    "8989-46CE-AE49-0561",
    "wall",
    "advanced",
    text(
      "Harder wall shots: the ball is leaving the wall and the car has to meet it in the air. Treat the first touch off the wall as the setup, not the goal.",
      "Chutes de parede mais difíceis: a bola está saindo da parede e o carro precisa encontrá-la no ar. Trate o primeiro toque na parede como a preparação, não como o gol.",
      "Tiros de pared más difíciles: la pelota está saliendo de la pared y el auto tiene que encontrarla en el aire. Trata el primer toque en la pared como la preparación, no como el gol.",
      "Des tirs de mur plus durs : la balle quitte le mur et la voiture doit la rejoindre en l'air. Prenez la première touche au mur comme la préparation, pas comme le but.",
    ),
    { creator: "Wayprotein" },
  ),
  pack(
    "double-tap-playground",
    "Double Tap Playground",
    "CAFC-FB3E-3C0F-B8F1",
    "redirects",
    "advanced",
    text(
      "Shots into a backboard that need a second touch. Read where the ball leaves the wall, then meet it again before it drops. Scoring without an extra bounce is the harder version.",
      "Chutes na tabela que pedem um segundo toque. Leia para onde a bola sai da parede e encontre ela de novo antes de cair. Fazer o gol sem um quique extra é a versão mais difícil.",
      "Tiros al tablero que piden un segundo toque. Lee hacia dónde sale la pelota de la pared y encuéntrala otra vez antes de que caiga. Marcar sin un rebote extra es la versión más difícil.",
      "Des tirs dans un panneau qui demandent une deuxième touche. Lisez où la balle quitte le mur, puis retrouvez-la avant qu'elle ne tombe. Marquer sans rebond supplémentaire est la version plus dure.",
    ),
  ),
  pack(
    "basic-inverted-redirects",
    "Basic (Inverted) Redirects",
    "0697-0491-2D8A-8124",
    "redirects",
    "intermediate",
    text(
      "Redirects where the car is coming from the opposite direction of the pass. Change the ball's path in the air instead of catching it and shooting after.",
      "Desvios em que o carro vem na direção oposta do passe. Mude o caminho da bola no ar em vez de segurar e chutar depois.",
      "Desvíos en los que el auto viene en la dirección opuesta del pase. Cambia la trayectoria de la pelota en el aire en vez de controlarla y tirar después.",
      "Des redirections où la voiture arrive dans le sens inverse de la passe. Changez la trajectoire de la balle en l'air au lieu de la contrôler puis de tirer.",
    ),
    { creator: "Wayprotein" },
  ),
  pack(
    "backboard-reads",
    "Backboard Reads",
    "07E1-81BC-DD2E-BF8C",
    "redirects",
    "intermediate",
    text(
      "Balls into the backboard at different heights. Wait for the bounce you can actually reach, then put the second touch on goal.",
      "Bolas na tabela em alturas diferentes. Espere o quique que você realmente alcança e coloque o segundo toque no gol.",
      "Pelotas al tablero a distintas alturas. Espera el rebote que de verdad alcanzas y pon el segundo toque al arco.",
      "Des balles dans le panneau à des hauteurs différentes. Attendez le rebond que vous pouvez vraiment atteindre, puis placez la deuxième touche au but.",
    ),
    { creator: "Rizzo" },
  ),
  pack(
    "speed-flip",
    "Speed Flip",
    "936E-C293-5DF5-2D5C",
    "kickoffs",
    "intermediate",
    text(
      "The kickoff flip that cancels the dodge so the car stays low and fast. Repeat it until the cancel happens at the same moment every time.",
      "O flip de saída que cancela a cambalhota para o carro ficar baixo e rápido. Repita até o cancelamento sair no mesmo instante todas as vezes.",
      "El flip de saque que cancela la voltereta para que el auto quede bajo y rápido. Repítelo hasta que la cancelación salga en el mismo instante cada vez.",
      "Le flip d'engagement qui annule la roulade pour que la voiture reste basse et rapide. Répétez-le jusqu'à ce que l'annulation sorte au même instant à chaque fois.",
    ),
  ),
  pack(
    "kickoff-redirects",
    "Kickoff Redirects",
    "AEA3-64CF-4309-A0FA",
    "kickoffs",
    "intermediate",
    text(
      "Kickoffs where a teammate's touch is already on the way and you redirect it. Meet the ball in the air and change its line toward the goal.",
      "Saídas em que o toque de um companheiro já está a caminho e você desvia. Encontre a bola no ar e mude a linha dela para o gol.",
      "Saques en los que el toque de un compañero ya viene y tú la desvías. Encuentra la pelota en el aire y cambia su línea hacia el arco.",
      "Des engagements où la touche d'un coéquipier est déjà en route et où vous la redirigez. Rejoignez la balle en l'air et changez sa ligne vers le but.",
    ),
    { creator: "Timothy RL" },
  ),
  pack(
    "basic-mechanics",
    "Basic Mechanics Training",
    "20DF-6522-E79F-D098",
    "mixed",
    "beginner",
    text(
      "Four shots: a fast aerial, a half-flip, a speed flip, and a dribble. Short enough to run before a session when the basics are what feel rusty.",
      "Quatro bolas: um fast aerial, um half-flip, um speed flip e um drible. Curto o bastante para rodar antes de uma sessão quando o básico é o que está enferrujado.",
      "Cuatro pelotas: un fast aerial, un half-flip, un speed flip y un regate. Lo bastante corto para hacerlo antes de una sesión cuando lo básico es lo que está oxidado.",
      "Quatre balles : un fast aerial, un half-flip, un speed flip et un dribble. Assez court pour le lancer avant une session quand ce sont les bases qui rouillent.",
    ),
    { shots: 4 },
  ),
  pack(
    "bronze-silver-training",
    "Bronze/Silver Training",
    "2D89-9321-42D2-48BA",
    "mixed",
    "beginner",
    text(
      "A fundamentals pack for players still learning to hit the ball on purpose. Power on the ground comes before anything in the air.",
      "Um pacote de fundamentos para quem ainda está aprendendo a acertar a bola de propósito. Força no chão vem antes de qualquer coisa no ar.",
      "Un paquete de fundamentos para quien todavía está aprendiendo a pegarle a la pelota a propósito. La potencia en el suelo viene antes que cualquier cosa en el aire.",
      "Un pack de fondamentaux pour qui apprend encore à toucher la balle exprès. La puissance au sol vient avant tout ce qui se passe en l'air.",
    ),
  ),
  pack(
    "gold-pack-2024",
    "Gold Pack 2024",
    "CBC9-90CA-6434-2BD5",
    "mixed",
    "beginner",
    text(
      "A consistency pack for players who can already shoot and aerial sometimes. The work is repeating the same contact, not learning a new mechanic.",
      "Um pacote de consistência para quem já chuta e sobe às vezes. O trabalho é repetir o mesmo contato, não aprender uma mecânica nova.",
      "Un paquete de consistencia para quien ya tira y sube a veces. El trabajo es repetir el mismo contacto, no aprender una mecánica nueva.",
      "Un pack de régularité pour qui tire et monte déjà parfois. Le travail est de refaire le même contact, pas d'apprendre une mécanique nouvelle.",
    ),
  ),
  pack(
    "ultimate-warm-up",
    "The Ultimate Warm Up",
    "FA24-B2B7-2E8E-193B",
    "mixed",
    "advanced",
    text(
      "Fifty mixed shots: dribbles, wall shots, redirects, and double touches. Use it when you want one pack that touches several skills before you queue.",
      "Cinquenta bolas misturadas: dribles, chutes de parede, desvios e toques duplos. Use quando quiser um pacote só que passe por várias habilidades antes de entrar na fila.",
      "Cincuenta pelotas mezcladas: regates, tiros de pared, desvíos y toques dobles. Úsalo cuando quieras un solo paquete que pase por varias habilidades antes de hacer cola.",
      "Cinquante balles mélangées : dribbles, tirs de mur, redirections et double touches. À utiliser quand vous voulez un seul pack qui traverse plusieurs gestes avant de lancer une partie.",
    ),
    { creator: "Hinata", shots: 50 },
  ),
  pack(
    "thanovic-diamond",
    "Thanovic's Diamond Pack",
    "504C-DCCB-6FAB-666C",
    "mixed",
    "intermediate",
    text(
      "A mixed pack for the jump into faster lobbies: saves, aerials, and the first sharper mechanics such as the half-flip and the speed flip.",
      "Um pacote misto para a passagem a partidas mais rápidas: defesas, aéreos e as primeiras mecânicas mais precisas, como o half-flip e o speed flip.",
      "Un paquete mixto para el salto a partidas más rápidas: atajadas, aéreos y las primeras mecánicas más precisas, como el half-flip y el speed flip.",
      "Un pack mixte pour le passage à des parties plus rapides : arrêts, aériens et les premières mécaniques plus précises, comme le half-flip et le speed flip.",
    ),
    { creator: "Thanovic" },
  ),
  pack(
    "gc-warmup",
    "50 Shot GC + Warmup",
    "0973-0B96-91BB-39EB",
    "mixed",
    "advanced",
    text(
      "Fifty shots for a warm-up once the basics are already reliable. Run it to find the touch that is off today, then go back to the pack that trains that one skill.",
      "Cinquenta bolas para aquecer quando o básico já é confiável. Rode para achar o toque que está fora hoje e volte ao pacote que treina essa habilidade.",
      "Cincuenta pelotas para calentar cuando lo básico ya es fiable. Hazlo para encontrar el toque que hoy está mal y vuelve al paquete que entrena esa habilidad.",
      "Cinquante balles pour s'échauffer quand les bases sont déjà fiables. Lancez-le pour trouver la touche qui manque aujourd'hui, puis revenez au pack qui travaille ce geste.",
    ),
    { shots: 50 },
  ),
  pack(
    "fast-challenges",
    "Fast Challenges",
    "5804-8F7A-00DB-5558",
    "mixed",
    "advanced",
    text(
      "Early challenges: read the ball and arrive before an opponent would. Use it when your first touch on a loose ball is late.",
      "Disputas adiantadas: leia a bola e chegue antes de um adversário. Use quando o primeiro toque numa bola solta está atrasado.",
      "Disputas adelantadas: lee la pelota y llega antes que un rival. Úsalo cuando el primer toque a una pelota suelta llega tarde.",
      "Des challenges anticipés : lisez la balle et arrivez avant un adversaire. À utiliser quand la première touche sur une balle libre est en retard.",
    ),
  ),
  pack(
    "platinum-diamond-mechanics",
    "Platinum/Diamond Mechanics",
    "3B40-CE8C-58EB-32B3",
    "mixed",
    "intermediate",
    text(
      "A mixed pack for the gap between a steady ground game and faster aerials and wall touches. Wall shots, dribbles, and aerials sit in the same list.",
      "Um pacote misto para o espaço entre um jogo de chão estável e aéreos e toques de parede mais rápidos. Chutes de parede, dribles e aéreos ficam na mesma lista.",
      "Un paquete mixto para el hueco entre un juego de suelo estable y aéreos y toques de pared más rápidos. Tiros de pared, regates y aéreos van en la misma lista.",
      "Un pack mixte pour l'écart entre un jeu au sol stable et des aériens et des touches de mur plus rapides. Tirs de mur, dribbles et aériens sont dans la même liste.",
    ),
  ),
  pack(
    "biddles-progression",
    "Biddles Progression",
    "7E96-B9C7-3AC0-9B70",
    "shooting",
    "intermediate",
    text(
      "A shooting progression that stays useful at more than one rank. Start by hitting the ball cleanly, then ask the same shots for a tighter angle.",
      "Uma progressão de chute que continua útil em mais de um rank. Comece acertando a bola limpa e depois peça aos mesmos chutes um ângulo mais fechado.",
      "Una progresión de tiro que sigue siendo útil en más de un rango. Empieza pegándole limpio a la pelota y luego pídele a los mismos tiros un ángulo más cerrado.",
      "Une progression de tirs qui reste utile à plus d'un rang. Commencez par toucher la balle proprement, puis demandez aux mêmes tirs un angle plus fermé.",
    ),
    { creator: "Biddles" },
  ),
];

const bySlug = new Map(trainingPacks.map((pack) => [pack.slug, pack]));

export function getTraining(slug: string) {
  return bySlug.get(slug);
}
