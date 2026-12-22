import { course, RECHECKED } from "./course";

export const SKILL_COURSES = [
  course({
    id: "candidates-2026",
    name: "Candidatos 2026: dos partidas",
    category: "skills",
    side: null,
    stage: "all",
    levels: ["advanced"],
    elo: "1600–2400",
    tags: ["partidas reales", "Candidatos 2026"],
    summary:
      "Dos partidas reales del Torneo de Candidatos de 2026 (Chipre, del 29 de marzo al 16 de abril). Lo ganó Javokhir Sindarov con 10 de 14, invicto, y en diciembre se proclamó campeón del mundo ante Gukesh.",
    chapters: [
      [
        "Sindarov–Caruana, ronda 4: atacar con el rey rival en el centro",
        "Un Gambito de Dama Aceptado jugado el 1 de abril de 2026. Con 14.c6 el blanco devuelve el peón para abrir líneas mientras el rey negro no ha enrocado. Después cambia el alfil fuerte de d5 y rompe con 27.d5. Caruana se rindió tras 36.Rc5.",
        "d4 d5 c4 e6 Nf3 dxc4 e3 Nf6 Bxc4 c5 O-O Nc6 Qe2 a6 Nc3 b5 Bd3 Bb7 a4 b4 Ne4 Na5 Nxf6+ gxf6 dxc5 Nb3 c6 Bxc6 Nd4 Nxd4 exd4 Rg8 g3 f5 Bc4 Rg4 Be3 Bd5 Rac1 Be7 Bxa6 Kf8 Bb5 Bf6 Rfd1 Kg7 Bc6 Ra5 Bxd5 Rxd5 Rc5 Rd7 d5 exd5 Qf3 Bxb2 Rcxd5 Rxd5 Rxd5 Qe8 Rxf5 Rg6 h4 Bc3 h5 Ra6 Qg4+ Kh8 Bd4+ f6 Rc5",
        {
          demo: true,
          plans: [
            "Abrir el centro antes de que el rey negro encuentre refugio, cambiar al mejor defensor y entrar por la columna c.",
            "Usar la columna g y el alfil de d5 contra el rey blanco: el contrajuego llegó tarde.",
          ],
          games: [
            [
              "Sindarov–Caruana, Candidatos 2026, ronda 4, 1 de abril de 2026 (1-0, 36 jugadas)",
              "Lichess (partida completa) y The Week in Chess (resultado)",
            ],
          ],
          sources: [
            [
              "game",
              "Lichess: Sindarov–Caruana, Candidatos 2026, ronda 4",
              "https://lichess.org/study/embed/L5mZq8u7/SvencduR", RECHECKED,
            ],
            [
              "database",
              "The Week in Chess: Candidatos 2026, resultados",
              "https://theweekinchess.com/chessnews/events/fide-candidates-tournaments-2026", RECHECKED,
            ],
          ],
          conf: "A",
        },
      ],
      [
        "Esipenko–Giri, ronda 4: defenderse con el rey en el centro",
        "Una Najdorf del 1 de abril de 2026. El negro pierde el enroque con 11.Nxg7+ Kd7, pero lleva el rey a b8 a pie, cambia las piezas que lo atacan y convierte el peón c en el arma decisiva. El error decisivo fue 18.Qxd3: con 18.Rxd3 el blanco estaba mejor (capítulo 3).",
        "e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Bg5 e6 Bd3 Be7 Qe2 Nxe4 Nxe4 Bxg5 Nf5 Be7 Nxg7+ Kd7 O-O Nc6 c4 Kc7 Nh5 Bd7 Rfd1 Rc8 b4 Nxb4 Rab1 Nxd3 Qxd3 Ba4 Rd2 Kb8 Rdb2 Bc6 c5 dxc5 Qxa6 Qd5 f3 Rc7 Nhg3 Rd8 Nf2 c4 Nge4 f5 Nc3 Qc5 Re2 Bf6 Na4 Bxa4 Qxa4 c3 Qc2 Bg5 Kf1 Qc4 Rd1 Rd2 Rxd2 cxd2",
        {
          demo: true,
          plans: [
            "Abrir líneas con b4 y c5 antes de que el rey llegue a b8.",
            "Rey a b8, cambiar en d3, bloquear con ...Bc6 y ...Qd5 y avanzar el peón c.",
          ],
          games: [
            [
              "Esipenko–Giri, Candidatos 2026, ronda 4, 1 de abril de 2026 (0-1, 34 jugadas)",
              "Lichess (partida completa)",
            ],
          ],
          sources: [
            [
              "game",
              "Lichess: Esipenko–Giri, Candidatos 2026, ronda 4",
              "https://lichess.org/study/embed/L5mZq8u7/WC6JutZb", RECHECKED,
            ],
            [
              "database",
              "The Week in Chess: Candidatos 2026, resultados",
              "https://theweekinchess.com/chessnews/events/fide-candidates-tournaments-2026", RECHECKED,
            ],
          ],
          conf: "A",
        },
      ],
      [
        "Tu turno: la jugada 18 de Esipenko",
        "Giri acaba de tomar en d3. Esipenko recuperó con la dama y permitió ...Ba4, que gana tiempo contra la torre de d1. Recuperar con la torre evita ese golpe, conserva la dama en la columna e y deja listo c5 contra el rey de c7. El motor da ventaja al blanco con la torre y ventaja al negro con la dama.",
        "Rxd3 Bc6 c5",
        {
          fen: "2rq3r/1pkbbp1p/p2pp3/7N/2P1N3/3n4/P3QPPP/1R1R2K1 w - - 0 18",
          plans: [
            "Abrir la columna c con c5 y llevar la segunda torre a b1.",
            "...Bc6 para apartar el alfil con tiempo y ...Kb8 para esconder el rey.",
          ],
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, RECHECKED],
            [
              "game",
              "Lichess: Esipenko–Giri, Candidatos 2026, ronda 4",
              "https://lichess.org/study/embed/L5mZq8u7/WC6JutZb", RECHECKED,
            ],
          ],
          conf: "A",
        },
      ],
    ],
  }),
  course({
    id: "basics",
    name: "Primeros pasos",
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
        {
          plans: [
            "Re1, h3 y el salto Nd5 cuando sea útil.",
            "Lo mismo: terminar el desarrollo y buscar ...Nd4 o ...Be6.",
          ],
        },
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
    name: "Horquillas y clavadas",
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
        "El caballo ataca dos piezas a la vez. Con 5...Nxd5 el negro permite 6.Nxf7, que ataca la dama y la torre; si el rey captura, queda expuesto en el centro. Por eso la teoría recomienda 5...Na5.",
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
    name: "Combinaciones y descubiertas",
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
        "El mate de pasillo: la combinación Adams–Torre",
        "Es una de las combinaciones más publicadas del ajedrez, conocida como Adams–Torre, Nueva Orleans 1920. El historiador Edward Winter recoge dudas serias: no apareció impresa hasta 1925 y pudo ser un análisis de Torre. La táctica es correcta: la dama se ofrece varias veces porque la dama y la torre negras deben vigilar e8.",
        "Qg4 Qb5 Qc4 Qd7 Qc7 Qb5 a4 Qxa4 Re4 Qb5 Qxb7",
        {
          fen: "2r1r1k1/1p1q1ppp/3p1b2/p2P4/3Q4/5N2/PP2RPPP/4R1K1 w - - 0 18",
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, RECHECKED],
            [
              "book",
              "Edward Winter: Adams v Torre – A Sham?",
              "https://www.chesshistory.com/winter/extra/adamstorre.html", RECHECKED,
            ],
          ],
          conf: "B",
        },
      ],
    ],
  }),
  course({
    id: "endgame-masterclass",
    name: "Finales esenciales",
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
    name: "Abrir bien sin memorizar",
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
        "Errores típicos: el mate del pastor",
        "Demostración, no repertorio. 2.Qh5 saca la dama antes de tiempo, 2...Nc6 defiende e5 y, tras 3.Bc4, 3...Nf6?? olvida f7 y permite 4.Qxf7 mate. Se evita con 3...g6. Si el negro se defiende bien, la dama blanca pierde tiempos.",
        "e4 e5 Qh5 Nc6 Bc4 Nf6 Qxf7",
        {
          demo: true,
        },
      ],
    ],
  }),
  course({
    id: "how-to-attack",
    name: "Atacar al rey",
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
    name: "Piezas malas y casillas débiles",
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
    name: "Finales desde cero",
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
    name: "Defender posiciones difíciles",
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
        "Cuando tienes menos espacio, cada cambio de piezas te da aire: las que quedan estorban menos. Aquí el negro cambia el alfil por el caballo de c3 y pone los peones en casillas negras para limitar al alfil contrario.",
        "d4 Nf6 c4 e6 Nc3 Bb4 e3 c5 Bd3 Bxc3+ bxc3 d6",
        {
          plans: [
            "Ne2, enroque y e4 con f4: usar el centro y los dos alfiles.",
            "...Nc6, ...e5 y ...b6 con ...Ba6: cerrar el centro y atacar c4.",
          ],
        },
      ],
    ],
  }),
  course({
    id: "how-to-plan",
    name: "Planes según los peones",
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
    name: "Alfiles, caballos y torres",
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
        "El alfil domina las posiciones abiertas; el caballo, las cerradas. En la Nimzoindia el negro entrega el alfil por el caballo de c3; con Qc2 el blanco recupera con la dama y conserva la estructura sana y la pareja de alfiles.",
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
    name: "Dama contra piezas",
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
        "En la India de Rey, variante Sämisch, el negro entrega la dama con ...Nxg3 y ...Nxf1 a cambio de dos alfiles y dos peones, contando el de c4 que caerá después. Obtiene un centro sólido y casillas negras, pero el motor sigue prefiriendo al blanco: la compensación es práctica.",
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
    name: "Finales de peones: la oposición",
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
    name: "Táctica I: ganar material",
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
    name: "Táctica II: defensores y encierros",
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
    name: "Táctica III: jugadas intermedias",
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
    name: "Apertura del Centro: dama activa",
    category: "white",
    side: "white",
    levels: ["intermediate"],
    elo: "600–1600",
    status: "published",
    summary:
      "El blanco abre el centro en la segunda jugada y recupera con la dama. Juego activo y poca teoría, a cambio de perder un tiempo cuando el negro ataca la dama.",
    chapters: [
      [
        "La idea: dama activa desde la jugada tres",
        "Tras 3.Qxd4 el negro gana un tiempo con ...Nc6. La dama va a e3, donde frena ...d5 y prepara el enroque largo. El negro iguala con desarrollo normal.",
        "e4 e5 d4 exd4 Qxd4 Nc6 Qe3 Nf6",
        {
          plans: [
            "Nc3, Bd2 y enroque largo cuanto antes.",
            "...Nf6, ...Bb4 y ...O-O con ...Re8 contra e4 y la dama.",
          ],
        },
      ],
      [
        "Enroque largo y ataque",
        "El blanco enroca largo y deja el peón de e4 a cambio de juego rápido. Con Qg3 la dama esquiva la torre y apunta a g7. El motor prefiere al negro: es un arma práctica para partidas rápidas.",
        "e4 e5 d4 exd4 Qxd4 Nc6 Qe3 Nf6 Nc3 Bb4 Bd2 O-O O-O-O Re8 Qg3",
        {
          plans: [
            "Bg5, f3 y ataque sobre g7 y h7 con las torres en las columnas d y e.",
            "Tomar en e4 cuando sea seguro y contestar con ...d6 y ...Be6.",
          ],
        },
      ],
    ],
  }),
  course({
    id: "exchange-caro",
    name: "Caro-Kann del Cambio",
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
        "Se cambia en d5, se desarrolla con Bd3 y Bf4 y se ataca el flanco de rey mientras el negro busca el ataque de minorías en el otro lado. Poca teoría y ventaja blanca mínima.",
        "e4 c6 d4 d5 exd5 cxd5 Bd3 Nc6 c3 Nf6 Bf4 Bg4 Qb3",
        {
          alts: [
            [
              "6...e6 en lugar de ...Bg4",
              "e4 c6 d4 d5 exd5 cxd5 Bd3 Nc6 c3 Nf6 Bf4 e6 Nf3 Bd6 Bxd6 Qxd6",
              "Si el negro no saca el alfil de c8, el blanco cambia alfiles y enroca con más espacio y mejor pieza menor.",
            ],
          ],
          keys: [9],
          plans: [
            "Nd2, Ngf3, enroque corto y Ne5 con presión sobre h7.",
            "...e6, ...Bd6 y ...b5-b4: el ataque de minorías.",
          ],
          sources: [
            ["engine", "Stockfish 19, profundidad 18"],
            ["database", "Chess Cloud Database (chessdb.cn)", "https://www.chessdb.cn/"],
            [
              "book",
              "Wikipedia: Caro-Kann Defence, Exchange Variation",
              "https://en.wikipedia.org/wiki/Caro%E2%80%93Kann_Defence",
            ],
          ],
          conf: "C",
        },
      ],
    ],
  }),
  course({
    id: "common-checkmates",
    name: "Diez patrones de mate",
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
        "El peón de g6 quita las casillas f7 y h7. La torre se entrega en h8 para que la dama llegue a la columna h con jaque y dé mate en h7, protegida por el peón. El patrón lleva el nombre de Pedro Damiano, autor portugués de 1512.",
        "Rh8+ Kxh8 Qh2+ Kg8 Qh7#",
        {
          fen: "5rk1/6p1/6P1/8/8/3P4/2PQ4/2K4R w - - 0 1",
        },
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
    name: "Gambito Letón: 2...f5",
    category: "black",
    side: "black",
    levels: ["intermediate"],
    elo: "800–1800",
    status: "published",
    summary:
      "Un gambito arriesgado contra 1.e4 que debilita el rey negro a cambio de juego inmediato. El blanco queda claramente mejor con las líneas principales: se estudia como arma de sorpresa.",
    chapters: [
      [
        "...f5 y la línea crítica 3.Nxe5",
        "El negro golpea e4 en la segunda jugada y recupera el peón con ...Qf6 y ...fxe4, pero el blanco gana tiempos contra la dama y queda claramente mejor desarrollado.",
        "e4 e5 Nf3 f5 Nxe5 Qf6 d4 d6 Nc4 fxe4",
        {
          keys: [6],
          plans: [
            "Nc3, Ne3 y Nd5 o f3: atacar la dama y el peón de e4.",
            "...Qg6, ...Nf6 y ...Be7: sostener e4 y enrocar cuanto antes.",
          ],
          sources: [
            ["engine", "Stockfish 19, profundidad 18"],
            ["database", "Chess Cloud Database (chessdb.cn)", "https://www.chessdb.cn/"],
            [
              "book",
              "Wikipedia: Latvian Gambit (C40)",
              "https://en.wikipedia.org/wiki/Latvian_Gambit",
            ],
          ],
          conf: "D",
        },
      ],
      [
        "3.Bc4: el ataque Mayet",
        "Contra 3.Bc4 el negro toma en e4 y contesta 4.Nxe5 con ...Qg5, que ataca el caballo y g2. Las complicaciones son enormes y el blanco conserva solo una ligera ventaja: es la línea que debe conocer quien juegue el gambito.",
        "e4 e5 Nf3 f5 Bc4 fxe4 Nxe5 Qg5",
        {
          alts: [
            [
              "4...Nf6? (el error natural)",
              "e4 e5 Nf3 f5 Bc4 fxe4 Nxe5 Nf6 Nf7 Qe7 Nxh8",
              "Parece desarrollo natural, pero 5.Nf7 ataca la dama y la torre y gana la de h8. Por eso la principal es 4...Qg5.",
            ],
          ],
          keys: [6],
          plans: [
            "d4 y Qh5+: devolver g2 a cambio de ataque contra el rey del centro.",
            "...Qxg2 y ...Qxh1+ cuando sea seguro; ...d5 para ganar tiempo contra el alfil.",
          ],
          sources: [
            ["engine", "Stockfish 19, profundidad 18"],
            ["database", "Chess Cloud Database (chessdb.cn)", "https://www.chessdb.cn/"],
            [
              "book",
              "Wikipedia: Latvian Gambit, 3.Bc4",
              "https://en.wikipedia.org/wiki/Latvian_Gambit",
            ],
          ],
          conf: "C",
        },
      ],
      [
        "3.exf5: tomar el peón",
        "Si el blanco toma el peón, ...e4 expulsa al caballo y ...Nf6 desarrolla y evita Qh5+. Aun así el blanco conserva el peón y queda mejor: el gambito no se sostiene con juego exacto.",
        "e4 e5 Nf3 f5 exf5 e4 Ne5 Nf6",
        {
          keys: [5],
          plans: [
            "Be2 con idea de Bh5+, d3 para eliminar e4 y desarrollo normal.",
            "...d6 para expulsar el caballo, ...Bxf5 y desarrollo rápido.",
          ],
          sources: [
            ["engine", "Stockfish 19, profundidad 18"],
            ["database", "Chess Cloud Database (chessdb.cn)", "https://www.chessdb.cn/"],
            [
              "book",
              "Wikipedia: Latvian Gambit, 3.exf5",
              "https://en.wikipedia.org/wiki/Latvian_Gambit",
            ],
          ],
          conf: "D",
        },
      ],
    ],
  }),
  course({
    id: "kalashnikov",
    name: "Siciliana Kalashnikov: ...e5",
    category: "black",
    side: "black",
    levels: ["intermediate", "advanced"],
    elo: "1000–2100",
    status: "published",
    summary:
      "Pariente cercana de la Sveshnikov: ...e5 en la cuarta jugada. El negro acepta un hueco en d5 a cambio de desarrollo fácil y la pareja de alfiles en muchas líneas.",
    chapters: [
      [
        "El esquema con ...e5",
        "El negro expulsa al caballo con ...e5 y ...a6 y sigue con ...b5 o ...Be6. El caballo de a3 queda mal situado, y a cambio el blanco domina d5.",
        "e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 e5 Nb5 d6 N1c3 a6 Na3",
        {
          plans: [
            "Nd5, c4 o Nc4: ocupar d5 y devolver el caballo de a3 al juego.",
            "...b5, ...Nge7 o ...Be7-g5, y ...f5 contra e4.",
          ],
        },
      ],
      [
        "Contra 6.c4: el centro cerrado",
        "El blanco frena ...d5 con c4. El negro acepta el hueco de d5, desarrolla con ...Be7 y ...Be6 y busca ...Bg5 o ...b5 para activarse.",
        "e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 e5 Nb5 d6 c4 Be7 N1c3 a6 Na3 Be6",
        {
          plans: [
            "Nc2-e3 y Be2 con dominio de d5.",
            "...Bg5 para cambiar el alfil malo, ...Nf6 o ...f5, y ...Rc8 contra c4.",
          ],
        },
      ],
      [
        "Si el blanco cambia en c6: 5.Nxc6",
        "El cambio 5.Nxc6 refuerza el centro negro. Tras ...bxc6 el peón apoya ...d5 y el desarrollo es natural: ...Nf6, ...Be7 y enroque.",
        "e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 e5 Nxc6 bxc6 Bc4 Nf6 O-O Be7",
        {
          plans: [
            "Enroque, f4 o Qe2 y presión sobre el centro negro.",
            "...d5 en cuanto se pueda, enroque y juego en la columna b.",
          ],
        },
      ],
    ],
  }),
  course({
    id: "french",
    name: "Francesa: golpear con ...c5",
    category: "black",
    side: "black",
    levels: ["beginner", "intermediate"],
    elo: "500–1900",
    status: "published",
    summary:
      "Defensa sólida contra 1.e4: menos espacio a cambio de una estructura resistente y ataques claros contra la base de los peones blancos. Cubre las líneas con 3.Nc3, incluida la Winawer, el Avance, la Tarrasch, el Cambio y las jugadas sin 2.d4.",
    chapters: [
      [
        "La variante Steinitz: 3.Nc3 Nf6 4.e5",
        "El negro acepta menos espacio y ataca la base de la cadena, el peón de d4, con ...c5 y ...Nc6; más tarde llega ...f6 contra e5. El alfil de c8 es el problema a resolver.",
        "e4 e6 d4 d5 Nc3 Nf6 e5 Nfd7 f4 c5 Nf3 Nc6",
        {
          plans: [
            "Be3, Qd2 y enroque largo, o dxc5 y Bd3 con ataque.",
            "...cxd4, ...Bc5 y ...Qb6, o ...a6 y ...b5 en el flanco de dama.",
          ],
        },
      ],
      [
        "El Avance: 3.e5",
        "El blanco cierra el centro y el negro ataca su base en d4 con ...c5, ...Nc6 y ...Qb6. El caballo va a f5 por h6 para sumar otro atacante.",
        "e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 a3 Nh6 b4 cxd4 cxd4 Nf5",
        {
          plans: [
            "Bb2 o Bxf5, Be2 y enroque: conservar el centro y el espacio.",
            "...Bd7, ...Be7 y ...f6 o ...a5 contra b4.",
          ],
        },
      ],
      [
        "La Tarrasch: 3.Nd2",
        "El blanco evita la clavada en b4. El negro rompe el centro por los dos lados: primero ...c5 contra d4 y luego ...f6 contra e5.",
        "e4 e6 d4 d5 Nd2 Nf6 e5 Nfd7 Bd3 c5 c3 Nc6 Ne2 cxd4 cxd4 f6 exf6 Nxf6",
        {
          plans: [
            "Enroque, Nf3 y Bf4: controlar e5 y jugar contra e6.",
            "...Bd6, ...O-O y ...e5: actividad de piezas a cambio del peón atrasado.",
          ],
        },
      ],
      [
        "La variante del Cambio: 3.exd5",
        "La estructura queda simétrica y el alfil de c8 se libera. El negro desarrolla sin problemas y la partida se decide en el medio juego.",
        "e4 e6 d4 d5 exd5 exd5 Nf3 Nf6 Bd3 Bd6 O-O O-O",
        {
          plans: [
            "Re1, Bg5 y c3; ocupar la columna e.",
            "...Bg4, ...c6 y ...Re8: simetría y cambio de torres.",
          ],
        },
      ],
      [
        "La Winawer: 3.Nc3 Bb4",
        "El negro clava el caballo y cambia el alfil para romper los peones blancos. En la línea principal entrega los peones de g7 y h7 y ataca en el centro con ...cxd4 y ...dxc3 mientras el rey blanco sigue sin enrocar. Es aguda: el motor prefiere algo al blanco, pero el juego negro es real.",
        "e4 e6 d4 d5 Nc3 Bb4 e5 c5 a3 Bxc3+ bxc3 Ne7 Qg4 Qc7 Qxg7 Rg8 Qxh7 cxd4 Ne2 Nbc6 f4 dxc3 Qd3 Bd7",
        {
          alts: [
            [
              "7.Nf3: la línea posicional",
              "e4 e6 d4 d5 Nc3 Bb4 e5 c5 a3 Bxc3+ bxc3 Ne7 Nf3 Bd7 Bd3 c4 Be2 Ba4",
              "El blanco desarrolla y guarda la pareja de alfiles. El negro cierra con ...c4 y lleva el alfil a a4, donde ata al blanco a la defensa de c2.",
            ],
            [
              "4.exd5: el cambio",
              "e4 e6 d4 d5 Nc3 Bb4 exd5 exd5 Bd3 Nc6 a3 Bxc3+ bxc3 Nge7 Qf3 Be6",
              "La estructura es simétrica y el negro desarrolla sin problemas con ...Nc6 y ...Nge7.",
            ],
            [
              "4.a3: el cambio inmediato",
              "e4 e6 d4 d5 Nc3 Bb4 a3 Bxc3+ bxc3 dxe4 Qg4 Nf6 Qxg7 Rg8 Qh6 c5 Ne2 Rg6 Qe3 Nc6",
              "El blanco obliga al cambio y recupera con Qg4. El negro entrega g7, juega ...c5 y tiene contrajuego suficiente.",
            ],
          ],
          plans: [
            "Avanzar el peón h, usar los dos alfiles y Nxc3; el rey puede quedarse en el centro.",
            "...O-O-O, ...Nf5 y ...d4: abrir líneas contra el rey blanco.",
          ],
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, RECHECKED],
            [
              "database",
              "Lichess: nombres de aperturas",
              "https://github.com/lichess-org/chess-openings", RECHECKED,
            ],
            ["book", "Wikipedia: French Defence", "https://en.wikipedia.org/wiki/French_Defence", RECHECKED],
          ],
          conf: "B",
        },
      ],
      [
        "La Clásica: 4.Bg5 Be7",
        "En lugar de avanzar enseguida, el blanco clava el caballo. ...Be7 deshace la clavada y, tras e5 y el cambio de alfiles, el negro enroca y rompe con ...c5. Pierde el alfil bueno, pero también el blanco se queda sin el suyo de casillas negras.",
        "e4 e6 d4 d5 Nc3 Nf6 Bg5 Be7 e5 Nfd7 Bxe7 Qxe7 f4 O-O Nf3 c5 Qd2 Nc6 O-O-O a6",
        {
          alts: [
            [
              "6.h4: el ataque Alekhine–Chatard",
              "e4 e6 d4 d5 Nc3 Nf6 Bg5 Be7 e5 Nfd7 h4 Bxg5 hxg5 Qxg5 Nh3 Qe7 Nf4 Nc6",
              "El blanco entrega un peón para abrir la columna h. Se puede aceptar: la dama vuelve a e7 y ...Nc6 desarrolla. Hay que jugar con cuidado y no enrocar corto.",
            ],
            [
              "5.Bxf6: ceder el alfil",
              "e4 e6 d4 d5 Nc3 Nf6 Bg5 Be7 Bxf6 Bxf6 Nf3 O-O Bd3 c5",
              "El negro queda con la pareja de alfiles y rompe con ...c5. Su posición es cómoda.",
            ],
          ],
          plans: [
            "Bd3 y h4 contra el enroque corto, o dxc5 y ocupar d4 con un caballo.",
            "...b5-b4, ...Nb6-c4 y ...f6 para abrir la columna f.",
          ],
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, RECHECKED],
            [
              "database",
              "Lichess: nombres de aperturas",
              "https://github.com/lichess-org/chess-openings", RECHECKED,
            ],
            ["book", "Wikipedia: French Defence", "https://en.wikipedia.org/wiki/French_Defence", RECHECKED],
          ],
          conf: "B",
        },
      ],
      [
        "Si el blanco evita 2.d4: 2.d3, 2.f4 y 2.Qe2",
        "Con 2.d3 el blanco monta el ataque Indio de Rey: Nd2, g3, Bg2 y e5 para atacar al rey. El negro no debe esperar: ocupa el ala de dama con ...c5, ...b5 y ...a5 y llega antes. La posición está igualada.",
        "e4 e6 d3 d5 Nd2 Nf6 Ngf3 c5 g3 Nc6 Bg2 Be7 O-O O-O Re1 b5 e5 Nd7 Nf1 a5",
        {
          alts: [
            [
              "2.f4: la variante La Bourdonnais",
              "e4 e6 f4 d5 e5 c5 Nf3 Nc6 c3 Nge7 Na3 Nf5",
              "El negro contesta igual que en el Avance: ...d5, ...c5 y ...Nc6, con el caballo de rey en f5.",
            ],
            [
              "2.Qe2: la variante Chigorin",
              "e4 e6 Qe2 c5 g3 Nc6 Bg2 Nge7 Nf3 g6 O-O Bg7",
              "La dama desaconseja ...d5, porque tras el cambio habría que tomar con la dama. 2...c5 y el fianchetto son lo más sencillo.",
            ],
            [
              "2.Nf3 y 3.Nc3: los Dos Caballos",
              "e4 e6 Nf3 d5 Nc3 Nf6 e5 Nfd7 d4 c5",
              "El blanco suele volver a la Francesa normal con d4. ...Nfd7 y ...c5 son las jugadas de siempre.",
            ],
          ],
          plans: [
            "Nf1, h4, N1h2-g4 y Bf4: acumular piezas contra el enroque.",
            "...b4, ...a4 y ...a3 para abrir el ala de dama; ...Ba6 presiona d3.",
          ],
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, RECHECKED],
            [
              "database",
              "Lichess: nombres de aperturas",
              "https://github.com/lichess-org/chess-openings", RECHECKED,
            ],
            ["book", "Wikipedia: French Defence", "https://en.wikipedia.org/wiki/French_Defence", RECHECKED],
          ],
          conf: "B",
        },
      ],
    ],
  }),
];
