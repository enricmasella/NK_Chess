import { course, EXPANDED, RECHECKED } from "./course";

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
      "Las reglas y los principios que hacen que una partida tenga sentido: desarrollo, centro, seguridad del rey, valor de las piezas, captura al paso, ahogado y coronación.",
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
      [
        "La captura al paso",
        "Cuando un peón avanza dos casillas y queda al lado del tuyo, puedes capturarlo como si hubiera avanzado solo una. Solo vale en la jugada siguiente. Aquí el negro juega ...d5 junto al peón de e5 y el blanco toma en d6.",
        "e4 e6 e5 d5 exd6 Bxd6 d4 Nf6 Nf3 O-O Bd3",
        {
          plans: [
            "Desarrollar con Nf3, Bd3 y enroque.",
            "Hacer lo mismo: piezas fuera, rey seguro y ruptura con ...c5.",
          ],
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, EXPANDED],
            [
              "database",
              "Lichess: nombres de aperturas",
              "https://github.com/lichess-org/chess-openings",
              EXPANDED,
            ],
            ["book", "Wikipedia: En passant", "https://en.wikipedia.org/wiki/En_passant", EXPANDED],
          ],
          conf: "B",
        },
      ],
      [
        "Jaque, mate y rey ahogado",
        "Mate es un jaque sin salida. Ahogado es no tener jugadas legales sin estar en jaque, y entonces la partida es tablas aunque tengas una dama de más. Antes de cada jugada, comprueba que al rey rival le queda alguna o que le das jaque.",
        "Qg7#",
        {
          fen: "7k/8/5K2/8/8/7P/6Q1/8 w - - 0 1",
          alts: [
            [
              "1.Qg6: el error",
              "Qg6",
              "La dama quita todas las casillas al rey, pero no da jaque. Es ahogado y la victoria se escapa.",
            ],
          ],
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, EXPANDED],
            ["book", "Wikipedia: Stalemate", "https://en.wikipedia.org/wiki/Stalemate", EXPANDED],
          ],
          conf: "A",
        },
      ],
      [
        "Coronar: elige la casilla",
        "El peón que llega a la última fila se convierte en la pieza que quieras, casi siempre una dama. Aquí puede avanzar o capturar. Tomar la torre es lo correcto: ganas material y la dama nueva queda a salvo.",
        "exd8=Q+ Kf4 Qd3",
        {
          fen: "3r4/4P3/8/6k1/8/8/6K1/8 w - - 0 1",
          alts: [
            [
              "1.e8=Q: con prisa",
              "e8=Q Rxe8",
              "La torre de d8 captura la dama recién nacida. Mira siempre quién vigila la casilla de coronación.",
            ],
          ],
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, EXPANDED],
            [
              "book",
              "Wikipedia: Promotion (chess)",
              "https://en.wikipedia.org/wiki/Promotion_(chess)",
              EXPANDED,
            ],
          ],
          conf: "A",
        },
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
      "Horquillas, clavadas, pinchos, jaques a la descubierta y tenedores de peón: los patrones que más se repiten en las primeras partidas.",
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
      [
        "El pincho: la pieza valiosa delante",
        "Es una clavada al revés. Atacas al rey, que está delante, y cuando se aparta capturas la dama que tenía detrás. Busca siempre piezas alineadas en la misma fila, columna o diagonal.",
        "Rh5+ Kd4 Rxb5",
        {
          fen: "8/8/8/1q2k3/8/8/6K1/7R w - - 0 1",
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, EXPANDED],
            [
              "book",
              "Wikipedia: Skewer (chess)",
              "https://en.wikipedia.org/wiki/Skewer_(chess)",
              EXPANDED,
            ],
          ],
          conf: "A",
        },
      ],
      [
        "Una diagonal abierta: el peón de c4",
        "El negro intenta conservar el peón del Gambito de Dama con ...b5. a4 deshace la cadena y Qf3 ataca la torre de a8 por la gran diagonal. El negro tiene que entregar una pieza: basta con ver que la diagonal se ha quedado sin peones. Salvio ya explicó esta celada en 1604.",
        "d4 d5 c4 dxc4 e3 b5 a4 c6 axb5 cxb5 Qf3 Nc6 Qxc6+ Bd7 Qa6 e6 Nf3",
        {
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, EXPANDED],
            [
              "database",
              "Lichess: nombres de aperturas",
              "https://github.com/lichess-org/chess-openings",
              EXPANDED,
            ],
            [
              "book",
              "Wikipedia: Queen's Gambit Accepted",
              "https://en.wikipedia.org/wiki/Queen%27s_Gambit_Accepted",
              EXPANDED,
            ],
          ],
          conf: "A",
        },
      ],
      [
        "El jaque a la descubierta que gana la dama",
        "En el Petrov, copiar con 3...Nxe4 es un error. Qe2 ataca el caballo y, si se retira, el tuyo se mueve con jaque de la dama. Como el rival debe atender el jaque, el caballo puede ir donde más duela: a c6, que ataca la dama.",
        "e4 e5 Nf3 Nf6 Nxe5 Nxe4 Qe2 Nf6 Nc6+ Be7 Nxd8 Kxd8",
        {
          alts: [
            [
              "4...Qe7: la mejor defensa",
              "e4 e5 Nf3 Nf6 Nxe5 Nxe4 Qe2 Qe7 Qxe4 d6 d4",
              "El negro contraataca. Toma en e4 y defiende con d4: recuperas la pieza y conservas un peón de más.",
            ],
          ],
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, EXPANDED],
            [
              "database",
              "Lichess: nombres de aperturas",
              "https://github.com/lichess-org/chess-openings",
              EXPANDED,
            ],
            [
              "book",
              "Wikipedia: Petrov's Defence",
              "https://en.wikipedia.org/wiki/Petrov%27s_Defence",
            ],
          ],
          conf: "A",
        },
      ],
      [
        "El tenedor de peón",
        "Das un caballo por un peón durante una jugada: d4 ataca a la vez el alfil y el caballo, y no pueden irse los dos. Recuperas la pieza y te quedas con el centro. Funciona cuando el alfil está en c5 y el caballo de c6 sostiene e5.",
        "e4 e5 Nf3 Nc6 Nc3 Bc5 Nxe5 Nxe5 d4 Bd6 dxe5 Bxe5 Bd3",
        {
          alts: [
            [
              "4...Bxf2+: devolver antes",
              "e4 e5 Nf3 Nc6 Nc3 Bc5 Nxe5 Bxf2+ Kxf2 Nxe5 d4",
              "El negro entrega el alfil para sacar a tu rey. Toma, juega d4 y tu centro vale más que perder el enroque.",
            ],
          ],
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, EXPANDED],
            [
              "database",
              "Lichess: nombres de aperturas",
              "https://github.com/lichess-org/chess-openings",
              EXPANDED,
            ],
          ],
          conf: "A",
        },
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
      "Combinaciones completas: el sacrificio en h7, la descubierta, el mate de pasillo y los remates de la Inmortal y la Siempreviva.",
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
      [
        "La Inmortal: mate con tres piezas menores",
        "El remate más famoso del ajedrez, de Anderssen contra Kieseritzky. El blanco ha dado las dos torres y un alfil. Nxg7+ y Qf6+ apartan al último defensor y el alfil da mate. Según algunas crónicas, Kieseritzky se rindió antes y este final se publicó como continuación.",
        "Nxg7+ Kd8 Qf6+ Nxf6 Be7#",
        {
          fen: "r1b1k1nr/p2p1ppp/n2B4/1p1NPN1P/6P1/3P1Q2/P1P1K3/q5b1 w kq - 2 21",
          games: [
            ["Adolf Anderssen–Lionel Kieseritzky, Londres 1851", "Wikipedia: Immortal Game"],
          ],
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, EXPANDED],
            [
              "book",
              "Wikipedia: Immortal Game",
              "https://en.wikipedia.org/wiki/Immortal_Game",
              EXPANDED,
            ],
          ],
          conf: "A",
        },
      ],
      [
        "La Siempreviva: jaque doble y mate",
        "El negro amenaza mate en g2, así que cada jugada blanca tiene que ser jaque. La torre toma en e7, la dama se entrega en d7 y Bf5+ es un jaque doble que obliga al rey a moverse. Los dos alfiles terminan el trabajo.",
        "Rxe7+ Nxe7 Qxd7+ Kxd7 Bf5+ Ke8 Bd7+ Kf8 Bxe7#",
        {
          fen: "1r2k1r1/pbppnp1p/1bn2P2/8/Q7/B1PB1q2/P4PPP/3RR1K1 w - - 0 20",
          games: [
            ["Adolf Anderssen–Jean Dufresne, 1852", "Wikipedia: Evergreen Game"],
          ],
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, EXPANDED],
            [
              "book",
              "Wikipedia: Evergreen Game",
              "https://en.wikipedia.org/wiki/Evergreen_Game",
              EXPANDED,
            ],
          ],
          conf: "A",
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
      "Finales que hay que saber jugar: rey y peón, mate con torre, el puente de Lucena, la defensa de Philidor y los alfiles de distinto color.",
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
      [
        "La defensa de Philidor: torre en la tercera",
        "Defiendes con torre contra torre y peón. Coloca la torre en la tercera fila contando desde tu lado: el rey rival no puede avanzar. Cuando el peón llegue a e6, lleva la torre al otro extremo del tablero y da jaques por detrás: el rey ya no tiene dónde esconderse.",
        "Rb6 e6 Rb1 Kd6 Rd1+ Ke5 Re1+ Kf6 Rf1+",
        {
          fen: "4k3/R7/8/3KP3/8/1r6/8/8 b - - 0 1",
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, EXPANDED],
            [
              "book",
              "Wikipedia: Philidor position",
              "https://en.wikipedia.org/wiki/Philidor_position",
              EXPANDED,
            ],
            [
              "book",
              "Wikipedia: Rook and pawn versus rook endgame",
              "https://en.wikipedia.org/wiki/Rook_and_pawn_versus_rook_endgame",
              EXPANDED,
            ],
          ],
          conf: "A",
        },
      ],
      [
        "Torre delante del peón: el truco de h8",
        "Tu torre está encerrada delante de su propio peón. Pero el rey negro está en la séptima fila, y Rh8 amenaza coronar. Si la torre toma en a7, Rh7+ ataca al rey y se lleva la torre que queda detrás. Por eso el defensor debe tener el rey en g7 o h7.",
        "Rh8 Rxa7 Rh7+ Kf6 Rxa7",
        {
          fen: "R7/P4k2/8/8/8/8/r7/6K1 w - - 0 1",
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, EXPANDED],
            [
              "book",
              "Wikipedia: Rook and pawn versus rook endgame",
              "https://en.wikipedia.org/wiki/Rook_and_pawn_versus_rook_endgame",
              EXPANDED,
            ],
          ],
          conf: "A",
        },
      ],
      [
        "Alfiles de distinto color: las tablas",
        "Cada alfil vive en casillas de un color, y el tuyo controla las claras. El peón necesita pasar por e6, que es clara: tu rey y tu alfil la vigilan. Basta con esperar por la diagonal y entregar el alfil por el peón si avanza.",
        "Bh3 Bg5+ Kd7 e6+ Bxe6+",
        {
          fen: "8/3bk3/8/3KP3/8/4B3/8/8 b - - 0 1",
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, EXPANDED],
            [
              "book",
              "Wikipedia: Opposite-coloured bishops endgame",
              "https://en.wikipedia.org/wiki/Opposite-coloured_bishops_endgame",
              EXPANDED,
            ],
          ],
          conf: "A",
        },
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
      "Qué es una apertura y por qué importa: ocupar el centro, desarrollar y enrocar sin memorizar variantes, y cómo evitar los mates más rápidos.",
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
      [
        "Defenderse del mate del pastor",
        "El blanco amenaza e5 y luego f7. No te asustes ni muevas el rey: ...Nc6 defiende el peón y ...g6 echa a la dama. Después ...Nf6 tapa f7 con una pieza desarrollada. La dama blanca ha salido pronto y tú ya vas por delante.",
        "Nc6 Bc4 g6 Qf3 Nf6 Ne2 Bg7 O-O O-O",
        {
          fen: "rnbqkbnr/pppp1ppp/8/4p2Q/4P3/8/PPPP1PPP/RNB1KBNR b KQkq - 1 2",
          plans: [
            "Recolocar la dama y desarrollar el ala de rey.",
            "Enroque, ...d6 y salto del caballo a d4.",
          ],
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, EXPANDED],
            [
              "book",
              "Wikipedia: Scholar's mate",
              "https://en.wikipedia.org/wiki/Scholar%27s_mate",
              EXPANDED,
            ],
          ],
          conf: "A",
        },
      ],
      [
        "El mate del loco",
        "Es el mate más corto que existe. El blanco mueve los peones de f y g, y abre la diagonal que lleva a su rey. La lección vale para los dos: en la apertura, no toques el peón de f sin saber qué diagonal dejas libre.",
        "Qh4#",
        {
          fen: "rnbqkbnr/pppp1ppp/8/4p3/6P1/5P2/PPPPP2P/RNBQKBNR b KQkq - 0 2",
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, EXPANDED],
            [
              "book",
              "Wikipedia: Fool's mate",
              "https://en.wikipedia.org/wiki/Fool%27s_mate",
              EXPANDED,
            ],
          ],
          conf: "A",
        },
      ],
      [
        "La misma idea contra tres defensas",
        "No hace falta memorizar: ocupa el centro, saca los caballos y pon el alfil donde mire al enroque. En el Gambito de Dama con cambio, Bg5, e3, Bd3 y Nge2 se juegan casi en cualquier orden.",
        "d4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bg5 Be7 e3 O-O Bd3 Nbd7 Nge2",
        {
          alts: [
            [
              "2...c6: la Eslava",
              "d4 d5 c4 c6 Nf3 Nf6 e3 Bf5 Nc3 e6 Nh4",
              "El negro defiende d5 y saca el alfil a f5. Nh4 lo persigue y ganas la pareja de alfiles.",
            ],
            [
              "2...dxc4: el Aceptado",
              "d4 d5 c4 dxc4 Nf3 Nf6 e3 e6 Bxc4",
              "No corras a recuperar. Nf3 y e3 preparan Bxc4 sin perder tiempos.",
            ],
          ],
          plans: ["Enroque, Qc2 y Rae1 o Rab1.", "...Re8, ...Nf8 y ...c6."],
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, EXPANDED],
            [
              "database",
              "Lichess: nombres de aperturas",
              "https://github.com/lichess-org/chess-openings",
              EXPANDED,
            ],
            [
              "book",
              "Wikipedia: Queen's Gambit",
              "https://en.wikipedia.org/wiki/Queen%27s_Gambit",
              EXPANDED,
            ],
          ],
          conf: "B",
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
      [
        "El doble sacrificio de alfiles",
        "Lasker lo mostró contra Bauer. El caballo desaparece en h5 para que la dama llegue con jaque, y los alfiles se entregan en h7 y g7. Sin peones delante, el rey no puede con dama y torre. Al final, Qd7 gana un alfil con un ataque doble.",
        "Nh5 Nxh5 Bxh7+ Kxh7 Qxh5+ Kg8 Bxg7 Kxg7 Qg4+ Kh7 Rf3 e5 Rh3+ Qh6 Rxh6+ Kxh6 Qd7",
        {
          fen: "r4rk1/1b2bppp/ppq1pn2/2ppB3/5P2/1P1BP1N1/P1PPQ1PP/R4RK1 w - - 0 14",
          games: [
            [
              "Emanuel Lasker–Johann Bauer, Ámsterdam 1889",
              "Wikipedia: Lasker–Bauer, Amsterdam, 1889",
            ],
          ],
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, EXPANDED],
            [
              "book",
              "Wikipedia: Lasker–Bauer, Amsterdam, 1889",
              "https://en.wikipedia.org/wiki/Lasker%E2%80%93Bauer,_Amsterdam,_1889",
              EXPANDED,
            ],
          ],
          conf: "A",
        },
      ],
      [
        "Enroques opuestos: carrera de peones",
        "Cuando los reyes están en lados distintos, puedes lanzar tus peones sin debilitar el tuyo. h4-h5 abre la columna h aunque cueste un peón, y g4 echa al caballo que defiende. En estas posiciones un tiempo vale más que un peón.",
        "e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Be3 Bg7 f3 O-O Qd2 Nc6 Bc4 Bd7 O-O-O Rc8 Bb3 Ne5 h4 Nc4 Bxc4 Rxc4 h5 Nxh5 g4 Nf6 Nde2",
        {
          plans: [
            "Bh6, cambiar el alfil de g7 y mate por la columna h.",
            "...Rxc3, ...Qa5 y ...b5: romper antes en el otro lado.",
          ],
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, EXPANDED],
            [
              "database",
              "Lichess: nombres de aperturas",
              "https://github.com/lichess-org/chess-openings",
              EXPANDED,
            ],
            [
              "book",
              "Wikipedia: Sicilian Defence, Dragon Variation",
              "https://en.wikipedia.org/wiki/Sicilian_Defence,_Dragon_Variation",
              EXPANDED,
            ],
          ],
          conf: "B",
        },
      ],
      [
        "Cazar al rey: Lasker contra Thomas",
        "La dama se entrega en h7 y el jaque doble del caballo saca al rey de casa. Desde ahí, cada jaque lo empuja una casilla hacia tu campo, hasta que un movimiento de rey descubre el mate. Para atacar así, calcula solo jugadas forzadas.",
        "Qxh7+ Kxh7 Nxf6+ Kh6 Neg4+ Kg5 h4+ Kf4 g3+ Kf3 Be2+ Kg2 Rh2+ Kg1 Kd2#",
        {
          fen: "rn3rk1/pbppq1pp/1p2pb2/4N2Q/3PN3/3B4/PPP2PPP/R3K2R w KQ - 6 11",
          games: [
            ["Edward Lasker–George Alan Thomas, Londres 1912", "Wikipedia: Edward Lasker"],
          ],
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, EXPANDED],
            [
              "book",
              "Wikipedia: Edward Lasker",
              "https://en.wikipedia.org/wiki/Edward_Lasker",
              EXPANDED,
            ],
          ],
          conf: "A",
        },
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
      [
        "Peones doblados y mayoría sana",
        "En la Española del Cambio, el blanco entrega un alfil para doblar los peones de c. Sin damas, sus cuatro peones contra tres del ala de rey pueden crear un pasado, y los negros del otro lado no. A cambio, el negro tiene la pareja de alfiles.",
        "e4 e5 Nf3 Nc6 Bb5 a6 Bxc6 dxc6 d4 exd4 Qxd4 Qxd4 Nxd4 Bd7 Be3 O-O-O Nd2",
        {
          plans: [
            "Cambiar piezas y avanzar f4-f5 y e5.",
            "Abrir la posición para los alfiles y no cambiar todo.",
          ],
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, EXPANDED],
            [
              "database",
              "Lichess: nombres de aperturas",
              "https://github.com/lichess-org/chess-openings",
              EXPANDED,
            ],
            [
              "book",
              "Wikipedia: Ruy Lopez, Exchange Variation",
              "https://en.wikipedia.org/wiki/Ruy_Lopez,_Exchange_Variation",
              EXPANDED,
            ],
          ],
          conf: "B",
        },
      ],
      [
        "Con ventaja, cambia piezas",
        "Tienes un peón de más y una torre por bando. Al cambiar las torres desaparece la única defensa del negro y queda un final de peones que se gana solo con acercar el rey. Con ventaja cambia piezas, no peones.",
        "Rxd8+ Kxd8 Kf1 Kc7 Ke2 Kb6 Kd3",
        {
          fen: "3rk3/5pp1/7p/8/8/1P5P/P2R1PP1/6K1 w - - 0 1",
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, EXPANDED],
          ],
          conf: "A",
        },
      ],
      [
        "El centro a cambio de la estructura",
        "En la Nimzoindia Sämisch, el blanco acepta peones doblados en c porque gana la pareja de alfiles y puede construir el centro con f3 y e4. Pregúntate siempre qué recibes a cambio de una debilidad y úsalo antes del final.",
        "d4 Nf6 c4 e6 Nc3 Bb4 a3 Bxc3+ bxc3 c5 f3 d5 cxd5 Nxd5 dxc5 Qa5 e4",
        {
          plans: [
            "e4, Ne2 y ataque antes de que cuenten las debilidades.",
            "...Nxc3, ...Qxc5 y cambiar piezas.",
          ],
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, EXPANDED],
            [
              "database",
              "Lichess: nombres de aperturas",
              "https://github.com/lichess-org/chess-openings",
              EXPANDED,
            ],
            [
              "book",
              "Wikipedia: Nimzo-Indian Defence",
              "https://en.wikipedia.org/wiki/Nimzo-Indian_Defence",
              EXPANDED,
            ],
          ],
          conf: "B",
        },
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
      "El final explicado desde cero: mates básicos, la regla del cuadrado, el peón de torre y por qué el rey es una pieza fuerte.",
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
      [
        "Una jugada de espera con la torre",
        "El rey rival está casi en la jaula, pero es tu turno y no conviene dar jaque. Mueve la torre por la séptima fila sin perder el control: el negro tiene que mover y se pone solo delante de tu rey. Entonces la torre da mate.",
        "Rb7 Kf8 Rb8#",
        {
          fen: "6k1/R7/5K2/8/8/8/8/8 w - - 0 1",
          alts: [
            [
              "1...Kh8: hacia el rincón",
              "Rb7 Kh8 Kg6 Kg8 Rb8#",
              "Acerca el rey a g6. Solo le queda volver a g8 y la torre da mate en la última fila.",
            ],
          ],
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, EXPANDED],
          ],
          conf: "A",
        },
      ],
      [
        "El peón de torre: tablas en el rincón",
        "Con un peón en la columna a o h, el defensor hace tablas si llega al rincón. El rey blanco no puede echarte de a8 sin ahogarte. Vuelve siempre a la esquina y no dejes que el rey rival ocupe b7 o b8.",
        "Ka7 a6 Ka8 Kb6 Kb8 a7+ Ka8 Ka6",
        {
          fen: "8/1k6/8/PK6/8/8/8/8 b - - 0 1",
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, EXPANDED],
            [
              "book",
              "Wikipedia: King and pawn versus king endgame",
              "https://en.wikipedia.org/wiki/King_and_pawn_versus_king_endgame",
              EXPANDED,
            ],
          ],
          conf: "A",
        },
      ],
      [
        "El peón pasado alejado",
        "Tu peón de a no va a coronar, pero sirve de cebo. El rey negro tiene que ir a buscarlo y deja solos a sus peones. Mientras él come en a7, tú tomas d5 y llegas primero al ala de rey.",
        "a5 Kc6 a6 Kb6 a7 Kxa7 Kxd5",
        {
          fen: "8/6pp/3k4/3p4/P2K4/6P1/7P/8 w - - 0 1",
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, EXPANDED],
          ],
          conf: "A",
        },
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
      "La forma más rápida de subir de nivel: dejar de cometer errores. Cambios, defensa activa, jaque perpetuo y finales que se salvan.",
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
      [
        "El jaque perpetuo: salvar medio punto",
        "Tienes dama contra dama y torre, y te amenazan mate. No busques ganar: busca una serie de jaques que el rey no pueda evitar. Entre e8 y h5 la dama repite la posición y la partida es tablas.",
        "Qe8+ Kh7 Qh5+ Kg8 Qe8+",
        {
          fen: "6k1/6p1/8/8/8/8/1rq5/4Q2K w - - 0 1",
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, EXPANDED],
            [
              "book",
              "Wikipedia: Perpetual check",
              "https://en.wikipedia.org/wiki/Perpetual_check",
              EXPANDED,
            ],
          ],
          conf: "A",
        },
      ],
      [
        "El alfil equivocado",
        "El rival tiene un alfil y un peón de más, y aun así no gana. Su alfil es de casillas negras y el peón corona en a8, que es blanca. Pon el rey en el rincón y no salgas: cada intento acaba en ahogado o repitiendo.",
        "Kb8 Kb6 Ka8 Bd4 Kb8 a7+ Ka8",
        {
          fen: "8/2k5/P7/1K6/8/4B3/8/8 b - - 0 1",
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, EXPANDED],
            [
              "book",
              "Wikipedia: Wrong bishop",
              "https://en.wikipedia.org/wiki/Wrong_bishop",
              EXPANDED,
            ],
          ],
          conf: "A",
        },
      ],
      [
        "Devolver material para respirar",
        "En el Gambito Danés el negro ha comido dos peones y va retrasado. En lugar de aferrarse a ellos, los devuelve con ...d5. Tras los cambios, el jaque en b4 recupera la dama y la partida queda igualada sin ataque blanco.",
        "d5 Bxd5 Nf6 Bxf7+ Kxf7 Qxd8 Bb4+ Qd2 Bxd2+ Nxd2 c5",
        {
          fen: "rnbqkbnr/pppp1ppp/8/8/2B1P3/8/PB3PPP/RN1QK1NR b KQkq - 0 5",
          plans: [
            "Usar los alfiles y la mayoría central en el final.",
            "Mayoría en el ala de dama y rey activo.",
          ],
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, EXPANDED],
            ["book", "Wikipedia: Danish Gambit", "https://en.wikipedia.org/wiki/Danish_Gambit"],
          ],
          conf: "B",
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
      [
        "El ataque de minorías",
        "En la estructura del Cambio del Gambito de Dama, el blanco tiene dos peones contra tres en el ala de dama. Suena mal, pero avanzar b4-b5 obliga al negro a quedarse con un peón débil en c6. Rab1 y b4 preparan el plan; el negro busca juego en el otro flanco.",
        "d4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bg5 Be7 e3 c6 Bd3 Nbd7 Qc2 O-O Nf3 Re8 O-O Nf8 Rab1 a5 a3 Ng6 b4",
        {
          plans: ["b5, bxc6 y presión sobre el peón de c6.", "...Ne4, ...Bd6 y ataque al rey."],
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, EXPANDED],
            [
              "database",
              "Lichess: nombres de aperturas",
              "https://github.com/lichess-org/chess-openings",
              EXPANDED,
            ],
            [
              "book",
              "Wikipedia: Minority attack",
              "https://en.wikipedia.org/wiki/Minority_attack",
              EXPANDED,
            ],
          ],
          conf: "B",
        },
      ],
      [
        "Cadenas cerradas: mira hacia dónde apuntan",
        "Con los peones en d4 y e5 tu espacio está en el ala de rey; el del negro, en la de dama. Cuando el negro cierra con ...c4, el centro ya no se abre y el blanco puede preparar f4-f5 sin miedo. El negro juega por b3 y a4.",
        "e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 a3 c4 g3 Na5 Nbd2 Bd7 Bg2",
        {
          alts: [
            [
              "6...a5: frenar b4",
              "e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 a3 a5 Bd3 Bd7 O-O",
              "El negro impide tu avance y el centro sigue abierto. Desarrolla con Bd3 y enroca: ahora d4 necesita defensa.",
            ],
          ],
          plans: ["Bh3, enroque, Re1 y ruptura con f4-f5.", "...Ba4 o ...Nb3, enroque largo y ...f6."],
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, EXPANDED],
            [
              "database",
              "Lichess: nombres de aperturas",
              "https://github.com/lichess-org/chess-openings",
              EXPANDED,
            ],
            [
              "book",
              "Wikipedia: French Defence",
              "https://en.wikipedia.org/wiki/French_Defence",
              RECHECKED,
            ],
          ],
          conf: "B",
        },
      ],
      [
        "El Maróczy: ganar espacio y apretar",
        "Los peones de c4 y e4 impiden la ruptura ...d5. Con más espacio no tengas prisa por cambiar piezas: cada cambio alivia al rival. Refuerza e4 con f3, frena ...a4 con b3 y prepara Nd5.",
        "e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6 c4 Bg7 Be3 Nf6 Nc3 O-O Be2 d6 O-O Nxd4 Bxd4 Bd7 Qd2 Bc6 f3 a5 b3",
        {
          plans: [
            "Nd5, Rfd1 y avance en el ala de dama con a3 y b4.",
            "...Nd7-c5, ...Qb6 y cambiar el alfil de casillas oscuras.",
          ],
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, EXPANDED],
            [
              "database",
              "Lichess: nombres de aperturas",
              "https://github.com/lichess-org/chess-openings",
              EXPANDED,
            ],
            [
              "book",
              "Wikipedia: Maróczy Bind",
              "https://en.wikipedia.org/wiki/Mar%C3%B3czy_Bind",
              RECHECKED,
            ],
          ],
          conf: "B",
        },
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
      [
        "Un caballo necesita una casilla fuerte",
        "El negro ha jugado ...e5 y ...c5, y ya no puede defender d5 con peones. Esa casilla es la meta del caballo. No la ocupes con prisa: Be3 y Nc2 traen refuerzos, para que al cambiar en d5 puedas volver a tomar con una pieza.",
        "e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 e5 Nb5 d6 c4 Be7 N1c3 a6 Na3 Nf6 Be2 O-O O-O Be6 Be3",
        {
          plans: ["Nc2-e3-d5, y cambiar los defensores de d5.", "...Nd4, ...Rc8 y ruptura con ...b5."],
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, EXPANDED],
            [
              "database",
              "Lichess: nombres de aperturas",
              "https://github.com/lichess-org/chess-openings",
              EXPANDED,
            ],
            [
              "book",
              "Wikipedia: Outpost (chess)",
              "https://en.wikipedia.org/wiki/Outpost_(chess)",
              EXPANDED,
            ],
          ],
          conf: "B",
        },
      ],
      [
        "La torre en la séptima fila",
        "Desde c7 la torre ataca los peones que aún no se han movido y encierra al rey. Aquí obliga al negro a quedarse a la defensiva. g3 da aire a tu rey y Kg2 lo acerca, porque una torre activa necesita ayuda para ganar.",
        "Rc7 a5 g3 g6 Kg2",
        {
          fen: "1r4k1/p4ppp/1p6/8/8/1P6/P4PPP/2R3K1 w - - 0 1",
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, EXPANDED],
          ],
          conf: "B",
        },
      ],
      [
        "La dama: activa, pero sin exponerse",
        "En la Escandinava la dama negra sale en la segunda jugada y el blanco gana un tiempo con Nc3. En a5 está lejos de los ataques. ...c6 le da retirada hacia c7: es la norma cuando mueves la dama pronto.",
        "e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3 c6 Bc4 Bf5 Bd2 e6 Qe2",
        {
          alts: [
            [
              "3...Qe5+: dar jaque por dar",
              "e4 d5 exd5 Qxd5 Nc3 Qe5+ Be2 c6 d4 Qc7 Nf3",
              "El jaque no amenaza nada. Be2 lo tapa y Nf3 volverá a atacarla: el negro ha perdido dos tiempos.",
            ],
          ],
          plans: ["Nd5 o d5 a la descubierta contra la dama de a5.", "...Nbd7, ...Bb4 y enroque."],
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, EXPANDED],
            [
              "database",
              "Lichess: nombres de aperturas",
              "https://github.com/lichess-org/chess-openings",
              EXPANDED,
            ],
            [
              "book",
              "Wikipedia: Scandinavian Defense",
              "https://en.wikipedia.org/wiki/Scandinavian_Defense",
              RECHECKED,
            ],
          ],
          conf: "B",
        },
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
      "La dama contra torres, piezas menores y peones: cuándo gana, cuándo son tablas y cómo se coordinan las piezas para frenarla.",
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
      [
        "Dama contra torre: la posición de Philidor",
        "La dama gana, pero no hay mate inmediato mientras la torre esté junto al rey. El truco es perder un tiempo: con tres jaques vuelves a la misma posición y ahora mueve el negro. Su torre tiene que alejarse y una serie de jaques la caza.",
        "Qe5+ Ka8 Qa1+ Kb8 Qa5 Rb1 Qd8+ Ka7 Qd4+ Kb8 Qh8+ Ka7 Qg7+ Ka8 Qg8+ Ka7 Qh7+",
        {
          fen: "1k6/1r6/2K5/Q7/8/8/8/8 w - - 0 1",
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, EXPANDED],
            [
              "book",
              "Wikipedia: Queen versus rook endgame",
              "https://en.wikipedia.org/wiki/Queen_versus_rook_endgame",
              EXPANDED,
            ],
          ],
          conf: "A",
        },
      ],
      [
        "Dama contra peón en séptima",
        "Contra un peón central en séptima, la dama gana aunque tu rey esté lejos. Acércate con jaques hasta obligar al rey a ponerse delante del peón. En ese momento no puede coronar y tú tienes un turno libre para acercar el rey. Repite.",
        "Qe4+ Kf2 Qd3 Ke1 Qe3+ Kd1 Kg7 Kc2 Qe2 Kc1 Qc4+ Kb2 Qd3 Kc1 Qc3+ Kd1 Kf6",
        {
          fen: "7K/8/8/8/Q7/8/3pk3/8 w - - 0 1",
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, EXPANDED],
            [
              "book",
              "Wikipedia: Queen versus pawn endgame",
              "https://en.wikipedia.org/wiki/Queen_versus_pawn_endgame",
              EXPANDED,
            ],
          ],
          conf: "A",
        },
      ],
      [
        "La excepción: peón de alfil",
        "Con el peón en c2 hay tablas. Cuando la dama da jaque en b3, el rey no se pone delante del peón: va al rincón. Si la dama toma en c2, es ahogado. Pasa lo mismo con el peón de torre.",
        "Ka1 Qc3+ Kb1 Qb3+ Ka1 Qxc2",
        {
          fen: "8/8/8/8/1Q6/8/2p4K/1k6 b - - 0 1",
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, EXPANDED],
            [
              "book",
              "Wikipedia: Queen versus pawn endgame",
              "https://en.wikipedia.org/wiki/Queen_versus_pawn_endgame",
              EXPANDED,
            ],
          ],
          conf: "A",
        },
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
      "Finales de peones: la oposición, el rey delante del peón, la ruptura, el zugzwang y el estudio de Réti.",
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
      [
        "El estudio de Réti: dos metas a la vez",
        "Parece imposible: tu rey no alcanza el peón negro y el tuyo está casi perdido. Avanzando en diagonal te acercas a los dos a la vez. El negro no tiene tiempo para todo: o coronáis ambos, o cazas su peón. Tablas.",
        "Kg7 h4 Kf6 Kb6 Ke5 h3 Kd6 h2 c7 h1=Q c8=Q",
        {
          fen: "7K/8/k1P5/7p/8/8/8/8 w - - 0 1",
          alts: [
            [
              "2...h3: correr",
              "Kg7 h4 Kf6 h3 Ke6 h2 c7 h1=Q c8=Q+",
              "El negro no se ocupa de tu peón. Llegas a tiempo de apoyarlo y coronáis los dos.",
            ],
          ],
          games: [
            ["Estudio de Richard Réti, 1921", "Wikipedia: Réti endgame study"],
          ],
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, EXPANDED],
            [
              "book",
              "Wikipedia: Réti endgame study",
              "https://en.wikipedia.org/wiki/R%C3%A9ti_endgame_study",
              EXPANDED,
            ],
          ],
          conf: "A",
        },
      ],
      [
        "La ruptura de tres contra tres",
        "Los peones están enfrentados y el rey negro está lejos. Entrega el peón del medio y después otro: sea cual sea la captura, uno de los tuyos queda libre y corona. Solo funciona si el rey rival no llega a tiempo de parar ese peón.",
        "b6 cxb6 a6 bxa6 c6 Kf7 c7",
        {
          fen: "8/ppp3k1/8/PPP5/8/8/6K1/8 w - - 0 1",
          alts: [
            [
              "1...axb6: la otra captura",
              "b6 axb6 c6 bxc6 a6",
              "El mismo golpe al revés: ahora c6 abre el camino al peón de a.",
            ],
          ],
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, EXPANDED],
          ],
          conf: "A",
        },
      ],
      [
        "Zugzwang: quién llega primero",
        "Los dos peones están bloqueados y cada rey ataca el del rival. Quien tenga que mover pierde el suyo. Por eso no vayas directo a f5: rodea por f6 y llega cuando le toque mover al negro.",
        "Kf6 Kd4 Kf5 Kd3 Kxe5",
        {
          fen: "8/8/8/4p1K1/2k1P3/8/8/8 w - - 0 1",
          alts: [
            [
              "1.Kf5: demasiado pronto",
              "Kf5 Kd4",
              "El rey negro ocupa d4 y te toca mover. Tienes que soltar e4 y pierdes la partida.",
            ],
          ],
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, EXPANDED],
            ["book", "Wikipedia: Zugzwang", "https://en.wikipedia.org/wiki/Zugzwang", EXPANDED],
          ],
          conf: "A",
        },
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
      "Piezas colgadas, horquillas, clavadas y ataques dobles: contar defensores antes de capturar y atacar dos objetivos a la vez.",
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
      [
        "Atacar la pieza clavada",
        "El caballo de c6 no se puede mover porque el rey está detrás. En lugar de cambiarlo, atácalo con algo barato: un peón. d5 suma un atacante y la pieza cae. Si el negro ataca tu alfil, tomas igual y el peón sigue hasta b7.",
        "d5 a6 dxc6 axb5 cxb7",
        {
          fen: "4k3/ppp2ppp/2n5/1B6/3P4/8/PPP2PPP/6K1 w - - 0 1",
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, EXPANDED],
            [
              "book",
              "Wikipedia: Pin (chess)",
              "https://en.wikipedia.org/wiki/Pin_(chess)",
              EXPANDED,
            ],
          ],
          conf: "A",
        },
      ],
      [
        "Contar atacantes y defensores",
        "El caballo de e5 tiene un defensor y dos atacantes. Cuenta antes de tomar: si atacas más veces de las que se defiende, y empiezas por la pieza de menos valor, ganas material. Aquí las torres dobladas ganan un caballo.",
        "Rxe5 Rxe5 Rxe5",
        {
          fen: "4r1k1/5pp1/7p/4n3/8/7P/4RPP1/4R1K1 w - - 0 1",
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, EXPANDED],
          ],
          conf: "A",
        },
      ],
      [
        "El ataque doble de la dama",
        "Una sola jugada con dos amenazas: Qh5 amenaza mate en h7 y mira al caballo suelto de a5. El rival tiene que parar el mate y la dama se lleva el caballo. Las piezas sin defensa son la señal para buscar golpes así.",
        "Qh5 g6 Qxa5",
        {
          fen: "r4rk1/ppp1qppp/8/n7/8/3B4/PPP2PPP/R2Q1RK1 w - - 0 1",
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, EXPANDED],
          ],
          conf: "A",
        },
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
      "Quitar el defensor, desviarlo, atrapar piezas y dar jaque doble: patrones que separan a un jugador de club de un principiante.",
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
      [
        "Desviar al rey de su dama",
        "La dama negra solo está defendida por su rey. Bxf7+ lo obliga a alejarse y la dama se queda sola frente a la tuya. En cuanto veas las dos damas enfrentadas, busca un jaque que aparte al defensor.",
        "e4 c5 d4 cxd4 c3 dxc3 Nxc3 d6 Bc4 Nf6 e5 dxe5 Bxf7+ Kxf7 Qxd8",
        {
          alts: [
            [
              "6...Nc6: no tomar en e5",
              "e4 c5 d4 cxd4 c3 dxc3 Nxc3 d6 Bc4 Nf6 e5 Nc6 exf6",
              "El negro evita la desviación, pero deja el caballo de f6 colgando. exf6 gana una pieza.",
            ],
          ],
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, EXPANDED],
            [
              "database",
              "Lichess: nombres de aperturas",
              "https://github.com/lichess-org/chess-openings",
              EXPANDED,
            ],
            [
              "book",
              "Wikipedia: Smith–Morra Gambit",
              "https://en.wikipedia.org/wiki/Smith%E2%80%93Morra_Gambit",
            ],
          ],
          conf: "B",
        },
      ],
      [
        "El jaque doble: Réti–Tartakower",
        "Un jaque doble solo se puede contestar moviendo el rey. Qd8+ entrega la dama para atraerlo a d8, y Bg5+ da jaque con el alfil y con la torre a la vez. Vaya donde vaya, es mate en la siguiente.",
        "e4 c6 d4 d5 Nc3 dxe4 Nxe4 Nf6 Qd3 e5 dxe5 Qa5+ Bd2 Qxe5 O-O-O Nxe4 Qd8+ Kxd8 Bg5+ Kc7 Bd8#",
        {
          alts: [
            [
              "10...Ke8: la otra casilla",
              "e4 c6 d4 d5 Nc3 dxe4 Nxe4 Nf6 Qd3 e5 dxe5 Qa5+ Bd2 Qxe5 O-O-O Nxe4 Qd8+ Kxd8 Bg5+ Ke8 Rd8#",
              "El rey vuelve a e8 y entonces es la torre la que da mate en d8.",
            ],
          ],
          games: [
            [
              "Richard Réti–Savielly Tartakower, Viena 1910",
              "Edward Winter, Chess Notes: Réti v Tartakower",
            ],
          ],
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, EXPANDED],
            [
              "database",
              "Lichess: nombres de aperturas",
              "https://github.com/lichess-org/chess-openings",
              EXPANDED,
            ],
            [
              "book",
              "Chess Notes: Réti v Tartakower",
              "https://www.chesshistory.com/winter/extra/retitartakower.html",
            ],
          ],
          conf: "A",
        },
      ],
      [
        "El arca de Noé: atrapar el alfil",
        "En la Española, el alfil de b3 depende de la casilla c2 o a2 para escapar, pero sus propios peones se la quitan. ...c5 ataca la dama con ganancia de tiempo y ...c4 cierra la jaula. Los jaques del blanco solo retrasan el final.",
        "c5 Qd5 Be6 Qc6+ Bd7 Qd5 c4",
        {
          fen: "r1bqkbnr/2p2ppp/p2p4/1p6/3QP3/1B6/PPP2PPP/RNB1K2R b KQkq - 0 8",
          games: [
            ["Endre Steiner–José Raúl Capablanca, Budapest 1929", "Wikipedia: Noah's Ark Trap"],
          ],
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, EXPANDED],
            [
              "book",
              "Wikipedia: Noah's Ark Trap",
              "https://en.wikipedia.org/wiki/Noah%27s_Ark_Trap",
              EXPANDED,
            ],
          ],
          conf: "A",
        },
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
      "Jugadas intermedias, sacrificios por tiempo, celadas y una coronación menor: calcular más allá de la recaptura evidente.",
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
      [
        "La trampa del elefante",
        "El blanco cree que el caballo de f6 está clavado y toma el peón de d5. El negro toma igualmente y entrega la dama, porque ...Bb4+ obliga al blanco a devolverla. Al contar todo, el negro ha ganado una pieza. Una clavada contra la dama no es absoluta.",
        "Nxd5 Bxd8 Bb4+ Qd2 Bxd2+ Kxd2 Kxd8",
        {
          fen: "r1bqkb1r/pppn1ppp/5n2/3N2B1/3P4/8/PP2PPPP/R2QKBNR b KQkq - 0 6",
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, EXPANDED],
            [
              "book",
              "Wikipedia: Elephant Trap",
              "https://en.wikipedia.org/wiki/Elephant_Trap",
              EXPANDED,
            ],
          ],
          conf: "A",
        },
      ],
      [
        "La celada de la caña de pescar",
        "El alfil de g4 parece perdido, pero ...h5 lo convierte en cebo. Si el blanco lo toma, se abre la columna h: ...Qh4 y ...g3 rodean al rey y la torre da apoyo al mate. Sacrificas para abrir la línea que apunta al rey.",
        "h5 hxg4 hxg4 Nxe5 Qh4 f4 g3 Nf3 Qh1#",
        {
          fen: "r2qkbnr/1pp2ppp/p1p5/4p3/4P1b1/5N1P/PPPP1PP1/RNBQ1RK1 b kq - 0 6",
          alts: [
            [
              "7.d3: no picar",
              "h5 d3 Qf6 Nbd2 Ne7 Re1 Ng6 d4 Nf4",
              "El blanco desarrolla y no toma. El alfil sigue en g4 sin peligro y la partida está igualada.",
            ],
          ],
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, EXPANDED],
            [
              "book",
              "Wikipedia: Fishing Pole Trap",
              "https://en.wikipedia.org/wiki/Fishing_Pole_Trap",
              EXPANDED,
            ],
          ],
          conf: "A",
        },
      ],
      [
        "Coronar torre: el estudio de Saavedra",
        "El peón está a punto de coronar y la torre lo persigue con jaques. El rey baja por la columna hasta c2 y el negro prepara su último recurso: ...Rd4, que buscaría el ahogado. La solución es pedir torre: amenaza mate en a8 y Kb3 gana.",
        "c7 Rd6+ Kb5 Rd5+ Kb4 Rd4+ Kb3 Rd3+ Kc2 Rd4 c8=R Ra4 Kb3",
        {
          fen: "8/8/1KP5/3r4/8/8/8/k7 w - - 0 1",
          alts: [
            [
              "6.c8=Q: el ahogado",
              "c7 Rd6+ Kb5 Rd5+ Kb4 Rd4+ Kb3 Rd3+ Kc2 Rd4 c8=Q Rc4+ Qxc4",
              "La torre negra da jaque en c4 y, si la dama la toma, el rey de a1 no tiene jugadas. Son tablas.",
            ],
          ],
          games: [
            [
              "Estudio con la solución de Fernando Saavedra, Glasgow 1895",
              "Wikipedia: Saavedra position",
            ],
          ],
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, EXPANDED],
            [
              "book",
              "Wikipedia: Saavedra position",
              "https://en.wikipedia.org/wiki/Saavedra_position",
              EXPANDED,
            ],
          ],
          conf: "A",
        },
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
      [
        "Contra ...Be7 y ...d5",
        "El negro devuelve el tiempo que ganó con la dama y abre el centro. No enroques largo con la columna d abierta: cambia caballos, lleva el otro por e2 a c3 y ataca la dama de d5. La posición queda igualada.",
        "e4 e5 d4 exd4 Qxd4 Nc6 Qe3 Nf6 Nc3 Be7 Bd2 d5 exd5 Nxd5 Nxd5 Qxd5 Ne2 Bf5 Nc3",
        {
          alts: [
            [
              "4...g6: el fianchetto",
              "e4 e5 d4 exd4 Qxd4 Nc6 Qe3 g6 Bd2 Bg7 Nc3 Nf6 O-O-O O-O Nf3 Re8 Bc4",
              "El alfil va a g7 y tú enrocas largo. Bc4, Nf3 y h4 preparan el ataque contra el enroque.",
            ],
          ],
          plans: [
            "Nc3 ganando tiempo a la dama, y enroque largo cuando la columna d esté controlada.",
            "...O-O-O o ...Rfe8 con piezas activas.",
          ],
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, EXPANDED],
            [
              "database",
              "Lichess: nombres de aperturas",
              "https://github.com/lichess-org/chess-openings",
              EXPANDED,
            ],
            [
              "book",
              "Wikipedia: Center Game",
              "https://en.wikipedia.org/wiki/Center_Game",
              EXPANDED,
            ],
          ],
          conf: "B",
        },
      ],
      [
        "La Berger: ...Bb4 y ...Re8",
        "El negro ataca e4 con todas sus piezas. Bc4 mira a f7, Nf3 deja que se cambien alfiles y Ng5 ataca la torre de e6. Defiende e4 con el peón solo si no te cuesta tiempo.",
        "e4 e5 d4 exd4 Qxd4 Nc6 Qe3 Nf6 Nc3 Bb4 Bd2 O-O O-O-O Re8 Bc4 d6 Nf3 Be6 Bxe6 Rxe6 Ng5",
        {
          alts: [
            [
              "4...Bb4+ 5.c3",
              "e4 e5 d4 exd4 Qxd4 Nc6 Qe3 Bb4+ c3 Be7 Nf3 Nf6 Bd3",
              "El jaque ayuda a tu desarrollo: c3 echa al alfil y Bd3 refuerza e4.",
            ],
          ],
          plans: [
            "f4 y h4, o Nxe6 si te conviene cambiar.",
            "...Ne5, ...Re8 y presión sobre e4 antes de que llegue el ataque.",
          ],
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, EXPANDED],
            [
              "database",
              "Lichess: nombres de aperturas",
              "https://github.com/lichess-org/chess-openings",
              EXPANDED,
            ],
            [
              "book",
              "Wikipedia: Center Game",
              "https://en.wikipedia.org/wiki/Center_Game",
              EXPANDED,
            ],
          ],
          conf: "B",
        },
      ],
      [
        "Si el negro no toma en d4",
        "A veces el rival responde 2...d6. Cambia en e5 y en d8: el rey negro pierde el enroque y tú desarrollas con naturalidad. No hay mate, pero sí un final más cómodo.",
        "e4 e5 d4 d6 dxe5 dxe5 Qxd8+ Kxd8 Nf3 Bd6 Bc4 Ke7 Nc3",
        {
          alts: [
            [
              "2...Nf6 3.dxe5",
              "e4 e5 d4 Nf6 dxe5 Nxe4 Qe2 Nc5 Nc3 d6 exd6+ Be6 f4",
              "El caballo toma en e4 y Qe2 lo ataca. Tras Nc3 y exd6+, la columna e clava el alfil de e6 y f4 amenaza f5.",
            ],
            [
              "2...Nc6 3.dxe5",
              "e4 e5 d4 Nc6 dxe5 Nxe5 Nf3 Nxf3+ Qxf3 Qf6 Qg3",
              "El negro recupera en e5 y cambia caballos. Qg3 evita el cambio de damas y ataca c7.",
            ],
            [
              "2...d5 3.dxe5",
              "e4 e5 d4 d5 dxe5 dxe4 Qxd8+ Kxd8 Nc3",
              "Cambiar damas deja al rey negro en el centro y Nc3 ataca el peón de e4, que cae pronto.",
            ],
          ],
          plans: ["Bg5, enroque largo y torres a la columna d.", "...f6, ...Be6 y acercar el rey a c7."],
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, EXPANDED],
            [
              "database",
              "Lichess: nombres de aperturas",
              "https://github.com/lichess-org/chess-openings",
              EXPANDED,
            ],
            [
              "book",
              "Wikipedia: Center Game",
              "https://en.wikipedia.org/wiki/Center_Game",
              EXPANDED,
            ],
          ],
          conf: "B",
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
      "La variante del cambio contra la Caro-Kann, simple y sólida, con un plan de desarrollo sin riesgos y respuestas a cada defensa negra. Incluye el Panov por si buscas más tensión.",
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
      [
        "El desarrollo completo tras ...Bg4",
        "Contra ...Qd7 termina el desarrollo: Nd2 y Ngf3. El negro cambia en f3 y ofrece los alfiles; acéptalo y juega Rae1. La casilla e5 y el ala de rey son tuyas; el negro jugará en la columna c.",
        "e4 c6 d4 d5 exd5 cxd5 Bd3 Nc6 c3 Nf6 Bf4 Bg4 Qb3 Qd7 Nd2 e6 Ngf3 Bxf3 Nxf3 Bd6 Bxd6 Qxd6 O-O O-O Rae1",
        {
          alts: [
            [
              "7...Na5: molestar a la dama",
              "e4 c6 d4 d5 exd5 cxd5 Bd3 Nc6 c3 Nf6 Bf4 Bg4 Qb3 Na5 Qa4+ Bd7 Qc2 e6 Nf3",
              "Qa4+ y Qc2 devuelven la dama a una casilla buena. El caballo de a5 ha quedado lejos del centro.",
            ],
          ],
          plans: ["Ne5, Re3 y f4 contra el enroque.", "...b5-b4: el ataque de minorías."],
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, EXPANDED],
            [
              "database",
              "Lichess: nombres de aperturas",
              "https://github.com/lichess-org/chess-openings",
              EXPANDED,
            ],
            [
              "book",
              "Wikipedia: Caro–Kann Defence",
              "https://en.wikipedia.org/wiki/Caro%E2%80%93Kann_Defence",
              RECHECKED,
            ],
          ],
          conf: "B",
        },
      ],
      [
        "Contra ...g6 y ...e5",
        "Con ...g6 el negro tapa la diagonal de d3. Bf4 y Nf3 desarrollan, y h3 obliga a decidir al alfil de g4. Si cambia, Qxf3 ataca d5 y te quedas con la pareja de alfiles y una ventaja pequeña.",
        "e4 c6 d4 d5 exd5 cxd5 Bd3 Nc6 c3 g6 Bf4 Bg7 Nf3 Bg4 h3 Bxf3 Qxf3 e6 O-O Nge7 Nd2",
        {
          alts: [
            [
              "5...e5: abrir el centro",
              "e4 c6 d4 d5 exd5 cxd5 Bd3 Nc6 c3 e5 dxe5 Nxe5 Qe2 Qe7 Bb5+ Nc6 Be3 Nf6 Nd2",
              "El negro acepta un peón aislado. Qe2 clava en la columna e, Bb5+ y Be3 completan el desarrollo y luego atacas d5.",
            ],
          ],
          plans: ["Rfe1, Bd6 y h4-h5 contra el fianchetto.", "...O-O, ...f6 y ...e5."],
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, EXPANDED],
            [
              "database",
              "Lichess: nombres de aperturas",
              "https://github.com/lichess-org/chess-openings",
              EXPANDED,
            ],
            [
              "book",
              "Wikipedia: Caro–Kann Defence",
              "https://en.wikipedia.org/wiki/Caro%E2%80%93Kann_Defence",
              RECHECKED,
            ],
          ],
          conf: "B",
        },
      ],
      [
        "Contra ...Qc7: impedir Bf4",
        "La dama en c7 impide poner el alfil en f4. Juega Ne2 y vuelve a prepararlo. f3 echa al alfil de g4, y cuando el negro abre con ...e5 cambias y juegas Na3 hacia b5.",
        "e4 c6 d4 d5 exd5 cxd5 Bd3 Nc6 c3 Qc7 Ne2 Bg4 f3 Bd7 Bf4 e5 dxe5 Nxe5 O-O Bd6 Na3",
        {
          plans: ["Nb5, Kh1 y presión sobre d5.", "...Ne7, enroque y buscar ...Bxf4."],
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, EXPANDED],
            [
              "database",
              "Lichess: nombres de aperturas",
              "https://github.com/lichess-org/chess-openings",
              EXPANDED,
            ],
            [
              "book",
              "Wikipedia: Caro–Kann Defence",
              "https://en.wikipedia.org/wiki/Caro%E2%80%93Kann_Defence",
              RECHECKED,
            ],
          ],
          conf: "B",
        },
      ],
      [
        "El Panov: 4.c4",
        "Si quieres más tensión, 4.c4 ataca d5 en lugar de jugar Bd3. Suele llegar el peón aislado de d4: a cambio de esa debilidad tienes espacio, columnas abiertas y ataque.",
        "e4 c6 d4 d5 exd5 cxd5 c4 Nf6 Nc3 e6 Nf3 Bb4 cxd5 Nxd5 Bd2 Nc6 Bd3 Be7 O-O O-O",
        {
          alts: [
            [
              "5...g6 6.cxd5",
              "e4 c6 d4 d5 exd5 cxd5 c4 Nf6 Nc3 g6 cxd5 Bg7 Qb3 O-O Be2",
              "El negro ofrece el peón. Qb3 lo defiende y Be2 prepara el desarrollo: durante un tiempo tienes uno de más.",
            ],
            [
              "5...Nc6 6.Bg5",
              "e4 c6 d4 d5 exd5 cxd5 c4 Nf6 Nc3 Nc6 Bg5 dxc4 Bxc4 Qxd4 Qxd4 Nxd4 O-O-O",
              "La clavada presiona d5. Si el negro cambia todo en d4, el enroque largo ataca el caballo con ganancia de tiempo.",
            ],
          ],
          plans: ["Re1, a3, Bc2 y Qd3 contra h7; ruptura d5.", "Bloquear d5 y cambiar piezas menores."],
          trans: ["Coincide con posiciones del Gambito de Dama y de la Nimzoindia con peón aislado"],
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, EXPANDED],
            [
              "database",
              "Lichess: nombres de aperturas",
              "https://github.com/lichess-org/chess-openings",
              EXPANDED,
            ],
            [
              "book",
              "Wikipedia: Caro–Kann Defence",
              "https://en.wikipedia.org/wiki/Caro%E2%80%93Kann_Defence",
              RECHECKED,
            ],
          ],
          conf: "B",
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
      [
        "Contra 3.d4, 3.Nc3 y 3.d3",
        "3.d4 es menos exigente que 3.Nxe5. Toma en e4 y ataca el caballo con ...d6: vuelve a c4 y tú enrocas. La columna f ya es tuya y la desventaja es mínima.",
        "e4 e5 Nf3 f5 d4 fxe4 Nxe5 Nf6 Be2 d6 Nc4 Be7 O-O O-O",
        {
          alts: [
            [
              "3.Nc3 Nf6 4.exf5 e4",
              "e4 e5 Nf3 f5 Nc3 Nf6 exf5 e4 Nh4 d5",
              "El blanco toma y tú ganas espacio. ...d5 sostiene la cuña y recuperas f5 más tarde; el blanco está mejor, pero hay juego.",
            ],
            [
              "3.d3: defender e4",
              "e4 e5 Nf3 f5 d3 Nc6 Nc3 Nf6",
              "El blanco renuncia a castigar la apertura. ...Nc6 y ...Nf6 dan una posición igualada.",
            ],
          ],
          plans: ["d5 y Ne3 para controlar f5 y d5.", "...Nc6, ...Kh8 y ...d5."],
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, EXPANDED],
            [
              "database",
              "Lichess: nombres de aperturas",
              "https://github.com/lichess-org/chess-openings",
              EXPANDED,
            ],
            ["book", "Wikipedia: Latvian Gambit", "https://en.wikipedia.org/wiki/Latvian_Gambit"],
          ],
          conf: "B",
        },
      ],
      [
        "La Leonhardt: 4.Nc4 y 5.Nc3",
        "Es la prueba más seria: el blanco retrasa d4 y ataca e4 antes de que lo defiendas. ...Qf7 evita Nd5 con ganancia de tiempo. ...c6 y ...d5 devuelven el peón por el centro, aunque el blanco conserva ventaja.",
        "e4 e5 Nf3 f5 Nxe5 Qf6 Nc4 fxe4 Nc3 Qf7 Ne3 c6 d3 exd3 Bxd3 d5",
        {
          alts: [
            [
              "6.d3 d5",
              "e4 e5 Nf3 f5 Nxe5 Qf6 Nc4 fxe4 Nc3 Qf7 d3 d5 Ne5 Qf5 d4 Nf6",
              "Si el blanco no juega Ne3, avanza ...d5 enseguida. La dama va a f5 y sostiene e4.",
            ],
            [
              "4.d4 d6 con 7.f3",
              "e4 e5 Nf3 f5 Nxe5 Qf6 d4 d6 Nc4 fxe4 Nc3 Qg6 f3 Nc6 d5 Ne5",
              "El blanco abre líneas. No le ayudes tomando en f3: ...Nc6 ataca d4 y lleva el caballo a e5.",
            ],
          ],
          plans: [
            "O-O, Qe2 y presión por la columna e.",
            "...Nf6, ...Bd6 y enroque; no perder tiempo con la dama.",
          ],
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, EXPANDED],
            [
              "database",
              "Lichess: nombres de aperturas",
              "https://github.com/lichess-org/chess-openings",
              EXPANDED,
            ],
            ["book", "Wikipedia: Latvian Gambit", "https://en.wikipedia.org/wiki/Latvian_Gambit"],
          ],
          conf: "B",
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
      [
        "8.Nd5 Nge7: discutir el centro",
        "El caballo de d5 domina el tablero, así que lo atacas de inmediato. Si el blanco lo refuerza con c4, ...Nd4 ocupa la otra casilla central y cambias en d5: queda una lucha igualada en estructura cerrada.",
        "e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 e5 Nb5 d6 N1c3 a6 Na3 b5 Nd5 Nge7 c4 Nd4 Be3 Nxd5 cxd5 Be7",
        {
          alts: [
            [
              "9.Nxe7 Bxe7",
              "e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 e5 Nb5 d6 N1c3 a6 Na3 b5 Nd5 Nge7 Nxe7 Bxe7 Bd3 O-O",
              "El blanco cambia y te da desarrollo. Tienes la ruptura ...f5 y el caballo de a3 está fuera de juego.",
            ],
          ],
          plans: ["Bd3, enroque y Nc2 para cambiar el caballo de d4.", "...O-O, ...f5 y ...bxc4."],
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, EXPANDED],
            [
              "database",
              "Lichess: nombres de aperturas",
              "https://github.com/lichess-org/chess-openings",
              EXPANDED,
            ],
            [
              "book",
              "Wikipedia: Sicilian Defence",
              "https://en.wikipedia.org/wiki/Sicilian_Defence",
            ],
          ],
          conf: "B",
        },
      ],
      [
        "Contra 5.Nf3, 5.Nf5 y 5.Nb3",
        "Si el caballo no va a b5, igualas enseguida. Contra Nf3, ...Nf6 y ...Bb4 atacan e4. Al cambiar en c3 doblas los peones, y ...d6 deja una estructura sólida.",
        "e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 e5 Nf3 Nf6 Nc3 Bb4 Bc4 O-O O-O Bxc3 bxc3 d6",
        {
          alts: [
            [
              "5.Nf5 d5",
              "e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 e5 Nf5 d5 Qxd5 Qxd5 exd5 Bxf5 dxc6 bxc6",
              "El golpe central. Se cambian las damas y el caballo de f5, el material queda igual y tus piezas salen rápido por la columna b y las diagonales.",
            ],
            [
              "5.Nb3 Bb4",
              "e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 e5 Nb3 Nf6 Nc3 Bb4",
              "El caballo está pasivo. La clavada y ...d5 te dan un juego fácil.",
            ],
          ],
          plans: ["Ba3, Re1 y presión sobre d6.", "...Be6, ...Na5 y casilla c4."],
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, EXPANDED],
            [
              "database",
              "Lichess: nombres de aperturas",
              "https://github.com/lichess-org/chess-openings",
              EXPANDED,
            ],
            [
              "book",
              "Wikipedia: Sicilian Defence",
              "https://en.wikipedia.org/wiki/Sicilian_Defence",
            ],
          ],
          conf: "B",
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
