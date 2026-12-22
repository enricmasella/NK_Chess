import { course } from "./course";

export const SKILL_COURSES = [
  course({
    id: "candidates-2026",
    name: "Fide Candidates 2026",
    category: "skills",
    side: null,
    stage: "all",
    levels: ["advanced"],
    elo: "1600–2400",
    summary:
      "Lecciones de las partidas del ciclo de Candidatos: cómo se convierte una ventaja pequeña y cómo se defienden las posiciones pasivas durante horas.",
    chapters: [
      [
        "Convertir la ventaja de espacio",
        "Los mejores jugadores no buscan mate en cada posición: mejoran piezas, evitan cambios favorables al rival y esperan la imprecisión.",
        "d4 Nf6 c4 e6 Nf3 d5 Nc3 Be7 Bf4 O-O e3 c5 dxc5 Bxc5",
      ],
      [
        "La defensa precisa en posiciones inferiores",
        "Cuando la posición es peor, el recurso es cambiar piezas y buscar fortalezas: bloqueo, peones dobles del rival y actividad de torre.",
        "e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3 O-O h3",
      ],
    ],
  }),
  course({
    id: "basics",
    name: "The Basics For Beginners",
    category: "skills",
    side: null,
    stage: "all",
    levels: ["beginner"],
    elo: "0–800",
    summary:
      "Las reglas y los principios que hacen que una partida tenga sentido: desarrollo, centro, seguridad del rey y valor de las piezas.",
    chapters: [
      [
        "Desarrolla y enroca",
        "Cada pieza cuenta. Sacar caballos y alfiles, enrocar temprano y conectar las torres es el plan de las primeras diez jugadas en casi cualquier apertura.",
        "e4 e5 Nf3 Nc6 Bc4 Bc5 d3 Nf6 Nc3 d6 O-O O-O",
      ],
      [
        "El centro y el valor de las piezas",
        "Las piezas valen más en el centro porque controlan más casillas. Un caballo en el borde es casi una pieza de menos.",
        "d4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 h6",
      ],
    ],
  }),
  course({
    id: "beginner-tactics",
    name: "Beginner Tactics",
    category: "skills",
    side: null,
    stage: "middlegame",
    levels: ["beginner"],
    elo: "0–1200",
    summary:
      "Horquillas y clavadas: dos patrones que deciden la mayoría de partidas por debajo de 1200.",
    chapters: [
      [
        "La horquilla del caballo",
        "El caballo ataca dos piezas a la vez. Con 5...Nxd5 el negro permite 6.Nxf7, que ataca la dama y la torre; si el rey captura, queda expuesto en el centro. Por eso los maestros prefieren 5...Na5.",
        "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7",
      ],
      [
        "La clavada",
        "Una pieza clavada no se puede mover sin exponer algo más valioso. Bb5 y Bg5 son las clavadas más frecuentes del ajedrez escolar.",
        "e4 e5 Nf3 Nc6 Bb5 d6 d4 Bd7 Nc3 Nf6",
      ],
    ],
  }),
  course({
    id: "tactics-masterclass",
    name: "Tactics Masterclass",
    category: "skills",
    side: null,
    stage: "middlegame",
    levels: ["intermediate", "advanced"],
    elo: "800–2200",
    summary:
      "Tres combinaciones completas: el sacrificio en h7, la descubierta y el mate de pasillo.",
    chapters: [
      [
        "Sacrificios sobre el enroque: el regalo griego",
        "El alfil se entrega en h7 para sacar al rey. Funciona aquí porque el peón de e5 quita la casilla f6 al caballo negro, el alfil de c1 vigila g5 y la dama llega a h5. Tras 8...Kg8 9.Qh5 el negro ya no puede defender h7.",
        "Bxh7+ Kxh7 Ng5+ Kg8 Qh5 Re8 Qxf7+ Kh8 Qh5+ Kg8 Qh7+ Kf8 Qh8+ Ke7 Qxg7#",
        { fen: "rnbq1rk1/pppn1ppp/4p3/3pP3/1b1P4/2NB1N2/PPP2PPP/R1BQK2R w KQ - 0 7" },
      ],
      [
        "La descubierta y el ataque doble",
        "La torre entra en g7 protegida por el alfil. Al apartarse descubre el jaque del alfil de d4, y mientras el rey responde la torre ya ataca la dama. La pieza que se mueve elige el botín; la que está detrás da el jaque.",
        "Rxg7+ Kh8 Rxf7+ Kg8 Rxb7",
        { fen: "5rk1/1q3ppp/8/8/3B4/6RP/5PP1/6K1 w - - 0 1" },
      ],
      [
        "El mate de pasillo: Adams-Torre",
        "Combinación atribuida a la partida Adams-Torre (Nueva Orleans, 1920). La dama se ofrece una y otra vez porque la torre y la dama negras deben vigilar e8. Si cualquiera de las dos captura, llega el mate en la última fila.",
        "Qg4 Qb5 Qc4 Qd7 Qc7 Qb5 a4 Qxa4 Re4 Qb5 Qxb7",
        { fen: "2r1r1k1/1p1q1ppp/3p1b2/p2P4/3Q4/5N2/PP2RPPP/4R1K1 w - - 0 18" },
      ],
    ],
  }),
  course({
    id: "endgame-masterclass",
    name: "Endgame Masterclass",
    category: "skills",
    side: null,
    stage: "endgame",
    levels: ["intermediate", "advanced"],
    elo: "900–2200",
    summary:
      "Tres finales que hay que saber ganar: rey y peón, mate con torre y el puente de Lucena.",
    chapters: [
      [
        "Rey y peón contra rey",
        "La oposición decide todo. El rey atacante debe ganar la casilla clave delante del peón antes de avanzarlo.",
        "d4 Ke7 Kc6 Ke6 d5+ Ke7 Kc7",
        {
          fen: "8/3k4/8/3K4/8/8/3P4/8 w - - 0 1",
          alts: [
            [
              "Avanzar el peón demasiado pronto",
              "Kc5 Ke7 d4 Kd7 d5 Kc7 d6+ Kd7 Kd5 Kd8 Ke6 Ke8 d7+ Kd8 Kd6",
              "3.Kd5 tomaba la oposición y ganaba. Con 3.d5? el peón se adelanta al rey y el negro llega a tiempo: la línea acaba en tablas por ahogado.",
            ],
          ],
        },
      ],
      [
        "El mate con torre",
        "La torre recorta filas mientras el rey empuja. El mate llega cuando el rey enemigo está en el borde: aquí el rey blanco controla g8 y g7, y la torre da jaque por la columna h.",
        "Rh6#",
        { fen: "7k/5K2/6R1/8/8/8/8/8 w - - 0 1" },
      ],
      [
        "Torre y peón: el puente de Lucena",
        "El rey blanco tapa a su propio peón. Primero se aleja al rey negro con un jaque, después la torre sube a la cuarta fila y, cuando el rey sale, vuelve a b4 para tapar los jaques. Es la técnica ganadora básica de los finales de torre.",
        "Rd1+ Ke7 Rd4 Ra1 Kc7 Rc1+ Kb6 Rb1+ Kc6 Rc1+ Kb5 Rb1+ Rb4",
        { fen: "1K1k4/1P6/8/8/8/8/r7/2R5 w - - 0 1" },
      ],
    ],
  }),
  course({
    id: "beginner-openings",
    name: "Beginner Openings",
    category: "skills",
    side: null,
    stage: "opening",
    levels: ["beginner"],
    elo: "0–900",
    summary:
      "Qué es una apertura y por qué importa: ocupar el centro, desarrollar y enrocar, sin memorizar variantes.",
    chapters: [
      [
        "El plan de las tres primeras jugadas",
        "Peón central, caballo, alfil. Si repites ese orden con criterio, sales bien de casi cualquier apertura.",
        "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6",
      ],
      [
        "Errores típicos de apertura",
        "Demostración, no repertorio: 3.Qh5 sale antes de tiempo, 3...Nc6 defiende f7 y 4...Nf6 permite Qxf7#. La lección es por qué no se juega así: sin desarrollo y con el rey en el centro, una jugada de dama no gana nada.",
        "e4 e5 Qh5 Nc6 Bc4 Nf6 Qxf7",
        { demo: true },
      ],
    ],
  }),
  course({
    id: "how-to-attack",
    name: "How To Attack",
    category: "skills",
    side: null,
    stage: "middlegame",
    levels: ["intermediate"],
    elo: "600–1800",
    summary:
      "Cómo se construye un ataque real: superioridad local, apertura de líneas y el momento exacto de sacrificar.",
    chapters: [
      [
        "Más atacantes que defensores",
        "El ataque no es cuestión de valentía sino de aritmética: cuántas piezas llegan al flanco del rey y cuántas lo defienden.",
        "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4 Nc3 Nxe4 O-O",
      ],
      [
        "Abrir líneas con sacrificio",
        "Cuando todas las piezas apuntan al rey, un peón o una pieza entregada en el momento correcto vale más que el material.",
        "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Ke6",
      ],
    ],
  }),
  course({
    id: "beginner-strategy",
    name: "Beginner Strategy",
    category: "skills",
    side: null,
    stage: "middlegame",
    levels: ["beginner"],
    elo: "0–1200",
    summary:
      "Cómo pensar como jugador de ajedrez: mejorar la peor pieza, controlar casillas y jugar contra las debilidades del rival.",
    chapters: [
      [
        "Mejora tu peor pieza",
        "Antes de calcular jugadas brillantes, pregunta cuál de tus piezas hace menos. Muchas veces esa es la jugada que necesitas.",
        "d4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 h6 Bh4 b6",
      ],
      [
        "Las casillas débiles",
        "Un agujero es una casilla que ningún peón puede defender. Colocar un caballo ahí cambia el valor de todas las piezas.",
        "e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be3 e6",
      ],
    ],
  }),
  course({
    id: "beginner-endgames",
    name: "Beginner Endgames",
    category: "skills",
    side: null,
    stage: "endgame",
    levels: ["beginner"],
    elo: "0–1100",
    summary:
      "El final explicado desde cero: mates básicos, la regla del cuadrado y por qué el rey es una pieza fuerte.",
    chapters: [
      [
        "El mate de dama y rey",
        "La dama recorta filas y columnas; el rey blanco acompaña. El error habitual es dar jaques sin avanzar el rey.",
        "Qg7#",
        { fen: "7k/Q7/6K1/8/8/8/8/8 w - - 0 1" },
      ],
      [
        "El rey en el final",
        "Sin damas en el tablero el rey deja de esconderse. En un final igualado, los dos bandos llevan el rey al centro: quien llega antes controla las casillas por las que tendrá que pasar el otro.",
        "Ke2 Ke7 Ke3 Ke6 Ke4",
        { fen: "4k3/pp3ppp/8/8/8/8/PP3PPP/4K3 w - - 0 1" },
      ],
      [
        "La regla del cuadrado",
        "Dibuja un cuadrado desde el peón hasta la fila de coronación. Si el rey rival no puede entrar en él, el peón corona solo. Aquí 1.a5 gana; cualquier otra jugada deja entrar al rey y es tablas.",
        "a5 Ke5 a6 Kd6 a7 Kc7 a8=Q",
        { fen: "8/8/8/8/P4k2/8/8/7K w - - 0 1" },
      ],
    ],
  }),
  course({
    id: "how-to-defend",
    name: "How To Defend",
    category: "skills",
    side: null,
    stage: "middlegame",
    levels: ["intermediate"],
    elo: "600–1800",
    summary:
      "La forma más rápida de subir de nivel: dejar de cometer errores. Cambios, bloqueo y defensa activa en posiciones difíciles.",
    chapters: [
      [
        "Defensa activa, no pasiva",
        "Defender no es esperar: es contraatacar la debilidad del rival. Una torre activa salva muchas más partidas que un peón extra.",
        "e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3 O-O h3 Na5",
      ],
      [
        "Cambiar para aliviar la presión",
        "Cuando estás peor, cada cambio beneficia al bando con menos espacio. Buscar el cambio correcto es una habilidad entrenable.",
        "d4 Nf6 c4 e6 Nc3 Bb4 e3 c5 Bd3 Bxc3+ bxc3 d6",
      ],
    ],
  }),
  course({
    id: "how-to-plan",
    name: "How To Make A Plan",
    category: "skills",
    side: null,
    stage: "middlegame",
    levels: ["intermediate"],
    elo: "800–1900",
    summary:
      "¿Y ahora qué? Evaluar la estructura, encontrar la pieza mal colocada y elegir un plan que el rival no pueda impedir.",
    chapters: [
      [
        "Leer la estructura antes que las jugadas",
        "Cadenas de peones, columnas abiertas y casillas débiles definen los planes. Las jugadas vienen después.",
        "d4 Nf6 c4 e6 Nf3 d5 Nc3 Be7 Bf4 O-O e3 c5 dxc5 Bxc5",
      ],
      [
        "Plan contra el peón aislado",
        "La Defensa Tarrasch deja al negro con un peón aislado en d5. No hay prisa por ganarlo: con Na4 y Be3 el blanco controla d4 y c5, las casillas que el peón ya no puede defender. Después cambia piezas y lo ataca.",
        "d4 d5 c4 e6 Nc3 c5 cxd5 exd5 Nf3 Nc6 g3 Nf6 Bg2 Be7 O-O O-O dxc5 Bxc5 Na4 Be7 Be3 Re8 Rc1",
      ],
    ],
  }),
  course({
    id: "how-to-use-pieces",
    name: "How To Use Your Pieces",
    category: "skills",
    side: null,
    stage: "all",
    levels: ["beginner", "intermediate"],
    elo: "400–1600",
    summary:
      "Cada pieza tiene su casilla ideal. Peones, caballos, alfiles, torres, dama y rey explicados con posiciones típicas.",
    chapters: [
      [
        "Alfiles y caballos: cuándo cada uno",
        "El alfil domina las posiciones abiertas; el caballo, las cerradas. Cambiar el alfil bueno es uno de los errores más caros.",
        "d4 Nf6 c4 e6 Nc3 Bb4 Qc2 O-O a3 Bxc3+ Qxc3",
      ],
      [
        "Torres en columnas abiertas",
        "Una torre en una columna abierta vale como una pieza más. La séptima fila suele decidir finales enteros.",
        "e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6 Bxc6 dxc6 dxe5 Nf5 Qxd8 Kxd8",
      ],
    ],
  }),
  course({
    id: "queen-vs-pieces",
    name: "Queen vs Pieces: A Guide to Chess Imbalances",
    category: "skills",
    side: null,
    stage: "all",
    levels: ["advanced"],
    elo: "1200–2200",
    summary:
      "La dama contra torres, alfiles y caballos: cuándo gana, cuándo pierde y cómo se coordinan las piezas menores para cazarla.",
    chapters: [
      [
        "Dama contra piezas menores: el sacrificio de Bronstein",
        "En la India de Rey el negro entrega la dama con ...Nxg3 y ...Nxf1 a cambio de dos alfiles y dos peones. Obtiene un centro sólido y casillas negras, pero el motor sigue prefiriendo al blanco: la compensación es práctica, no objetiva.",
        "d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f3 O-O Be3 e5 d5 Nh5 Qd2 Qh4+ g3 Nxg3 Qf2 Nxf1 Qxh4 Nxe3",
      ],
      [
        "Dama contra dos torres",
        "Dos torres coordinadas suelen valer algo más que una dama. Si no se defienden entre sí, la dama gana una con un ataque doble: desde f3 mira a la vez a8 y h5.",
        "Qf3 Re8 Qxh5",
        { fen: "r5k1/p4ppp/8/7r/8/3Q3P/5PP1/6K1 w - - 0 1" },
      ],
    ],
  }),
  course({
    id: "pawn-endgames",
    name: "Pawn Endgame Masterclass",
    category: "skills",
    side: null,
    stage: "endgame",
    levels: ["intermediate", "advanced"],
    elo: "1000–2200",
    summary:
      "Finales de peones: la oposición, la jugada de reserva y el rey delante del peón.",
    chapters: [
      [
        "La oposición",
        "Los reyes están frente a frente y pierde terreno quien tiene que mover. El blanco usa la jugada de reserva 1.e3 para pasar el turno: el rey negro debe apartarse y el blanco avanza por el otro lado.",
        "e3 Kd6 Kf5 Ke7 Ke5 Kd7 Kf6",
        { fen: "8/8/4k3/8/4K3/8/4P3/8 w - - 0 1" },
      ],
      [
        "El rey delante del peón pasado",
        "Un peón pasado en el centro obliga al rey rival a vigilarlo. El blanco gana espacio con el rey delante del peón y solo avanza cuando la casilla de promoción está controlada.",
        "Kd6 Ke8 Ke6 Kd8 Kf7",
        { fen: "8/5k2/8/3KP3/8/8/8/8 w - - 0 1" },
      ],
    ],
  }),
  course({
    id: "tactics-level-1",
    name: "Tactics Level One",
    category: "skills",
    side: null,
    stage: "middlegame",
    levels: ["beginner"],
    elo: "0–1000",
    summary:
      "Piezas colgadas y horquillas: contar defensores antes de capturar y atacar dos objetivos a la vez.",
    chapters: [
      [
        "Piezas colgadas",
        "Antes de capturar, cuenta defensores y mira qué ataca el rival. El peón de e5 parece gratis, pero 4.Nxe5? Qg5 ataca el caballo y g2 a la vez. Lo correcto es cambiar en d4 y enrocar con ventaja.",
        "e4 e5 Nf3 Nc6 Bc4 Nd4 Nxd4 exd4 O-O",
      ],
      [
        "La horquilla que gana la torre",
        "El caballo salta a c7 con jaque y ataca a la vez la torre de a8. Como el rey está obligado a moverse, la torre cae en la jugada siguiente.",
        "Nc7+ Kd7 Nxa8",
        { fen: "r3k3/pp3pp1/8/3N3p/8/8/PP3PPP/R5K1 w q - 0 1" },
      ],
    ],
  }),
  course({
    id: "tactics-level-2",
    name: "Tactics Level Two",
    category: "skills",
    side: null,
    stage: "middlegame",
    levels: ["intermediate"],
    elo: "700–1600",
    summary:
      "Quitar el defensor y atrapar piezas: dos patrones que separan a un jugador de club de un principiante.",
    chapters: [
      [
        "Quitar el defensor",
        "La dama y el alfil apuntan a h7, pero el caballo de f6 lo defiende. Se elimina al defensor con Bxf6 y, si el negro recaptura, h7 cae con mate.",
        "Bxf6 Qxf6 Qxh7#",
        { fen: "r2q1rk1/ppp2ppp/5n2/6B1/7Q/3B4/PPP2PPP/6K1 w - - 0 1" },
      ],
      [
        "Atrapar una pieza",
        "El alfil negro capturó en a2 y b3 le cierra la salida. Ya no puede volver: el rey llega a b2 y lo gana. Antes de tomar un peón lejano, comprueba siempre por dónde vuelve tu pieza.",
        "b3 Re6 Kb2 Rb6 Kxa2",
        { fen: "4r1k1/5pp1/7p/p7/P7/8/bPPR1PPP/2K5 w - - 0 1" },
      ],
    ],
  }),
  course({
    id: "tactics-level-3",
    name: "Tactics Level Three",
    category: "skills",
    side: null,
    stage: "middlegame",
    levels: ["advanced"],
    elo: "1200–2200",
    summary:
      "Jugadas intermedias y sacrificios por tiempo: calcular más allá de la recaptura evidente.",
    chapters: [
      [
        "La jugada intermedia",
        "El negro acaba de capturar en f3 y espera la recaptura. Antes hay algo mejor: el alfil da jaque en h7 y descubre el ataque de la dama sobre d4. El rey responde y cae la dama negra.",
        "Bxh7+ Kxh7 Qxd4",
        { fen: "r4rk1/ppp2ppp/8/8/3q4/3B1b2/PPP2PPP/R2Q1RK1 w - - 0 1" },
      ],
      [
        "Sacrificar un peón por tiempo: el gambito Evans",
        "Con 4.b4 el blanco entrega un peón para desviar el alfil. Gana el tiempo que necesita para jugar c3 y d4 y abrir el centro antes de que el negro enroque.",
        "e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Ba5 d4 exd4 O-O",
      ],
    ],
  }),
  course({
    id: "center-game",
    name: "The Center Game",
    category: "white",
    side: "white",
    levels: ["intermediate"],
    elo: "600–1600",
    status: "published",
    summary:
      "La dama sale pronto para atacar e5 y f7. Un pariente agresivo de la Escandinava, con más riesgo que recompensa.",
    chapters: [
      [
        "La idea: dama activa desde la jugada tres",
        "La dama en d4 o e3 ataca el centro antes de que el negro se organice. La clave es no perder tiempos con ella.",
        "e4 e5 d4 exd4 Qxd4 Nc6 Qe3 Nf6",
      ],
      [
        "Enroque largo y ataque",
        "El blanco enroca largo y deja el peón de e4 a cambio de juego en la columna d. Con Qg3 la dama esquiva la torre y apunta a g7. El motor prefiere ligeramente al negro: es un arma práctica.",
        "e4 e5 d4 exd4 Qxd4 Nc6 Qe3 Nf6 Nc3 Bb4 Bd2 O-O O-O-O Re8 Qg3",
      ],
    ],
  }),
  course({
    id: "exchange-caro",
    name: "The Exchange Caro-Kann",
    category: "white",
    side: "white",
    levels: ["beginner", "intermediate"],
    elo: "400–1800",
    status: "published",
    summary:
      "La variante del cambio contra la Caro-Kann, simple y sólida, con un plan de desarrollo sin riesgos.",
    chapters: [
      [
        "El cambio en d5",
        "Se cambia en d5, se desarrolla con Bd3 y Bf4 y se ataca el flanco de rey mientras el negro iguala el centro. La estructura simétrica evita la teoría: motor +0,3 blanco, y la ventaja es de comodidad.",
        "e4 c6 d4 d5 exd5 cxd5 Bd3 Nc6 c3 Nf6 Bf4 Bg4 Qb3",
        {
          alts: [
            [
              "6...e6 en lugar de ...Bg4",
              "e4 c6 d4 d5 exd5 cxd5 Bd3 Nc6 c3 Nf6 Bf4 e6 Nf3 Bd6 Bxd6 Qxd6",
              "Si el negro no clava el caballo, el blanco cambia alfiles y enroca con ventaja cómoda (+0,6).",
            ],
          ],
          keys: [9],
          plans: [
            "Bd3 y Bf4, Ne2/Nf3, enroque corto y presión sobre h7; cambiar el alfil de f4 solo si mejora la estructura.",
            "...Bg4 para cambiar el caballo de f3, ...e6 y ...Bd6 para igualar; el final es tablas si no hay debilidades.",
          ],

          sources: [
            ["engine", "Stockfish 19, profundidad 18"],
            ["database", "Chess Cloud Database (chessdb.cn)", "https://www.chessdb.cn/"],
            ["book", "Wikipedia: Caro-Kann Defence, Exchange Variation", "https://en.wikipedia.org/wiki/Caro%E2%80%93Kann_Defence"],
          ],
          conf: "C",
        },
      ],
    ],
  }),
  course({
    id: "common-checkmates",
    name: "10 Most Common Checkmates",
    category: "skills",
    side: null,
    stage: "middlegame",
    levels: ["beginner"],
    elo: "0–1200",
    status: "published",
    summary:
      "Diez patrones de mate que aparecen una y otra vez, cada uno con su posición y la jugada que lo remata.",
    chapters: [
      [
        "El mate de pasillo",
        "El rey está encerrado por sus propios peones. La dama se entrega en e8 para desviar la torre y la segunda torre da mate en la última fila.",
        "Qe8+ Rxe8 Rxe8#",
        { fen: "2r3k1/5ppp/8/8/4Q3/8/5PPP/4R1K1 w - - 0 1" },
      ],
      [
        "La dama apoyada por el peón",
        "Un peón blanco en f6 basta: la dama entra en h6 y el mate en g7 no se puede evitar, porque el peón la protege.",
        "Qh6 Kh8 Qg7#",
        { fen: "5rk1/5p1p/5Pp1/8/8/7Q/8/6K1 w - - 0 1" },
      ],
      [
        "La escalera de dos torres",
        "Una torre corta una fila y la otra da jaque en la siguiente. El rey solo puede retroceder hasta el borde.",
        "Ra7 Kd8 Rb8#",
        { fen: "4k3/8/8/8/8/8/R7/1R4K1 w - - 0 1" },
      ],
      [
        "El mate de la coz",
        "El rey queda ahogado por sus propias piezas y el caballo remata. El jaque doble desde h6 obliga al rey a volver a h8, y la dama se entrega en g8 para tapar la última casilla.",
        "Nf7+ Kg8 Nh6+ Kh8 Qg8+ Rxg8 Nf7#",
        { fen: "r6k/6pp/8/6N1/2Q5/8/5PPP/6K1 w - - 0 1" },
      ],
      [
        "El mate árabe",
        "Torre y caballo contra un rey en la esquina. El caballo de f6 protege la torre en h7 y además quita la casilla g8.",
        "Rh7#",
        { fen: "7k/R7/5N2/8/8/8/8/6K1 w - - 0 1" },
      ],
      [
        "El mate de Anastasia",
        "El caballo de e7 controla g8 y g6. La dama se entrega en h7 para sacar al rey a la columna h, y la torre da mate por ella.",
        "Qxh7+ Kxh7 Rh3#",
        { fen: "5r1k/4Nppp/8/7Q/8/3R4/5PPP/6K1 w - - 0 1" },
      ],
      [
        "El mate de Boden",
        "Dos alfiles que se cruzan sobre el enroque largo. La dama abre la diagonal en c6 y el segundo alfil da mate desde a6.",
        "Qxc6+ bxc6 Ba6#",
        { fen: "2kr4/1p1n4/2p5/8/5B2/2Q5/4B3/6K1 w - - 0 1" },
      ],
      [
        "El mate de Legal",
        "El caballo de f3 no está clavado de verdad: si el alfil captura la dama, tres piezas menores dan mate. El negro se equivoca con 4...g6 y, sobre todo, con 5...Bxd1.",
        "e4 e5 Nf3 d6 Bc4 Bg4 Nc3 g6 Nxe5 Bxd1 Bxf7+ Ke7 Nd5#",
      ],
      [
        "El mate de Damiano",
        "El peón de g6 quita las casillas f7 y h7. La torre se entrega en h8 para que la dama llegue a la columna h con jaque.",
        "Rh8+ Kxh8 Qh2+ Kg8 Qh7#",
        { fen: "5rk1/6p1/6P1/8/8/3P4/2PQ4/2K4R w - - 0 1" },
      ],
      [
        "El mate de la ópera",
        "Final de la partida de Morphy contra el duque de Brunswick y el conde Isouard (París, 1858). La dama se entrega en b8 para que la torre dé mate en d8, protegida por el alfil.",
        "Qb8+ Nxb8 Rd8#",
        { fen: "4kb1r/p2n1ppp/4q3/4p1B1/4P3/1Q6/PPP2PPP/2KR4 w k - 0 16" },
      ],
    ],
  }),
  course({
    id: "latvian",
    name: "Latvian Gambit",
    category: "black",
    side: "black",
    levels: ["intermediate"],
    elo: "800–1800",
    status: "published",
    summary:
      "Un gambito arriesgado contra 1.e4 que debilita el rey negro a cambio de un ataque inmediato. El motor da +1,5 al blanco con la línea principal: se estudia como arma de sorpresa, no como igualdad.",
    chapters: [
      [
        "...f5 y la línea crítica 3.Nxe5",
        "El negro golpea e4 desde la segunda jugada y recupera el peón con ...Qf6, pero el blanco desarrolla con tempo y queda con +1,56. Es la refutación práctica del gambito.",
        "e4 e5 Nf3 f5 Nxe5 Qf6 d4 d6 Nc4 fxe4",
        {
          keys: [6],
          plans: [
            "Nc3 y f3 contra el peón de e4, d5 para cerrar el centro y cambiar la dama negra de f6.",
            "...Qg6 y ...Nc6 con ...Bf5 para cambiar el caballo de c4; el peón de e4 estorba a las propias piezas.",
          ],
          sources: [
            ["engine", "Stockfish 19, profundidad 18"],
            ["database", "Chess Cloud Database (chessdb.cn)", "https://www.chessdb.cn/"],
            ["book", "Wikipedia: Latvian Gambit (C40)", "https://en.wikipedia.org/wiki/Latvian_Gambit"],
          ],
          conf: "D",
        },
      ],
      [
        "3.Bc4: la versión menos mala",
        "Contra 3.Bc4 el negro toma en e4 y la dama sale a g5 con contrajuego real. El motor da solo +0,25 al blanco: es la línea que debe conocer quien juegue el gambito.",
        "e4 e5 Nf3 f5 Bc4 fxe4 Nxe5 Qg5",
        {
          alts: [
            [
              "4...Nf6? (el error natural)",
              "e4 e5 Nf3 f5 Bc4 fxe4 Nxe5 Nf6 Nf7 Qe7 Nxh8",
              "Parece desarrollo natural, pero 5.Nf7 gana la torre de h8 (+3,8). Por eso la principal es 4...Qg5.",
            ],
          ],
          keys: [6],
          plans: [
            "d4 y Qh5+ contra g7, con la columna f abierta para la torre.",
            "...Qxg2 y ...d6 con ...Nc6; la dama blanca en h1 queda atrapada si el ataque no llega.",
          ],
          sources: [
            ["engine", "Stockfish 19, profundidad 18"],
            ["database", "Chess Cloud Database (chessdb.cn)", "https://www.chessdb.cn/"],
            ["book", "Wikipedia: Latvian Gambit, 3.Bc4", "https://en.wikipedia.org/wiki/Latvian_Gambit"],
          ],
          conf: "C",
        },
      ],
      [
        "3.exf5: aceptar el gambito",
        "Si el blanco toma el peón, ...e4 expulsa al caballo y el negro recupera material con ...Nf6. Aun así el motor da +1,08: el gambito no se sostiene con juego exacto.",
        "e4 e5 Nf3 f5 exf5 e4 Ne5 Nf6",
        {
          keys: [5],
          plans: [
            "Be2 y d3 contra e4, cambiar en f6 y jugar contra e4 con Nc3.",
            "...Be7 y ...Nc6 con ...d6 para recuperar f5; el caballo de e5 es la pieza a eliminar.",
          ],
          sources: [
            ["engine", "Stockfish 19, profundidad 18"],
            ["database", "Chess Cloud Database (chessdb.cn)", "https://www.chessdb.cn/"],
            ["book", "Wikipedia: Latvian Gambit, 3.exf5", "https://en.wikipedia.org/wiki/Latvian_Gambit"],
          ],
          conf: "D",
        },
      ],
    ],
  }),
  course({
    id: "kalashnikov",
    name: "Kalashnikov Sicilian",
    category: "black",
    side: "black",
    levels: ["intermediate", "advanced"],
    elo: "1000–2100",
    status: "published",
    summary:
      "La prima de la Sveshnikov, con ...e5 y un juego posicional muy sólido.",
    chapters: [
      [
        "El esquema con ...e5",
        "El negro golpea d4 y juega ...d6 y ...Be6. La estructura es flexible y aguanta bien los ataques blancos.",
        "e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 e5 Nb5 d6 N1c3 a6 Na3",
      ],
      [
        "Contra 6.c4: el centro cerrado",
        "El blanco frena ...d5 con c4. El negro acepta el hueco de d5, desarrolla con ...Be7 y ...Be6 y busca ...Bg5 o ...b5 para activarse.",
        "e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 e5 Nb5 d6 c4 Be7 N1c3 a6 Na3 Be6",
      ],
      [
        "Si el blanco cambia en c6",
        "El cambio 5.Nxc6 refuerza el centro negro. Tras ...bxc6 el peón apoya ...d5 y el desarrollo es natural: ...Nf6, ...Be7 y enroque.",
        "e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 e5 Nxc6 bxc6 Bc4 Nf6 O-O Be7",
      ],
    ],
  }),
  course({
    id: "french",
    name: "The French Defense",
    category: "black",
    side: "black",
    levels: ["beginner", "intermediate"],
    elo: "500–1900",
    status: "published",
    summary:
      "Una defensa de bloque contra el centro blanco. Poco espacio, pero una estructura que aguanta toda la partida.",
    chapters: [
      [
        "El bloque ...e6 y ...d5",
        "El negro acepta menos espacio para atacar el peón e4 con ...c5 y ...f6. El alfil de c8 es el problema a resolver.",
        "e4 e6 d4 d5 Nc3 Nf6 e5 Nfd7 f4 c5 Nf3 Nc6",
      ],
      [
        "La variante del avance: 3.e5",
        "El blanco cierra el centro y el negro ataca su base en d4 con ...c5, ...Nc6 y ...Qb6. El caballo va a f5 por h6 para sumar otro atacante.",
        "e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 a3 Nh6 b4 cxd4 cxd4 Nf5",
      ],
      [
        "La Tarrasch: 3.Nd2",
        "El blanco evita la clavada en b4. El negro rompe el centro por los dos lados: primero ...c5 contra d4 y luego ...f6 contra e5.",
        "e4 e6 d4 d5 Nd2 Nf6 e5 Nfd7 Bd3 c5 c3 Nc6 Ne2 cxd4 cxd4 f6 exf6 Nxf6",
      ],
      [
        "La variante del cambio: 3.exd5",
        "La estructura queda simétrica y el alfil de c8 se libera. El negro desarrolla sin problemas y la partida se decide en el medio juego.",
        "e4 e6 d4 d5 exd5 exd5 Nf3 Nf6 Bd3 Bd6 O-O O-O",
      ],
    ],
  }),
];
