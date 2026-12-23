import { course, EXPANDED, RECHECKED } from "./course";

export const WHITE_COURSES = [
  course({
    id: "vienna",
    name: "Vienesa: ataque desde la jugada dos",
    category: "white",
    side: "white",
    levels: ["beginner", "intermediate"],
    elo: "600–2000",
    tags: ["1.e4", "e5", "ataque", "sistema"],
    summary:
      "Repertorio principal contra 1...e5: desarrollo rápido con Nc3 y Bc4, presión sobre f7 y un plan de ataque que no exige memorizar veinte jugadas.",
    chapters: [
      [
        "El orden Vienna y el ataque a f7",
        "Bc4 sale antes que Nf3 para atacar f7 desde el primer momento. Cuando el negro acepta el peón de e4, la dama va a h5 y amenaza f7 y e5 a la vez; el caballo acaba en d6. Con ...Be7 el negro devuelve el peón, enroca y se queda con la pareja de alfiles: motor y teoría coinciden en que la posición es igualada.",
        "e4 e5 Nc3 Nf6 Bc4 Nxe4 Qh5 Nd6 Bb3 Be7 Qxe5 O-O Nf3 Nc6 Qf4 Na5 O-O Nxb3 axb3",
        {
          alts: [
            [
              "3...Nc6: híbrido Berlin-Vienna",
              "e4 e5 Nc3 Nf6 Bc4 Nc6 d3 Bc5 Nf3 d6 O-O",
              "Si las negras desarrollan en lugar de capturar, el plan no cambia: d3, Nf3 y enroque, con Bg5 para cambiar el alfil de casillas oscuras.",
            ],
            [
              "3...Bc5: ataque Spielmann",
              "e4 e5 Nc3 Nf6 Bc4 Bc5 d3 d6 Nf3 Nc6 O-O",
              "El alfil en c5 mira f2; las blancas completan el desarrollo y buscan d4 o el cambio en c5. Posición cómoda para ambos.",
            ],
          ],
          keys: [7, 11],
          plans: [
            "Enrocar corto, llevar las torres a e1 y d1 y jugar d4 cuando el desarrollo esté completo. La presión sobre f7 y la columna e son el plan.",
            "Devolver el peón con ...Be7, enrocar y cambiar piezas; ...Na5 cambia el alfil de b3 y deja al negro con la pareja de alfiles.",
          ],
          trans: [
            "3.Nf3 Nc6 transpone a los Cuatro Caballos",
            "2.Bc4 (Apertura del Alfil) llega a la misma posición si el negro juega ...Nf6 y el blanco Nc3",
          ],
          traps: [
            [
              "e4 e5 Nc3 Nf6 Bc4 Nxe4 Qh5 Nd6 Bb3 Nc6 Nb5 g6 Qf3 f5 Qd5 Qe7 Nxc7+ Kd8 Nxa8",
              "La trampa clásica: el blanco gana la torre de a8, pero el negro obtiene contrajuego con ...b6 y ...Bb7. Se estudia en el capítulo 4.",
            ],
          ],
          sources: [
            ["engine", "Stockfish 19, profundidad 18"],
            ["database", "Chess Cloud Database (chessdb.cn)", "https://www.chessdb.cn/"],
            [
              "book",
              "Wikipedia: Vienna Game, Stanley Variation",
              "https://en.wikipedia.org/wiki/Vienna_Game",
            ],
          ],
          conf: "C",
        },
      ],
      [
        "El Gambito Vienna: 3.f4",
        "3.f4 ofrece el peón f para abrir la columna y ganar el centro. La respuesta principal es 3...d5; tras 4.fxe5 Nxe4 5.Nf3 Be7 se llega a la variante Breyer, donde el blanco juega d4, Bd3 y enroque corto con la columna f abierta. Aceptar el gambito con 3...exf4 es una concesión: 4.e5 obliga a ...Ng8 y el blanco recupera el peón con ventaja.",
        "e4 e5 Nc3 Nf6 f4 d5 fxe5 Nxe4 Nf3 Be7 d4 O-O Bd3 f5 exf6 Bxf6 O-O Nc6",
        {
          alts: [
            [
              "3...exf4 (aceptar el gambito)",
              "e4 e5 Nc3 Nf6 f4 exf4 e5 Ng8 Nf3 d6 d4 dxe5 Qe2 Be7 Qxe5",
              "Si el negro toma en f4, hay que responder 4.e5: el caballo vuelve a g8. El blanco sigue con Nf3 y d4, recupera un peón en e5 y conserva la ventaja de desarrollo. Con 4.Nf3 la ventaja se pierde, porque el negro iguala con ...d5.",
            ],
          ],
          plans: [
            "Jugar d4 y Bd3 contra el caballo de e4, enrocar corto y usar la columna f, que quedó abierta con fxe5.",
            "Contestar 3...d5, sostener el caballo de e4 con ...f5 y buscar ...Bg4 y la presión sobre d4. Aceptar el peón solo si se está dispuesto a sufrir 4.e5.",
          ],
          trans: ["2...Nc6 3.f4 exf4 lleva a otra rama del Gambito Vienna, con el caballo negro ya en c6"],
          sources: [
            ["engine", "Stockfish 19, profundidad 18"],
            ["database", "Chess Cloud Database (chessdb.cn)", "https://www.chessdb.cn/"],
            [
              "book",
              "Wikipedia: Vienna Game, Falkbeer Variation",
              "https://en.wikipedia.org/wiki/Vienna_Game",
            ],
          ],
          conf: "C",
        },
      ],
      [
        "Vienna tranquila con 4.d3 y 5.Nf3",
        "Versión sin riesgos: d3 sostiene e4, Nf3 controla el centro y el alfil de casillas oscuras sale a g5. Ideal para quien empieza. El negro iguala si desarrolla con ...d6 y enroque y pregunta al alfil con ...h6.",
        "e4 e5 Nc3 Nc6 Bc4 Bc5 d3 Nf6 Nf3 d6 O-O O-O Bg5 h6 Bh4",
        {
          alts: [
            [
              "7.Bg5 h6 8.Bxf6 en lugar de 8.Bh4",
              "e4 e5 Nc3 Nc6 Bc4 Bc5 d3 Nf6 Nf3 d6 O-O O-O Bg5 h6 Bxf6 Qxf6 Nd5",
              "Cambiar en f6 saca la dama negra; Nd5 la ataca y ocupa la casilla fuerte. El negro resuelve con ...Qd8 y la posición está igualada.",
            ],
          ],
          keys: [7],
          plans: [
            "Enrocar, mantener la clavada de g5, llevar el caballo a d5 y preparar c3 y d4 si el centro sigue cerrado.",
            "Romper la clavada con ...h6 y ...g5 solo si el rey queda seguro; si no, ...Na5 para cambiar el alfil de c4.",
          ],
          trans: [
            "Transpone a la Apertura del Alfil (2.Bc4) y al híbrido Berlin-Vienna",
            "2...Nc6 3.g3 lleva a la variante Paulsen",
          ],
          sources: [
            ["engine", "Stockfish 19, profundidad 18"],
            ["database", "Chess Cloud Database (chessdb.cn)", "https://www.chessdb.cn/"],
            [
              "book",
              "Wikipedia: Vienna Game, Berlin-Vienna Hybrid",
              "https://en.wikipedia.org/wiki/Vienna_Game",
            ],
          ],
          conf: "C",
        },
      ],
      [
        "La trampa Dark Vienna: 4.Qh5 y 6.Nb5",
        "Tras 3...Nxe4 4.Qh5 amenaza mate en f7 y fuerza ...Nd6. El golpe 6.Nb5 ataca el caballo de d6, el único defensor de f7. Si el negro se defiende con ...g6 y ...f5, 8.Qd5 vuelve a amenazar mate y, tras ...Qe7, 9.Nxc7+ gana la torre de a8. No es una victoria: el negro recupera el caballo de a8 y ataca a cambio de la calidad.",
        "e4 e5 Nc3 Nf6 Bc4 Nxe4 Qh5 Nd6 Bb3 Nc6 Nb5 g6 Qf3 f5 Qd5 Qe7 Nxc7+ Kd8 Nxa8 b6",
        {
          alts: [
            [
              "8...Qf6 en lugar de 8...Qe7",
              "e4 e5 Nc3 Nf6 Bc4 Nxe4 Qh5 Nd6 Bb3 Nc6 Nb5 g6 Qf3 f5 Qd5 Qf6 Nxc7+ Kd8 Nxa8 b6",
              "Con la dama en f6, contra 11.d3 Bb7 12.h4 el negro dispone de 12...Ne7!. Por eso el blanco juega 11.d4, y la teoría habla de una posición casi igualada.",
            ],
          ],
          keys: [7, 11, 15],
          plans: [
            "Llevar el rey a un sitio seguro, conservar la calidad de más y atacar al rey negro, que ya no puede enrocar.",
            "...b6 y ...Bb7 para recuperar el caballo de a8, ...f4 y ...Nd4 para abrir líneas; no cambiar damas sin motivo.",
          ],
          traps: [
            [
              "e4 e5 Nc3 Nf6 Bc4 Nxe4 Qh5 Nd6 Bb3 Nc6 Nb5 g6 Qf3 f5 Qd5 Qe7 Nxc7+ Kd8 Nxa8 b6 d3 Bb7 h4 f4 Qf3 Nd4",
              "El negro no debe defender pasivamente: ...f4 y ...Nd4 son su contrajuego real, la idea de la partida Øst-Hansen–Nunn.",
            ],
          ],
          games: [
            [
              "Øst-Hansen–Nunn, Teesside 1974 (0-1)",
              "Wikipedia: Frankenstein–Dracula Variation (partida completa)",
            ],
            [
              "Dubov–Meier, Copa del Mundo 2025, desempate a rápidas de la tercera ronda",
              "Wikipedia: Frankenstein–Dracula Variation (referencia)",
            ],
          ],
          sources: [
            ["engine", "Stockfish 19, profundidad 18"],
            ["database", "Chess Cloud Database (chessdb.cn)", "https://www.chessdb.cn/"],
            [
              "book",
              "Wikipedia: Frankenstein–Dracula Variation",
              "https://en.wikipedia.org/wiki/Frankenstein%E2%80%93Dracula_Variation",
            ],
          ],
          conf: "C",
        },
      ],
      [
        "El fianchetto: 3.g3",
        "Si no quieres gambitos, 3.g3 coloca el alfil en g2, donde presiona d5 y e4. Cuando el negro abre con ...d5, los cambios dejan al blanco con el peón de b en c3: refuerza d4 y abre la columna b para la torre.",
        "e4 e5 Nc3 Nf6 g3 d5 exd5 Nxd5 Bg2 Nxc3 bxc3 Bd6 Nf3 O-O O-O Nc6 d3",
        {
          alts: [
            [
              "3...Bc5: sin abrir el centro",
              "e4 e5 Nc3 Nf6 g3 Bc5 Bg2 Nc6 Nge2 d6 d3 a6 O-O",
              "El negro desarrolla y no juega ...d5. Lleva el caballo a e2 para que f4 siga disponible, y enroca.",
            ],
            [
              "5...Be6: sostener el caballo",
              "e4 e5 Nc3 Nf6 g3 d5 exd5 Nxd5 Bg2 Be6 Nf3 Nc6 O-O Be7 Re1",
              "El negro no cambia en c3. Con Nf3, enroque y Re1 atacas el peón de e5, que ahora es su punto débil.",
            ],
          ],
          plans: [
            "Enroque, Rb1 y d3, con presión por la gran diagonal; más tarde d4.",
            "...Bg4 o ...Be6, dama en d7 y juego en el centro.",
          ],
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, EXPANDED],
            [
              "database",
              "Lichess: nombres de aperturas",
              "https://github.com/lichess-org/chess-openings",
              EXPANDED,
            ],
            ["book", "Wikipedia: Vienna Game", "https://en.wikipedia.org/wiki/Vienna_Game"],
          ],
          conf: "B",
        },
      ],
      [
        "Contra 2...Bc5: 3.Nf3 y d4",
        "El alfil en c5 invita a jugar en el centro. Con Nf3 y d4 abres la posición, y Nb3 gana un tiempo al alfil. Bg5 clava después el caballo de f6: la partida está igualada, pero tu desarrollo es sencillo.",
        "e4 e5 Nc3 Bc5 Nf3 d6 d4 exd4 Nxd4 Nf6 Nb3 Bb6 Bg5 h6 Bh4 Be6 Be2",
        {
          alts: [
            [
              "4.Na4: cambiar el alfil",
              "e4 e5 Nc3 Bc5 Nf3 d6 Na4 Bb6 Nxb6 axb6 d4 exd4 Nxd4",
              "Otra forma de tratar la posición: el caballo elimina el alfil de c5 y luego abres con d4. Te quedas con la pareja de alfiles.",
            ],
            [
              "2...Bb4 3.Nd5",
              "e4 e5 Nc3 Bb4 Nd5 Ba5 Qg4 g6 b4 d6 Qf3",
              "El caballo salta al centro y gana un tiempo al alfil. Después Qg4 ataca g7, y b4 vuelve a molestar al alfil de a5.",
            ],
          ],
          plans: [
            "Be2, enroque y f4; el caballo de b3 controla d4 y c5.",
            "...g5 o ...Nbd7-e5 para librarse de la clavada; enroque corto.",
          ],
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, EXPANDED],
            [
              "database",
              "Lichess: nombres de aperturas",
              "https://github.com/lichess-org/chess-openings",
              EXPANDED,
            ],
            ["book", "Wikipedia: Vienna Game", "https://en.wikipedia.org/wiki/Vienna_Game"],
          ],
          conf: "B",
        },
      ],
    ],
  }),
  course({
    id: "dark-vienna",
    name: "La trampa vienesa 4.Qh5",
    category: "white",
    side: "white",
    levels: ["intermediate"],
    elo: "1000–2000",
    tags: ["bonus", "1.e4", "Vienna"],
    summary:
      "Mini curso complementario al Vienna: la variante Frankenstein–Dracula, el nombre que le puso Tim Harding en 1976. Por qué la trampa funciona cuando el negro se defiende mal y qué pasa contra la defensa sólida 5...Be7.",
    chapters: [
      [
        "La trampa: 4.Qh5, 6.Nb5 y 8.Qd5",
        "El rey negro en el centro es el objetivo. Qh5 obliga a ...Nd6 y Nb5 ataca a ese caballo, que defiende f7. 8.Qd5 vuelve a amenazar mate y, después de ...Qe7, Nxc7+ gana la torre. El blanco se queda con la calidad; el negro recibe el centro, los alfiles y un ataque. Con ...b6 y ...Bb7 hay partida.",
        "e4 e5 Nc3 Nf6 Bc4 Nxe4 Qh5 Nd6 Bb3 Nc6 Nb5 g6 Qf3 f5 Qd5 Qe7 Nxc7+ Kd8 Nxa8 b6 d3 Bb7 h4",
        {
          alts: [
            [
              "8...Qf6 en lugar de 8...Qe7",
              "e4 e5 Nc3 Nf6 Bc4 Nxe4 Qh5 Nd6 Bb3 Nc6 Nb5 g6 Qf3 f5 Qd5 Qf6 Nxc7+ Kd8 Nxa8 b6",
              "Con la dama en f6, contra 11.d3 Bb7 12.h4 el negro dispone de 12...Ne7!. Lo mejor para el blanco es 11.d4, con una posición casi igualada según la teoría.",
            ],
          ],
          keys: [7, 11, 15, 21],
          plans: [
            "Enrocar largo, conservar la calidad y atacar el rey negro atrapado en el centro; no cambiar damas.",
            "...b6 y ...Bb7 para recuperar el caballo de a8, ...f4 para abrir la diagonal del alfil de c8 y ...Nd4 con ataque.",
          ],
          games: [
            [
              "Øst-Hansen–Nunn, Teesside 1974 (0-1)",
              "Wikipedia: Frankenstein–Dracula Variation (partida completa)",
            ],
            [
              "Dubov–Meier, Copa del Mundo 2025, desempate a rápidas de la tercera ronda",
              "Wikipedia: Frankenstein–Dracula Variation (referencia)",
            ],
          ],
          sources: [
            ["engine", "Stockfish 19, profundidad 18"],
            ["database", "Chess Cloud Database (chessdb.cn)", "https://www.chessdb.cn/"],
            [
              "book",
              "Wikipedia: Frankenstein–Dracula Variation",
              "https://en.wikipedia.org/wiki/Frankenstein%E2%80%93Dracula_Variation",
            ],
            [
              "game",
              "Øst-Hansen–Nunn, Teesside 1974",
              "https://en.wikipedia.org/wiki/Frankenstein%E2%80%93Dracula_Variation",
            ],
          ],
          conf: "C",
        },
      ],
      [
        "La defensa correcta: 5...Be7 y el error 6...Nd4",
        "Contra 4.Qh5 lo sólido es devolver el peón con 5...Be7 y enrocar: el blanco recupera e5, pero la dama se queda sin objetivos. La jugada que parece activa, 5...Nc6 6.Nb5 Nd4, abandona d6 y pierde por mate forzado. Si el negro nunca captura en e4, la partida vuelve al Vienna tranquilo.",
        "e4 e5 Nc3 Nf6 Bc4 Nxe4 Qh5 Nd6 Bb3 Be7 Nf3 Nc6 Nxe5 O-O O-O Nxe5 Qxe5 Bf6 Qf4 Ne8",
        {
          alts: [
            [
              "6.Nf3 g6 (intento de conservar el peón)",
              "e4 e5 Nc3 Nf6 Bc4 Nxe4 Qh5 Nd6 Bb3 Be7 Nf3 g6 Qxe5",
              "Conservar el peón con ...g6 debilita las casillas negras: la dama entra en e5, ataca la torre de h8 y el blanco queda claramente mejor.",
            ],
            [
              "Si el negro no captura en e4: Vienna tranquilo",
              "e4 e5 Nc3 Nf6 Bc4 Bc5 d3 Nc6 Nf3 d6 O-O",
              "Sin ...Nxe4 no hay trampa: las blancas vuelven al esquema sólido con d3, Nf3 y enroque, y el plan es jugar por el centro.",
            ],
          ],
          keys: [5, 9],
          plans: [
            "Mantener la dama activa, completar el desarrollo con d4 y usar la ligera ventaja de espacio.",
            "Enrocar, expulsar la dama con ...Bf6 y completar el desarrollo con ...d5 o ...d6.",
          ],
          traps: [
            [
              "e4 e5 Nc3 Nf6 Bc4 Nxe4 Qh5 Nd6 Bb3 Nc6 Nb5 Nd4 Nxd6+ Ke7 Nf5+ Kf6 Qxf7+ Kg5 h4+ Kf4 Nh3+ Kg4 Ne3+ Kxh4 g3#",
              "6...Nd4?? parece activo pero abandona d6: 7.Nxd6+ arrastra al rey al centro y el mate llega en siete jugadas, comprobado con el motor.",
            ],
          ],
          sources: [
            ["engine", "Stockfish 19, profundidad 18; mate a profundidad 14"],
            ["database", "Chess Cloud Database (chessdb.cn)", "https://www.chessdb.cn/"],
            [
              "book",
              "Wikipedia: Frankenstein–Dracula Variation, 5...Be7",
              "https://en.wikipedia.org/wiki/Frankenstein%E2%80%93Dracula_Variation",
            ],
          ],
          conf: "C",
        },
      ],
      [
        "Sin riesgo: 5.Qxe5+ y final",
        "Si prefieres no sacrificar la torre, recupera el peón con jaque en lugar de amenazar mate. Las damas se cambian y queda un final igualado, con las columnas despejadas y d4 para ganar espacio.",
        "e4 e5 Nc3 Nf6 Bc4 Nxe4 Qh5 Nd6 Qxe5+ Qe7 Qxe7+ Bxe7 Bb3 Nf5 Nf3 c6 O-O d5 d4 O-O",
        {
          plans: [
            "d4, Bf4 y Rfe1: ocupar la columna e antes que el negro.",
            "...Bf6, ...Re8 y buscar el cambio de torres.",
          ],
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, EXPANDED],
            [
              "database",
              "Lichess: nombres de aperturas",
              "https://github.com/lichess-org/chess-openings",
              EXPANDED,
            ],
            ["book", "Wikipedia: Vienna Game", "https://en.wikipedia.org/wiki/Vienna_Game"],
          ],
          conf: "B",
        },
      ],
      [
        "Si el caballo va a g5: 4...Ng5",
        "Contra 4.Qh5 el caballo debe ir a d6. En g5 para el mate, pero pierde tiempo: d4 lo echa a e6, dxe5 gana espacio y la dama vuelve a e2 con más desarrollo y un centro fuerte.",
        "e4 e5 Nc3 Nf6 Bc4 Nxe4 Qh5 Ng5 d4 Ne6 dxe5 g6 Qe2 Nc6 Nf3 Bg7 Be3",
        {
          alts: [
            [
              "4.Nxe4: recuperar la pieza",
              "e4 e5 Nc3 Nf6 Bc4 Nxe4 Nxe4 d5 Bd3 dxe4 Bxe4 Bd6 d4 exd4 Qxd4 Qe7 Ne2",
              "Es más tranquilo que 4.Qh5. El negro contesta ...d5, un tenedor de peón que devuelve la pieza y le deja buen juego.",
            ],
            [
              "4.Bxf7+: un error frecuente",
              "e4 e5 Nc3 Nf6 Bc4 Nxe4 Bxf7+ Kxf7 Nxe4 d5",
              "Sacar el rey a f7 parece un ataque, pero el negro cambia en e4, juega ...d5 y se queda con el centro y la pareja de alfiles.",
            ],
          ],
          plans: [
            "Bf4 o Bh6, enroque largo y ataque sobre las casillas oscuras debilitadas por ...g6.",
            "...d6 para abrir el centro, ...Nxe5 y desarrollo rápido.",
          ],
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, EXPANDED],
            [
              "database",
              "Lichess: nombres de aperturas",
              "https://github.com/lichess-org/chess-openings",
              EXPANDED,
            ],
            ["book", "Wikipedia: Vienna Game", "https://en.wikipedia.org/wiki/Vienna_Game"],
          ],
          conf: "B",
        },
      ],
    ],
  }),
  course({    id: "london",
    name: "Sistema Londres a fondo",
    category: "white",
    side: "white",
    levels: ["beginner", "intermediate"],
    elo: "400–2000",
    tags: ["1.d4", "sistema", "Bf4"],
    summary:
      "Un sistema sólido contra casi cualquier defensa: Bf4 antes de e3, c3, Nbd2, Bd3 y Ne5. Incluye qué cambiar contra ...Bf5, ...cxd4, el fianchetto y ...b6. La ventaja es práctica, no numérica: bien jugado, el negro iguala, pero tú conoces los planes.",
    chapters: [
      [
        "La estructura London: Bf4 antes de e3",
        "El alfil sale antes de e3 para no quedar encerrado detrás de sus peones. Cuando el negro lo ataca con ...Bd6, Bg3 lo mantiene: si el negro cambia en g3, hxg3 abre la columna h y da al blanco su plan de ataque.",
        "d4 d5 Bf4 Nf6 e3 e6 Nf3 Bd6 Bg3 O-O Bd3 c5 c3",
        {
          alts: [
            [
              "5.Bxd6: el cambio cómodo para el negro",
              "d4 d5 Bf4 Nf6 e3 e6 Nf3 Bd6 Bxd6 Qxd6 c4",
              "El negro recupera con la dama, que ya apoya ...e5. No es malo para el blanco, pero entrega su mejor pieza sin ganar nada a cambio.",
            ],
            [
              "5.Bd3!?: la recomendación moderna",
              "d4 d5 Bf4 Nf6 e3 e6 Nf3 Bd6 Bd3",
              "Línea recomendada en ChessBase Magazine #232 (845 partidas, 56,9 % para el blanco): si el negro toma en f4, exf4 refuerza el control de e5.",
            ],
          ],
          keys: [2, 8, 10],
          plans: [
            "Nbd2, c3, Bd3 y Ne5: la presión va a e5 y al flanco de rey; si el negro cambia en g3, hxg3 y la torre sube por la columna h.",
            "Presionar d4 con ...c5 y ...Qb6, cambiar el alfil bueno con ...Bd6, y desarrollar con ...b6, ...Bb7 y ...Ne4 si el blanco descuida e5.",
          ],
          trans: [
            "1.d4 d5 2.Nf3 Nf6 3.Bf4 es el orden clásico y llega a la misma estructura",
            "1.d4 Nf6 2.Nc3 d5 3.Bf4 es el sistema Rapport-Jobava, un primo más agresivo con Nc3",
            "1.d4 Nf6 2.Bf4 g6 lleva al esquema del capítulo 3",
          ],
          sources: [
            ["engine", "Stockfish 19, profundidad 18"],
            ["database", "Chess Cloud Database (chessdb.cn)", "https://www.chessdb.cn/"],
            ["book", "Wikipedia: London System", "https://en.wikipedia.org/wiki/London_System"],
            [
              "book",
              "ChessBase Magazine #232, Christian Braun",
              "https://en.chessbase.com/post/neu-chessbase-magazin-6",
            ],
          ],
          conf: "C",
        },
      ],
      [
        "Contra ...c5 y ...Qb6: Qb3 y Qc2",
        "...Qb6 presiona b2 y obliga a decidir. Qb3 ofrece el cambio de damas; si el negro empuja ...c4, Qc2 conserva las damas y el peón de c4 queda como objetivo de b3 o e4. Lo que no conviene es cambiar en b6: ...axb6 abre la columna a para el negro.",
        "d4 d5 Bf4 c5 e3 Nc6 c3 Qb6 Qb3 c4 Qc2",
        {
          alts: [
            [
              "5.Qc1, la jugada de espera",
              "d4 d5 Bf4 c5 e3 Nc6 c3 Qb6 Qc1",
              "El blanco defiende b2 sin ofrecer el cambio y mantiene la estructura intacta.",
            ],
            [
              "6.Qxb6? axb6: el cambio que ayuda al negro",
              "d4 d5 Bf4 c5 e3 Nc6 c3 Qb6 Qb3 c4 Qxb6 axb6 Na3",
              "El negro queda con la columna a abierta, y ...e5 golpea el alfil de f4. Se estudia como error, no se entrena.",
            ],
          ],
          keys: [8, 10],
          plans: [
            "Mantener d4, jugar Nd2 y Nf3 y atacar la cadena negra con b3 o e4.",
            "El negro cerró el centro con ...c4: su plan es ...Bf5 con tiempo sobre la dama, ...e6 y la expansión con ...b5.",
          ],
          trans: [
            "2...c5 sin ...d5 lleva a estructuras tipo Benoni si el blanco avanza d5",
            "Si el negro cambia en d4 y el blanco recaptura con el peón e, la estructura es la de la Caro-Kann del Cambio",
          ],
          sources: [
            ["engine", "Stockfish 19, profundidad 18"],
            ["database", "Chess Cloud Database (chessdb.cn)", "https://www.chessdb.cn/"],
            ["book", "Wikipedia: London System", "https://en.wikipedia.org/wiki/London_System"],
          ],
          conf: "C",
        },
      ],
      [
        "Contra el fianchetto (...g6 y ...Bg7)",
        "Cuando el negro fianchetta, el London cambia de ritmo: Be2, enroque y h3, que da al alfil la retirada a h2 si el negro juega ...Nh5 o ...e5. El blanco tiene algo más de espacio y puede elegir entre c4 y e4.",
        "d4 Nf6 Bf4 g6 e3 Bg7 Nf3 d6 Be2 O-O O-O Nbd7 h3 Qe8",
        {
          alts: [
            [
              "Bh2 antes de que el negro juegue ...e5",
              "d4 Nf6 Bf4 g6 e3 Bg7 Nf3 d6 Be2 O-O O-O Nbd7 h3 Qe8 Bh2",
              "El alfil se aparta antes de ...e5, así el avance no gana un tiempo. El blanco sigue con c4 y Nc3 o prepara e4.",
            ],
          ],
          keys: [2, 12],
          plans: [
            "Guardar el alfil en h2 y ganar espacio con c4 y Nc3; contra ...e5, cambiar en e5 y usar la columna d.",
            "Jugar ...e5 apoyado por la dama y el caballo de d7, expulsar o cambiar el alfil de casillas oscuras y avanzar ...f5.",
          ],
          trans: [
            "...d6, ...Nbd7 y ...e5 dan una estructura de India de Rey con el alfil blanco fuera de la cadena",
            "1.d4 Nf6 2.Nf3 g6 3.Bf4 llega a la misma posición",
          ],
          sources: [
            ["engine", "Stockfish 19, profundidad 18"],
            ["database", "Chess Cloud Database (chessdb.cn)", "https://www.chessdb.cn/"],
            ["book", "Wikipedia: London System", "https://en.wikipedia.org/wiki/London_System"],
          ],
          conf: "C",
        },
      ],
      [
        "El plan de ataque: Ne5 y Qf3",
        "La casilla e5 es la clave del London. Con el caballo ahí, el alfil en d3 y la dama en f3, las blancas preparan un ataque a h7 sin mover peones. Empujar f4 antes de tiempo es menos exacto: debilita e4 y permite ...Ne7 y ...Nf5. Primero Qf3, que conserva todas las ideas.",
        "d4 d5 Bf4 Nf6 e3 c5 c3 Nc6 Nd2 e6 Ngf3 Bd6 Bg3 O-O Bd3 b6 Ne5 Bb7 Qf3",
        {
          alts: [
            [
              "11.f4: el empuje precipitado",
              "d4 d5 Bf4 Nf6 e3 c5 c3 Nc6 Nd2 e6 Ngf3 Bd6 Bg3 O-O Bd3 b6 Ne5 Bb7 f4",
              "f4 sostiene el caballo, pero cede la casilla e4 y no gana tiempo. El negro responde ...Ne7 y ...Ne4 y queda algo mejor.",
            ],
            [
              "Si el negro cierra con ...c4",
              "d4 d5 Bf4 Nf6 e3 c5 c3 Nc6 Nd2 e6 Ngf3 Bd6 Bg3 O-O Bd3 b6 Ne5 Bb7 f4 c4",
              "El blanco cambia de plan: Bc2 y juego en el flanco de rey con el centro cerrado. El peón de c4 ya no presiona d4, y eso favorece al blanco.",
            ],
          ],
          keys: [16, 18],
          plans: [
            "Ne5, Qf3 y Qh3 contra h7, con el caballo de d2 listo para f3 o e4. Si el negro cambia en e5, dxe5 gana un tiempo sobre el alfil de d6.",
            "Cambiar el caballo de e5, contestar con ...Ne4 o ...Ne7 y buscar juego con ...c4 y ...b5.",
          ],
          trans: ["Si el negro cambia en g3, hxg3 da la columna h abierta del capítulo 1"],
          sources: [
            ["engine", "Stockfish 19, profundidad 18"],
            ["database", "Chess Cloud Database (chessdb.cn)", "https://www.chessdb.cn/"],
            ["book", "Wikipedia: London System", "https://en.wikipedia.org/wiki/London_System"],
          ],
          conf: "C",
        },
      ],
      [
        "Contra ...Bf5: c4 y Qb3",
        "Cuando el alfil negro sale a f5, deja b7 sin defensa. El blanco cambia de plan: c4 y Qb3 atacan b7 y d5 a la vez. Si el negro ofrece las damas en b6, c5 obliga a cambiarlas y la columna a abierta favorece al blanco, que sigue con b4 y b5.",
        "d4 d5 Bf4 Nf6 e3 Bf5 c4 c6 Qb3 Qb6 c5 Qxb3 axb3 Nbd7 b4 e6 Nc3 Be7 h3",
        {
          alts: [
            [
              "4...e6 5.Nc3 c6 6.Qb3",
              "d4 d5 Bf4 Nf6 e3 Bf5 c4 e6 Nc3 c6 Qb3 Qb6 c5",
              "El orden cambia, pero la idea es la misma: Qb3, y si llega ...Qb6, c5 gana espacio en el ala de dama.",
            ],
            [
              "4...dxc4: ceder el centro",
              "d4 d5 Bf4 Nf6 e3 Bf5 c4 dxc4 Nc3 e6 Bxc4 Bd6 Nge2",
              "El negro cambia en c4 y desarrolla con ...Bd6. El blanco recupera el peón con buen desarrollo y una ventaja pequeña.",
            ],
          ],
          plans: [
            "b4-b5 con la torre en a1, Nf3 y Be2; el final también le conviene.",
            "...Nh5 para cambiar el alfil de f4, ...a6 para frenar b5 y ruptura con ...e5.",
          ],
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, RECHECKED],
            [
              "database",
              "Lichess: nombres de aperturas",
              "https://github.com/lichess-org/chess-openings", RECHECKED,
            ],
            ["book", "Wikipedia: London System", "https://en.wikipedia.org/wiki/London_System"],
          ],
          conf: "B",
        },
      ],
      [
        "Contra ...cxd4: exd4 y la columna e",
        "Si el negro cambia pronto en d4, el blanco toma con el peón de e: abre la columna e y el alfil de f4 queda bien colocado. La estructura es la misma que en la Caro-Kann del Cambio. La posición está casi igualada, así que cuenta más el plan que la teoría.",
        "d4 d5 Bf4 c5 e3 cxd4 exd4 Nc6 c3 Nf6 Bd3 Bg4 Qb3 Qd7 Nd2 e6 Ngf3 Bxf3 Nxf3 Bd6 Bxd6 Qxd6 O-O",
        {
          alts: [
            [
              "6...Qb6 7.Qb3",
              "d4 d5 Bf4 c5 e3 cxd4 exd4 Nc6 c3 Nf6 Bd3 Qb6 Qb3 Qxb3 axb3 Bg4 Nd2",
              "A la dama en b6 se contesta con Qb3. Si el negro cambia, la columna a abierta y las casillas b4 y c5 dan juego al blanco.",
            ],
            [
              "5...Bf5 6.Bd3",
              "d4 d5 Bf4 c5 e3 cxd4 exd4 Nc6 c3 Bf5 Bd3 Bxd3 Qxd3 e6 Nf3 Bd6 Bxd6 Qxd6 O-O",
              "El blanco ofrece el cambio de alfiles y desarrolla sin problemas. Es la respuesta más sencilla.",
            ],
          ],
          plans: [
            "Re1, Ne5 y Re3 con ataque en el ala de rey, o doblar en la columna e.",
            "Ataque de minorías con ...b5-b4 y presión en la columna c.",
          ],
          trans: [
            "Es la misma posición que el capítulo «La variante del Cambio» del curso Caro-Kann: repertorio sólido, vista desde el otro lado",
          ],
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, RECHECKED],
            [
              "database",
              "Lichess: nombres de aperturas",
              "https://github.com/lichess-org/chess-openings", RECHECKED,
            ],
            ["book", "Wikipedia: London System", "https://en.wikipedia.org/wiki/London_System"],
          ],
          conf: "B",
        },
      ],
      [
        "Contra ...e6 y ...b6: el esquema de la India de Dama",
        "El negro no fija el centro y pone el alfil en b7. h3 guarda la casilla h2 para el alfil de f4, que si no se cambiaría por el caballo de h5. Después el blanco se expande con c4 y Nc3 y tiene algo más de espacio.",
        "d4 Nf6 Bf4 e6 e3 b6 Nf3 Bb7 h3 Be7 Bd3 O-O O-O d6 c4 Nbd7 Nc3 c5 Qe2",
        {
          alts: [
            [
              "2...e6 con ...c5 y ...d5",
              "d4 Nf6 Bf4 e6 e3 c5 c3 Nc6 Nd2 d5 Ngf3 Bd6 Bg3 O-O Bd3",
              "El negro vuelve al esquema normal del Londres: c3, Nd2, Bg3 y Bd3, y a buscar Ne5.",
            ],
            [
              "1...f5: contra la Holandesa",
              "d4 f5 Bf4 Nf6 e3 e6 Nf3 Be7 h3 O-O Bd3 d6 O-O",
              "El mismo desarrollo sirve: e3, Nf3, h3 y Bd3. La casilla e5 y la ruptura c4 dan una ventaja pequeña.",
            ],
          ],
          plans: [
            "Rfd1, Rac1 y ruptura con d5 o e4 según se coloque el negro.",
            "...cxd4 con ...a6 y ...b5, y control de e4 con el alfil de b7.",
          ],
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, RECHECKED],
            [
              "database",
              "Lichess: nombres de aperturas",
              "https://github.com/lichess-org/chess-openings", RECHECKED,
            ],
            ["book", "Wikipedia: London System", "https://en.wikipedia.org/wiki/London_System"],
          ],
          conf: "B",
        },
      ],
    ],

  }),
  course({    id: "kings-knight",
    name: "2.Nf3 contra Petrov y Philidor",
    category: "white",
    side: "white",
    levels: ["beginner", "intermediate"],
    elo: "800–2000",
    tags: ["1.e4", "e5", "Petrov", "Philidor"],
    summary:
      "Qué hacer después de 1.e4 e5 2.Nf3 contra el Petrov y el Philidor, y cómo usar la Escocesa contra 2...Nc6. En las tres el blanco sale algo mejor, sin ganar ninguna por la apertura.",
    chapters: [
      [
        "El Petrov: 3.Nxe5",
        "La captura de e5 es correcta. El negro recupera el peón con 3...d6 y 4...Nxe4, y el blanco juega d4, Bd3 y c4 para atacar el caballo de e4 y el peón de d5.",
        "e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 d4 d5 Bd3 Be7 O-O Nc6 c4 Nb4 Be2",
        {
          alts: [
            [
              "5.Nc3, el ataque Nimzowitsch",
              "e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 Nc3 Nxc3 dxc3 Be7",
              "El cambio de caballos dobla un peón blanco, pero abre líneas para los alfiles y facilita el enroque largo. Juego más sencillo y con menos teoría.",
            ],
          ],
          keys: [8, 10],
          plans: [
            "Desarrollar con Bd3 y enroque, presionar d5 con c4 y Nc3 y ocupar la columna e con Re1.",
            "Sostener el caballo de e4 con ...d5, desarrollar con ...Be7 y ...Nc6 y usar ...Nb4 para molestar al alfil de d3.",
          ],
          trans: [
            "3.Nc3 Nc6 lleva a los Cuatro Caballos",
            "3.Nxe5 Nc6 es el gambito Stafford: el blanco responde 4.Nxc6 y queda con un peón de más",
          ],
          sources: [
            ["engine", "Stockfish 19, profundidad 18"],
            ["database", "Chess Cloud Database (chessdb.cn)", "https://www.chessdb.cn/"],
            [
              "book",
              "Wikipedia: Petrov's Defence",
              "https://en.wikipedia.org/wiki/Petrov%27s_Defence",
            ],
          ],
          conf: "C",
        },
      ],
      [
        "El Philidor: 2...d6 y 3...exd4",
        "Contra la defensa pasiva, el plan es simple: recuperar en d4 con el caballo, desarrollar y enrocar. El blanco tiene más espacio y el negro intentará liberarse con ...d5 o ...c5.",
        "e4 e5 Nf3 d6 d4 exd4 Nxd4 Nf6 Nc3 Be7 Be2 O-O O-O",
        {
          alts: [
            [
              "3...Nd7, la variante Hanham",
              "e4 e5 Nf3 d6 d4 Nd7 Nc3 Be7 Bc4 c6 O-O",
              "El negro mantiene el peón de e5 y prepara ...c6 y ...Ngf6, a cambio de encerrar su alfil de c8. Atención al orden: con el alfil en c4, el negro debe vigilar f7.",
            ],
          ],
          keys: [6],
          plans: [
            "Be2 o Bc4, enroque, Re1 y Bf4: usar el espacio y frenar ...d5.",
            "...Re8 y ...Bf8 contra el peón de e4, y la ruptura ...d5 en cuanto sea posible.",
          ],
          trans: [
            "3...Nf6 es el orden moderno: 4.Nc3 Nbd7 lleva a la variante Hanham",
            "1.e4 d6 2.d4 Nf6 3.Nc3 e5 4.Nf3 llega al mismo Philidor evitando otras líneas",
          ],
          sources: [
            ["engine", "Stockfish 19, profundidad 18"],
            ["database", "Chess Cloud Database (chessdb.cn)", "https://www.chessdb.cn/"],
            [
              "book",
              "Wikipedia: Philidor Defence",
              "https://en.wikipedia.org/wiki/Philidor_Defence",
            ],
          ],
          conf: "C",
        },
      ],
      [
        "El Scotch como arma universal",
        "Contra 2...Nc6, 3.d4 abre el centro. Cuando el negro responde ...Bc5 y ...Qf6, el blanco sostiene d4 con Be3 y c3 y desarrolla el alfil a c4. Una apertura con ideas claras y sin teoría excesiva.",
        "e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5 Be3 Qf6 c3 Nge7 Bc4",
        {
          alts: [
            [
              "4...Nf6 5.Nxc6, la variante Mieses",
              "e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nf6 Nxc6 bxc6 e5 Qe7 Qe2 Nd5",
              "El cambio en c6 permite e5 y gana espacio, pero el negro obtiene actividad con ...Qe7 y ...Nd5. Igualdad.",
            ],
          ],
          keys: [8, 12],
          plans: [
            "Enrocar corto, sostener d4 y ganar espacio con f4 cuando el caballo de d4 esté seguro.",
            "Presionar d4 y f2 con ...Bc5 y ...Qf6, y seguir con ...Ne5 y ...Qg6 o ...d6.",
          ],
          trans: ["4...Nf6 5.Nc3 lleva a los Cuatro Caballos, variante Escocesa"],
          sources: [
            ["engine", "Stockfish 19, profundidad 18"],
            ["database", "Chess Cloud Database (chessdb.cn)", "https://www.chessdb.cn/"],
            ["book", "Wikipedia: Scotch Game", "https://en.wikipedia.org/wiki/Scotch_Game"],
          ],
          conf: "C",
        },
      ],
      [
        "El otro Petrov: 3.d4",
        "En lugar de tomar en e5 abres el centro. El negro toma en e4 y ambos bandos quedan con un caballo activo; tras los cambios, c4 ataca d5 y la dama sale a h5 mirando a la vez d5 y h7.",
        "e4 e5 Nf3 Nf6 d4 Nxe4 Bd3 d5 Nxe5 Nd7 Nxd7 Bxd7 O-O Bd6 c4 c6 cxd5 cxd5 Qh5",
        {
          alts: [
            [
              "3...exd4 4.e5",
              "e4 e5 Nf3 Nf6 d4 exd4 e5 Ne4 Qxd4 d5 exd6 Nxd6 Nc3 Nc6 Qf4",
              "El negro toma en d4 y tú echas al caballo con e5. La dama centralizada en d4 y después en f4 te deja con desarrollo más rápido.",
            ],
          ],
          plans: [
            "Qh5, Nc3 y Bg5: presión sobre d5 y sobre el enroque.",
            "Devolver el peón de d5 a cambio de piezas activas en las diagonales.",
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
          conf: "B",
        },
      ],
      [
        "El Philidor cerrado: 3...Nf6 y ...Nbd7",
        "El negro sostiene e5 y espera detrás de sus peones. No fuerces nada: Bc4, enroque y a4 para impedir ...b5. Cuando el negro se prepare con ...b6, cierra con d5 y gana espacio.",
        "e4 e5 Nf3 d6 d4 Nf6 Nc3 Nbd7 Bc4 Be7 O-O O-O a4 c6 Re1 b6 d5",
        {
          alts: [
            [
              "4.dxe5: la vía directa",
              "e4 e5 Nf3 d6 d4 Nf6 dxe5 Nxe4 Qd5 Nc5 Bg5 Be7 exd6 Qxd6 Nc3",
              "Si prefieres abrir, cambia en e5: Qd5 molesta al caballo de e4 y Bg5 desarrolla con ganancia de tiempo. Quedas algo mejor.",
            ],
          ],
          plans: [
            "Espacio con a4-a5 y d5; el alfil de c4 apunta a f7.",
            "...exd4 en el momento justo, o ...b5 y ...c5 para respirar.",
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
              "Wikipedia: Philidor Defence",
              "https://en.wikipedia.org/wiki/Philidor_Defence",
            ],
          ],
          conf: "B",
        },
      ],
      [
        "La Partida de la Ópera: 3...Bg4",
        "La clavada temprana es un error, porque tras dxe5 el negro tiene que ceder el alfil. Morphy enseñó aquí por qué el desarrollo vale más que el material: todas sus piezas atacan, sacrifica un caballo, una torre y la dama, y da mate con las dos que le quedan.",
        "e4 e5 Nf3 d6 d4 Bg4 dxe5 Bxf3 Qxf3 dxe5 Bc4 Nf6 Qb3 Qe7 Nc3 c6 Bg5 b5 Nxb5 cxb5 Bxb5+ Nbd7 O-O-O Rd8 Rxd7 Rxd7 Rd1 Qe6 Bxd7+ Nxd7 Qb8+ Nxb8 Rd8#",
        {
          alts: [
            [
              "4...Nd7: devolver el peón",
              "e4 e5 Nf3 d6 d4 Bg4 dxe5 Nd7 exd6 Bxd6 Be2 Ngf6 Nc3",
              "El negro evita el cambio en f3 y entrega un peón. Desarrolla con calma: Be2, enroque y tienes un peón de más.",
            ],
          ],
          plans: [
            "Desarrollar con amenazas y abrir líneas mientras el rey negro siga en el centro.",
            "Contestar 4...Nc6 o devolver el peón; nunca abrir más líneas.",
          ],
          games: [
            [
              "Paul Morphy–Duque Carlos de Brunswick y conde Isouard, París 1858",
              "Wikipedia: Opera Game",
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
            ["book", "Wikipedia: Opera Game", "https://en.wikipedia.org/wiki/Opera_Game", EXPANDED],
            [
              "book",
              "Wikipedia: Philidor Defence",
              "https://en.wikipedia.org/wiki/Philidor_Defence",
            ],
          ],
          conf: "B",
        },
      ],
    ],

  }),
  course({    id: "larsen",
    name: "La Larsen: control desde b2",
    category: "white",
    side: "white",
    levels: ["intermediate"],
    elo: "900–2000",
    tags: ["1.b3", "offbeat", "Bb2"],
    summary:
      "Apertura de flanco con el alfil en la gran diagonal, asociada a Nimzowitsch y a Bent Larsen. Posiciones poco teóricas donde se juega con planes y no con memoria: el negro iguala si desarrolla con sentido.",
    chapters: [
      [
        "El sistema b3/Bb2",
        "El alfil en b2 presiona e5 y Bb5 amenaza cambiar a su defensor. No da ventaja: con ...Bd6 y enroque el negro se mantiene firme. El plan blanco es f4 para atacar e5 otra vez.",
        "b3 e5 Bb2 Nc6 e3 Nf6 Bb5 Bd6 Ne2 O-O O-O",
        {
          alts: [
            [
              "...d5 en lugar de ...Bd6",
              "b3 e5 Bb2 Nc6 e3 d5 Bb5 Bd7 Bxc6 Bxc6 Bxe5",
              "El negro defiende el caballo, pero no el peón: tras cambiar en c6 cae e5 y el blanco tiene un peón de más. Lo correcto es ...Bd6.",
            ],
          ],
          keys: [2, 8],
          plans: [
            "Atacar e5 con f4 o d4, y desarrollar el caballo por g3 o c3.",
            "Sostener e5 con ...Bd6 y ...Re8 y ocupar el centro con ...c6 y ...d5 cuando el alfil de d6 tenga casilla.",
          ],
          trans: [
            "1.Nf3 y 2.b3 llega a esquemas parecidos, pero sin permitir ...e5",
            "Con c4 el juego pasa a estructuras de la Inglesa",
          ],
          sources: [
            ["engine", "Stockfish 19, profundidad 18"],
            ["database", "Chess Cloud Database (chessdb.cn)", "https://www.chessdb.cn/"],
            [
              "book",
              "Wikipedia: Larsen's Opening",
              "https://en.wikipedia.org/wiki/Larsen%27s_Opening",
            ],
          ],
          conf: "C",
        },
      ],
      [
        "Contra 1...d5",
        "El negro ocupa el centro con ...d5 y ...c5. Bb5+ obliga a decidir cómo se tapa el jaque, y el blanco elige después entre d4, c4 o la ocupación de e5. La posición está igualada.",
        "b3 d5 Bb2 Nf6 e3 c5 Bb5 Nbd7 Nf3 e6 O-O Bd6",
        {
          alts: [
            [
              "...c5 inmediato, sin ...Nf6",
              "b3 d5 Bb2 c5 e3 Nc6 Bb5 Bd7 Nf3",
              "Con el caballo en c6 la clavada de b5 es real, y el blanco puede cambiar en c6 para dominar la casilla e5: ideas de Nimzoindia con colores cambiados.",
            ],
          ],
          keys: [6],
          plans: [
            "Ne5 y f4 para dominar las casillas negras, o c4 para presionar d5.",
            "Enrocar, jugar ...b6 y ...Bb7 y preparar ...e5 para cerrar la diagonal del alfil de b2.",
          ],
          trans: [
            "Con f4 se llega a la Apertura Bird con b3",
            "El cambio Bxc6 y ...bxc6 da una Nimzoindia con colores cambiados",
          ],
          sources: [
            ["engine", "Stockfish 19, profundidad 18"],
            ["database", "Chess Cloud Database (chessdb.cn)", "https://www.chessdb.cn/"],
            [
              "book",
              "Wikipedia: Larsen's Opening",
              "https://en.wikipedia.org/wiki/Larsen%27s_Opening",
            ],
          ],
          conf: "C",
        },
      ],
      [
        "Presión con f4",
        "Con el rey negro todavía en el centro, f4 ataca e5 por tercera vez. El precio es debilitar e3 y la diagonal del rey. Aquí el blanco consigue una pequeña ventaja, la única del curso.",
        "b3 e5 Bb2 Nc6 e3 d5 Bb5 Bd6 f4 Qe7 Nf3",
        {
          alts: [
            [
              "Sin f4: ...Bd6 y espera",
              "b3 e5 Bb2 Nc6 e3 d5 Bb5 Bd6 Nf3 Qe7",
              "Si el blanco no empuja f4, el negro mantiene su centro sin problemas: el alfil de b2 no hace nada por sí solo.",
            ],
          ],
          keys: [8],
          plans: [
            "Cambiar en e5 y en c6 en el orden que gane el peón, y enrocar corto con la columna f abierta.",
            "Desarrollar rápido con ...Nf6 y ...O-O; si el blanco toma en e5, usar la diagonal hacia h2 y la columna e.",
          ],
          trans: ["Con f4 y Nf3 la estructura es una Holandesa con colores cambiados"],
          sources: [
            ["engine", "Stockfish 19, profundidad 18"],
            ["database", "Chess Cloud Database (chessdb.cn)", "https://www.chessdb.cn/"],
            [
              "book",
              "Wikipedia: Larsen's Opening",
              "https://en.wikipedia.org/wiki/Larsen%27s_Opening",
            ],
          ],
          conf: "C",
        },
      ],
      [
        "Contra 1...Nf6 y ...g6",
        "El negro busca un esquema de India de Rey. Cambiar en f6 dobla sus peones y le quita el alfil de g7 como pieza dominante; luego c4 abre la columna c. Es una partida tranquila y equilibrada, con una debilidad fija en el campo negro.",
        "b3 Nf6 Bb2 g6 Bxf6 exf6 c4 d5 cxd5 Qxd5 Nc3 Qd8 g3 Bg7 Bg2 O-O Nf3",
        {
          alts: [
            [
              "3.e4: ocupar el centro",
              "b3 Nf6 Bb2 g6 e4 d6 g3 Bg7 Bg2 O-O Ne2",
              "Si no quieres ceder el alfil, juega e4 y fianchetta también el otro. El caballo va a e2 para no estorbar a f4.",
            ],
          ],
          plans: [
            "Columna c, Bg2 y presión sobre d5 y b7.",
            "Usar la pareja de alfiles y avanzar ...f5 y ...f4.",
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
          conf: "B",
        },
      ],
      [
        "Contra 1...c5: el esquema simétrico",
        "Con c4 y g3 controlas d5, la casilla que el negro ha dejado de defender con peones. Nc3, Nge2 y el enroque completan un esquema sólido que se juega casi sin mirar las jugadas del rival.",
        "b3 c5 Bb2 Nc6 c4 e5 g3 d6 Bg2 g6 Nc3 Bg7 e3 Nge7 Nge2 O-O O-O",
        {
          alts: [
            [
              "1...b6: fianchetto contra fianchetto",
              "b3 b6 Bb2 Bb7 e3 e6 f4 Nf6 Nf3 Be7 Be2 O-O O-O",
              "Los dos alfiles se miran. f4 y Nf3 controlan e5, y Be2 con enroque deja la posición preparada para d3 y Qe1.",
            ],
          ],
          plans: ["Nd5, a3 y b4 en el ala de dama, o f4 en el de rey.", "...Be6, ...Qd7 y ...f5 o ...d5."],
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, EXPANDED],
            [
              "database",
              "Lichess: nombres de aperturas",
              "https://github.com/lichess-org/chess-openings",
              EXPANDED,
            ],
          ],
          conf: "B",
        },
      ],
    ],

  }),
  course({    id: "english",
    name: "Inglesa: el centro desde el flanco",
    category: "white",
    side: "white",
    levels: ["intermediate", "advanced"],
    elo: "1000–2200",
    tags: ["1.c4", "sistema", "reversed Sicilian"],
    summary:
      "Presión sobre d5 desde el flanco, fianchetto y transposiciones a estructuras de Siciliana con colores cambiados. El blanco obtiene una iniciativa pequeña con pocas líneas forzadas.",
    chapters: [
      [
        "Siciliana invertida: 1...e5",
        "Es una Siciliana con colores cambiados y un tiempo de más. El blanco fianchetta, presiona d5 y el flanco de dama, y prepara la expansión con a3 y b4 o la ruptura d4.",
        "c4 e5 Nc3 Nf6 g3 d5 cxd5 Nxd5 Bg2 Nb6 Nf3 Nc6 O-O Be7",
        {
          alts: [
            [
              "d3 y Be3 antes de abrir",
              "c4 e5 Nc3 Nf6 g3 d5 cxd5 Nxd5 Bg2 Nb6 Nf3 Nc6 O-O Be7 d3 O-O Be3",
              "El blanco termina el desarrollo y presiona por la columna c; el negro iguala con ...Be6 y ...f5 o ...Nd4.",
            ],
          ],
          keys: [6, 8],
          plans: [
            "Bg2, d3, Be3 y Rc1 con presión en la columna c; expansión con a3 y b4.",
            "...Be6, ...f6 y ...Qd7 como en un Dragón con colores cambiados, o ...Nd4 para cambiar piezas.",
          ],
          trans: ["1.g3 y 1.Nf3 llegan a menudo a esta posición con otro orden"],
          sources: [
            ["engine", "Stockfish 19, profundidad 18"],
            ["database", "Chess Cloud Database (chessdb.cn)", "https://www.chessdb.cn/"],
            ["book", "Wikipedia: English Opening", "https://en.wikipedia.org/wiki/English_Opening"],
          ],
          conf: "C",
        },
      ],
      [
        "Contra 1...Nf6 y el centro simétrico",
        "Tras ...e6 y ...d5, el blanco cambia en d5 y juega d4: la Inglesa se convierte en un Gambito de Dama, variante del Cambio. Con Bg5 y e3 el plan es Bd3, Qc2 y el ataque de minorías con b4-b5.",
        "c4 Nf6 Nc3 e6 Nf3 d5 cxd5 exd5 d4 Be7 Bg5 O-O e3 c6",
        {
          alts: [
            [
              "Bf4 en lugar de Bg5",
              "c4 Nf6 Nc3 e6 Nf3 d5 cxd5 exd5 d4 Be7 Bf4 O-O e3 c6",
              "El alfil sale a f4 y controla e5 en lugar de clavar el caballo. El negro puede atacarlo con ...Bd6.",
            ],
          ],
          keys: [6, 10],
          plans: [
            "Bd3, Qc2, enroque y Rab1 con b4-b5 para debilitar c6; o Ne5 y f4 contra el rey.",
            "...Nbd7, ...Re8 y ...Nf8, y ...Ne4 para cambiar piezas.",
          ],
          trans: [
            "Es la misma posición que el Gambito de Dama Declinado, variante del Cambio: 1.d4 d5 2.c4 e6 3.Nc3 Nf6 4.cxd5 exd5",
          ],
          sources: [
            ["engine", "Stockfish 19, profundidad 18"],
            ["database", "Chess Cloud Database (chessdb.cn)", "https://www.chessdb.cn/"],
            ["book", "Wikipedia: English Opening", "https://en.wikipedia.org/wiki/English_Opening"],
          ],
          conf: "C",
        },
      ],
      [
        "Contra 1...c5: English simétrica",
        "Los dos bandos fianchettan y la partida se decide con la ruptura d4. Después de los cambios, el blanco tiene más espacio gracias a c4 y el negro busca ...a6, ...d6 y ...b5.",
        "c4 c5 Nf3 Nf6 Nc3 Nc6 g3 g6 Bg2 Bg7 O-O O-O d4 cxd4 Nxd4",
        {
          alts: [
            [
              "El negro evita la simetría con ...e6",
              "c4 c5 Nf3 Nf6 Nc3 Nc6 g3 e6 Bg2 d5 cxd5 exd5 d4",
              "El negro ocupa el centro con ...d5 y acepta un posible peón aislado: es una Tarrasch con colores normales, con juego activo para el negro.",
            ],
          ],
          keys: [12],
          plans: [
            "Nc2 o cambio en c6, presión de Bg2 sobre b7 y control de d5.",
            "...d6, ...Bd7, ...a6 y ...Rb8 para preparar ...b5.",
          ],
          trans: [
            "1.c4 Nf6 2.Nc3 c5 llega a la misma posición con otro orden",
            "Con e4 el blanco puede pasar a la estructura Maróczy de la Siciliana",
          ],
          sources: [
            ["engine", "Stockfish 19, profundidad 18"],
            ["database", "Chess Cloud Database (chessdb.cn)", "https://www.chessdb.cn/"],
            ["book", "Wikipedia: English Opening", "https://en.wikipedia.org/wiki/English_Opening"],
          ],
          conf: "C",
        },
      ],
      [
        "El ataque Mikenas: 3.e4",
        "Después de 2...e6 puedes tomar el centro de golpe. 4.e5 y 5.exf6 llevan a cambios forzados, y d4 seguido de Bg5 te da desarrollo a cambio de una estructura peor. Be2 cubre el jaque y prepara el enroque.",
        "c4 Nf6 Nc3 e6 e4 d5 e5 d4 exf6 dxc3 bxc3 Qxf6 Nf3 e5 d4 exd4 Bg5 Qe6+ Be2",
        {
          alts: [
            [
              "4...Ne4: saltar al centro",
              "c4 Nf6 Nc3 e6 e4 d5 e5 Ne4 Nf3 Nc6 Be2",
              "El negro ofrece cambiar caballos. Nf3 y Be2 bastan: amenazas d3 o cambiar en e4, y te quedas con más espacio.",
            ],
            [
              "3...c5 4.e5 Ng8",
              "c4 Nf6 Nc3 e6 e4 c5 e5 Ng8 Nf3 Nc6 d4 cxd4 Nxd4 Nxe5 Ndb5",
              "El caballo vuelve a casa y tú ofreces el peón de e5. Ndb5 mira a d6 y compensa el material.",
            ],
          ],
          plans: ["Enroque, Re1 y ataque por la columna e.", "Tomar en d4 con cuidado, ...Be7 y enroque."],
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, EXPANDED],
            [
              "database",
              "Lichess: nombres de aperturas",
              "https://github.com/lichess-org/chess-openings",
              EXPANDED,
            ],
            ["book", "Wikipedia: English Opening", "https://en.wikipedia.org/wiki/English_Opening"],
          ],
          conf: "B",
        },
      ],
      [
        "El sistema cerrado: g3, Rb1 y b4",
        "Es el plan más claro de toda la apertura. El alfil de g2 apunta a b7 y los peones del ala de dama avanzan: Rb1, a3 y b4. El negro prepara lo suyo con ...f5 en el otro lado, y gana quien llega antes.",
        "c4 e5 Nc3 Nc6 g3 g6 Bg2 Bg7 d3 d6 Nf3 Nf6 O-O O-O Rb1 a5 a3 h6 b4",
        {
          alts: [
            [
              "3...f5: el negro va a por el rey",
              "c4 e5 Nc3 Nc6 g3 f5 Bg2 Nf6 e3 Be7 Nge2 O-O O-O d6 d4",
              "Contesta con e3 y Nge2. Así f4 queda controlada y puedes romper en el centro con d4.",
            ],
          ],
          plans: [
            "b4-b5, a4 y entrada por la columna c.",
            "...Be6, ...Qd7, ...Bh3 y ...f5 contra el enroque.",
          ],
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, EXPANDED],
            [
              "database",
              "Lichess: nombres de aperturas",
              "https://github.com/lichess-org/chess-openings",
              EXPANDED,
            ],
            ["book", "Wikipedia: English Opening", "https://en.wikipedia.org/wiki/English_Opening"],
          ],
          conf: "B",
        },
      ],
      [
        "Cuatro Caballos con 4.g3 Bb4",
        "El alfil de b4 quiere cambiarse por tu caballo de c3. Nd5 lo evita y toma el centro. Cuando el negro avanza ...e4, el caballo va a h4: parece mal colocado, pero desde ahí ataca f5 y el peón de e4 necesitará defensa.",
        "c4 e5 Nc3 Nf6 Nf3 Nc6 g3 Bb4 Nd5 e4 Nh4 O-O Bg2 d6 a3 Bc5 O-O",
        {
          alts: [
            [
              "5...Nxd5 6.cxd5",
              "c4 e5 Nc3 Nf6 Nf3 Nc6 g3 Bb4 Nd5 Nxd5 cxd5 Nd4 Nxd4 exd4 Qc2 Qe7 Bg2",
              "Los cambios abren la columna c. Qc2 ataca c7 y el peón de d4: tienes algo más de espacio.",
            ],
            [
              "1...c6 2.e4: al Panov",
              "c4 c6 e4 d5 exd5 cxd5 d4 Nf6 Nc3 Nc6 Nf3 Bg4 cxd5 Nxd5 Qb3",
              "Contra ...c6 puedes pasar a la Caro-Kann con e4 y d4. Qb3 ataca d5 y b7 a la vez.",
            ],
          ],
          plans: [
            "d3 para atacar e4, b4 para echar al alfil y Bg5 si el caballo de f6 queda clavado.",
            "Sostener e4 con ...Re8 y ...Ne5, o cambiar en d5.",
          ],
          trans: ["La variante 1...c6 lleva al ataque Panov de la Caro-Kann"],
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, EXPANDED],
            [
              "database",
              "Lichess: nombres de aperturas",
              "https://github.com/lichess-org/chess-openings",
              EXPANDED,
            ],
            ["book", "Wikipedia: English Opening", "https://en.wikipedia.org/wiki/English_Opening"],
          ],
          conf: "B",
        },
      ],
    ],

  }),
  course({
    id: "scotch",
    name: "Escocesa: abrir el centro pronto",
    category: "white",
    side: "white",
    levels: ["beginner", "intermediate"],
    elo: "700–2000",
    tags: ["1.e4", "e5", "centro abierto"],
    summary:
      "Centro abierto desde la jugada tres, piezas activas y variantes comprensibles. Buena apertura para aprender a jugar posiciones abiertas.",
    chapters: [
      [
        "La Clásica: 4...Bc5 5.Be3",
        "Be3 defiende el caballo y crea una amenaza a la descubierta sobre el alfil de c5. El negro responde ...Qf6, y c3 sostiene d4. La respuesta más incómoda contra Bc4 es ...Ne5 seguida de ...Qg6, con la que el negro iguala según la teoría.",
        "e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5 Be3 Qf6 c3 Nge7 Bc4",
        {
          alts: [
            [
              "7...Ne5 8.Be2 Qg6 (la respuesta más incómoda)",
              "e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5 Be3 Qf6 c3 Nge7 Bc4 Ne5 Be2 Qg6 O-O",
              "El caballo ataca el alfil de c4 y la dama en g6 mira g2 y e4. El blanco entrega el peón de e4 o lo defiende con cuidado: enroca y busca ventaja de desarrollo.",
            ],
            [
              "5.Nxc6 (variante Intermezzo)",
              "e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5 Nxc6 Qf6",
              "En lugar de recuperar la pieza, el negro intercala ...Qf6 con amenaza de mate en f2, y recupera el caballo en la jugada siguiente. De ahí el nombre: intermezzo.",
            ],
          ],
          keys: [9],
          plans: [
            "Enrocar corto y seguir con f4 o Nc2, según dónde esté la dama negra.",
            "...Ne5 y ...Qg6 contra e4 y g2, o ...d6 y enroque; cambiar el caballo de d4 en buen momento.",
          ],
          traps: [
            [
              "e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5 Be3 Nf6 Nxc6 bxc6 Bxc5",
              "5...Nf6?? pierde un alfil: Nxc6 elimina al defensor y descubre el ataque de Be3 sobre c5. Tras ...bxc6, Bxc5.",
            ],
          ],
          sources: [
            ["engine", "Stockfish 19, profundidad 18"],
            ["database", "Chess Cloud Database (chessdb.cn)", "https://www.chessdb.cn/"],
            [
              "book",
              "Wikipedia: Scotch Game, Classical Variation",
              "https://en.wikipedia.org/wiki/Scotch_Game",
            ],
          ],
          conf: "C",
        },
      ],
      [
        "La Lolli: 4...Nxd4 5.Qxd4",
        "El cambio en d4 deja a la dama blanca en el centro sin que el negro pueda atacarla con ...Nc6. Hoy se considera un error estratégico: el blanco obtiene espacio y desarrollo gratis. El enroque largo pone la torre en la columna d y el negro queda pasivo.",
        "e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nxd4 Qxd4 d6 Nc3 Nf6 Be3 Be7 O-O-O",
        {
          alts: [
            [
              "5...Qf6 golpeando la dama",
              "e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nxd4 Qxd4 Qf6 e5 Qb6",
              "El negro ofrece el cambio de damas; e5 gana espacio y, tras ...Qb6, el blanco sigue desarrollando con ventaja cómoda.",
            ],
            [
              "4...Bc5 en lugar de cambiar",
              "e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5 Be3 Qf6 c3 Nge7 Bc4",
              "Es la clásica del capítulo 1: el negro desarrolla en lugar de cambiar y mantiene la tensión.",
            ],
          ],
          keys: [9],
          plans: [
            "Enrocar largo, avanzar f4 y e5 y abrir el centro antes de que el negro complete el desarrollo.",
            "Enrocar corto, jugar ...Be6 y ...a6 y buscar ...c5 o ...b5 contra el rey blanco.",
          ],
          trans: ["4...Bc5 lleva a la clásica del capítulo 1"],
          sources: [
            ["engine", "Stockfish 19, profundidad 18"],
            ["database", "Chess Cloud Database (chessdb.cn)", "https://www.chessdb.cn/"],
            [
              "book",
              "Wikipedia: Scotch Game, Lolli Variation",
              "https://en.wikipedia.org/wiki/Scotch_Game",
            ],
          ],
          conf: "C",
        },
      ],
      [
        "La Mieses: 4...Nf6 5.Nxc6 y 6.e5",
        "4...Nf6 es la defensa Schmidt; con 5.Nxc6 bxc6 6.e5 se entra en la variante Mieses. La captura daña la estructura negra y e5 gana espacio, pero el negro obtiene actividad: 6...Qe7 obliga a 7.Qe2, y ...Nd5 con ...Ba6 presiona c4.",
        "e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nf6 Nxc6 bxc6 e5 Qe7 Qe2 Nd5 c4 Ba6",
        {
          alts: [
            [
              "8...Nb6 en lugar de 8...Ba6",
              "e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nf6 Nxc6 bxc6 e5 Qe7 Qe2 Nd5 c4 Nb6 Nc3",
              "El caballo se retira a b6 y ataca c4. El blanco defiende e5 y c4 y desarrolla con Nc3 y Bd2; juego igualado.",
            ],
          ],
          keys: [11],
          plans: [
            "Sostener e5 con f4, resolver la clavada de c4 con b3 y enrocar largo.",
            "...Ba6 y ...Nb6 contra c4, ...O-O-O y ...d6 o ...f6 para romper e5.",
          ],
          trans: ["5.Nc3 lleva a los Cuatro Caballos, variante Scotch"],
          sources: [
            ["engine", "Stockfish 19, profundidad 18"],
            ["database", "Chess Cloud Database (chessdb.cn)", "https://www.chessdb.cn/"],
            [
              "book",
              "Wikipedia: Scotch Game, Schmidt Variation",
              "https://en.wikipedia.org/wiki/Scotch_Game",
            ],
          ],
          conf: "C",
        },
      ],
      [
        "La retirada 5.Nb3",
        "Si no quieres la teoría de 5.Be3, retira el caballo y ataca el alfil. a4 amenaza a5 y obliga a ...a6. Luego enrocas largo: la dama en e2 y el alfil en e3 dejan el centro bajo control.",
        "e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5 Nb3 Bb6 a4 a6 Nc3 Nf6 Qe2 d6 Be3 O-O O-O-O",
        {
          alts: [
            [
              "5...Bb4+: provocar c3",
              "e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5 Nb3 Bb4+ c3 Be7 c4",
              "El jaque quita la casilla c3 a tu caballo. Contesta c3 y después c4: ganas espacio y el alfil negro ha perdido tiempos.",
            ],
          ],
          plans: [
            "f3, g4 y h4 con enroque largo, o Nd5 para cambiar en b6.",
            "...Be6, ...Re8 y ...d5 para abrir el centro.",
          ],
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, EXPANDED],
            [
              "database",
              "Lichess: nombres de aperturas",
              "https://github.com/lichess-org/chess-openings",
              EXPANDED,
            ],
            ["book", "Wikipedia: Scotch Game", "https://en.wikipedia.org/wiki/Scotch_Game"],
          ],
          conf: "B",
        },
      ],
      [
        "El Gambito Escocés: 4.Bc4",
        "No recuperas el peón enseguida: desarrollas y apuntas a f7. Con ...Nf6 llega e5, y tras ...d5 el alfil clava en b5. El blanco cambia en c6 y persigue al caballo de e4 con f3.",
        "e4 e5 Nf3 Nc6 d4 exd4 Bc4 Nf6 e5 d5 Bb5 Ne4 Nxd4 Bd7 Bxc6 bxc6 O-O Bc5 f3 Ng5 Be3",
        {
          alts: [
            [
              "4...Bc5 5.c3: la Italiana clásica",
              "e4 e5 Nf3 Nc6 d4 exd4 Bc4 Bc5 c3 Nf6 cxd4 Bb4+ Bd2 Bxd2+ Nbxd2 d5 exd5 Nxd5 O-O",
              "Se llega a la Italiana con cxd4. Tras los cambios en d2 y d5, el negro tiene un caballo fuerte en d5 y tú, piezas activas.",
            ],
            [
              "4...Bb4+: comer todo",
              "e4 e5 Nf3 Nc6 d4 exd4 Bc4 Bb4+ c3 dxc3 O-O cxb2 Bxb2",
              "El negro toma en c3 y en b2. Tienes dos peones menos, pero los dos alfiles apuntan al rey y ya has enrocado.",
            ],
          ],
          plans: [
            "f4 para sostener e5 y mover el caballo de d4 a b3 o f5.",
            "Presionar d4, ...O-O y ...f6 para deshacer la cadena.",
          ],
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, EXPANDED],
            [
              "database",
              "Lichess: nombres de aperturas",
              "https://github.com/lichess-org/chess-openings",
              EXPANDED,
            ],
            ["book", "Wikipedia: Scotch Game", "https://en.wikipedia.org/wiki/Scotch_Game"],
          ],
          conf: "B",
        },
      ],
      [
        "Contra 4...Qh4 y otras rarezas",
        "La dama negra ataca e4 demasiado pronto. Entrega el peón: Nb5 amenaza c7 y el rey negro tiene que ir a d8. Sin enroque y con las líneas abiertas, el negro sufrirá durante toda la partida.",
        "e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Qh4 Nc3 Bb4 Be2 Qxe4 Nb5 Bxc3+ bxc3 Kd8 O-O",
        {
          alts: [
            [
              "4...g6: la Dragón de la Escocesa",
              "e4 e5 Nf3 Nc6 d4 exd4 Nxd4 g6 Nc3 Bg7 Be3 Nf6 Nxc6 bxc6 e5",
              "Cambia en c6 y avanza e5: el caballo de f6 tiene que volver a g8 o perder tiempo, y el centro es tuyo.",
            ],
            [
              "4...Qf6 5.Nb5",
              "e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Qf6 Nb5 Bc5 Qe2 Bb6 N1c3",
              "Atacas c7 antes de que el negro se coordine. Qe2 defiende e4 y apunta por la columna e; N1c3 completa el refuerzo.",
            ],
          ],
          plans: ["Re1, Bg4 o Be3 y ataque al rey de d8.", "...Nf6, ...Re8 y cambiar damas cuanto antes."],
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, EXPANDED],
            [
              "database",
              "Lichess: nombres de aperturas",
              "https://github.com/lichess-org/chess-openings",
              EXPANDED,
            ],
            ["book", "Wikipedia: Scotch Game", "https://en.wikipedia.org/wiki/Scotch_Game"],
          ],
          conf: "B",
        },
      ],
    ],
  }),
  course({
    id: "italian-aggressive",
    name: "Italiana: gambitos y Max Lange",
    category: "white",
    side: "white",
    levels: ["intermediate", "advanced"],
    elo: "1000–2200",
    tags: ["1.e4", "e5", "gambito", "Max Lange"],
    summary:
      "La Italiana con intención: 4.c3 y d4 para abrir el centro, el Max Lange, el gambito Deutz y el gambito Evans. Sacrificios tempranos con líneas concretas.",
    chapters: [
      [
        "El centro con 4.c3 y 5.d4",
        "La ruptura d4 se prepara con c3. Tras ...Nxe4, el blanco enroca y entrega material por desarrollo y la columna e abierta: es el ataque Möller, con 9.d5. El negro iguala con juego exacto, pero tiene más margen de error.",
        "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Nc3 Nxe4 O-O Bxc3 d5",
        {
          alts: [
            [
              "7.Bd2 en lugar de 7.Nc3",
              "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Bd2 Bxd2+ Nbxd2 d5",
              "El cambio de alfiles y ...d5 llevan a una posición sólida, con peón aislado blanco y juego activo de piezas. Igualdad.",
            ],
            [
              "5.d3 sin abrir el centro",
              "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O O-O Re1",
              "Si el blanco prefiere una partida lenta, el plan es d3, Re1 y Nbd2, con el avance d4 preparado para más tarde.",
            ],
          ],
          keys: [7, 13],
          plans: [
            "Recuperar la pieza, poner la torre en e1 y atacar al rey que sigue en el centro; el peón de d5 gana tiempo sobre el caballo de c6.",
            "Responder 9...Bf6, devolver material con ...Ne7 y ...d6 y enrocar.",
          ],
          trans: ["Con 5.d3 se entra en el Giuoco Pianissimo"],
          sources: [
            ["engine", "Stockfish 19, profundidad 18"],
            ["database", "Chess Cloud Database (chessdb.cn)", "https://www.chessdb.cn/"],
            [
              "book",
              "Wikipedia: Italian Game, Giuoco Piano",
              "https://en.wikipedia.org/wiki/Italian_Game",
            ],
          ],
          conf: "C",
        },
      ],
      [
        "El Max Lange Attack",
        "Con 5.O-O las blancas ofrecen el peón de d4 para abrir líneas. La clave es la iniciativa sobre e6 y f7 con la torre en e1. Por eso el negro juega 9...Qd5 y enroque largo: 9...Qxf6?? pierde ante 10.Nxe6 y 11.Qh5+.",
        "e4 e5 Nf3 Nc6 Bc4 Nf6 d4 exd4 O-O Bc5 e5 d5 exf6 dxc4 Re1+ Be6 Ng5 Qd5 Nc3 Qf5 Nce4 O-O-O",
        {
          alts: [
            [
              "8.fxg7 Rg8 9.Bg5 (línea de Gutman y Bücker)",
              "e4 e5 Nf3 Nc6 Bc4 Nf6 d4 exd4 O-O Bc5 e5 d5 exf6 dxc4 fxg7 Rg8 Bg5 Be7 Bxe7 Kxe7",
              "Gutman y Bücker la analizaron y la consideran buena para el blanco; el motor la ve cerca de la igualdad. El negro suele responder 9...Be7.",
            ],
            [
              "5...Nxe4 (aceptar el gambito)",
              "e4 e5 Nf3 Nc6 Bc4 Nf6 d4 exd4 O-O Nxe4 Re1 d5 Bxd5 Qxd5 Nc3",
              "Si el negro toma en e4, Re1 y Bxd5 recuperan el peón y Nc3 aprovecha la clavada en la columna e. Igualdad con juego activo.",
            ],
          ],
          keys: [13, 17],
          plans: [
            "Usar la torre de e1 y el caballo de e4 para atacar e6 y c5, y avanzar g4 para expulsar a la dama negra.",
            "Enrocar largo, devolver material si hace falta y usar los peones de c4 y d4, que frenan al blanco.",
          ],
          traps: [
            [
              "e4 e5 Nf3 Nc6 Bc4 Nf6 d4 exd4 O-O Bc5 e5 d5 exf6 dxc4 Re1+ Be6 Ng5 Qxf6 Nxe6 fxe6 Qh5+",
              "9...Qxf6?? es la trampa clásica: Nxe6 fxe6 Qh5+ y Qxc5 gana el alfil.",
            ],
          ],
          games: [
            ["Vatter–Nunn, 1986 (½–½)", "Wikipedia: Max Lange Attack (partida completa)"],
          ],
          sources: [
            ["engine", "Stockfish 19, profundidad 18"],
            ["database", "Chess Cloud Database (chessdb.cn)", "https://www.chessdb.cn/"],
            [
              "book",
              "Wikipedia: Max Lange Attack",
              "https://en.wikipedia.org/wiki/Max_Lange_Attack",
            ],
          ],
          conf: "C",
        },
      ],
      [
        "El gambito Deutz",
        "Después de 4.O-O y 5.d4, la captura con el alfil lleva al gambito Deutz. f4 abre la columna f y Bg5 clava el caballo. La compensación es de iniciativa: con buena defensa, el negro queda algo mejor.",
        "e4 e5 Nf3 Nc6 Bc4 Bc5 O-O Nf6 d4 Bxd4 Nxd4 Nxd4 f4 d6 fxe5 dxe5 Bg5",
        {
          alts: [
            [
              "5...exd4 sin aceptar el sacrificio",
              "e4 e5 Nf3 Nc6 Bc4 Bc5 O-O Nf6 d4 exd4 e5 d5 exf6 dxc4 Re1+ Be6",
              "Si el negro toma con el peón, la partida transpone al Max Lange del capítulo 2.",
            ],
            [
              "5.d3: Italiana lenta",
              "e4 e5 Nf3 Nc6 Bc4 Bc5 O-O Nf6 d3 d6 c3",
              "Sin gambito, el plan es c3 y d4 con el desarrollo completo.",
            ],
          ],
          keys: [9],
          plans: [
            "Abrir la columna f, mantener la clavada de g5 y apuntar a f7 con Bc4.",
            "Devolver el peón si hace falta, jugar ...Be6 o ...Qe7 y enrocar largo.",
          ],
          sources: [
            ["engine", "Stockfish 19, profundidad 18"],
            ["database", "Chess Cloud Database (chessdb.cn)", "https://www.chessdb.cn/"],
            [
              "book",
              "Wikipedia: Italian Game, Deutz Gambit",
              "https://en.wikipedia.org/wiki/Italian_Game",
            ],
          ],
          conf: "C",
        },
      ],
      [
        "El Gambito Evans: 4.b4",
        "Ofreces el peón de b para ganar tiempo: c3 echa al alfil y d4 llega sin esfuerzo. Qb3 ataca f7 y b7. El negro puede devolver material y mantener la igualdad, pero tiene que encontrar varias jugadas seguidas.",
        "e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Ba5 d4 d6 Qb3 Qd7 dxe5 Bb6 a4 Na5 Qa2 Nxc4 Qxc4",
        {
          alts: [
            [
              "5...Be7: la defensa más sólida",
              "e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Be7 d4 Na5 Be2 exd4 Qxd4 Nf6 e5",
              "El alfil vuelve a cubrir el rey y ...Na5 ataca a tu alfil. Recupera el centro con la dama en d4 y avanza e5.",
            ],
            [
              "4...Bb6: rechazar el gambito",
              "e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bb6 a4 a6 Nc3 Nf6 Nd5",
              "El negro no toma. a4 gana espacio y amenaza a5; luego Nc3 y Nd5 ocupan el centro.",
            ],
          ],
          plans: [
            "Ba3 para impedir el enroque, Nbd2 y la torre a la columna b.",
            "...Nf6, devolver un peón y completar el desarrollo.",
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
              "Wikipedia: Evans Gambit",
              "https://en.wikipedia.org/wiki/Evans_Gambit",
              EXPANDED,
            ],
          ],
          conf: "B",
        },
      ],
      [
        "Contra 3...Nf6: d4 y 5.e5",
        "Con 4.d4 abres antes de enrocar. e5 ataca el caballo y ...d5 es la respuesta principal: el alfil clava en b5 y cambia en c6. Queda una lucha de estructura, con tu peón de e5 contra los peones negros doblados.",
        "e4 e5 Nf3 Nc6 Bc4 Nf6 d4 exd4 e5 d5 Bb5 Ne4 Nxd4 Bc5 Be3 Bd7 Bxc6 bxc6 O-O O-O Nd2 Nxd2 Qxd2",
        {
          alts: [
            [
              "5...Ne4 6.O-O",
              "e4 e5 Nf3 Nc6 Bc4 Nf6 d4 exd4 e5 Ne4 O-O d6 exd6 Nxd6 Bd5 Be7 Bxc6+ bxc6 Nxd4",
              "El caballo se mete en tu campo. Enroca sin miedo: Bd5 ataca c6 y recuperas el peón con posición igualada.",
            ],
            [
              "5...Ng4 6.O-O",
              "e4 e5 Nf3 Nc6 Bc4 Nf6 d4 exd4 e5 Ng4 O-O d6 exd6 Bxd6 Re1+ Kf8 h3 Nge5 Nbd2",
              "El caballo ataca e5, pero queda desviado. Re1+ obliga al rey a moverse a f8, y h3 echa al caballo.",
            ],
          ],
          plans: [
            "f4 y Nb3 para dominar c5; ataque en el ala de rey.",
            "...f6 o ...c5 para atacar el centro.",
          ],
          trans: ["También se llega desde el Gambito Escocés: 3.d4 exd4 4.Bc4 Nf6"],
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, EXPANDED],
            [
              "database",
              "Lichess: nombres de aperturas",
              "https://github.com/lichess-org/chess-openings",
              EXPANDED,
            ],
          ],
          conf: "B",
        },
      ],
    ],
  }),
  course({
    id: "ruy-lopez",
    name: "Española: presión y centro",
    category: "white",
    side: "white",
    levels: ["intermediate", "advanced"],
    elo: "1200–2200",
    tags: ["1.e4", "e5", "d4 temprano"],
    summary:
      "La Española completa para blancas: la Cerrada y la Abierta, la ruptura rápida con d4, y qué hacer contra la Jaenisch, la Berlinesa, la Steinitz y otras respuestas menos frecuentes.",
    chapters: [
      [
        "El empuje d4 contra 3...a6",
        "En lugar de la maniobra lenta con Re1 y c3, las blancas rompen el centro con 5.d4. Tras los cambios, e5 gana espacio y el caballo salta a f5. Está igualado: la ventaja es práctica, con posiciones abiertas y menos teoría.",
        "e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 d4 exd4 O-O Be7 e5 Ne4 Nxd4 O-O Nf5",
        {
          alts: [
            [
              "5...b5 6.Bb3 exd4 (otro orden)",
              "e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 d4 b5 Bb3 exd4 e5 Ne4 Nxd4",
              "El negro gana espacio en el flanco de dama antes de tomar en d4; el blanco sigue con e5 y recupera el peón con el caballo.",
            ],
            [
              "5...Nxe4 en lugar de ...exd4",
              "e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 d4 Nxe4 O-O Be7 Re1",
              "Tomar en e4 permite enroque y Re1 con presión sobre el caballo y el peón de e5: algo mejor para el blanco.",
            ],
          ],
          keys: [9],
          plans: [
            "Mantener el caballo de f5, cambiarlo por el alfil de e7 si conviene y sostener e5 con Re1 o f4.",
            "Atacar e5 con ...d5 o ...d6 y activar el alfil de c8.",
          ],
          trans: [
            "Con 5...exd4 6.O-O Be7 7.e5 Ne4 se llega a la misma posición desde el orden 5.O-O Be7 6.d4",
          ],
          sources: [
            ["engine", "Stockfish 19, profundidad 18"],
            ["database", "Chess Cloud Database (chessdb.cn)", "https://www.chessdb.cn/"],
            ["book", "Teoría estándar de la Española: 5.d4 contra 3...a6"],
          ],
          conf: "B",
        },
      ],
      [
        "Contra la Jaenisch: 3...f5",
        "El contragambito más directo, también llamado Schliemann. 4.Nc3 es la respuesta más ambiciosa: entrega el caballo en c6 a cambio de una ventaja de material temporal y exige saber teoría. La línea principal llega hasta 13...Be6 con una ventaja blanca mínima.",
        "e4 e5 Nf3 Nc6 Bb5 f5 Nc3 fxe4 Nxe4 d5 Nxe5 dxe4 Nxc6 Qg5 Qe2 Nf6 f4 Qxf4 Ne5+ c6 d4 Qh4+ g3 Qh3 Bc4 Be6",
        {
          alts: [
            [
              "4.d3 (línea tranquila)",
              "e4 e5 Nf3 Nc6 Bb5 f5 d3 fxe4 dxe4 Nf6 O-O",
              "4.d3 defiende e4 y evita las complicaciones de 4.Nc3. En los últimos años se juega más. El negro desarrolla con ...Bc5 o ...d6.",
            ],
            [
              "4.exf5?! y el contragolpe ...e4",
              "e4 e5 Nf3 Nc6 Bb5 f5 exf5 e4 Qe2 Qe7",
              "Tomar el peón se considera inferior: ...e4 ataca el caballo de f3 y, tras 5.Qe2 Qe7, el negro sigue con ...Nf6 y recupera f5 con buen juego.",
            ],
          ],
          keys: [9, 15, 21],
          plans: [
            "Aprovechar el rey negro sin enrocar con Bf4 y O-O-O, y el caballo fuerte de e5.",
            "Usar el peón de e4, la columna f y el desarrollo rápido; ...O-O-O o ...Bd6 contra el caballo de e5.",
          ],
          sources: [
            ["engine", "Stockfish 19, profundidad 18"],
            ["database", "Chess Cloud Database (chessdb.cn)", "https://www.chessdb.cn/"],
            [
              "book",
              "Wikibooks: Ruy Lopez 3...f5 (Jaenisch / Schliemann)",
              "https://en.wikibooks.org/wiki/Chess_Opening_Theory/1._e4/1...e5/2._Nf3/2...Nc6/3._Bb5/3...f5",
            ],
          ],
          conf: "C",
        },
      ],
      [
        "Contra la Berlinesa: 3...Nf6",
        "Con d3 y c3 las blancas evitan el final de la Berlinesa y mantienen las damas. Reservan Re1, Nbd2 y la ruptura d4; el negro responde con ...d6 y ...Ne7 o ...a6. Ventaja blanca mínima.",
        "e4 e5 Nf3 Nc6 Bb5 Nf6 d3 Bc5 c3 O-O O-O d6 Re1",
        {
          alts: [
            [
              "3...a6 primero (transposición)",
              "e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 d3 b5 Bb3 Bc5 c3 d6 O-O",
              "El mismo esquema con el alfil en b3; el negro gana espacio en el flanco de dama.",
            ],
            [
              "4.O-O y la Berlinesa abierta",
              "e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6 Bxc6 dxc6 dxe5 Nf5",
              "La línea principal: se cambian las damas y se llega al final del Muro de Berlín, donde el blanco tiene más espacio y el negro la pareja de alfiles y una posición muy sólida.",
            ],
          ],
          keys: [7],
          plans: [
            "Nbd2-f1-g3, h3 y la ruptura d4 cuando el centro esté preparado.",
            "...Ne7-g6 y ...c6 para expulsar al alfil, y ...d5 en cuanto se pueda.",
          ],
          games: [
            [
              "Kramnik–Kasparov, Campeonato del Mundo 2000: el Muro de Berlín",
              "Wikibooks: Berlin defence (historia)",
            ],
          ],
          sources: [
            ["engine", "Stockfish 19, profundidad 18"],
            ["database", "Chess Cloud Database (chessdb.cn)", "https://www.chessdb.cn/"],
            [
              "book",
              "Wikibooks: Ruy Lopez 3...Nf6 (Berlin defence)",
              "https://en.wikibooks.org/wiki/Chess_Opening_Theory/1._e4/1...e5/2._Nf3/2...Nc6/3._Bb5/3...Nf6",
            ],
          ],
          conf: "C",
        },
      ],
      [
        "La Cerrada: c3, h3 y d4",
        "Es la línea clásica de la Española. El blanco prepara d4 con c3, y juega antes h3 para que no llegue ...Bg4. En la variante Chigorin el negro echa al alfil con ...Na5 y gana espacio con ...c5; a cambio, su caballo queda lejos y tendrá que volver.",
        "e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3 O-O h3 Na5 Bc2 c5 d4 Qc7 Nbd2",
        {
          alts: [
            [
              "9...Nb8: la Breyer",
              "e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3 O-O h3 Nb8 d4 Nbd7 Nbd2 Bb7 Bc2",
              "El caballo vuelve para salir por d7, sostener e5 y dejar libre la diagonal del alfil de b7. Es sólida: el blanco sigue con Nf1 y Ng3 y conserva algo más de espacio.",
            ],
            [
              "9...Bb7: la Zaitsev",
              "e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3 O-O h3 Bb7 d4 Re8 Nbd2 Bf8 a4",
              "El negro presiona e4 con el alfil y la torre de e8. El blanco sostiene el centro con Nbd2 y golpea en el otro flanco con a4.",
            ],
          ],
          plans: [
            "Nf1-g3 o Nf1-e3 hacia d5 y f5; cerrar con d5 cuando el caballo negro siga en a5.",
            "Traer el caballo de a5 por c6 o b7, sostener e5 y buscar juego en la columna c.",
          ],
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, RECHECKED],
            [
              "database",
              "Lichess: nombres de aperturas",
              "https://github.com/lichess-org/chess-openings", RECHECKED,
            ],
            ["book", "Wikipedia: Ruy Lopez", "https://en.wikipedia.org/wiki/Ruy_Lopez", RECHECKED],
          ],
          conf: "B",
        },
      ],
      [
        "La Abierta: 5...Nxe4",
        "El negro toma en e4 y busca piezas activas en lugar de defender. El blanco no recupera el peón enseguida: 6.d4 abre el centro, y con dxe5 y c3 presiona el peón de d5. La jugada Nd4 ofrece el peón de e5 a cambio de iniciativa y del avance f4.",
        "e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Nxe4 d4 b5 Bb3 d5 dxe5 Be6 Nbd2 Nc5 c3 Be7 Bc2 O-O Nd4",
        {
          alts: [
            [
              "6...exd4: la variante de Riga",
              "e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Nxe4 d4 exd4 Re1 d5 Nxd4 Bd6 Nxc6 Bxh2+ Kh1 Qh4 Rxe4+ dxe4 Qd8+ Qxd8 Nxd8+ Kxd8 Kxh2",
              "El negro acepta el segundo peón y sacrifica en h2. Hay que contestar 10.Kh1!, porque 10.Kxh2 permite jaque continuo. Después de los cambios, el alfil y el caballo blancos valen más que la torre y los peones.",
            ],
            [
              "9...Bc5 y el salto Ng5",
              "e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Nxe4 d4 b5 Bb3 d5 dxe5 Be6 Nbd2 Bc5 Nxe4 dxe4 Bxe6 fxe6 Ng5",
              "Con el alfil en c5 el blanco cambia en e4 y salta a g5: ataca e6 y e4 a la vez. La posición es muy concreta y el negro puede sostenerse.",
            ],
          ],
          plans: [
            "Nd4 con f4, o cambiar en e6 y presionar d5; el alfil de c2 apunta a h7.",
            "...Nxe5 si se puede, ...Nxb3 para quitar el alfil y ...c5 para mover los peones centrales.",
          ],
          games: [
            [
              "José Raúl Capablanca–Edward Lasker, Nueva York 1915, variante de Riga",
              "Wikipedia: Ruy Lopez",
            ],
          ],
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, RECHECKED],
            [
              "database",
              "Lichess: nombres de aperturas",
              "https://github.com/lichess-org/chess-openings", RECHECKED,
            ],
            ["book", "Wikipedia: Ruy Lopez", "https://en.wikipedia.org/wiki/Ruy_Lopez", RECHECKED],
          ],
          conf: "B",
        },
      ],
      [
        "Contra 3...d6: la Steinitz antigua",
        "El negro sostiene e5 con un peón y acepta una posición estrecha. El blanco juega d4 de inmediato. Si el negro cambia en d4, Bxc6 dobla sus peones, Qf3 y e5 abren el centro antes de que enroque y el blanco queda claramente mejor.",
        "e4 e5 Nf3 Nc6 Bb5 d6 d4 exd4 Nxd4 Bd7 Nc3 Nf6 Bxc6 bxc6 Qf3 Be7 e5 dxe5 Nxc6",
        {
          alts: [
            [
              "3...Nd4: la variante Bird",
              "e4 e5 Nf3 Nc6 Bb5 Nd4 Nxd4 exd4 O-O Bc5 d3 c6 Ba4",
              "El negro cambia caballos y clava una cuña en d4. El blanco enroca, juega d3 y conserva una estructura mejor.",
            ],
            [
              "4...Bd7 sin cambiar en d4",
              "e4 e5 Nf3 Nc6 Bb5 d6 d4 Bd7 Nc3 Nf6 Bxc6 Bxc6 Qd3",
              "Si el negro mantiene la tensión, Bxc6 y Qd3 obligan a decidir en el centro. El blanco gana espacio.",
            ],
            [
              "3...Nge7: la defensa Cozio",
              "e4 e5 Nf3 Nc6 Bb5 Nge7 O-O g6 c3 Bg7 d4 exd4 cxd4 d5 exd5 Nxd5 Re1+ Be6 Bg5 Qd6 Nbd2",
              "El caballo evita los peones doblados, pero bloquea al alfil de f8. Con c3 y d4 el blanco abre el centro con ventaja pequeña.",
            ],
          ],
          plans: [
            "Abrir el centro con e5 y colocar las piezas en e4 y f4 antes del enroque negro.",
            "Cambiar piezas, devolver un peón si hace falta y enrocar cuanto antes.",
          ],
          traps: [
            [
              "e4 e5 Nf3 Nc6 Bb5 d6 d4 Bd7 Nc3 Nf6 O-O Be7 Re1 O-O Bxc6 Bxc6 dxe5 dxe5 Qxd8 Raxd8 Nxe5",
              "La trampa de Tarrasch: enrocar con el peón de e5 atacado pierde material. Tras 8.Bxc6 y los cambios, Nxe5 gana el peón, y si el negro recupera en e4 su caballo queda clavado en la columna e.",
            ],
          ],
          games: [
            [
              "Siegbert Tarrasch–Georg Marco, Dresde 1892: la trampa completa",
              "Wikipedia: Ruy Lopez, Tarrasch Trap",
            ],
          ],
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, RECHECKED],
            [
              "database",
              "Lichess: nombres de aperturas",
              "https://github.com/lichess-org/chess-openings", RECHECKED,
            ],
            [
              "book",
              "Wikipedia: Ruy Lopez, Tarrasch Trap",
              "https://en.wikipedia.org/wiki/Ruy_Lopez,_Tarrasch_Trap", RECHECKED,
            ],
          ],
          conf: "B",
        },
      ],
    ],
  }),
  course({
    id: "danish",
    name: "Gambitos Danés y Göring",
    category: "white",
    side: "white",
    levels: ["beginner", "intermediate"],
    elo: "600–1800",
    tags: ["gambito", "1.e4", "e5", "C21"],
    summary:
      "Dos peones por desarrollo y dos alfiles apuntando al flanco de rey. Con buena defensa el negro iguala o queda mejor: es un arma práctica para partidas rápidas.",
    chapters: [
      [
        "El gambito de los dos peones",
        "Las blancas entregan los peones de c3 y b2 para colocar los alfiles en c4 y b2. El negro devuelve material con 5...d5, la defensa Schlechter: tras 7.Bxf7+ y la recuperación de la dama con ...Bb4+, el material queda igualado y se juega un final. La mayoría de los teóricos lo valora como igualdad.",
        "e4 e5 d4 exd4 c3 dxc3 Bc4 cxb2 Bxb2 d5 Bxd5 Nf6 Bxf7+ Kxf7 Qxd8 Bb4+ Qd2 Bxd2+ Nxd2 c6",
        {
          alts: [
            [
              "5...Nf6, la defensa que prefiere el motor",
              "e4 e5 d4 exd4 c3 dxc3 Bc4 cxb2 Bxb2 Nf6",
              "El negro conserva los dos peones y desarrolla. Objetivamente es la prueba más seria: el motor prefiere al negro.",
            ],
            [
              "7.Bxd5 sin sacrificar en f7",
              "e4 e5 d4 exd4 c3 dxc3 Bc4 cxb2 Bxb2 d5 Bxd5 Nf6",
              "Sin Bxf7+, el blanco sigue con un peón de menos y juego activo de alfiles. Posición equilibrada.",
            ],
          ],
          keys: [11, 13],
          plans: [
            "Desarrollar con Ngf3 y f4, activar las torres y usar la mayoría de peones del flanco de rey.",
            "Jugar el final: la mayoría de peones del flanco de dama es la baza a largo plazo.",
          ],
          trans: [
            "3...d5 sin aceptar es el capítulo 2",
            "Con Nf3 y ...Nc6 se llega al gambito Göring (capítulo 3)",
          ],
          games: [
            [
              "Londres–Edimburgo, partida por correspondencia, 1824: el antecedente de la idea",
              "Wikipedia: Danish Gambit",
            ],
            [
              "Martin Severin From jugó el gambito en el torneo de París de 1867 y suele llevarse el crédito de la apertura",
              "Wikipedia: Danish Gambit",
            ],
          ],
          sources: [
            ["engine", "Stockfish 19, profundidad 18"],
            ["database", "Chess Cloud Database (chessdb.cn)", "https://www.chessdb.cn/"],
            [
              "book",
              "Wikipedia: Danish Gambit (C21)",
              "https://en.wikipedia.org/wiki/Danish_Gambit",
            ],
          ],
          conf: "B",
        },
      ],
      [
        "Contra 3...d5 (rechazo central)",
        "Es la defensa Sörensen: el negro devuelve el peón y ocupa el centro. El juego se vuelve posicional, con un peón blanco aislado en d4 y desarrollo activo. Igualdad.",
        "e4 e5 d4 exd4 c3 d5 exd5 Qxd5 cxd4 Nc6 Nf3 Bg4 Be2",
        {
          keys: [9],
          plans: [
            "Enrocar, Nc3 con ganancia de tiempo sobre la dama y d5 en el momento justo.",
            "...Bb4+ y ...O-O-O con presión sobre d4; cambiar piezas para llegar a un final contra el peón aislado.",
          ],
          sources: [
            ["engine", "Stockfish 19, profundidad 18"],
            ["database", "Chess Cloud Database (chessdb.cn)", "https://www.chessdb.cn/"],
            [
              "book",
              "Wikipedia: Danish Gambit, 3...d5",
              "https://en.wikipedia.org/wiki/Danish_Gambit",
            ],
          ],
          conf: "B",
        },
      ],
      [
        "El gambito Göring",
        "Con 2.Nf3 y 3.d4 se llega al gambito Göring: las blancas entregan un peón y recuperan en c3 con el caballo, ya desarrolladas. Bc4 y Qb3 atacan f7. Contra ...Be7 el blanco queda mejor; la defensa más seria es ...Bb4.",
        "e4 e5 Nf3 Nc6 d4 exd4 c3 dxc3 Nxc3 d6 Bc4 Be7 Qb3",
        {
          alts: [
            [
              "4...Nf6 en lugar de ...d6",
              "e4 e5 Nf3 Nc6 d4 exd4 c3 Nf6",
              "El negro desarrolla en lugar de tomar en c3. El blanco avanza e5 o recupera en d4, con juego equilibrado.",
            ],
          ],
          keys: [7, 13],
          plans: [
            "Qb3 y Bxf7+ si el negro se descuida, enroque corto y presión en las columnas abiertas.",
            "...Na5 para cambiar el alfil de c4, ...Nf6 y enroque; el peón de más se nota en el final.",
          ],
          games: [
            [
              "Carl Theodor Göring introdujo este gambito en la práctica de maestros en 1872",
              "Wikipedia: Scotch Game",
            ],
          ],
          sources: [
            ["engine", "Stockfish 19, profundidad 18"],
            ["database", "Chess Cloud Database (chessdb.cn)", "https://www.chessdb.cn/"],
            [
              "book",
              "Wikipedia: Danish Gambit, Gambito Goring",
              "https://en.wikipedia.org/wiki/Danish_Gambit",
            ],
            ["book", "Wikipedia: Scotch Game", "https://en.wikipedia.org/wiki/Scotch_Game"],
          ],
          conf: "B",
        },
      ],
      [
        "Un solo peón: 4.Nxc3",
        "Si dos peones te parecen demasiado, toma en c3 con el caballo. Desarrollas una pieza, Bc4 y Qb3 atacan f7, y Ng5 obliga al negro a defenderse con exactitud. Bb5 y f4 mantienen la iniciativa.",
        "e4 e5 d4 exd4 c3 dxc3 Nxc3 Nc6 Bc4 d6 Nf3 Nf6 Qb3 Qd7 Ng5 Ne5 Bb5 c6 f4",
        {
          alts: [
            [
              "4...Bb4: la clavada",
              "e4 e5 d4 exd4 c3 dxc3 Nxc3 Bb4 Bc4 Bxc3+ bxc3 d6 Qb3 Qe7 Ne2",
              "El negro cambia en c3 y te deja la pareja de alfiles. Qb3 ataca f7 y Ne2 prepara el enroque.",
            ],
          ],
          plans: [
            "Enroque, Be3 y f4-f5; presión continua sobre f7.",
            "...h6, ...Be7 y cambiar damas; el peón de más cuenta en el final.",
          ],
          trans: ["Es el mismo esquema del gambito Göring, con la dama y el alfil en los mismos puntos"],
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, EXPANDED],
            [
              "database",
              "Lichess: nombres de aperturas",
              "https://github.com/lichess-org/chess-openings",
              EXPANDED,
            ],
            ["book", "Wikipedia: Danish Gambit", "https://en.wikipedia.org/wiki/Danish_Gambit"],
          ],
          conf: "B",
        },
      ],
      [
        "Cuando el negro no toma en c3",
        "Tres formas de rechazar. Con ...Ne7 el negro prepara ...d5 y juega contra tu peón aislado de d4. Desarrolla normal, cubre el jaque con Bd2 y usa la columna e: la posición está igualada.",
        "e4 e5 d4 exd4 c3 Ne7 cxd4 d5 exd5 Nxd5 Nc3 Bb4 Bd2 O-O Nf3",
        {
          alts: [
            [
              "3...Qe7: atacar e4",
              "e4 e5 d4 exd4 c3 Qe7 cxd4 Qxe4+ Be3 Bb4+ Nc3 d5 Ne2",
              "El negro toma el peón con jaque. Be3 y Nc3 desarrollan ganando tiempos a la dama, y eso compensa el material.",
            ],
            [
              "3...d3: devolver el peón",
              "e4 e5 d4 exd4 c3 d3 Bxd3 d6 Nf3 Nc6 O-O",
              "El negro evita complicaciones. Bxd3, Nf3 y enroque te dan un centro mejor sin haber arriesgado nada.",
            ],
          ],
          plans: [
            "Piezas activas alrededor del peón de d4: Bd3, Re1 y Ne5.",
            "Bloquear d5 y cambiar piezas menores.",
          ],
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, EXPANDED],
            [
              "database",
              "Lichess: nombres de aperturas",
              "https://github.com/lichess-org/chess-openings",
              EXPANDED,
            ],
            ["book", "Wikipedia: Danish Gambit", "https://en.wikipedia.org/wiki/Danish_Gambit"],
          ],
          conf: "B",
        },
      ],
    ],
  }),
  course({
    id: "e4-sicilian",
    name: "Siciliana: el gambito de flanco 2.a3",
    category: "white",
    side: "white",
    levels: ["intermediate"],
    elo: "900–2100",
    tags: ["Siciliana", "Mengarini", "2.a3"],
    summary:
      "Un sistema con 2.a3 y b4, la variante Mengarini, que evita la teoría de las líneas principales. Es un gambito del ala preparado: práctico, poco explorado y objetivamente igualado.",
    chapters: [
      [
        "La Mengarini: 2.a3 y 3.b4",
        "2.a3 prepara b4: si el negro toma dos veces, el blanco gana tiempos con c3 y d4 y ocupa el centro. Entrega el peón b a cambio de centro y desarrollo. La compensación es real, pero no da ventaja.",
        "e4 c5 a3 Nc6 b4 cxb4 axb4 Nxb4 c3 Nc6 d4 d5 exd5 Qxd5 Na3",
        {
          alts: [
            [
              "2...d5 en lugar de 2...Nc6",
              "e4 c5 a3 d5 exd5 Qxd5 Nc3 Qd8 Nf3 Nf6 d4 cxd4 Qxd4 Qxd4 Nxd4",
              "Si el negro golpea el centro primero, la partida va al capítulo 3. Con la dama en d8, d4 abre el centro y el blanco llega a un final con más desarrollo.",
            ],
            [
              "2...g6: doble fianchetto blanco",
              "e4 c5 a3 g6 Nc3 Bg7 g3 d6 Bg2 Nc6 Nge2",
              "Contra el fianchetto, el plan bueno es g3 y Bg2 (capítulo 2). Empujar b4 aquí no funciona igual de bien.",
            ],
          ],
          keys: [5, 7, 14],
          plans: [
            "Desarrollar con Nxa3, Bc4 y Nf3, y usar la columna a abierta y la dama negra expuesta en d5.",
            "Aceptar el peón, devolverlo si hace falta y contestar con ...d5 y desarrollo rápido.",
          ],
          trans: ["2.b4 directamente es el gambito del ala; 2.a3 lo prepara"],
          sources: [
            ["engine", "Stockfish 19, profundidad 18"],
            ["database", "Chess Cloud Database (chessdb.cn)", "https://www.chessdb.cn/"],
            [
              "book",
              "Wikipedia: Sicilian Defence (sistemas anti-Sicilianas)",
              "https://en.wikipedia.org/wiki/Sicilian_Defence",
            ],
          ],
          conf: "B",
        },
      ],
      [
        "Contra 2...g6: doble fianchetto, no b4",
        "El fianchetto negro cambia el plan: con el alfil en g7, 3.b4 abre la gran diagonal para el negro. Lo correcto es Nc3, g3 y Bg2, una Siciliana Cerrada donde a3 es una jugada útil. Posición cerca de la igualdad.",
        "e4 c5 a3 g6 Nc3 Bg7 g3 d6 Bg2 Nc6 Nge2",
        {
          alts: [
            [
              "3.b4?! (la línea que no funciona)",
              "e4 c5 a3 g6 b4 Bg7 Nc3 Nf6 Nf3 O-O Bb2 d6 d4 cxd4 Nxd4",
              "El blanco abre el flanco de dama antes de tiempo. El negro enroca y ataca el centro, y queda claramente mejor. Se estudia para saber qué evitar.",
            ],
          ],
          keys: [5, 9],
          plans: [
            "Enrocar, d3 y f4 con ataque en el flanco de rey, o Nd5 cuando el negro no pueda expulsarlo.",
            "Expansión con ...Rb8 y ...b5, que a3 no impide, y control de d4.",
          ],
          trans: ["Es una Siciliana Cerrada con a3 incluido"],
          sources: [
            ["engine", "Stockfish 19, profundidad 18"],
            ["database", "Chess Cloud Database (chessdb.cn)", "https://www.chessdb.cn/"],
            [
              "book",
              "Wikipedia: Sicilian Defence (fianchetto negro)",
              "https://en.wikipedia.org/wiki/Sicilian_Defence",
            ],
          ],
          conf: "A",
        },
      ],
      [
        "Contra 2...d5",
        "El negro ataca e4 de inmediato; las blancas cambian en d5 y Nc3 gana un tiempo sobre la dama. Con ...Qd8 el blanco puede desarrollarse con d3, Nf3, Be2 y enroque: la partida queda igualada. Jugar d4 enseguida también es posible y lleva a posiciones más abiertas.",
        "e4 c5 a3 d5 exd5 Qxd5 Nc3 Qd8 d3 Nf6 Nf3 e6",
        {
          alts: [
            [
              "4...Qd6 en lugar de 4...Qd8",
              "e4 c5 a3 d5 exd5 Qxd5 Nc3 Qd6 d4 Nf6 Nb5 Qb6 dxc5",
              "La dama en d6 se expone a d4 y Nb5: el blanco gana tiempo y material. Por eso la principal es ...Qd8.",
            ],
            [
              "5.d3 y desarrollo tranquilo",
              "e4 c5 a3 d5 exd5 Qxd5 Nc3 Qd8 d3 Nf6 Nf3 e6",
              "Sin d4 inmediato, el blanco desarrolla y enroca: posición igualada.",
            ],
          ],
          keys: [5, 9],
          plans: [
            "Be2 o g3, enroque, Bf4 y Re1; la ruptura d4 llega cuando las piezas estén fuera.",
            "Completar el desarrollo con ...Be7 y ...Nc6 y controlar d4.",
          ],
          trans: ["Se parece a una Escandinava en la que el negro ya ha jugado ...c5"],
          sources: [
            ["engine", "Stockfish 19, profundidad 18"],
            ["database", "Chess Cloud Database (chessdb.cn)", "https://www.chessdb.cn/"],
            [
              "book",
              "Wikipedia: Sicilian Defence, 2...d5",
              "https://en.wikipedia.org/wiki/Sicilian_Defence",
            ],
          ],
          conf: "C",
        },
      ],
      [
        "Contra 2...e6: b4 y centro completo",
        "El negro acepta el peón con el alfil y tiene que gastar tiempo en retirarlo. c3 y d4 construyen un centro completo, y e5 gana espacio. La torre de a1 ya tiene la columna abierta.",
        "e4 c5 a3 e6 b4 cxb4 axb4 Bxb4 c3 Be7 d4 d5 e5 Nh6 Bd3",
        {
          alts: [
            [
              "3...b6: no aceptar",
              "e4 c5 a3 e6 b4 b6 Bb2 Bb7 Nc3 d6 Nf3 Nf6 d4",
              "El negro fianchetta. Bb2 y Nc3 desarrollan, y d4 abre el centro cuando tengas todas las piezas listas.",
            ],
          ],
          plans: [
            "Bd3, Nf3 y enroque; ataque en el ala de rey con el peón de e5.",
            "...Bd7, ...Nc6 y ...f6 para romper la cadena.",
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
          conf: "B",
        },
      ],
      [
        "Contra 2...e5, 2...Nf6 y 2...d6",
        "Si el negro cierra con ...e5, 3.b4 pierde fuerza. Bc4 domina la diagonal de f7, Nc3 controla d5 y tu peón de a3 sirve para retirar el alfil a a2. Es una Italiana cómoda con las piezas bien colocadas.",
        "e4 c5 a3 e5 Bc4 Nc6 Nc3 Nf6 d3 Be7 Nge2 O-O O-O",
        {
          alts: [
            [
              "2...Nf6 3.e5",
              "e4 c5 a3 Nf6 e5 Nd5 Nf3 Nc6 Bc4 Nb6 Bb5 g6 O-O Bg7 Re1",
              "Avanza y trata la posición como una Alapin. El alfil clava en b5 y Re1 sostiene el peón de e5.",
            ],
            [
              "2...d6: a la Siciliana abierta",
              "e4 c5 a3 d6 Nf3 Nf6 Nc3 Nc6 d4 cxd4 Nxd4 e6 Be3",
              "Juega Nf3, Nc3 y d4: llegas a una Siciliana normal en la que a3 impide ...Bb4 y ...Nb4.",
            ],
          ],
          plans: [
            "Ba2, h3 y f4; el salto Nd5 llega cuando convenga.",
            "...Be6 para cambiar el alfil de c4, o ...Na5.",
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
          conf: "B",
        },
      ],
    ],
  }),
  course({
    id: "e4-parts3",
    name: "1.e4 contra Caro-Kann, Francesa y Pirc",
    category: "white",
    side: "white",
    levels: ["intermediate"],
    elo: "900–2100",
    tags: ["Caro-Kann", "Francesa", "Pirc", "escandinava"],
    summary:
      "Cierre del repertorio de 1.e4: respuestas directas contra la Caro-Kann, la Francesa, la Pirc/Moderna y la Escandinava.",
    chapters: [
      [
        "Contra la Caro-Kann: 3.Nc3 y 4.Nxe4",
        "La captura en e4 es la línea más natural. Ng3 y h4 ganan tiempo y espacio contra el alfil, y h5 lo deja en h7. Ventaja blanca pequeña.",
        "e4 c6 d4 d5 Nc3 dxe4 Nxe4 Bf5 Ng3 Bg6 h4 h6 Nf3 e6 h5",
        {
          alts: [
            [
              "5...Nd7 (orden alternativo)",
              "e4 c6 d4 d5 Nc3 dxe4 Nxe4 Bf5 Ng3 Bg6 h4 h6 Nf3 Nd7 h5 Bh7 Bd3 Bxd3 Qxd3 e6",
              "El negro impide Ne5 con el caballo en d7 antes de ...e6. El blanco cambia alfiles con Bd3 y Qxd3 y puede enrocar largo.",
            ],
          ],
          keys: [9, 13],
          plans: [
            "Bd3 para cambiar el alfil de h7, Bd2 o Bf4 y enroque largo.",
            "...Nf6, ...Nbd7 y ...c5 contra el centro; el final suele ser cómodo.",
          ],
          sources: [
            ["engine", "Stockfish 19, profundidad 18"],
            ["database", "Chess Cloud Database (chessdb.cn)", "https://www.chessdb.cn/"],
            [
              "book",
              "Wikipedia: Caro-Kann Defence, Classical Variation",
              "https://en.wikipedia.org/wiki/Caro%E2%80%93Kann_Defence",
            ],
          ],
          conf: "C",
        },
      ],
      [
        "Contra la Francesa: 3.Nc3 y 4.e5",
        "El avance e5 gana espacio y fija el centro. f4 y Nf3 sostienen la cadena mientras el alfil de c8 sigue encerrado: es la variante Steinitz. Ventaja blanca pequeña.",
        "e4 e6 d4 d5 Nc3 Nf6 e5 Nfd7 f4 c5 Nf3 Nc6 Be3",
        {
          alts: [
            [
              "6...cxd4 en lugar de 6...Nc6",
              "e4 e6 d4 d5 Nc3 Nf6 e5 Nfd7 f4 c5 Nf3 cxd4 Nb5",
              "El negro cambia en d4 antes de desarrollar; Nb5 apunta a d6 y el blanco recupera el peón con buen juego.",
            ],
          ],
          keys: [9],
          plans: [
            "Be3, Qd2 y enroque largo, o dxc5 y Bd3; ataque con f5 cuando esté preparado.",
            "Presionar d4 con ...cxd4, ...Bc5 y ...Qb6, y expansión con ...a6 y ...b5.",
          ],
          sources: [
            ["engine", "Stockfish 19, profundidad 18"],
            ["database", "Chess Cloud Database (chessdb.cn)", "https://www.chessdb.cn/"],
            [
              "book",
              "Wikipedia: French Defence, Steinitz Variation",
              "https://en.wikipedia.org/wiki/French_Defence",
            ],
          ],
          conf: "C",
        },
      ],
      [
        "Contra la Pirc y la Moderna",
        "Es el Ataque 150: Be3, Qd2, f3 y enroque largo para atacar en el flanco de rey mientras el negro fianchetta. La alternativa con 6.Nf3 y Bd3 es más tranquila y al motor le gusta algo más.",
        "e4 d6 d4 Nf6 Nc3 g6 Be3 Bg7 Qd2 c6 f3 b5 O-O-O",
        {
          alts: [
            [
              "6.Nf3 en lugar de 6.f3",
              "e4 d6 d4 Nf6 Nc3 g6 Be3 Bg7 Qd2 c6 Nf3 b5 Bd3 Nbd7",
              "Desarrollo sin debilitar e3: Bd3 protege e4 y deja elegir el enroque según lo que haga el negro.",
            ],
          ],
          keys: [11],
          plans: [
            "Bh6 para cambiar el alfil de g7 y h4-h5 si el negro enroca corto.",
            "...b5, ...Nbd7 y ...Qa5 contra el enroque largo; retrasar el enroque corto.",
          ],
          sources: [
            ["engine", "Stockfish 19, profundidad 18"],
            ["database", "Chess Cloud Database (chessdb.cn)", "https://www.chessdb.cn/"],
            [
              "book",
              "Wikipedia: Pirc Defence, Austrian Attack",
              "https://en.wikipedia.org/wiki/Pirc_Defence",
            ],
          ],
          conf: "C",
        },
      ],
      [
        "Contra la Escandinava",
        "Después de 2.exd5 Qxd5 3.Nc3, la dama negra pierde un tiempo. d4, Nf3 y Bc4 dan un centro con espacio y desarrollo libre. Ventaja blanca pequeña.",
        "e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3 Bf5 Bc4 e6 O-O",
        {
          alts: [
            [
              "3...Qd6 en lugar de ...Qa5",
              "e4 d5 exd5 Qxd5 Nc3 Qd6 d4 Nf6 Nf3 a6 g3 b5 Bg2 Bb7 O-O e6 Ne5",
              "Es la variante con la dama en d6. El negro prepara ...b5 y ...Bb7; el blanco responde con g3 y Bg2, que se opone al alfil de b7, enroca y centraliza el caballo en e5. Después puede ganar un tiempo con Bf4 contra la dama.",
            ],
          ],
          keys: [5],
          plans: [
            "Bd2 con ideas de descubierta contra la dama de a5, Re1 y Ne5.",
            "...c6 para dar retirada a la dama, ...Nbd7 y una estructura muy sólida.",
          ],
          sources: [
            ["engine", "Stockfish 19, profundidad 18"],
            ["database", "Chess Cloud Database (chessdb.cn)", "https://www.chessdb.cn/"],
            [
              "book",
              "Wikipedia: Scandinavian Defence",
              "https://en.wikipedia.org/wiki/Scandinavian_Defense",
            ],
          ],
          conf: "C",
        },
      ],
      [
        "Contra la Francesa Winawer: 3...Bb4",
        "El negro clava y cambia en c3. Pierdes la estructura, pero ganas la pareja de alfiles y espacio. Qg4 ataca g7 en cuanto el alfil deja de defenderla; si el negro enroca, Bd3 y Qh4 apuntan a h7.",
        "e4 e6 d4 d5 Nc3 Bb4 e5 c5 a3 Bxc3+ bxc3 Ne7 Qg4 O-O Bd3 f5 exf6 Rxf6 Bg5 Rf7 Qh4",
        {
          alts: [
            [
              "7...Qc7: el peón envenenado",
              "e4 e6 d4 d5 Nc3 Bb4 e5 c5 a3 Bxc3+ bxc3 Ne7 Qg4 Qc7 Qxg7 Rg8 Qxh7 cxd4 Ne2 Nbc6 f4",
              "El negro entrega g7 y h7 y abre el centro. Tras Ne2 y f4 tu rey está seguro y tienes un peón pasado en h.",
            ],
            [
              "3...dxe4: la Rubinstein",
              "e4 e6 d4 d5 Nc3 dxe4 Nxe4 Nd7 Nf3 Ngf6 Nxf6+ Nxf6 Bd3 c5 O-O",
              "El negro cambia y busca una posición sin debilidades. Nf3, Bd3 y enroque te dejan algo más de espacio.",
            ],
          ],
          plans: [
            "Nf3, enroque y ataque en el ala de rey; el alfil negro de casillas oscuras ya no está.",
            "...c4 o ...cxd4, y presión sobre c3 y a3.",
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
              "Wikipedia: French Defence",
              "https://en.wikipedia.org/wiki/French_Defence",
              RECHECKED,
            ],
          ],
          conf: "B",
        },
      ],
      [
        "Contra la Alekhine: 1...Nf6 2.e5",
        "El negro invita a avanzar para atacar luego los peones. No hace falta tomar todo el tablero: d4 y Nf3 bastan. Be2 rompe la clavada, c4 echa al caballo y conservas una ventaja de espacio clara.",
        "e4 Nf6 e5 Nd5 d4 d6 Nf3 Bg4 Be2 e6 O-O Be7 c4 Nb6 h3 Bh5 Nc3 O-O Be3",
        {
          alts: [
            [
              "4...g6: el fianchetto",
              "e4 Nf6 e5 Nd5 d4 d6 Nf3 g6 Bc4 Nb6 Bb3 Bg7 Qe2",
              "Bc4 obliga al caballo a retirarse. Bb3 mantiene la diagonal y Qe2 sostiene e5.",
            ],
            [
              "4...dxe5 5.Nxe5",
              "e4 Nf6 e5 Nd5 d4 d6 Nf3 dxe5 Nxe5 g6 Bc4 c6 O-O Bg7 Re1",
              "El caballo domina el centro. Con Bc4, enroque y Re1 todo está desarrollado y f7 queda vigilado.",
            ],
          ],
          plans: ["exd6 en el momento justo, b3, Rc1 y avance d5.", "...d5 o ...Nc6 para atacar d4 y e5."],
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
              "Wikipedia: Alekhine's Defence",
              "https://en.wikipedia.org/wiki/Alekhine%27s_Defence",
              EXPANDED,
            ],
          ],
          conf: "B",
        },
      ],
    ],
  }),
  course({    id: "trompowsky",
    name: "Trompowsky: el alfil sale primero",
    category: "white",
    side: "white",
    levels: ["intermediate", "advanced"],
    elo: "1000–2200",
    tags: ["1.d4", "Bg5", "offbeat"],
    summary:
      "Bg5 en la segunda jugada para salir de los caminos conocidos: el blanco cambia el alfil por el caballo de f6 o lo mantiene según lo que haga el negro.",
    chapters: [
      [
        "2.Bg5 y el caballo en e4",
        "2.Bg5 amenaza cambiar en f6 y doblar peones. Si el caballo salta a e4, Bf4 y f3 lo devuelven a f6 y el blanco juega e4. El negro tiene ...dxe4 y ...e5 o ...c5 a tiempo: posición igualada pero viva.",
        "d4 Nf6 Bg5 Ne4 Bf4 d5 f3 Nf6 e4",
        {
          alts: [
            [
              "3.Bh4 en lugar de 3.Bf4",
              "d4 Nf6 Bg5 Ne4 Bh4 d5 f3 Nf6 e4",
              "El alfil sigue en la diagonal h4-d8, pero queda más expuesto a ...g5. Algo menos precisa que Bf4.",
            ],
            [
              "3...c5 contra el centro",
              "d4 Nf6 Bg5 Ne4 Bf4 c5 f3 Qa5+ c3 Nf6 d5 Qb6",
              "El negro ataca d4 en lugar de ceder el tiempo. El jaque en a5 obliga a c3 y el blanco cierra con d5: más espacio blanco.",
            ],
          ],
          keys: [4, 6],
          plans: [
            "Ocupar el centro con e4 y desarrollar con Nc3 y Qd2; el enroque largo es habitual.",
            "Golpear el centro cuanto antes con ...dxe4 y ...e5 o con ...c5.",
          ],
          trans: [
            "2...e6 3.e4 es el capítulo 2",
            "Si el negro juega ...g6, el blanco puede cambiar en f6 o seguir como en un London",
          ],
          sources: [
            ["engine", "Stockfish 19, profundidad 18"],
            ["database", "Chess Cloud Database (chessdb.cn)", "https://www.chessdb.cn/"],
            [
              "book",
              "Wikipedia: Trompowsky Attack",
              "https://en.wikipedia.org/wiki/Trompowsky_Attack",
            ],
          ],
          conf: "C",
        },
      ],
      [
        "Contra 2...e6",
        "2...e6 deja que el blanco ocupe el centro con e4. Tras ...h6 el blanco cambia en f6: el negro obtiene la pareja de alfiles y el blanco el centro y ventaja de desarrollo. La dama de f6 está algo expuesta.",
        "d4 Nf6 Bg5 e6 e4 h6 Bxf6 Qxf6 Nc3 d6 Qd2 g6",
        {
          alts: [
            [
              "4.Bh4? g5: el peón de e4 cae",
              "d4 Nf6 Bg5 e6 e4 h6 Bh4 g5 Bg3 Nxe4",
              "El negro expulsa el alfil y gana el peón de e4. Es la razón por la que el blanco cambia en f6.",
            ],
          ],
          keys: [6, 10],
          plans: [
            "Enroque largo, f4 y h4 para usar el centro y el desarrollo.",
            "...g6, ...Bg7 y ...Qe7: frenar el ataque y abrir la posición más tarde para los alfiles.",
          ],
          trans: ["2...d5 lleva al capítulo 3"],
          sources: [
            ["engine", "Stockfish 19, profundidad 18"],
            ["database", "Chess Cloud Database (chessdb.cn)", "https://www.chessdb.cn/"],
            [
              "book",
              "Wikipedia: Trompowsky Attack",
              "https://en.wikipedia.org/wiki/Trompowsky_Attack",
            ],
          ],
          conf: "C",
        },
      ],
      [
        "Contra 2...d5",
        "Contra 2...d5 el blanco cambia en f6 y dobla los peones negros. Después ataca d5 con c4 y Nc3. El negro tiene la pareja de alfiles y una posición sólida, pero el blanco sale algo mejor.",
        "d4 Nf6 Bg5 d5 Bxf6 exf6 e3 Bd6 c4 c6 Nc3 O-O",
        {
          alts: [
            [
              "3...gxf6 en lugar de 3...exf6",
              "d4 Nf6 Bg5 d5 Bxf6 gxf6",
              "El negro conserva un centro más compacto y la columna g, pero su enroque queda debilitado. El motor la prefiere a ...exf6: aquí el blanco no tiene ventaja.",
            ],
          ],
          keys: [4, 8],
          plans: [
            "Cambiar en d5 y presionar ese peón, Bd3, Nge2 y enroque.",
            "...f5 para sostener e4, ...dxc4 en el momento adecuado y actividad con los alfiles.",
          ],
          trans: ["Sin c4, con Nf3 y Bd3 el juego es más tranquilo y el negro iguala con más facilidad"],
          sources: [
            ["engine", "Stockfish 19, profundidad 18"],
            ["database", "Chess Cloud Database (chessdb.cn)", "https://www.chessdb.cn/"],
            [
              "book",
              "Wikipedia: Trompowsky Attack",
              "https://en.wikipedia.org/wiki/Trompowsky_Attack",
            ],
          ],
          conf: "C",
        },
      ],
      [
        "Contra 2...c5: cambiar en f6",
        "El negro ataca d4 sin ocuparse de la clavada. Cambia en f6 y cierra con d5: el caballo negro ya no está para molestar tu centro. Qc1 defiende b2, y Nh3 lleva el caballo hacia f4.",
        "d4 Nf6 Bg5 c5 Bxf6 gxf6 d5 Qb6 Qc1 f5 e3 Bg7 c3 e6 Nh3",
        {
          alts: [
            [
              "3...exf6 4.dxc5",
              "d4 Nf6 Bg5 c5 Bxf6 exf6 dxc5 Bxc5 e3 d5 Nc3 Be6 Nge2",
              "Si toma con el peón de e, cambia en c5. Nc3 y Nge2 atacan el peón aislado de d5.",
            ],
            [
              "3.d5 Ne4: la otra forma",
              "d4 Nf6 Bg5 c5 d5 Ne4 Bf4 Qb6 Bc1",
              "Sin cambiar en f6, el alfil vuelve a f4 y a c1 para defender b2. Parece lento, pero la dama negra también ha perdido tiempo.",
            ],
          ],
          plans: [
            "Nf4, Be2 y Nh5 contra el alfil de g7.",
            "Pareja de alfiles, ...e6 y juego en la columna g.",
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
              "Wikipedia: Trompowsky Attack",
              "https://en.wikipedia.org/wiki/Trompowsky_Attack",
            ],
          ],
          conf: "B",
        },
      ],
      [
        "Contra 2...g6 y 2...d6",
        "Aquí el negro permite que le dobles los peones. No esperes ganarlos: el plan es cambiar la estructura con c4 y tener piezas más cómodas. Nge2 deja libre la diagonal y vigila f4 y d4.",
        "d4 Nf6 Bg5 g6 Bxf6 exf6 e3 d5 c4 dxc4 Bxc4 Bg7 Nc3 O-O Nge2",
        {
          alts: [
            [
              "2...d6: esquema de India",
              "d4 Nf6 Bg5 d6 Bxf6 exf6 e3 g6 g3 Bg7 Bg2 O-O Ne2",
              "El alfil también va a g2. Con Ne2 y c4 controlas d5 y el negro no tiene ruptura fácil.",
            ],
            [
              "4...f5: ganar espacio",
              "d4 Nf6 Bg5 g6 Bxf6 exf6 e3 f5 g3 Bg7 Bg2 O-O Ne2",
              "El peón doblado avanza y controla e4. Contesta con g3 y Bg2, y busca c4 con Nc3.",
            ],
          ],
          plans: [
            "Bb3, Nf4 y d5 cuando sirva para abrir la diagonal.",
            "...Nd7-b6, ...f5 y la pareja de alfiles.",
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
              "Wikipedia: Trompowsky Attack",
              "https://en.wikipedia.org/wiki/Trompowsky_Attack",
            ],
          ],
          conf: "B",
        },
      ],
    ],

  }),
  course({
    id: "smith-morra",
    name: "Smith-Morra: un peón por desarrollo",
    category: "white",
    side: "white",
    levels: ["beginner", "intermediate"],
    elo: "700–1900",
    tags: ["gambito", "Siciliana", "c3"],
    summary:
      "Un peón por desarrollo rápido contra la Siciliana. Bc4 y Qe2 apuntan a e6 y f7 mientras las torres ocupan las columnas c y d.",
    chapters: [
      [
        "La Morra aceptada",
        "Las blancas entregan el peón de c3 a cambio de las columnas c y d y desarrollo rápido. El plan es Qe2, Rd1 y la presión constante sobre e6. Con buena defensa el negro queda algo mejor: la compensación es práctica, no objetiva.",
        "e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 e6 Bc4 a6 O-O Nge7 Qe2 b5 Bb3",
        {
          alts: [
            [
              "9.Bd5 en lugar de 9.Bb3",
              "e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 e6 Bc4 a6 O-O Nge7 Qe2 b5 Bd5",
              "El alfil se ofrece en d5: si el negro toma, exd5 abre la columna e contra su rey.",
            ],
            [
              "5...d6 en lugar de 5...e6",
              "e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 d6 Bc4 e6 O-O a6 Bg5",
              "Con el peón en d6 el blanco sigue con Qe2 y Rd1; Bg5 añade presión sobre el caballo de f6 cuando salga.",
            ],
          ],
          keys: [11, 13, 17],
          plans: [
            "Qe2, Rd1 y Bf4 o Bg5; buscar Nd5 o Bxe6 cuando el rey negro siga en el centro.",
            "Completar el desarrollo con ...Ng6 y ...Be7, enrocar y devolver el peón si hace falta.",
          ],
          trans: ["3...Nf6 4.e5 Nd5 transpone a la Alapin"],
          traps: [
            [
              "e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 e6 Bc4 Qc7 O-O Nf6 Qe2 Ng4 h3 Nd4",
              "La trampa siberiana: 8...Ng4 amenaza ...Nd4, y 9.h3?? la permite. Si 10.Nxd4, Qh2 es mate. La teoría recomienda 9.Nb5.",
            ],
          ],
          sources: [
            ["engine", "Stockfish 19, profundidad 22"],
            ["database", "Chess Cloud Database (chessdb.cn)", "https://www.chessdb.cn/"],
            [
              "book",
              "Wikipedia: Smith–Morra Gambit",
              "https://en.wikipedia.org/wiki/Smith%E2%80%93Morra_Gambit",
            ],
            ["book", "Wikipedia: Siberian Trap", "https://en.wikipedia.org/wiki/Siberian_trap", RECHECKED],
          ],
          conf: "C",
        },
      ],
      [
        "Contra 3...d5",
        "El negro devuelve el peón para ocupar el centro. Tras cxd4 el blanco tiene un peón aislado en d4, desarrollo cómodo y un tiempo contra la dama con Nc3. Ventaja blanca mínima.",
        "e4 c5 d4 cxd4 c3 d5 exd5 Qxd5 cxd4 Nc6 Nf3 Bg4 Be2 e6",
        {
          alts: [
            [
              "5.Nf3 antes de recuperar d4",
              "e4 c5 d4 cxd4 c3 d5 exd5 Qxd5 Nf3 Nf6 cxd4 e6 Nc3",
              "El blanco desarrolla primero y recupera d4 en la jugada siguiente. Nc3 gana un tiempo sobre la dama. Posición cómoda, cerca de la igualdad.",
            ],
          ],
          keys: [9],
          plans: [
            "Nc3 con tiempo sobre la dama, enroque y d5 en el momento justo.",
            "Presionar d4 con ...Nf6, ...Be7 y ...O-O, y cambiar piezas menores.",
          ],
          sources: [
            ["engine", "Stockfish 19, profundidad 18"],
            ["database", "Chess Cloud Database (chessdb.cn)", "https://www.chessdb.cn/"],
            [
              "book",
              "Wikipedia: Smith–Morra Gambit, 3...d5",
              "https://en.wikipedia.org/wiki/Smith%E2%80%93Morra_Gambit",
            ],
          ],
          conf: "B",
        },
      ],
      [
        "La Morra rechazada",
        "Si el negro no toma en c3 y juega 3...Nf6, el blanco gana espacio con e5 y recupera d4. Se llega a la Alapin, con Bc4 contra el caballo de d5. Posición igualada.",
        "e4 c5 d4 cxd4 c3 Nf6 e5 Nd5 Nf3 Nc6 cxd4 d6 Bc4 Nb6",
        {
          plans: [
            "Bb3 para conservar el alfil, enroque y presión sobre d6 con exd6 en el momento justo.",
            "Cambiar en e5 y en d4, y usar ...Bf5 o ...Bg4 para desarrollar el alfil de c8.",
          ],
          trans: ["Es la misma posición que la Alapin con 2...Nf6"],
        },
      ],
      [
        "Contra ...d6 y ...e6: torre en d1",
        "Es el esquema más jugado por negras. Qe2 y Rd1 colocan la torre frente a la dama y obligan a ...e5. Con h3 impides ...Bg4 y Be3 completa el desarrollo: tienes un peón menos y piezas mejor colocadas.",
        "e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 d6 Bc4 e6 O-O Nf6 Qe2 Be7 Rd1 e5 h3 O-O Be3",
        {
          alts: [
            [
              "4...g6: el fianchetto",
              "e4 c5 d4 cxd4 c3 dxc3 Nxc3 g6 Nf3 Bg7 Bc4 Nc6 e5 Nxe5 Nxe5 Bxe5 Bxf7+ Kxf7 Qd5+",
              "El negro gasta tiempo en el alfil. e5 llega antes: si toma dos veces, Bxf7+ y Qd5+ recuperan la pieza con jaque y el rey queda expuesto.",
            ],
            [
              "5...Nf6: el error que castiga e5",
              "e4 c5 d4 cxd4 c3 dxc3 Nxc3 d6 Bc4 Nf6 e5 dxe5 Bxf7+ Kxf7 Qxd8",
              "Con el alfil ya en c4, e5 pega fuerte. Si el negro toma, Bxf7+ desvía al rey y la dama de d8 cae.",
            ],
          ],
          plans: [
            "Rac1, Nb5 o Nd5 y presión por las columnas c y d.",
            "...Be6, cambiar piezas y conservar el peón de más.",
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
        "El esquema siberiano: ...Qc7 y ...Nf6",
        "El negro prepara ...Ng4 y ...Nd4 contra h2: es la celada siberiana. No juegues Qe2 y h3 por rutina. Nb5 echa a la dama antes de que se active, e5 abre el centro y Re1 con Qd4 deja al rey negro sin refugio.",
        "e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 e6 Bc4 Qc7 O-O Nf6 Nb5 Qb8 e5 Nxe5 Nxe5 Qxe5 Re1 Qb8 Qd4",
        {
          alts: [
            [
              "4...e6 con ...a6 y ...b5",
              "e4 c5 d4 cxd4 c3 dxc3 Nxc3 e6 Nf3 a6 Bc4 b5 Bb3 Bb7 O-O d6 Nd4 Nc6 Nxe6 fxe6 Bxe6",
              "El negro expulsa al alfil. Bb3 y Nd4 apuntan a e6, y el sacrificio en e6 da dos peones y ataque por la pieza.",
            ],
          ],
          plans: [
            "Bf4, Rad1 y ataque en las casillas oscuras.",
            "...Bc5 o ...a6 cuanto antes, y enrocar aunque cueste devolver material.",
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
            [
              "book",
              "Wikipedia: Siberian Trap",
              "https://en.wikipedia.org/wiki/Siberian_Trap",
              EXPANDED,
            ],
          ],
          conf: "B",
        },
      ],
    ],
  }),
  course({
    id: "ponziani",
    name: "Ponziani: centro con c3 y d4",
    category: "white",
    side: "white",
    levels: ["beginner"],
    elo: "400–1600",
    tags: ["1.e4", "e5", "trampas", "3.c3"],
    summary:
      "Una apertura antigua con ideas directas: c3 y d4 construyen un centro desde la tercera jugada. Tiene varias trampas para rivales que no la conocen; bien jugado, el negro iguala.",
    chapters: [
      [
        "El centro con 3.c3 y 4.d4",
        "Sostener d4 con c3 y expulsar el caballo de c6 con d5. Si el negro captura en e4, d5 obliga a ...Ne7, y tras Nxe5 el blanco recupera el peón con algo más de espacio. Los cambios en g6 dejan al negro con peones doblados en la columna g.",
        "e4 e5 Nf3 Nc6 c3 Nf6 d4 Nxe4 d5 Ne7 Nxe5 Ng6 Nxg6 hxg6 Qe2 Qe7 Be3",
        {
          alts: [
            [
              "4...exd4 en lugar de capturar en e4",
              "e4 e5 Nf3 Nc6 c3 Nf6 d4 exd4 e5 Nd5 cxd4 d6 Bb5 dxe5 Nxe5",
              "El negro cambia en d4 y el blanco avanza 5.e5 antes de recuperar el peón, para echar al caballo. El negro ataca el centro con ...d6 y la posición queda igualada. Si el blanco recupera enseguida con 5.cxd4, ...d5 da al negro un juego cómodo.",
            ],
            [
              "5...Bc5, el gambito Vukovic",
              "e4 e5 Nf3 Nc6 c3 Nf6 d4 Nxe4 d5 Bc5",
              "El alfil sale activo atacando f2. No se puede tomar en e5: pierde por ...Bxf2+. La jugada correcta es 6.dxc6, con juego complejo.",
            ],
          ],
          keys: [7, 11],
          plans: [
            "Desarrollar con Nd2 y Be3, cambiar damas si favorece y usar el espacio que da d5.",
            "Desarrollar con ...d6 y ...f5 o usar la columna h semiabierta; activar los alfiles.",
          ],
          traps: [
            [
              "e4 e5 Nf3 Nc6 c3 Nf6 d4 Nxe4 d5 Bc5 Nxe5 Bxf2+",
              "6.Nxe5?? es el error clásico: ...Bxf2+ saca al rey blanco al centro y el negro gana.",
            ],
          ],
          sources: [
            ["engine", "Stockfish 19, profundidad 18"],
            ["database", "Chess Cloud Database (chessdb.cn)", "https://www.chessdb.cn/"],
            [
              "book",
              "Wikipedia: Ponziani Opening",
              "https://en.wikipedia.org/wiki/Ponziani_Opening",
            ],
          ],
          conf: "C",
        },
      ],
      [
        "Contra 3...d5",
        "El negro golpea el centro de inmediato. 4.Qa4 clava el caballo de c6 y presiona e5; con 4...f6, la defensa Steinitz, el negro sostiene el centro y queda bien. La ventaja blanca es solo de sorpresa.",
        "e4 e5 Nf3 Nc6 c3 d5 Qa4 f6 exd5 Qxd5 d4",
        {
          alts: [
            [
              "4...Nf6, la variante Leonhardt",
              "e4 e5 Nf3 Nc6 c3 d5 Qa4 Nf6 Nxe5 Bd7 Nxd7 Qxd7 exd5 Nxd5 d4",
              "El negro entrega un peón por desarrollo: el blanco toma en e5 y queda con un peón de más y ventaja clara si juega con orden.",
            ],
            [
              "4.exd5 Qxd5 5.d4 en lugar de 4.Qa4",
              "e4 e5 Nf3 Nc6 c3 d5 exd5 Qxd5 d4 Bg4 Be2",
              "La otra forma de jugar el centro: cambio en d5, d4 y desarrollo. Igualdad.",
            ],
          ],
          keys: [7],
          plans: [
            "Desarrollar con Bb5 y enroque, y presionar e5 mientras el caballo de c6 sigue clavado.",
            "...Nge7 y ...e4 o ...Bd7 para romper la clavada y ocupar el centro.",
          ],
          sources: [
            ["engine", "Stockfish 19, profundidad 18"],
            ["database", "Chess Cloud Database (chessdb.cn)", "https://www.chessdb.cn/"],
            [
              "book",
              "Wikipedia: Ponziani Opening",
              "https://en.wikipedia.org/wiki/Ponziani_Opening",
            ],
          ],
          conf: "C",
        },
      ],
      [
        "Contra 3...f5",
        "El contragolpe agresivo se castiga con 7.Bf4: el alfil defiende e5 y el blanco amenaza Qd4, Nd2 y Bc4 contra el rey sin enrocar. 7.Nd2, en cambio, pierde el peón de e5 y con él toda la ventaja.",
        "e4 e5 Nf3 Nc6 c3 f5 d4 fxe4 Nxe5 Nxe5 dxe5 Qe7 Bf4",
        {
          alts: [
            [
              "7.Nd2? deja caer e5",
              "e4 e5 Nf3 Nc6 c3 f5 d4 fxe4 Nxe5 Nxe5 dxe5 Qe7 Nd2",
              "Parece desarrollo normal, pero la dama toma en e5 y el negro queda con un peón de más. Primero hay que defender e5 con Bf4.",
            ],
            [
              "5...Nf6 en lugar de capturar el caballo",
              "e4 e5 Nf3 Nc6 c3 f5 d4 fxe4 Nxe5 Nf6",
              "La defensa más sólida del contragolpe: el blanco sigue algo mejor, pero el negro evita perder un peón y el enroque.",
            ],
          ],
          keys: [7],
          plans: [
            "Bf4, Qd4 y Nd2 contra el peón de e4; Bc4 impide el enroque.",
            "...Qf7 o ...c6 con ...d5 para sostener e4 y desarrollar.",
          ],
          sources: [
            ["engine", "Stockfish 19, profundidad 18"],
            ["database", "Chess Cloud Database (chessdb.cn)", "https://www.chessdb.cn/"],
            [
              "book",
              "Wikipedia: Ponziani Opening",
              "https://en.wikipedia.org/wiki/Ponziani_Opening",
            ],
          ],
          conf: "C",
        },
      ],
      [
        "Contra 3...Nge7 y 3...d6",
        "El negro refuerza el centro y tapa su propio alfil. Bc4 aprovecha que f7 está flojo, y d4 abre líneas. Si el negro contesta ...d5 y retira el caballo a e7, Qa4+ ataca a la vez al rey y al alfil de b4.",
        "e4 e5 Nf3 Nc6 c3 Nge7 Bc4 Ng6 d4 exd4 cxd4 Bb4+ Nc3 d5 exd5 Nce7 Qa4+ c6 Qxb4",
        {
          alts: [
            [
              "3...d6: el esquema sólido",
              "e4 e5 Nf3 Nc6 c3 d6 d4 Nf6 Bb5 Bd7 O-O Be7 Re1",
              "d4 y Bb5 dan presión como en una Española. Enroca, Re1 y mantén el centro.",
            ],
            [
              "3...Bc5 4.d4",
              "e4 e5 Nf3 Nc6 c3 Bc5 d4 exd4 cxd4 Bb4+ Nc3 Nf6 d5",
              "Ganas un tiempo al alfil. Tras el jaque en b4, Nc3 y d5 echan al caballo y ocupas más espacio.",
            ],
          ],
          plans: [
            "Enroque, Bg5 y Re1 con el centro abierto.",
            "...d5 en cuanto se pueda, o ...Nf6 y enroque.",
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
              "Wikipedia: Ponziani Opening",
              "https://en.wikipedia.org/wiki/Ponziani_Opening",
            ],
          ],
          conf: "B",
        },
      ],
      [
        "4...Nxe4 5.d5 Nb8",
        "El caballo vuelve a su casilla y el negro devuelve el peón. Bd3 echa al otro caballo, tomas en e5 y, tras cambiar en d3, quedas con un caballo central y buen desarrollo. La posición está igualada y es fácil de jugar.",
        "e4 e5 Nf3 Nc6 c3 Nf6 d4 Nxe4 d5 Nb8 Bd3 Nc5 Nxe5 Nxd3+ Nxd3 d6 O-O Be7 Qf3",
        {
          alts: [
            [
              "4...d5 5.Bb5",
              "e4 e5 Nf3 Nc6 c3 Nf6 d4 d5 Bb5 exd4 e5 Ne4 Nxd4 Bd7 Bxc6 bxc6 O-O",
              "El negro abre el centro. Clava, avanza e5 y cambia en c6: se llega a una posición parecida a la del Gambito Escocés.",
            ],
          ],
          plans: ["Re1, Nd2-f3 y Bf4; usar la ventaja de espacio de d5.", "...O-O, ...Bf6 y ...Nd7-e5."],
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
              "Wikipedia: Ponziani Opening",
              "https://en.wikipedia.org/wiki/Ponziani_Opening",
            ],
          ],
          conf: "B",
        },
      ],
    ],
  }),
  course({
    id: "hillbilly",
    name: "Caro-Kann con 2.Bc4",
    category: "white",
    side: "white",
    levels: ["intermediate"],
    elo: "900–2000",
    tags: ["Caro-Kann", "offbeat", "Bc4"],
    summary:
      "Ataque creativo contra la Caro-Kann con 2.Bc4 y la idea Qh5. Es una sorpresa para partidas rápidas, no una ventaja: con buena defensa el negro queda mejor.",
    chapters: [
      [
        "El gambito Schaeffer: 3.Bb3 dxe4 4.Qh5",
        "El alfil en b3 y la dama en h5 apuntan a f7. Contra ...g6 la dama se retira a h4 y el negro sigue con ...Nf6 o ...Bg7 y ventaja clara. Se estudia para conocer el mecanismo, no para creer que gana.",
        "e4 c6 Bc4 d5 Bb3 dxe4 Qh5 g6 Qh4",
        {
          demo: true,
          keys: [8],
          plans: [
            "Recuperar e4 con Nc3 y desarrollar rápido con d3 o Nge2.",
            "...Nf6, ...Bg7 y enroque: el negro devuelve el peón si hace falta y conserva mejor centro.",
          ],
          sources: [
            ["engine", "Stockfish 19, profundidad 18"],
            ["database", "Chess Cloud Database (chessdb.cn)", "https://www.chessdb.cn/"],
            ["original", "El ataque Hillbilly (2.Bc4 contra la Caro-Kann) es una línea de club"],
          ],
          conf: "D",
        },
      ],
      [
        "Si el negro no toma en e4: 3...e6",
        "Si el negro sostiene el centro con ...e6, el blanco juega d4 y desarrolla: la partida se parece a una Francesa. Tras ...dxe4 4...Nc3 recupera el peón. Posición igualada.",
        "e4 c6 Bc4 d5 Bb3 e6 d4 dxe4 Nc3",
        {
          alts: [
            [
              "2...Nf6 en lugar de 2...d5",
              "e4 c6 Bc4 Nf6 e5 d5 Bb3 Nfd7 d4",
              "Si el negro ataca e4 con el caballo, e5 gana espacio con tiempo y d4 lo sostiene: buena versión para el blanco.",
            ],
          ],
          keys: [7],
          plans: [
            "Nxe4, Nf3 y enroque, con algo más de espacio.",
            "...Nf6, ...c5 y ...b6 con ...Bb7: el alfil de b3 choca contra e6.",
          ],
          sources: [
            ["engine", "Stockfish 19, profundidad 18"],
            ["database", "Chess Cloud Database (chessdb.cn)", "https://www.chessdb.cn/"],
            [
              "book",
              "Wikipedia: Caro–Kann Defence, 2.Bc4",
              "https://en.wikipedia.org/wiki/Caro%E2%80%93Kann_Defence",
            ],
          ],
          conf: "C",
        },
      ],
      [
        "Contra 3...cxd5: posición del Cambio",
        "Si el negro cambia normalmente, el alfil termina en b3 y juegas d4, Nf3 y c3. Es una estructura sana: el alfil presiona d5 y la casilla e5 espera a tu caballo. No hay ventaja, pero sí un plan claro.",
        "e4 c6 Bc4 d5 exd5 cxd5 Bb3 Nf6 d4 Nc6 Nf3 Bf5 O-O e6 c3",
        {
          alts: [
            [
              "4...e5: pasarse de activo",
              "e4 c6 Bc4 d5 exd5 cxd5 Bb3 e5 d4 e4 Ne2",
              "El negro gana espacio con sus peones centrales y los adelanta demasiado. d4 los fija y Ne2-f4 ataca d5.",
            ],
          ],
          plans: [
            "Re1, Ne5 y Bg5; atacar en el ala de rey.",
            "...Bd6, cambiar el alfil bueno y ...b5 con ataque de minorías.",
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
          conf: "B",
        },
      ],
      [
        "Contra 2...e6, 2...d6 y 2...b5",
        "Cuando el negro prepara ...d5 con ...e6, el alfil se va a d3 y recupera en e4. Bf3 lo pone a salvo y Ne2 prepara el enroque: queda una Francesa sin problemas, con la posición igualada.",
        "e4 c6 Bc4 e6 d4 d5 Bd3 dxe4 Bxe4 Nf6 Bf3 c5 Ne2",
        {
          alts: [
            [
              "2...d6: esquema de Pirc",
              "e4 c6 Bc4 d6 d4 Nf6 Nc3 b5 Bd3",
              "El negro renuncia a ...d5. d4 y Nc3 toman el centro; si llega ...b5, el alfil espera en d3.",
            ],
            [
              "2...b5: echar al alfil",
              "e4 c6 Bc4 b5 Bb3 a5 a4 b4 d4",
              "Los peones avanzan, pero dejan debilidades. a4 los fija y d4 ocupa el centro.",
            ],
          ],
          plans: ["Enroque, c3 y Nd2; más espacio en el centro.", "...c5 y ...Nc6 contra d4."],
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, EXPANDED],
            [
              "database",
              "Lichess: nombres de aperturas",
              "https://github.com/lichess-org/chess-openings",
              EXPANDED,
            ],
          ],
          conf: "B",
        },
      ],
    ],
  }),
  course({
    id: "alapin",
    name: "Siciliana Alapin: 2.c3",
    category: "white",
    side: "white",
    levels: ["beginner", "intermediate"],
    elo: "600–1900",
    tags: ["Siciliana", "2.c3", "estructura"],
    summary:
      "La respuesta sólida contra la Siciliana: c3 prepara d4 para crear un centro de peones que el negro debe atacar de inmediato.",
    chapters: [
      [
        "2.c3 y el centro d4",
        "c3 prepara d4. El negro ataca e4 con ...Nf6, el blanco avanza e5 y expulsa al caballo a d5. Después se cambian peones en d4 y el negro golpea e5 con ...d6. El blanco tiene algo más de espacio y el negro una posición sólida.",
        "e4 c5 c3 Nf6 e5 Nd5 d4 cxd4 Nf3 Nc6 cxd4 d6 Bc4 Nb6",
        {
          alts: [
            [
              "4.Nf3 en lugar de 4.d4",
              "e4 c5 c3 Nf6 e5 Nd5 Nf3 Nc6 d4 cxd4 cxd4 d6",
              "El mismo esquema con otro orden: el blanco desarrolla primero y decide más tarde cuándo avanzar d4.",
            ],
            [
              "4.Bc4 tras 3...Nd5",
              "e4 c5 c3 Nf6 e5 Nd5 Bc4 Nb6 Bb3 d5",
              "El alfil ataca el caballo de d5. Tras ...Nb6 y ...d5 el blanco puede tomar al paso o mantener e5.",
            ],
          ],
          keys: [5, 9, 13],
          plans: [
            "Bb3, enroque y Nc3; cambiar en d6 para jugar contra un peón aislado o mantener e5 con Qe2.",
            "...dxe5, ...Bg4 y ...e6: presión sobre d4 y cambio de piezas.",
          ],
          trans: [
            "2...d5 lleva al capítulo 2 (defensa Barmen)",
            "2...e6 3.d4 d5 4.e5 transpone a la Francesa del Avance",
          ],
          sources: [
            ["engine", "Stockfish 19, profundidad 18"],
            ["database", "Chess Cloud Database (chessdb.cn)", "https://www.chessdb.cn/"],
            [
              "book",
              "Wikipedia: Sicilian Defence, Alapin Variation",
              "https://en.wikipedia.org/wiki/Sicilian_Defence,_Alapin_Variation",
            ],
          ],
          conf: "C",
        },
      ],
      [
        "Contra 2...d5 (Barmen)",
        "El negro busca simplificar de inmediato: es la defensa Barmen. La dama está bien en d5 porque el peón de c3 le quita esa casilla al caballo. El blanco se desarrolla con Nf3 y Be2; posición cerca de la igualdad.",
        "e4 c5 c3 d5 exd5 Qxd5 d4 Nf6 Nf3 Bg4 Be2 e6",
        {
          alts: [
            [
              "4...Nc6 en lugar de ...Nf6",
              "e4 c5 c3 d5 exd5 Qxd5 d4 Nc6 Nf3 Bg4 Be2 e6",
              "El caballo presiona d4 en lugar de salir a f6; el blanco responde igual, con Be2 y enroque, y puede ganar espacio con c4.",
            ],
            [
              "3.e5 sin cambiar en d5",
              "e4 c5 c3 d5 e5 e6 d4 Nc6 Nf3",
              "Cerrar el centro lleva a una Francesa del Avance: el alfil de c8 queda encerrado si el negro juega ...e6 antes de sacarlo.",
            ],
          ],
          keys: [7],
          plans: [
            "Enrocar, h3 y c4 o Na3-b5 para molestar a la dama; el peón de d4 da espacio.",
            "...Nc6, ...Be7 y enroque; cambiar en d4 y jugar contra el peón aislado.",
          ],
          trans: ["3.e5 e6 4.d4 transpone a la Francesa del Avance"],
          sources: [
            ["engine", "Stockfish 19, profundidad 18"],
            ["database", "Chess Cloud Database (chessdb.cn)", "https://www.chessdb.cn/"],
            [
              "book",
              "Wikipedia: Sicilian Defence, Alapin Variation (Barmen)",
              "https://en.wikipedia.org/wiki/Sicilian_Defence,_Alapin_Variation",
            ],
          ],
          conf: "C",
        },
      ],
      [
        "Contra 2...g6",
        "Si el negro fianchetta, las blancas ocupan el centro con d4, y contra ...d5 avanzan e5. El alfil de g7 choca con el peón de e5 y el blanco tiene más espacio: buena versión para él.",
        "e4 c5 c3 g6 d4 cxd4 cxd4 d5 e5 Bg7 Nc3 Nc6",
        {
          alts: [
            [
              "2...d5 en lugar de 2...g6",
              "e4 c5 c3 d5 exd5 Qxd5 Nf3 Nf6 d4",
              "Es el esquema del capítulo 2 con la dama negra activa en d5.",
            ],
          ],
          keys: [7],
          plans: [
            "Nf3, h3 y Be2 o Bb5; usar el espacio en el flanco de rey con el centro cerrado.",
            "...Nh6-f5 contra d4, ...f6 contra e5 y ...Bg4 para cambiar el alfil malo.",
          ],
          sources: [
            ["engine", "Stockfish 19, profundidad 18"],
            ["database", "Chess Cloud Database (chessdb.cn)", "https://www.chessdb.cn/"],
            [
              "book",
              "Wikipedia: Sicilian Defence, Alapin Variation",
              "https://en.wikipedia.org/wiki/Sicilian_Defence,_Alapin_Variation",
            ],
          ],
          conf: "B",
        },
      ],
      [
        "Contra 2...e6: peón aislado en d5",
        "El negro abre con ...d5. Cambia, clava el caballo en b5 y toma en c5: el negro queda con un peón aislado. Nb3 gana un tiempo al alfil y controla d4, la casilla clave delante de ese peón.",
        "e4 c5 c3 e6 d4 d5 exd5 exd5 Nf3 Nc6 Bb5 Bd6 dxc5 Bxc5 O-O Ne7 Nbd2 O-O Nb3",
        {
          alts: [
            [
              "4.e5: la Francesa del Avance",
              "e4 c5 c3 e6 d4 d5 e5 Nc6 Nf3 Qb6 a3 Nh6 b4 cxd4 cxd4 Nf5 Bb2",
              "Si prefieres cerrar, e5 lleva a una Francesa. a3 y b4 ganan espacio en el ala de dama y Bb2 sostiene d4.",
            ],
          ],
          plans: [
            "Bloquear d4 con un caballo, Bg5 y presión sobre d5.",
            "...Bd6, ...Bg4 y actividad de piezas por la columna e.",
          ],
          trans: [
            "Las dos líneas enlazan con la Defensa Francesa: Tarrasch abierta y variante del Avance",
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
              "Wikipedia: Sicilian Defence, Alapin Variation",
              "https://en.wikipedia.org/wiki/Sicilian_Defence,_Alapin_Variation",
            ],
          ],
          conf: "B",
        },
      ],
      [
        "Contra 2...d6, 2...e5 y 2...b6",
        "Si el negro no ataca el centro enseguida, lo construyes entero: d4, Bd3 y Nc3. h3 impide ...Bg4, que es la forma de atacar d4. Tienes más espacio sin haber arriesgado nada.",
        "e4 c5 c3 d6 d4 Nf6 Bd3 cxd4 cxd4 g6 Nc3 Bg7 h3 O-O Nf3 Nc6 O-O",
        {
          alts: [
            [
              "2...e5 3.Nf3",
              "e4 c5 c3 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Qh5",
              "El negro impide d4 a costa de d5. Bc4 y Ng5 atacan f7, y la dama en h5 obliga a defenderse.",
            ],
            [
              "2...b6 3.d4",
              "e4 c5 c3 b6 d4 Bb7 Bd3 e6 Nf3",
              "El negro fianchetta contra tu centro. Bd3 y Nf3 lo sostienen y enrocas con calma.",
            ],
          ],
          plans: ["Be3, Re1 y avance d5 o e5 según responda el negro.", "...e5 o ...Qb6 para atacar d4."],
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
              "Wikipedia: Sicilian Defence, Alapin Variation",
              "https://en.wikipedia.org/wiki/Sicilian_Defence,_Alapin_Variation",
            ],
          ],
          conf: "B",
        },
      ],
      [
        "2...Nf6 con ...Nb6: 7.Bb3 c4",
        "El negro echa al alfil con ...c4 para quitarle d4 al centro. Bc2 mantiene la diagonal hacia h7 y Qe2 defiende e5. El negro ataca ese peón con ...g5: h3 frena el avance y el juego sigue abierto.",
        "e4 c5 c3 Nf6 e5 Nd5 Nf3 Nc6 Bc4 Nb6 Bb3 c4 Bc2 Qc7 Qe2 g5 h3",
        {
          alts: [
            [
              "7...d5: abrir el centro",
              "e4 c5 c3 Nf6 e5 Nd5 Nf3 Nc6 Bc4 Nb6 Bb3 d5 exd6 Qxd6 O-O Be6 Bxe6 Qxe6 a4",
              "Toma al paso y enroca. Cambia el alfil en e6 y juega a4: molestas al caballo de b6 y desarrollas por a3.",
            ],
            [
              "5...e6 6.d4",
              "e4 c5 c3 Nf6 e5 Nd5 Nf3 e6 d4 cxd4 cxd4 d6 Bc4 Nc6 O-O",
              "La línea más sólida. Cambias en d4, el alfil va a c4 y enrocas: el peón de e5 da espacio.",
            ],
          ],
          plans: [
            "Na3 y b3 para atacar c4; ruptura d4 o d3.",
            "...g4 y ...Nxe5, o ...d6 para cambiar el peón de e5.",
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
              "Wikipedia: Sicilian Defence, Alapin Variation",
              "https://en.wikipedia.org/wiki/Sicilian_Defence,_Alapin_Variation",
            ],
          ],
          conf: "B",
        },
      ],
    ],
  }),
  course({
    id: "fried-liver",
    name: "Fegatello: sacrificio en f7",
    category: "white",
    side: "white",
    levels: ["beginner", "intermediate"],
    elo: "600–1800",
    tags: ["Italian", "Nxf7", "ataque"],
    summary:
      "El sacrificio de caballo más conocido del ajedrez escolar, con la teoría necesaria para castigar 5...Nxd5. Contra 5...Na5 o 3...Bc5 necesitarás otro plan, y también está aquí.",
    chapters: [
      [
        "Nxf7: el sacrificio y su defensa exacta",
        "El caballo en g5 ataca f7. Si el negro recaptura con 5...Nxd5?!, 6.Nxf7 saca al rey al centro. La mejor defensa es 8...Ncb4, que sostiene d5. El blanco no debe tener prisa: 9.O-O y d4 abren el centro y mantienen el ataque.",
        "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Ke6 Nc3 Ncb4 O-O c6 d4 Qf6",
        {
          alts: [
            [
              "9.a3? (la jugada codiciosa)",
              "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Ke6 Nc3 Ncb4 a3 Nxc2+ Kd1 Nxa1",
              "Echar al caballo parece natural, pero ...Nxc2+ obliga a Kd1 y cae la torre de a1. El blanco sigue atacando, aunque con defensa exacta el negro queda algo mejor: el enroque es más fuerte.",
            ],
            [
              "8...Nce7 (la defensa floja)",
              "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Ke6 Nc3 Nce7 d4",
              "Con ...Nce7 el blanco abre el centro con d4 y queda claramente mejor: el rey negro no encuentra refugio.",
            ],
            [
              "4.d4 en lugar de 4.Ng5",
              "e4 e5 Nf3 Nc6 Bc4 Nf6 d4 exd4 O-O Bc5 e5",
              "Si no quieres depender del sacrificio, 4.d4 lleva al Max Lange del curso Italiana: gambitos y Max Lange.",
            ],
          ],
          keys: [11, 15],
          plans: [
            "Abrir el centro con d4 y Re1 contra el rey de e6; aceptar material de menos a cambio de líneas abiertas.",
            "Sostener d5 con ...Ncb4 y ...c6, devolver material y llevar el rey a d6 o d7.",
          ],
          sources: [
            ["engine", "Stockfish 19, profundidad 18"],
            ["database", "Chess Cloud Database (chessdb.cn)", "https://www.chessdb.cn/"],
            [
              "book",
              "Wikipedia: Fried Liver Attack",
              "https://en.wikipedia.org/wiki/Fried_Liver_Attack",
            ],
          ],
          conf: "C",
        },
      ],
      [
        "La Italiana normal tras 3...Bc5",
        "Muchos rivales evitan el Fried Liver con 3...Bc5. La respuesta es la Italiana con c3, d3, enroque y Re1, antes de decidir entre d4 o la maniobra Nbd2-f1-g3.",
        "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O O-O Re1 a6 Nbd2 Ba7",
        {
          plans: [
            "Nbd2-f1-g3, h3 y d4 cuando el centro esté sostenido.",
            "...Ba7, ...h6 y ...Re8, y la ruptura ...d5 en el momento justo.",
          ],
        },
      ],
      [
        "Cuando no hay sacrificio: la Italiana abierta",
        "Contra ...Bc5 también se puede jugar c3 y d4: se abre el centro, se entrega un peón y se juega contra el rey. El negro iguala si conoce la defensa, pero el blanco tiene la iniciativa.",
        "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Nc3 Nxe4 O-O",
        {
          alts: [
            [
              "5.d3 (Italiana lenta)",
              "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O O-O Re1",
              "Sin abrir el centro, el plan es Re1 y Nbd2 con la ruptura d4 preparada.",
            ],
          ],
          keys: [9],
          plans: [
            "d5 y Re1 para abrir líneas contra el rey y recuperar el material de e4.",
            "Tomar en c3 con el alfil, responder a d5 con ...Bf6 y enrocar.",
          ],
          trans: ["Es la misma posición que el capítulo 1 del curso Italiana: del Giuoco Piano al Evans"],
          sources: [
            ["engine", "Stockfish 19, profundidad 18"],
            ["database", "Chess Cloud Database (chessdb.cn)", "https://www.chessdb.cn/"],
            ["book", "Wikipedia: Italian Game", "https://en.wikipedia.org/wiki/Italian_Game"],
          ],
          conf: "B",
        },
      ],
      [
        "La respuesta correcta: 5...Na5",
        "Contra un rival preparado no habrá sacrificio en f7. El negro entrega un peón a cambio de tiempo: tu alfil y tu caballo retroceden, y ...e4 gana espacio. Ne5, d4 y la toma al paso devuelven la calma a la posición.",
        "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5 Bb5+ c6 dxc6 bxc6 Be2 h6 Nf3 e4 Ne5 Bd6 d4 exd3 Nxd3",
        {
          alts: [
            [
              "6...Bd7: evitar los peones doblados",
              "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5 Bb5+ Bd7 Qe2 Bd6 Nc3 O-O Bxd7 Qxd7 a3",
              "Qe2 defiende el alfil y ataca e5. Cambia en d7 y juega a3 para quitar b4 al caballo: conservas el peón de más.",
            ],
            [
              "8.Bd3: otra retirada",
              "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5 Bb5+ c6 dxc6 bxc6 Bd3 Nd5 Nf3 Bd6 O-O",
              "El alfil defiende e4 y deja e2 para la dama. El caballo vuelve a f3 y enrocas.",
            ],
          ],
          plans: [
            "Devolver el peón si hace falta, Nc3 y b3; el caballo de a5 está lejos.",
            "...Qc7, ...O-O y ataque con los dos alfiles.",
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
              "Wikipedia: Two Knights Defense",
              "https://en.wikipedia.org/wiki/Two_Knights_Defense",
              EXPANDED,
            ],
          ],
          conf: "B",
        },
      ],
      [
        "5...b5: Ulvestad y Fritz",
        "El negro ataca el alfil en vez de recuperar en d5. La respuesta que hay que recordar es 6.Bf1!: el alfil vuelve a casa, defiende g2 y sigue mirando b5. Después de las complicaciones, el rey negro se queda en d8.",
        "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 b5 Bf1 Nd4 c3 Nxd5 cxd4 Qxg5 Bxb5+ Kd8 O-O Bb7 Qf3",
        {
          alts: [
            [
              "5...Nd4: la Fritz",
              "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nd4 c3 b5 Bf1 Nxd5 cxd4 Qxg5 Bxb5+ Kd8 O-O",
              "El caballo salta primero y ...b5 llega después. c3 y Bf1 llevan a la misma posición.",
            ],
            [
              "6...Qxd5 7.Nc3",
              "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 b5 Bf1 Qxd5 Nc3 Qc5 Bxb5 Be7 Qf3 Bb7 d3",
              "Atacas la dama ganando un tiempo. Bxb5 recupera el peón, y Qf3 con d3 completa el desarrollo.",
            ],
          ],
          plans: [
            "Nc3, Re1 y abrir columnas contra el rey de d8.",
            "...Qg6 o ...Rb8 con presión sobre g2.",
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
              "Wikipedia: Two Knights Defense",
              "https://en.wikipedia.org/wiki/Two_Knights_Defense",
              EXPANDED,
            ],
          ],
          conf: "B",
        },
      ],
      [
        "El ataque Lolli: 6.d4",
        "Tras 5...Nxd5 hay algo tan fuerte como sacrificar en f7 de inmediato: abrir antes el centro. Si el negro toma en d4, enrocas y ...Be7 ya no evita el golpe: Nxf7 y Qf3+ llegan con la torre lista para la columna e.",
        "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 d4 exd4 O-O Be7 Nxf7 Kxf7 Qf3+",
        {
          alts: [
            [
              "6...Nxd4 7.c3",
              "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 d4 Nxd4 c3 b5 Bd3",
              "El caballo ocupa d4, pero c3 lo echa. Tras ...b5 retira el alfil a d3: sigue mirando h7 y mantienes la presión.",
            ],
            [
              "6...Be6 7.Nxe6",
              "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 d4 Be6 Nxe6 fxe6 dxe5",
              "El negro defiende d5 y tú cambias en e6. Los peones doblados quedan débiles y el rey no tiene un buen enroque.",
            ],
          ],
          plans: [
            "Re1, Bxd5 y ataque directo al rey en el centro.",
            "Devolver la pieza para poder poner el rey a salvo.",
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
              "Wikipedia: Two Knights Defense",
              "https://en.wikipedia.org/wiki/Two_Knights_Defense",
              EXPANDED,
            ],
          ],
          conf: "B",
        },
      ],
      [
        "Contra el Traxler: 4...Bc5",
        "El negro ignora la amenaza y ofrece una torre. No aceptes el reto con Nxf7: Bxf7+ gana un peón, impide el enroque y Bd5 mantiene todo controlado. Luego enrocas, retiras el caballo y juegas con un peón de más.",
        "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Bc5 Bxf7+ Ke7 Bd5 Rf8 O-O d6 Nf3 Bg4 Bxc6 bxc6 h3",
        {
          alts: [
            [
              "4...Nxe4 5.Bxf7+",
              "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Nxe4 Bxf7+ Ke7 d4 h6 Nxe4 Kxf7 d5",
              "Otra réplica atrevida. El rey sale a e7 y d4 abre el centro; tras los cambios, d5 gana espacio y el rey negro sigue expuesto.",
            ],
          ],
          plans: [
            "c3, d4 y cambiar piezas: el rey negro no puede enrocar.",
            "Columna f, ...Bg4 y ...Qe8-g6.",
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
              "Wikipedia: Two Knights Defense",
              "https://en.wikipedia.org/wiki/Two_Knights_Defense",
              EXPANDED,
            ],
          ],
          conf: "B",
        },
      ],
    ],
  }),
  course({
    id: "italian-center",
    name: "Italiana: del Giuoco Piano al Evans",
    category: "white",
    side: "white",
    levels: ["beginner", "intermediate"],
    elo: "500–1700",
    tags: ["Italian", "d4", "centro"],
    summary:
      "La Italiana con c3 y d4 para abrir la partida, la versión lenta con d3, el gambito Evans, y las respuestas del negro fuera de la línea principal: ...Qe7, ...d6, ...Be7 y ...Nd4.",
    chapters: [
      [
        "La ruptura d4",
        "La secuencia c3, d4 y cxd4 es el corazón del curso. Con Nc3 y enroque el blanco entrega material para abrir la columna e y avanzar d5 con tiempo sobre el caballo de c6. Con defensa exacta, el negro iguala.",
        "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4 Nc3 Nxe4 O-O Bxc3 d5",
        {
          plans: [
            "Recuperar la pieza, Re1 y Bg5 contra el rey que sigue en el centro.",
            "9...Bf6, ...Ne7 y ...d6: devolver material y enrocar.",
          ],
        },
      ],
      [
        "La versión lenta: 4.d3 contra 3...Nf6",
        "El sistema con d3, c3 y enroque es más seguro. Re1 y Nbd2 preparan la ruptura d4 con el centro bien sostenido.",
        "e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Bc5 c3 d6 O-O h6 Re1 O-O Nbd2",
        {
          plans: [
            "Bb3, Nf1-g3 y d4 cuando esté preparado.",
            "...a6 y ...Ba7, ...Re8 y ...Be6 para cambiar el alfil de b3.",
          ],
        },
      ],
      [
        "El gambito Evans: el centro a cambio de un peón",
        "4.b4 entrega un peón para ganar un tiempo: tras ...Bxb4 5.c3 el blanco juega d4 y enroca con las diagonales hacia f7 abiertas. Qb3 suma otra pieza contra f7. El negro iguala si devuelve el peón a tiempo.",
        "e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Ba5 d4 exd4 O-O",
        {
          plans: [
            "Qb3 y Ba3 para impedir el enroque, cxd4 y e5 para abrir líneas.",
            "...Nge7 y ...d5 o ...d6 y ...Bb6: devolver el peón y terminar el desarrollo.",
          ],
        },
      ],
      [
        "7.Bd2: el centro con menos riesgo",
        "Si el gambito con 7.Nc3 te parece demasiado, 7.Bd2 cambia alfiles y conserva el centro. El negro contesta ...d5 y deja al blanco con un peón aislado en d4: sus piezas son más activas, pero en un final ese peón puede ser débil.",
        "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Bd2 Bxd2+ Nbxd2 d5 exd5 Nxd5 Qb3 Nce7 O-O O-O Rfe1 c6 a4",
        {
          alts: [
            [
              "7...Nxe4 y el golpe Bxf7+",
              "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Bd2 Nxe4 Bxb4 Nxb4 Bxf7+ Kxf7 Qb3+ d5 Ne5+ Ke6 Qxb4",
              "El negro toma en e4 y el blanco recupera con Bxf7+ y Qb3+. Todo acaba igualado: conviene saberse la secuencia hasta Qxb4.",
            ],
            [
              "6...Bb6: el error habitual",
              "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb6 d5 Ne7 e5 Ne4 O-O",
              "Sin jaque, el centro blanco avanza con ganancia de tiempo: d5 y e5 echan a los dos caballos y la ventaja es grande.",
            ],
          ],
          plans: [
            "Ocupar e5 y las columnas c y e; evitar cambiar todas las piezas menores.",
            "Bloquear d5 con un caballo, cambiar piezas y presionar el peón de d4.",
          ],
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, RECHECKED],
            [
              "database",
              "Lichess: nombres de aperturas",
              "https://github.com/lichess-org/chess-openings", RECHECKED,
            ],
            ["book", "Wikipedia: Giuoco Piano", "https://en.wikipedia.org/wiki/Giuoco_Piano", RECHECKED],
          ],
          conf: "B",
        },
      ],
      [
        "Si el negro sostiene e5: 4...Qe7 y 4...d6",
        "Aquí el negro no cambia en d4: retira el alfil a b6 y mantiene el peón de e5. El blanco conserva el centro completo, enroca, juega Re1 y gana espacio en el ala de dama con a4 y b4. Hay que defender e4, no abrir la partida con prisa.",
        "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Qe7 d4 Bb6 O-O d6 h3 Nf6 Re1 O-O a4 a6 b4",
        {
          alts: [
            [
              "4...d6 con cambio en d4",
              "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 d6 d4 exd4 cxd4 Bb6 Nc3 Nf6 h3 O-O O-O",
              "El negro entrega el centro y desarrolla con normalidad. El blanco tiene los peones en d4 y e4, pero la posición está cerca de la igualdad.",
            ],
          ],
          plans: [
            "Be3 o Ba3, Nbd2 y espacio con b4 y a5; mantener la tensión en el centro.",
            "...Kh8 y ...Ng8 con ...f5, o ...Be6 para cambiar el alfil de c4.",
          ],
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, RECHECKED],
            [
              "database",
              "Lichess: nombres de aperturas",
              "https://github.com/lichess-org/chess-openings", RECHECKED,
            ],
            ["book", "Wikipedia: Giuoco Piano", "https://en.wikipedia.org/wiki/Giuoco_Piano", RECHECKED],
          ],
          conf: "B",
        },
      ],
      [
        "Contra 3...Be7, 3...d6 y 3...Nd4",
        "No todos juegan 3...Bc5. Contra la defensa Húngara, 3...Be7, el blanco abre con 4.d4 y puede cambiar damas: queda un final cómodo, con mejor desarrollo y ventaja pequeña.",
        "e4 e5 Nf3 Nc6 Bc4 Be7 d4 d6 dxe5 dxe5 Qxd8+ Bxd8 Nc3 Nf6 Be3 Be6 Bxe6 fxe6 O-O-O",
        {
          alts: [
            [
              "3...Be7 4.d4 exd4 5.c3",
              "e4 e5 Nf3 Nc6 Bc4 Be7 d4 exd4 c3 Nf6 e5 Ne4 Bd5",
              "El blanco ofrece un peón por desarrollo. Si el negro contesta ...Nf6 y ...Ne4, Bd5 molesta al caballo.",
            ],
            [
              "3...d6: la defensa París",
              "e4 e5 Nf3 Nc6 Bc4 d6 d4 exd4 Nxd4 Nf6 Nc3 Be7 O-O O-O h3",
              "4.d4 aprovecha que el negro juega pasivo. Tras el cambio, el caballo queda bien en d4 y el blanco tiene más espacio.",
            ],
            [
              "3...Nd4: la trampa de Blackburne",
              "e4 e5 Nf3 Nc6 Bc4 Nd4 Nxd4 exd4 O-O d6 c3 Nf6 cxd4 Be7 d3",
              "No comas en e5. Lo mejor es cambiar en d4 y enrocar: con c3 y cxd4 el blanco queda claramente mejor.",
            ],
          ],
          plans: [
            "Enroque largo y presión en la columna d, o centro amplio si no hay cambio de damas.",
            "Completar el desarrollo, cambiar el alfil de c4 y buscar la igualdad en el final.",
          ],
          traps: [
            [
              "e4 e5 Nf3 Nc6 Bc4 Nd4 Nxe5 Qg5 Nxf7 Qxg2 Rf1 Qxe4+ Be2 Nf3#",
              "La trampa completa: 4.Nxe5? Qg5 ataca el caballo y g2. Si el blanco sigue con 5.Nxf7??, recibe mate ahogado en f3.",
            ],
          ],
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, RECHECKED],
            [
              "database",
              "Lichess: nombres de aperturas",
              "https://github.com/lichess-org/chess-openings", RECHECKED,
            ],
            [
              "book",
              "Wikipedia: Hungarian Defense",
              "https://en.wikipedia.org/wiki/Hungarian_Defense", RECHECKED,
            ],
            [
              "book",
              "Wikipedia: Blackburne Shilling Gambit",
              "https://en.wikipedia.org/wiki/Blackburne_Shilling_Gambit", RECHECKED,
            ],
          ],
          conf: "B",
        },
      ],
    ],
  }),
  course({
    id: "bird",
    name: "Apertura Bird: 1.f4",
    category: "white",
    side: "white",
    levels: ["intermediate", "advanced"],
    elo: "900–2000",
    tags: ["1.f4", "offbeat", "Stonewall"],
    summary:
      "1.f4 controla e5 desde la primera jugada, como una Holandesa con colores cambiados. Es poco habitual: a cambio de no buscar ventaja, llevas la partida a tu terreno.",
    chapters: [
      [
        "El sistema con e3 y Be2",
        "f4 controla e5. e3, Be2 y enroque dan una Holandesa clásica con colores cambiados y un tiempo de más. Qe1 prepara e4 y el traslado de la dama a h4. El negro está cómodo: el juego es de planes.",
        "f4 d5 Nf3 g6 e3 Bg7 Be2 Nf6 O-O O-O d3 c5 Qe1",
        {
          plans: [
            "Qe1-h4, Nbd2 y e4 para atacar en el flanco de rey.",
            "...Nc6, ...b6 y ...Re8 con la ruptura ...e5.",
          ],
        },
      ],
      [
        "Contra 1...e5: el gambito From",
        "El negro entrega un peón por ataque rápido contra h2 y g3. Tras 3.exd6 Bxd6 hay amenaza de mate con ...Qh4+, y Nf3 es obligada. Contra ...g5, d4 da espacio y prepara la salida del caballo a e5 o g5. El blanco queda algo mejor si conoce estas jugadas.",
        "f4 e5 fxe5 d6 exd6 Bxd6 Nf3 g5 d4 g4",
        {
          plans: [
            "Mover el caballo a e5 o g5 según convenga, devolver el peón y terminar el desarrollo.",
            "...g4 y ...Qe7 o ...f5 para ganar tiempos contra el rey sin enrocar.",
          ],
        },
      ],
      [
        "El fianchetto con b3 y Bb2",
        "b3 y Bb2 refuerzan el control de e5: el alfil en la gran diagonal y el peón de f4 trabajan juntos. No es un Muro de piedra, que llevaría d4, sino un esquema más flexible, emparentado con el ataque Larsen.",
        "f4 d5 b3 Nf6 Bb2 g6 e3 Bg7 Be2 c5 Nf3 O-O",
        {
          plans: [
            "Enroque, Ne5 y d3 con Nd2; ataque en el flanco de rey con Qe1-h4.",
            "...d4 para cerrar la diagonal del alfil de b2, o ...Nc6 y ...Qc7 para preparar ...e5.",
          ],
        },
      ],
      [
        "Contra 1...d5 y ...e6: el muro",
        "Pones los peones en d4, e3, f4 y c3. Controlas e5 y el alfil de d3 apunta a h7. El alfil de c1 es la pieza difícil: puede salir por d2 hacia e1 y h4 cuando el ala de rey lo pida.",
        "f4 d5 e3 Nf6 Nf3 e6 d4 c5 c3 Nc6 Bd3 Be7 O-O O-O Nbd2",
        {
          alts: [
            [
              "2...Bg4: clavar el caballo",
              "f4 d5 Nf3 Bg4 e3 Nd7 h3 Bxf3 Qxf3 Ngf6 d4",
              "h3 obliga a decidir y recuperas en f3 con la dama. Tienes la pareja de alfiles y d4 cierra el centro.",
            ],
          ],
          plans: [
            "Ne5, Qf3 y ataque en el ala de rey.",
            "...b6, ...Ba6 para cambiar el alfil de d3 y juego en la columna c.",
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
              "Wikipedia: Bird's Opening",
              "https://en.wikipedia.org/wiki/Bird%27s_Opening",
              EXPANDED,
            ],
          ],
          conf: "B",
        },
      ],
      [
        "Contra 1...c5, 1...Nf6 y 1...g6",
        "Contra ...c5 puedes jugar e4 y pasar al ataque Grand Prix de la Siciliana. Bb5 presiona el caballo de c6, y si el negro cambia en d4 con jaque, Kh1 y Be2 dejan todo listo para d3 y Qe1.",
        "f4 c5 Nf3 Nc6 e4 g6 Bb5 Bg7 O-O Nd4 Nxd4 Bxd4+ Kh1 a6 Be2 Bg7 Nc3 e6",
        {
          alts: [
            [
              "1...Nf6 con ...g6",
              "f4 Nf6 Nf3 g6 e3 Bg7 Be2 O-O O-O d6 d3 c5 e4",
              "Desarrolla con e3 y Be2, enroca y cambia de ritmo con d3 y e4.",
            ],
            [
              "1...g6 2.Nf3",
              "f4 g6 Nf3 Bg7 e3 d6 d4 Nf6 Bd3 O-O O-O",
              "El negro prepara ...Bg7. e3 y d4 cierran la diagonal y Bd3 apunta al enroque.",
            ],
          ],
          plans: ["d3, Qe1-h4 y f5.", "...e6, ...Nge7 y ruptura con ...d5."],
          trans: ["1.f4 c5 2.Nf3 Nc6 3.e4 es el ataque Grand Prix de la Siciliana"],
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, EXPANDED],
            [
              "database",
              "Lichess: nombres de aperturas",
              "https://github.com/lichess-org/chess-openings",
              EXPANDED,
            ],
          ],
          conf: "B",
        },
      ],
    ],
  }),
  course({
    id: "b3-french",
    name: "Francesa con b3",
    category: "white",
    side: "white",
    levels: ["intermediate"],
    elo: "900–2000",
    tags: ["Francesa", "Papa-Ticulat", "gambito"],
    summary:
      "El b3 contra la Francesa con el orden correcto: 2.b3 y 3.Bb2, el gambito Papa-Ticulat. Incluye el esquema de b3 en la variante del Avance y por qué b3 después de 2.d4 no funciona.",
    chapters: [
      [
        "El gambito Papa-Ticulat: 2.b3 y 3.Bb2",
        "El blanco no defiende e4: ofrece el peón a cambio de la gran diagonal y del enroque largo rápido. Con Nc3, Qe2 y O-O-O lo recupera o obtiene ataque. Está igualado, pero saca al rival francés de su terreno.",
        "e4 e6 b3 d5 Bb2 dxe4 Nc3 Nf6 Qe2 Bb4 O-O-O Bxc3 Bxc3",
        {
          plans: [
            "Recuperar e4 con la dama, poner la torre en d1 y usar la diagonal del alfil de c3 contra g7.",
            "Completar el desarrollo con ...Nbd7, ...b6 y ...Bb7; cambiar piezas para frenar el ataque.",
          ],
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, RECHECKED],
            [
              "database",
              "Lichess chess-openings: C00 French Defense: Horwitz Attack, Papa-Ticulat Gambit",
              "https://github.com/lichess-org/chess-openings", RECHECKED,
            ],
          ],
          conf: "A",
        },
      ],
      [
        "b3 en la Francesa del avance",
        "En la variante del Avance, b3 defiende el peón de b2 de la dama de b6 y prepara Bb2 para sostener d4. Es una jugada modesta que funciona porque el centro está cerrado. Posición cerca de la igualdad.",
        "e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 b3 cxd4 cxd4 Nge7",
        {
          alts: [
            [
              "5...Bd7 en lugar de 5...Qb6",
              "e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Bd7 Be2 Nge7 O-O",
              "Si la dama no ataca b2, no hace falta b3: Be2 y enroque corto son más precisos.",
            ],
          ],
          keys: [7, 11],
          plans: [
            "Bb2, Be2 o Bd3, enroque y Nc3, con d4 bien defendido.",
            "...Nf5 para sumar otro atacante a d4, ...Bb4+ para molestar y ...Bd7 con ...Rc8.",
          ],
          trans: ["3.e5 c5 4.c3 es la Francesa del Avance clásica"],
          sources: [
            ["engine", "Stockfish 19, profundidad 20"],
            ["database", "Chess Cloud Database (chessdb.cn)", "https://www.chessdb.cn/"],
            [
              "book",
              "Wikipedia: French Defence, Advance Variation",
              "https://en.wikipedia.org/wiki/French_Defence",
            ],
          ],
          conf: "C",
        },
      ],
      [
        "Por qué no funciona 3.b3 después de 2.d4",
        "Con el peón ya en d4, la diagonal del alfil de b2 está tapada y el gambito pierde su sentido. El negro toma en e4, lo sostiene con ...f5 y golpea d4 con ...c5: queda claramente mejor. Se estudia para no confundir los dos órdenes.",
        "e4 e6 d4 d5 b3 dxe4 Bb2 f5 f3 Nf6 fxe4 fxe4 Bc4 c5",
        {
          demo: true,
          plans: [
            "Si ya estás dentro: f3, Nc3 y desarrollo rápido, aceptando una posición inferior.",
            "...f5, ...Nf6 y ...c5; conservar el peón y terminar el desarrollo.",
          ],
          traps: [
            [
              "e4 e6 d4 d5 b3 dxe4 Bb2 f5",
              "La jugada que castiga el orden equivocado: ...f5 conserva el peón de más y el blanco no tiene compensación suficiente.",
            ],
          ],
          sources: [
            ["engine", "Stockfish 19, profundidad 18"],
            ["database", "Chess Cloud Database (chessdb.cn)", "https://www.chessdb.cn/"],
            [
              "book",
              "Wikipedia: French Defence (Tarrasch Variation)",
              "https://en.wikipedia.org/wiki/French_Defence",
            ],
          ],
          conf: "C",
        },
      ],
      [
        "Papa-Ticulat: cerrar con 4.e5",
        "Si el negro no toma en e4, ganas espacio. f4 refuerza la cadena y el alfil de b2 la sostiene desde atrás. Con g3 y h4 preparas el ala de rey: el negro va a presionar d4 y tú tendrás que ser rápido.",
        "e4 e6 b3 d5 Bb2 Nf6 e5 Nfd7 f4 c5 Nf3 Nc6 g3 Be7 h4",
        {
          alts: [
            [
              "3...dxe4 con ...Nc6",
              "e4 e6 b3 d5 Bb2 dxe4 Nc3 Nf6 Qe2 Nc6 O-O-O",
              "El negro defiende el peón de más. Qe2 y el enroque largo te dan desarrollo y la columna d.",
            ],
            [
              "3...c5: abrir",
              "e4 e6 b3 d5 Bb2 c5 exd5 exd5 Bb5+ Nc6 Qe2+ Be6 Nf3",
              "Cambia en d5 y da los dos jaques: el negro queda con un peón aislado y tu rey enroca rápido.",
            ],
          ],
          plans: ["h5, Bh3 y f5 en el ala de rey.", "...b5, ...a5 y ruptura con ...d4 o ...f6."],
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, EXPANDED],
            [
              "database",
              "Lichess: nombres de aperturas",
              "https://github.com/lichess-org/chess-openings",
              EXPANDED,
            ],
          ],
          conf: "B",
        },
      ],
      [
        "Si el negro no juega 2...d5",
        "Contra ...c5 el juego se parece a una Siciliana. Nf3 y e5 atacan el caballo y c4 lo echa. Si salta a b4, a3 lo obliga a ir a d3 o a c6 y ganas tiempos para desarrollar.",
        "e4 e6 b3 c5 Bb2 Nc6 Nf3 Nf6 e5 Nd5 c4 Ndb4 a3",
        {
          alts: [
            [
              "2...b6: doble fianchetto",
              "e4 e6 b3 b6 Bb2 Bb7 Nc3 Nf6 e5 Nd5 Nxd5 Bxd5 d4",
              "Nc3 y e5 atacan el caballo de f6. Tras el cambio en d5, d4 consolida el espacio.",
            ],
            [
              "2...e5 3.Nf3",
              "e4 e6 b3 e5 Nf3 Nc6 Bb5",
              "El negro pierde un tiempo para jugar una Española. Bb5 presiona c6 con b3 ya incluido.",
            ],
          ],
          plans: ["d4 y Nc3; el alfil de b2 apunta a g7.", "...d6 o ...f6 contra e5."],
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, EXPANDED],
            [
              "database",
              "Lichess: nombres de aperturas",
              "https://github.com/lichess-org/chess-openings",
              EXPANDED,
            ],
          ],
          conf: "B",
        },
      ],
    ],
  }),
  course({
    id: "b3-sicilian",
    name: "Siciliana con b3",
    category: "white",
    side: "white",
    levels: ["intermediate"],
    elo: "900–2000",
    tags: ["Siciliana", "b3", "Bb2"],
    summary:
      "b3 y Bb2 contra la Siciliana: el alfil presiona la gran diagonal y el blanco evita la teoría de la Siciliana abierta.",
    chapters: [
      [
        "b3 contra 2...d6",
        "Después de 2...d6 y 3...Nf6, el peón de e4 está atacado. Por eso d3 va antes que Bb2: lo sostiene y permite Be2 y enroque. La posición queda igualada, con juego lento de maniobras.",
        "e4 c5 Nf3 d6 b3 Nf6 d3 e6 Bb2 Be7 Be2 O-O O-O",
        {
          alts: [
            [
              "4.Nc3 antes de Bb2",
              "e4 c5 Nf3 d6 b3 Nf6 Nc3 e6 Bb2 Be7 d4 cxd4 Qxd4 a6 O-O-O",
              "El caballo defiende e4 y permite d4 de inmediato: es la versión más ambiciosa, con enroque largo.",
            ],
            [
              "6...Nc6 en lugar de 6...O-O",
              "e4 c5 Nf3 d6 b3 Nf6 d3 e6 Bb2 Be7 Be2 Nc6 O-O O-O",
              "El negro desarrolla antes de enrocar; el blanco sigue con el mismo plan.",
            ],
          ],
          keys: [7, 11],
          plans: [
            "Nbd2, Re1 y c4 o d4; el alfil de b2 apoya la ruptura en el centro.",
            "...Nc6, ...b6 y ...Bb7, o ...e5 para cerrar la diagonal.",
          ],
          trans: ["Con c4 el blanco pasa a un esquema tipo Erizo"],
          traps: [
            [
              "e4 c5 Nf3 d6 b3 Nf6 Bb2 Nxe4",
              "4.Bb2? antes de d3 pierde el peón de e4: ...Nxe4 y el blanco no tiene compensación suficiente. Es el error típico de este sistema.",
            ],
          ],
          sources: [
            ["engine", "Stockfish 19, profundidad 20"],
            ["database", "Chess Cloud Database (chessdb.cn)", "https://www.chessdb.cn/"],
            [
              "book",
              "Wikipedia: Sicilian Defence (sistemas con b3)",
              "https://en.wikipedia.org/wiki/Sicilian_Defence",
            ],
          ],
          conf: "A",
        },
      ],
      [
        "Contra 2...Nc6",
        "El negro cierra la diagonal con ...e5 y el blanco responde Bb5 para cambiar el caballo que la sostiene. Después vienen c3 y d4 o f4 para reabrirla. Posición igualada.",
        "e4 c5 Nf3 Nc6 b3 e5 Bb2 d6 Bb5 Bd7 O-O Nf6",
        {
          alts: [
            [
              "3...d6 antes de ...e5",
              "e4 c5 Nf3 Nc6 b3 d6 Bb2 e5 Bb5 Bd7",
              "Otro orden para la misma estructura; el plan no cambia: Bb5, enroque y c3 con d4.",
            ],
          ],
          keys: [7],
          plans: [
            "Enroque, Re1, c3 y d4 para abrir el centro.",
            "...Be7 o ...g6 y enroque; expulsar al alfil con ...a6 y cerrar el flanco de dama.",
          ],
          sources: [
            ["engine", "Stockfish 19, profundidad 18"],
            ["database", "Chess Cloud Database (chessdb.cn)", "https://www.chessdb.cn/"],
            [
              "book",
              "Wikipedia: Sicilian Defence (sistemas con b3)",
              "https://en.wikipedia.org/wiki/Sicilian_Defence",
            ],
          ],
          conf: "B",
        },
      ],
      [
        "Contra 2...e6: el ataque Westerinen",
        "Contra 2...e6 y ...d5, las blancas cambian en d5 y abren la columna e. Bb5+ obliga al negro a decidir y facilita el enroque. Igualdad con juego activo.",
        "e4 c5 Nf3 e6 b3 d5 exd5 exd5 Bb2 Nf6 Bb5+ Bd7",
        {
          alts: [
            [
              "3.d4 en lugar de 3.b3",
              "e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nf6 Nc3",
              "Si prefieres la teoría, 3.d4 lleva a la Siciliana abierta.",
            ],
          ],
          keys: [5],
          plans: [
            "Enroque, Re1+ y presión sobre los peones de c5 y d5.",
            "...Be7, enroque y ...Nc6: si el blanco cambia en c5, el peón de d5 queda aislado pero el negro es activo.",
          ],
          sources: [
            ["engine", "Stockfish 19, profundidad 18"],
            ["database", "Chess Cloud Database (chessdb.cn)", "https://www.chessdb.cn/"],
            [
              "book",
              "Wikipedia: Sicilian Defence (sistemas con b3)",
              "https://en.wikipedia.org/wiki/Sicilian_Defence",
            ],
          ],
          conf: "B",
        },
      ],
      [
        "2.b3 desde la jugada dos",
        "Con 2.b3 no esperas a Nf3 y dejas libre el peón de f. El alfil de b2 apunta a g7, f4 controla e5 y Bb5 cambia el caballo que lo defiende. Es un plan de ataque sencillo contra el enroque corto.",
        "e4 c5 b3 Nc6 Bb2 d6 f4 Nf6 Nc3 e6 Nf3 Be7 Bb5 O-O Bxc6 bxc6 O-O",
        {
          alts: [
            [
              "2...e5: tapar la diagonal",
              "e4 c5 b3 e5 Bc4 Nc6 Nc3 d6 Nge2 Nf6 d3",
              "El negro frena tu alfil y deja débil d5. Bc4 y Nc3 ocupan esa casilla, y d3 sostiene e4.",
            ],
            [
              "2...b6: copiar",
              "e4 c5 b3 b6 Bb2 Bb7 Nc3 e6 f4 d6 Nf3",
              "Nc3 y f4 dan más espacio. El negro tarda en desarrollar su ala de rey.",
            ],
          ],
          plans: ["Qe1-g3, Ng5 y f5.", "...Nd4 o ...d5 para abrir el centro antes del ataque."],
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, EXPANDED],
            [
              "database",
              "Lichess: nombres de aperturas",
              "https://github.com/lichess-org/chess-openings",
              EXPANDED,
            ],
          ],
          conf: "B",
        },
      ],
      [
        "Contra 2...a6 y 2...g6",
        "Contra 2...a6, b3 prepara un centro abierto en el que ...a6 aporta poco: d4 y el cambio en c6 dejan al negro con más peones en el centro y a ti con mejor desarrollo.",
        "e4 c5 Nf3 a6 b3 d6 Bb2 Nc6 d4 cxd4 Nxd4 Nf6 Nxc6 bxc6 Bd3",
        {
          alts: [
            [
              "2...g6: el choque de alfiles",
              "e4 c5 Nf3 g6 b3 Bg7 Nc3 Nc6 Bb2 d6 Bb5 Bd7 O-O Nf6 Re1",
              "El alfil negro llega primero a la gran diagonal. Nc3 la tapa, Bb2 lo sostiene y Bb5 con enroque da una posición igualada.",
            ],
          ],
          plans: ["Nd2-c4, f4 y presión sobre d6.", "...e5 o ...d5 y juego en la columna b."],
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, EXPANDED],
            [
              "database",
              "Lichess: nombres de aperturas",
              "https://github.com/lichess-org/chess-openings",
              EXPANDED,
            ],
          ],
          conf: "B",
        },
      ],
    ],
  }),
  course({
    id: "anti-sicilian-white",
    name: "Siciliana abierta con blancas",
    category: "white",
    side: "white",
    levels: ["intermediate"],
    elo: "1000–2100",
    tags: ["Siciliana", "Najdorf", "Dragon"],
    summary:
      "La Siciliana abierta para blancas, defensa por defensa: Ataque Inglés contra la Najdorf, Yugoslavo contra el Dragón, atadura Maróczy contra el Acelerado, y planes contra la Sveshnikov, la Taimánov, la Kan y la Scheveningen. También 4.e5 como sorpresa.",
    chapters: [
      [
        "3.Nc3 y d4: el Ataque Inglés",
        "3.Nc3 seguido de d4 lleva a la Siciliana abierta. Contra ...a6, la Najdorf, el blanco usa el Ataque Inglés: Be3, f3, Qd2, enroque largo y g4. El negro responde con ...b5 y ...Bb7. Algo mejor el blanco.",
        "e4 c5 Nf3 d6 Nc3 Nf6 d4 cxd4 Nxd4 a6 Be3 e6 f3 b5",
        {
          alts: [
            [
              "5...g6 en lugar de ...a6 (Dragón)",
              "e4 c5 Nf3 d6 Nc3 Nf6 d4 cxd4 Nxd4 g6 Be3 Bg7 f3 O-O",
              "Si el negro fianchetta, la partida va al capítulo 3: ataque Yugoslavo con Qd2 y enroque largo.",
            ],
          ],
          keys: [9, 15],
          plans: [
            "Qd2, enroque largo y g4-h4-g5 para expulsar el caballo de f6.",
            "...Bb7, ...Nbd7 y ...b4: ataque en el flanco de dama y ruptura ...d5.",
          ],
          trans: [
            "Es la misma posición que 3.d4 cxd4 4.Nxd4 Nf6 5.Nc3",
            "5...g6 lleva al Dragón y al capítulo 3",
          ],
          sources: [
            ["engine", "Stockfish 19, profundidad 18"],
            ["database", "Chess Cloud Database (chessdb.cn)", "https://www.chessdb.cn/"],
            [
              "book",
              "Wikipedia: Sicilian Defence, Najdorf Variation",
              "https://en.wikipedia.org/wiki/Sicilian_Defence",
            ],
          ],
          conf: "C",
        },
      ],
      [
        "La sorpresa 4.e5",
        "En lugar de 4.d4, el blanco avanza e5 y cambia piezas pronto. No da ventaja: el negro queda cómodo con la pareja de alfiles. Se estudia como arma de sorpresa, no como línea principal.",
        "e4 c5 Nf3 d6 Nc3 Nf6 e5 dxe5 Nxe5 Nbd7 Nxd7 Bxd7 d4",
        {
          alts: [
            [
              "4.d4 (la línea principal)",
              "e4 c5 Nf3 d6 Nc3 Nf6 d4 cxd4 Nxd4 a6 Be3",
              "Centro abierto y Ataque Inglés: es la continuación principal y la que da más opciones de ventaja.",
            ],
          ],
          keys: [7],
          plans: [
            "dxc5 o d5 según responda el negro, y desarrollo rápido con Bf4 y Qe2.",
            "...cxd4, ...e6 y ...Bc6 con la gran diagonal para el alfil.",
          ],
          sources: [
            ["engine", "Stockfish 19, profundidad 18"],
            ["database", "Chess Cloud Database (chessdb.cn)", "https://www.chessdb.cn/"],
            [
              "book",
              "Wikipedia: Sicilian Defence (líneas con e5)",
              "https://en.wikipedia.org/wiki/Sicilian_Defence",
            ],
          ],
          conf: "B",
        },
      ],
      [
        "Contra el Dragón: el ataque Yugoslavo",
        "El fianchetto permite el plan clásico: Be3, f3, Qd2, enroque largo, Bh6 y h4-h5. Las dos partes atacan en flancos opuestos y un tiempo decide la partida. El blanco sale algo mejor, pero hay que calcular.",
        "e4 c5 Nf3 d6 Nc3 g6 d4 cxd4 Nxd4 Bg7 Be3 Nf6 f3 O-O Qd2",
        {
          alts: [
            [
              "6...Nc6 antes de ...Nf6 y el enroque",
              "e4 c5 Nf3 d6 Nc3 g6 d4 cxd4 Nxd4 Bg7 Be3 Nc6 f3 Nf6",
              "El negro desarrolla primero y retrasa el enroque; el blanco sigue con Qd2 y enroque largo.",
            ],
          ],
          keys: [13, 15],
          plans: [
            "O-O-O, h4-h5 y Bh6 para cambiar el alfil de g7 y abrir la columna h.",
            "...Nc6 y la ruptura ...d5, o ...Rc8 y ...Ne5-c4 contra el rey de c1.",
          ],
          trans: ["También se llega desde 2...Nc6 3.d4 cxd4 4.Nxd4 g6, el Dragón acelerado"],
          sources: [
            ["engine", "Stockfish 19, profundidad 18"],
            ["database", "Chess Cloud Database (chessdb.cn)", "https://www.chessdb.cn/"],
            [
              "book",
              "Wikipedia: Sicilian Defence, Dragon Variation",
              "https://en.wikipedia.org/wiki/Sicilian_Defence",
            ],
          ],
          conf: "C",
        },
      ],
      [
        "Contra 2...Nc6 y ...e5: la Sveshnikov",
        "El negro gana espacio con ...e5, pero deja un agujero en d5 y un peón atrasado en d6. El blanco cambia el alfil por el caballo de f6 y clava el suyo en d5. El caballo de a3 vuelve al juego por c2, y a4 abre el ala de dama.",
        "e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e5 Ndb5 d6 Bg5 a6 Na3 b5 Nd5 Be7 Bxf6 Bxf6 c3 O-O Nc2 Bg5 a4 bxa4 Rxa4",
        {
          alts: [
            [
              "4...e5: la Kalashnikov",
              "e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 e5 Nb5 d6 N1c3 a6 Na3 b5 Nd5",
              "Parecida, pero sin ...Nf6. El blanco también controla d5 y lleva el caballo de a3 a c2 o c4.",
            ],
            [
              "5...d6 6.Bg5: la Clásica",
              "e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 d6 Bg5 e6 Qd2 a6 O-O-O Bd7 f4",
              "El ataque Richter–Rauzer: Qd2, enroque largo y f4 para presionar d6 y avanzar en el ala de rey.",
            ],
          ],
          plans: [
            "Dominar d5, Nce3 o Ncb4 y presión sobre a6 y d6.",
            "...f5 o ...g6 con ...f5 para discutir el centro; cambiar el caballo de d5.",
          ],
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, RECHECKED],
            [
              "database",
              "Lichess: nombres de aperturas",
              "https://github.com/lichess-org/chess-openings", RECHECKED,
            ],
            [
              "book",
              "Wikipedia: Sicilian Defence, Sveshnikov Variation",
              "https://en.wikipedia.org/wiki/Sicilian_Defence,_Sveshnikov_Variation", RECHECKED,
            ],
          ],
          conf: "B",
        },
      ],
      [
        "Contra 2...e6: Taimánov, Kan y Scheveningen",
        "Con 2...e6 el negro es flexible: puede poner la dama en c7, el peón en a6 o en d6. Contra la Taimánov, Be3, Qd2 y enroque largo es un plan fácil de recordar; f3 sostiene e4 y prepara g4.",
        "e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nc6 Nc3 Qc7 Be3 a6 Qd2 Nf6 O-O-O Bb4 f3 Ne5 Nb3 b5 Kb1",
        {
          alts: [
            [
              "4...a6: la Kan",
              "e4 c5 Nf3 e6 d4 cxd4 Nxd4 a6 Bd3 Nf6 O-O Qc7 Qe2 d6 c4",
              "Sin caballo en c6, Bd3 es lo más cómodo: sostiene e4 y deja c4 para frenar ...b5 y ...d5.",
            ],
            [
              "4...Nf6 y 5...d6: el ataque Keres",
              "e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nf6 Nc3 d6 g4 h6 h4 Nc6 Rg1",
              "6.g4 es la respuesta más directa a la Scheveningen: amenaza g5 y gana espacio en el ala de rey.",
            ],
          ],
          plans: [
            "g4 y g5 contra el caballo de f6, Kb1 y Nd4 o Na5 según la presión.",
            "...b5-b4, ...Nc4 y ...d5 en cuanto se pueda.",
          ],
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, RECHECKED],
            [
              "database",
              "Lichess: nombres de aperturas",
              "https://github.com/lichess-org/chess-openings", RECHECKED,
            ],
          ],
          conf: "B",
        },
      ],
      [
        "Contra 4...g6: la atadura Maróczy",
        "El Dragón Acelerado busca jugar ...d5 de un golpe. 5.c4 lo impide: los peones de c4 y e4 controlan esa casilla y el negro queda con menos espacio. No es una posición ganada; el blanco debe evitar cambios que alivien al negro.",
        "e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6 c4 Bg7 Be3 Nf6 Nc3 O-O Be2 d6 O-O Bd7 Qd2 Nxd4 Bxd4 Bc6 f3",
        {
          alts: [
            [
              "7...Ng4 8.Qxg4",
              "e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6 c4 Bg7 Be3 Nf6 Nc3 Ng4 Qxg4 Nxd4 Qd1 Ne6 Rc1",
              "El negro cambia piezas con un golpe táctico. Tras 9.Qd1 el caballo vuelve a e6 y el blanco conserva la atadura.",
            ],
            [
              "5...Nf6 y 7...Nxd4",
              "e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6 c4 Nf6 Nc3 d6 Be2 Nxd4 Qxd4 Bg7 Be3 O-O Qd2",
              "Otra forma de cambiar un par de caballos. La dama se retira a d2 y el esquema es el mismo.",
            ],
          ],
          plans: [
            "Rac1, Rfd1, b4 y Nd5; mantener las piezas y limitar ...b5 y ...d5.",
            "...a5-a4 y ...Nd7-c5, o preparar ...b5; cambiar los alfiles de casillas negras si es posible.",
          ],
          games: [
            [
              "Rudolf Swiderski–Géza Maróczy, Montecarlo 1904: la primera partida conocida con esta estructura",
              "Wikipedia: Maróczy Bind",
            ],
          ],
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, RECHECKED],
            [
              "database",
              "Lichess: nombres de aperturas",
              "https://github.com/lichess-org/chess-openings", RECHECKED,
            ],
            ["book", "Wikipedia: Maróczy Bind", "https://en.wikipedia.org/wiki/Mar%C3%B3czy_Bind", RECHECKED],
          ],
          conf: "B",
        },
      ],
    ],
  }),
];
