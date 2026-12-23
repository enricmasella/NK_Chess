import { course, EXPANDED, RECHECKED } from "./course";

export const BLACK_COURSES = [
  course({
    id: "dutch-ilyin-zhenevsky",
    name: "Holandesa clásica",
    category: "black",
    side: "black",
    levels: ["beginner", "intermediate"],
    elo: "600–1900",
    tags: ["1...f5", "Dutch", "Ilyin–Zhenevsky", "sistema"],
    summary:
      "La Holandesa clásica: ...e6, ...Be7, ...d6 y ...Qe8 para preparar ...e5. Un esquema fácil de recordar en el que el blanco tiene más espacio y el negro busca el ataque al rey.",
    chapters: [
      [
        "El esquema ...e6, ...d6 y ...Qe8",
        "Es la variante Ilyin–Zhenevsky: con ...Be7, ...d6 y ...Qe8 el negro prepara ...e5 y el traslado de la dama a h5. El blanco gana espacio con b4 y e4; el negro compensa con ataque al rey y el control de e4.",
        "d4 f5 g3 Nf6 Bg2 e6 Nf3 Be7 O-O O-O c4 d6 Nc3 Qe8",
        {
          alts: [
            [
              "6...d5 y ...c6: el Muro de piedra",
              "d4 f5 g3 Nf6 Bg2 e6 Nf3 Be7 O-O O-O c4 d5 Nc3 c6",
              "Con el peón en d5 en vez de d6, la estructura es el Muro de piedra: el negro bloquea e4 a cambio de debilitar e5.",
            ],
            [
              "7...Nc6 en lugar de 7...Qe8",
              "d4 f5 g3 Nf6 Bg2 e6 Nf3 Be7 O-O O-O c4 d6 Nc3 Nc6",
              "Desarrolla rápido, pero permite d5 con tiempo sobre el caballo. ...Qe8 es más flexible.",
            ],
          ],
          keys: [13, 15],
          plans: [
            "Re1 y e4, o b4 y Bb2 con espacio en el ala de dama.",
            "...Qh5, ...Ng4 y ...Bd8 con ...e5: ataque contra h2 con el centro sostenido.",
          ],
          trans: [
            "...d5 y ...c6 llevan al Muro de piedra (curso Holandesa Stonewall: el muro)",
            "...g6 y ...Bg7 llevan a la Leningrado (curso Holandesa Leningrado)",
          ],
          traps: [
            [
              "d4 f5 g3 Nf6 Bg2 e6 Nf3 Be7 O-O O-O c4 d6 Nc3 e5 dxe5 dxe5 Nxe5",
              "El error clásico del esquema: ...e5 sin suficiente apoyo pierde un peón tras dxe5 dxe5 Nxe5. Primero hay que preparar el avance.",
            ],
          ],
          games: [
            [
              "Glücksberg–Najdorf, Varsovia, la «Inmortal Polaca»: Najdorf sacrifica sus cuatro piezas menores y da mate. Las fuentes no coinciden en el año, entre 1928 y 1935",
              "Wikipedia: Polish Immortal",
            ],
          ],
          sources: [
            ["engine", "Stockfish 19, profundidad 18"],
            ["database", "Chess Cloud Database (chessdb.cn)", "https://www.chessdb.cn/"],
            [
              "book",
              "Wikipedia: Dutch Defence, variante Ilyin–Zhenevsky",
              "https://en.wikipedia.org/wiki/Dutch_Defence",
            ],
            ["book", "Wikipedia: Polish Immortal", "https://en.wikipedia.org/wiki/Polish_Immortal", RECHECKED],
          ],
          conf: "B",
        },
      ],
      [
        "Contra 6.g4: aceptar con ...fxg4",
        "El empuje g4 debilita al propio rey blanco. El negro toma en g4 y desarrolla con ...Nc6: queda con un peón de más y mejor posición. Sin tomar, el blanco conserva la iniciativa.",
        "d4 f5 g3 Nf6 Bg2 e6 Nf3 Be7 O-O O-O g4 fxg4 Ne1 Nc6",
        {
          alts: [
            [
              "6...d5 sin capturar",
              "d4 f5 g3 Nf6 Bg2 e6 Nf3 Be7 O-O O-O g4 d5",
              "Jugable, pero menos fuerte que ...fxg4: el blanco mantiene la tensión y puede cambiar en f5.",
            ],
          ],
          keys: [12],
          plans: [
            "Recuperar g4 con Bxc6 y Qd3 o e4 rápido; hay que moverse deprisa.",
            "...d5 y ...e5 con la columna f abierta, conservando el peón de más.",
          ],
          sources: [
            ["engine", "Stockfish 19, profundidad 18"],
            ["database", "Chess Cloud Database (chessdb.cn)", "https://www.chessdb.cn/"],
            [
              "book",
              "Wikipedia: Dutch Defence, los empujes g4",
              "https://en.wikipedia.org/wiki/Dutch_Defence",
            ],
          ],
          conf: "B",
        },
      ],
      [
        "El gambito Krejcik: 2.g4",
        "Si el blanco empuja g4 en la segunda jugada, el negro no debe asustarse: ...d5 ocupa el centro y ...fxg4 toma el peón cuando está preparado. El blanco obtiene desarrollo y algo de juego; posición igualada.",
        "d4 f5 g4 d5 Bg2 fxg4 Nc3 Nf6",
        {
          keys: [3],
          plans: [
            "h3 para abrir líneas, Bf4 y Qd2 con enroque largo.",
            "...c6, ...Bf5 y ...e6: sostener el centro y desarrollar antes de defender el peón.",
          ],
          sources: [
            ["engine", "Stockfish 19, profundidad 18"],
            ["database", "Chess Cloud Database (chessdb.cn)", "https://www.chessdb.cn/"],
            [
              "book",
              "Wikipedia: Dutch Defence, 2.g4 (Krejcik Gambit)",
              "https://en.wikipedia.org/wiki/Dutch_Defence",
            ],
          ],
          conf: "C",
        },
      ],
      [
        "7...Ne4: cambiar un caballo",
        "Es la alternativa a ...Qe8. El caballo salta a e4 y ofrece un cambio que alivia la posición, porque el negro tiene menos espacio. Si el blanco toma, el peón queda en e4 y ...d5 lo sostiene.",
        "d4 f5 g3 Nf6 Bg2 e6 Nf3 Be7 O-O O-O c4 d6 Nc3 Ne4 Nxe4 fxe4 Nd2 d5 f3 exf3 Nxf3 dxc4",
        {
          alts: [
            [
              "8.Qc2: no cambiar en e4",
              "d4 f5 g3 Nf6 Bg2 e6 Nf3 Be7 O-O O-O c4 d6 Nc3 Ne4 Qc2 Nxc3 Qxc3 a5 b3 Bf6",
              "El negro toma en c3 y fija el ala de dama con ...a5. ...Bf6 pone el alfil en la gran diagonal y prepara ...e5.",
            ],
          ],
          plans: [
            "Ocupar e5 y presionar por la columna f abierta.",
            "...dxc4, ...Nc6 y ...Bf6 contra d4.",
          ],
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, EXPANDED],
            [
              "database",
              "Lichess: nombres de aperturas",
              "https://github.com/lichess-org/chess-openings",
              EXPANDED,
            ],
            ["book", "Wikipedia: Dutch Defence", "https://en.wikipedia.org/wiki/Dutch_Defence"],
          ],
          conf: "B",
        },
      ],
      [
        "Contra 2.c4 y e3 sin fianchetto",
        "Si el blanco no juega g3, el alfil de d3 mira a f5. El plan no cambia: enroque, ...d6, ...Nc6 y ...e5. En cuanto llega esa ruptura, el alfil de c8 cobra vida.",
        "d4 f5 c4 Nf6 Nc3 e6 Nf3 Be7 e3 O-O Bd3 d6 O-O Nc6 a3 e5",
        {
          alts: [
            [
              "5.Bg5: la clavada",
              "d4 f5 c4 Nf6 Nc3 e6 Nf3 Be7 Bg5 O-O e3 d6 Be2 Ne4 Bxe7 Qxe7",
              "Enroca y salta a e4. El cambio de alfiles en e7 te quita la pieza más pasiva.",
            ],
            [
              "4.e3 Bb4",
              "d4 f5 c4 Nf6 Nc3 e6 e3 Bb4 Bd2 O-O Bd3 b6",
              "Con el caballo en c3 puedes clavar y pasar a un esquema de Nimzoindia con ...f5 ya jugado.",
            ],
          ],
          plans: [
            "b4 y c5 en el ala de dama, o d5 para cerrar.",
            "...e5-e4, ...Qe8-h5 y ataque en el ala de rey.",
          ],
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, EXPANDED],
            [
              "database",
              "Lichess: nombres de aperturas",
              "https://github.com/lichess-org/chess-openings",
              EXPANDED,
            ],
            ["book", "Wikipedia: Dutch Defence", "https://en.wikipedia.org/wiki/Dutch_Defence"],
          ],
          conf: "B",
        },
      ],
    ],
  }),
  course({
    id: "kid",
    name: "India de Rey: ataque con ...f5",
    category: "black",
    side: "black",
    levels: ["intermediate", "advanced"],
    elo: "1000–2200",
    tags: ["1...Nf6", "fianchetto", "sistema"],
    summary:
      "La India de Rey: el negro cede el centro, fianchetta y lo ataca con ...e5 o ...c5. El mismo esquema sirve contra 1.d4, 1.c4 y 1.Nf3.",
    chapters: [
      [
        "La Clásica: ...e5 y ...Ne7",
        "Las negras ceden espacio en el centro. Cuando el blanco cierra con d5, el caballo va a e7 y el plan es ...Nd7, ...f5 y el ataque en el flanco de rey, mientras el blanco avanza c5 en el otro lado.",
        "d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 O-O Nc6 d5 Ne7",
        {
          plans: [
            "c5 y presión en la columna c: llegar al flanco de dama antes que el negro al rey.",
            "...Nd7, ...f5-f4 y ...g5: avalancha de peones contra el rey blanco.",
          ],
        },
      ],
      [
        "Contra la Sämisch: el gambito ...c5",
        "Con f3 y Be3 las blancas sostienen e4 y preparan Qd2 y enroque largo. El negro responde ...c5: ofrece un peón a cambio de abrir la diagonal del alfil de g7. Si el blanco no lo acepta, el negro presiona d4.",
        "d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f3 O-O Be3 c5 Nge2 Nc6",
        {
          plans: [
            "Qd2 y d5 con espacio, o aceptar en c5 y devolver el peón a tiempo.",
            "...Nc6, ...a6 y ...b5, y presión en la gran diagonal.",
          ],
        },
      ],
      [
        "El ataque típico con ...f5",
        "Con el centro cerrado, el negro avanza ...f5, ...f4 y ...g5 y lleva las piezas al flanco de rey. El blanco usa Ne1 para reforzar c4-c5 y el control de g4. Es una carrera: cada tiempo cuenta.",
        "d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 O-O Nc6 d5 Ne7 Ne1 Nd7 Be3 f5",
        {
          plans: [
            "f3, c5 y Nd3, con entrada por la columna c.",
            "...f4, ...g5, ...Ng6 y ...h5-g4: abrir líneas contra el rey blanco.",
          ],
        },
      ],
      [
        "Contra el fianchetto: g3 y Bg2",
        "El alfil de g2 defiende muy bien el enroque blanco, así que el ataque con ...f5 pierde fuerza. El plan es otro: ...e5, ...c6 y cambiar en d4 para que el caballo salte a c5 y la torre presione e4.",
        "d4 Nf6 c4 g6 Nf3 Bg7 g3 O-O Bg2 d6 O-O Nbd7 Nc3 e5 e4 c6 h3 Re8 Re1 exd4 Nxd4 Nc5",
        {
          alts: [
            [
              "6...Nc6 7.Nc3 a6: la Panno",
              "d4 Nf6 c4 g6 Nf3 Bg7 g3 O-O Bg2 d6 O-O Nc6 Nc3 a6 d5 Na5 Nd2 c5",
              "El caballo provoca d5 y va a a5, donde ataca c4. Con ...c5 y ...b5 juegas en el ala de dama.",
            ],
          ],
          plans: ["Bf4, Qc2 y presión sobre d6.", "...a5-a4, ...Qa5 o ...Qb6 y presión sobre e4 y c4."],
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
              "Wikipedia: King's Indian Defence",
              "https://en.wikipedia.org/wiki/King%27s_Indian_Defence",
              EXPANDED,
            ],
          ],
          conf: "B",
        },
      ],
      [
        "El ataque de los Cuatro Peones",
        "El blanco pone peones en c4, d4, e4 y f4. No los dejes avanzar juntos: ...c5 y ...e6 abren la columna e, y la torre de e8 frena e5. Cuanto más se abra el centro, más se notan sus casillas débiles.",
        "d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f4 O-O Nf3 c5 d5 e6 Be2 exd5 cxd5 Re8 Nd2 a6 a4 Nbd7",
        {
          alts: [
            [
              "10.e5: la ruptura directa",
              "d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f4 O-O Nf3 c5 d5 e6 Be2 exd5 cxd5 Re8 e5 dxe5 fxe5 Ng4 Bg5 Qb6",
              "El blanco abre todo. Cambia y salta a g4: ...Qb6 ataca b2 y amenaza jaque en la diagonal g1-a7.",
            ],
            [
              "7.dxc5 Qa5",
              "d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f4 O-O Nf3 c5 dxc5 Qa5 Bd3 Qxc5 Qe2 Nc6",
              "No hace falta recuperar enseguida: la dama vuelve a c5 y le impide al blanco enrocar corto con comodidad.",
            ],
          ],
          plans: ["Nc4, Bf3 y el avance e5.", "...c4, ...Nc5 y presión sobre e4."],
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
              "Wikipedia: King's Indian Defence",
              "https://en.wikipedia.org/wiki/King%27s_Indian_Defence",
              EXPANDED,
            ],
          ],
          conf: "B",
        },
      ],
      [
        "Contra el Averbakh y contra h3",
        "Con Be2 y Bg5 el blanco impide ...e5, que perdería material. Cambia de plan: ...c5 y ...e6 atacan el centro por el otro lado, y ...Bg4 entrega el alfil que tiene menos futuro.",
        "d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Be2 O-O Bg5 c5 d5 e6 Qd2 exd5 exd5 Re8 Nf3 Bg4 O-O Nbd7",
        {
          alts: [
            [
              "5.h3: la Makogonov",
              "d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 h3 O-O Nf3 e5 d5 a5 Bg5 Na6 Nd2 Qe8",
              "Aquí ...e5 sí funciona. Tras d5, ...a5 asegura c5 para el caballo y ...Qe8 deshace la clavada.",
            ],
            [
              "7.dxc5 Qa5",
              "d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Be2 O-O Bg5 c5 dxc5 Qa5 Bd2 Qxc5 Nf3 Nc6",
              "Si el blanco cambia en c5, la dama recupera el peón y ...Nc6 completa el desarrollo.",
            ],
          ],
          plans: ["Qd2, Bh6 y juego en la columna e.", "...Qb6, ...a6 y ...b5."],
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
              "Wikipedia: King's Indian Defence",
              "https://en.wikipedia.org/wiki/King%27s_Indian_Defence",
              EXPANDED,
            ],
          ],
          conf: "B",
        },
      ],
    ],
  }),
  course({
    id: "owen",
    name: "Defensa Owen: ...b6 contra todo",
    category: "black",
    side: "black",
    levels: ["intermediate"],
    elo: "800–1900",
    tags: ["1...b6", "offbeat", "fianchetto"],
    summary:
      "Un esquema contra casi cualquier primera jugada: ...b6 y ...Bb7 con ...e6 y ...c5. El blanco obtiene más espacio y algo de ventaja; a cambio, la teoría es poca.",
    chapters: [
      [
        "El fianchetto contra 1.e4",
        "La idea es presionar e4 desde b7. Con ...e6 y ...c5 el negro mina el centro sin ocuparlo. El blanco sostiene con Bd3 y c3 y queda mejor si no se precipita.",
        "e4 b6 d4 Bb7 Bd3 e6 Nf3 c5 c3 Nf6",
        {
          plans: [
            "Qe2 y enroque, e5 en el momento justo contra el caballo de f6.",
            "...cxd4, ...Nc6 y ...Nb4 para cambiar el alfil de d3; ...Be7 y enroque.",
          ],
        },
      ],
      [
        "Contra 1.d4: la Defensa Inglesa",
        "Contra 1.d4 y c4 el esquema se llama Defensa Inglesa. ...Bb4 clava el caballo que controla e4, y ...f5 y ...Nf6 aseguran esa casilla, como en una mezcla de Nimzoindia y Holandesa.",
        "d4 b6 Nf3 Bb7 c4 e6 Nc3 Bb4 e3 f5",
        {
          plans: [
            "Bd3, enroque y Qc2 para preparar e4; d5 cierra la diagonal de b7.",
            "...Nf6, ...O-O y ...Bxc3 seguido de ...Ne4 y presión en la gran diagonal.",
          ],
        },
      ],
      [
        "Contra 3.Nc3: ...e6 y ...Bb4",
        "El caballo en c3 permite clavarlo. ...Bb4, ...Bb7 y ...Nf6 presionan e4 y el blanco suele defenderlo con la dama. Entonces ...d5 abre el centro y los cambios alivian tu falta de espacio.",
        "e4 b6 d4 Bb7 Nc3 e6 Nf3 Bb4 Bd3 Nf6 Qe2 d5 exd5 Nxd5 Bd2 Nxc3 bxc3 Be7",
        {
          alts: [
            [
              "4.a3: impedir la clavada",
              "e4 b6 d4 Bb7 Nc3 e6 a3 Nf6 Bd3 c5 Nf3 cxd4 Nxd4 Nc6",
              "El blanco pierde un tiempo. Juega ...c5 y cambia en d4: es una Siciliana con el alfil ya en b7.",
            ],
          ],
          plans: [
            "Enroque, Ne5 y ataque con los dos alfiles.",
            "...c5, ...Nd7 y ...O-O; presión sobre la gran diagonal.",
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
        "Contra Bd3, f3 y d5",
        "El desarrollo con Bd3 y Qe2 es el más cómodo para el blanco. No tengas prisa: ...Be7, enroque y ...c5. Cuando estés listo, ...d5 obliga a definir el centro y con e5 la posición pasa a ser una Francesa.",
        "e4 b6 d4 Bb7 Bd3 e6 Nf3 c5 c3 Nf6 Qe2 Be7 O-O Nc6 a3 d5 e5 Nd7",
        {
          alts: [
            [
              "3.f3: un muro lento",
              "e4 b6 d4 Bb7 f3 e6 Be3 d5 e5 c5 c3 Ne7",
              "El blanco protege e4 y debilita su rey. ...d5 y ...c5 atacan la cadena por la base, y ...Ne7 va a f5.",
            ],
            [
              "3.d5: cerrar la diagonal",
              "e4 b6 d4 Bb7 d5 e6 c4 Bb4+ Bd2 Qe7",
              "El blanco tapa tu alfil. ...e6 lo discute y ...Bb4+ desarrolla con jaque.",
            ],
          ],
          plans: [
            "Espacio en el centro y ataque en el ala de rey.",
            "...Ba6 para cambiar el alfil malo, ...cxd4 y columna c.",
          ],
          trans: ["Tras ...d5 y e5 la estructura es la de la Defensa Francesa"],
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
    id: "stonewall",
    name: "Holandesa Stonewall: el muro",
    category: "black",
    side: "black",
    levels: ["intermediate"],
    elo: "900–2000",
    tags: ["Stonewall", "1...f5", "estructura"],
    summary:
      "Un muro de peones en casillas claras (c6, d5, e6 y f5) que controla e4 y deja al negro un plan claro: atacar al rey blanco.",
    chapters: [
      [
        "La estructura del muro",
        "Los peones de d5 y f5 controlan e4; el precio es la casilla débil de e5 y el alfil de c8 encerrado. El alfil de d6 apunta a h2 y disputa e5. Aquí se llega desde el Gambito de Dama, lo que evita algunas líneas contra 1...f5.",
        "d4 d5 c4 e6 Nc3 c6 e3 f5 Bd3 Nf6 Nf3 Bd6",
        {
          plans: [
            "Ne5, f4 o b3 y Ba3 para cambiar el alfil de d6 y dominar las casillas negras.",
            "...O-O, ...Ne4 y ...Nd7; el alfil malo sale por d7-e8-h5 o por b7.",
          ],
        },
      ],
      [
        "El ataque con ...Qe8 y ...Rf6",
        "La dama va a h5 por e8 y la torre a h6 por f6. Es el plan más directo del Muro de piedra. Funciona si el blanco no controla e5 y no cambia el alfil de d6.",
        "d4 d5 c4 e6 Nc3 c6 e3 f5 Bd3 Nf6 Nf3 Bd6 O-O O-O b3 Qe8",
        {
          plans: [
            "Ba3 para cambiar el alfil bueno del negro, Ne5 y f3 para expulsar el caballo de e4.",
            "...Qh5, ...Ne4 y ...Rf6-h6 contra h2; ...Nd7 para vigilar e5.",
          ],
        },
      ],
      [
        "Contra el fianchetto: g3 y Bg2",
        "Es la respuesta más seria del blanco: su alfil presiona d5 y el caballo va a e5. El plan de negras empieza por el alfil malo: ...Bd7 y ...Be8 lo llevan a h5 o g6, fuera de la cadena de peones.",
        "d4 f5 g3 Nf6 Bg2 e6 Nf3 d5 O-O Bd6 c4 c6 b3 Qe7 Ne5 O-O Bb2 Bd7 Nd2 Be8",
        {
          alts: [
            [
              "4.Nh3: caballo hacia f4",
              "d4 f5 g3 Nf6 Bg2 e6 Nh3 d5 O-O Bd6 c4 c6 Bf4 Be7 Nd2 O-O",
              "El caballo no va a f3 para controlar f4 y d3. Evita el cambio de alfiles con ...Be7 y sigue con tu desarrollo.",
            ],
          ],
          plans: ["Nd3-f3 y cambio de alfiles con Ba3.", "...Bh5, ...Nbd7 y ...g5 en el ala de rey."],
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, EXPANDED],
            [
              "database",
              "Lichess: nombres de aperturas",
              "https://github.com/lichess-org/chess-openings",
              EXPANDED,
            ],
            ["book", "Wikipedia: Dutch Defence", "https://en.wikipedia.org/wiki/Dutch_Defence"],
          ],
          conf: "B",
        },
      ],
      [
        "Contra 7.Bf4: cambiar en f4",
        "El blanco quiere cambiar tu alfil bueno. Acéptalo tú primero: gxf4 le dobla los peones y abre la columna g, y a cambio controla e5. Coloca el caballo en e4, que nadie puede echar sin f3.",
        "d4 f5 g3 Nf6 Bg2 e6 Nf3 d5 O-O Bd6 c4 c6 Bf4 Bxf4 gxf4 O-O e3 Nbd7 Nbd2 Ne4",
        {
          alts: [
            [
              "3.Nc3 con e3 y Bd3",
              "d4 f5 c4 Nf6 Nc3 e6 e3 d5 Bd3 c6 f4 Be7 Nf3 O-O",
              "El blanco copia tu muro con f4. El juego se bloquea: enroca y prepara ...Ne4.",
            ],
          ],
          plans: ["Rfc1, Ne5 y b4-b5 en el ala de dama.", "...Ndf6, ...Bd7-e8-h5 y presión sobre f4."],
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, EXPANDED],
            [
              "database",
              "Lichess: nombres de aperturas",
              "https://github.com/lichess-org/chess-openings",
              EXPANDED,
            ],
            ["book", "Wikipedia: Dutch Defence", "https://en.wikipedia.org/wiki/Dutch_Defence"],
          ],
          conf: "B",
        },
      ],
      [
        "Contra cxd5 y contra g4",
        "Si el blanco cambia en d5, retomas con el peón de e y el alfil de c8 queda libre. Como el peón de f5 está atacado, el caballo sale por h6: lo defiende y no estorba a la dama.",
        "d4 d5 c4 e6 Nc3 c6 e3 f5 cxd5 exd5 Bd3 Bd6 Qc2 Nh6 Nge2 O-O a3 Nd7",
        {
          alts: [
            [
              "5.g4: el gambito de Portisch",
              "d4 d5 c4 e6 Nc3 c6 e3 f5 g4 Nf6 gxf5 exf5 Qf3 Be6",
              "El blanco ataca f5. No tomes en g4: deja que cambie y recupera con el peón, porque ...Be6 completa una posición sólida.",
            ],
          ],
          plans: ["b4-b5: el ataque de minorías.", "...Nf6-e4, ...Qf6 y ...g5."],
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, EXPANDED],
            [
              "database",
              "Lichess: nombres de aperturas",
              "https://github.com/lichess-org/chess-openings",
              EXPANDED,
            ],
            ["book", "Wikipedia: Dutch Defence", "https://en.wikipedia.org/wiki/Dutch_Defence"],
          ],
          conf: "B",
        },
      ],
    ],
  }),
  course({
    id: "leningrad",
    name: "Holandesa Leningrado",
    category: "black",
    side: "black",
    levels: ["advanced"],
    elo: "1200–2200",
    tags: ["Leningrad", "1...f5", "fianchetto"],
    summary:
      "Holandesa dinámica con ...g6 y ...Bg7: el negro prepara ...e5 y juega contra el rey y el centro. Exige más precisión que el Muro de piedra.",
    chapters: [
      [
        "El esquema Leningrado",
        "Con ...g6 y ...Bg7 el negro une la Holandesa con la India de Rey. ...d6 y ...Qe8 preparan ...e5, la ruptura que libera la posición. El blanco suele responder d5 o b3 y Re1 con e4.",
        "d4 f5 g3 Nf6 Bg2 g6 Nf3 Bg7 O-O O-O c4 d6 Nc3 Qe8",
        {
          plans: [
            "d5 para fijar e6 como debilidad, Re1 y e4.",
            "...e5 o, contra d5, ...a5 y ...Na6-c5; ...h6 y ...g5 si el centro se cierra.",
          ],
        },
      ],
      [
        "Contra 2.e4: el gambito Staunton",
        "Con 2.e4 el blanco ofrece un peón para abrir líneas antes de que el negro enroque. ...g6 y ...Bg7 desarrollan rápido; tras f3 y Nxf3 el blanco tiene compensación por el peón y el negro debe enrocar y jugar ...d5 o ...d6 con cuidado.",
        "d4 f5 e4 fxe4 Nc3 Nf6 Bg5 g6 f3 exf3 Nxf3 Bg7",
        {
          plans: [
            "Qd2, O-O-O y Bh6 con ataque directo.",
            "...O-O, ...d5 y ...Bg4; conservar el peón solo si el rey está seguro.",
          ],
        },
      ],
      [
        "7...Nc6: atraer el peón a d5",
        "El caballo provoca d5 y salta a e5. Tras el cambio, tus peones doblados controlan d4 y f4. Cuando el blanco rompe con e4, ...e6 y ...c6 abren el centro para la torre y el alfil de c8.",
        "d4 f5 g3 Nf6 Bg2 g6 Nf3 Bg7 O-O O-O c4 d6 Nc3 Nc6 d5 Ne5 Nxe5 dxe5 e4 e6 dxe6 c6",
        {
          alts: [
            [
              "8...Na5: ir a por c4",
              "d4 f5 g3 Nf6 Bg2 g6 Nf3 Bg7 O-O O-O c4 d6 Nc3 Nc6 d5 Na5 b3 c5",
              "El caballo ataca c4. b3 lo defiende y ...c5 fija el centro; después preparas ...a6 y ...b5.",
            ],
          ],
          plans: ["exf5 y presión en las columnas d y e.", "...Be6, ...Qe7 y peones centrales móviles."],
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, EXPANDED],
            [
              "database",
              "Lichess: nombres de aperturas",
              "https://github.com/lichess-org/chess-openings",
              EXPANDED,
            ],
            ["book", "Wikipedia: Dutch Defence", "https://en.wikipedia.org/wiki/Dutch_Defence"],
          ],
          conf: "B",
        },
      ],
      [
        "Contra e3, contra h4 y contra b4",
        "No todos juegan g3. Contra e3 y Be2, enroca y prepara ...e5 con ...Nbd7. El blanco gana espacio con b4 y su dama en b3 mira a tu rey: ...Kh8 sale de la diagonal sin prisa.",
        "d4 f5 c4 Nf6 Nc3 g6 Nf3 Bg7 e3 O-O Be2 d6 O-O c6 b4 Nbd7 Qb3 Kh8",
        {
          alts: [
            [
              "4.h4: el asalto",
              "d4 f5 c4 Nf6 Nc3 g6 h4 d6 h5 Nxh5 Rxh5 gxh5 e4 Bg7",
              "El blanco sacrifica la torre por el caballo en h5. Toma y juega ...Bg7: hay que defenderse con cuidado, pero tienes calidad de más.",
            ],
            [
              "4.b4: fianchetto doble",
              "d4 f5 Nf3 Nf6 g3 g6 b4 Bg7 Bb2 O-O Bg2 d6 O-O Ne4",
              "Sigue desarrollando. ...Ne4 aprovecha que nadie controla e4.",
            ],
          ],
          plans: ["c5 y juego en el ala de dama.", "...e5, ...Qe7 y ...f4."],
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, EXPANDED],
            [
              "database",
              "Lichess: nombres de aperturas",
              "https://github.com/lichess-org/chess-openings",
              EXPANDED,
            ],
            ["book", "Wikipedia: Dutch Defence", "https://en.wikipedia.org/wiki/Dutch_Defence"],
          ],
          conf: "B",
        },
      ],
      [
        "7...c6: la variante Warsaw",
        "Una jugada flexible: controla d5 y deja c7 para la dama. Si el blanco avanza d5, ...e5 lo obliga a decidir. Tras la toma al paso retomas con el alfil, atacas c4 y el caballo sale por a6.",
        "d4 f5 g3 Nf6 Bg2 g6 Nf3 Bg7 O-O O-O c4 d6 Nc3 c6 d5 e5 dxe6 Bxe6 Qd3 Na6",
        {
          alts: [
            [
              "8.b3 Qc7",
              "d4 f5 g3 Nf6 Bg2 g6 Nf3 Bg7 O-O O-O c4 d6 Nc3 c6 b3 Qc7 Bb2 e5",
              "El blanco no fuerza nada. La dama prepara ...e5, que llega en la jugada siguiente.",
            ],
          ],
          plans: ["Bf4, Rad1 y presión sobre d6.", "...Nc5, ...Qe7 y ...Rad8."],
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, EXPANDED],
            [
              "database",
              "Lichess: nombres de aperturas",
              "https://github.com/lichess-org/chess-openings",
              EXPANDED,
            ],
            ["book", "Wikipedia: Dutch Defence", "https://en.wikipedia.org/wiki/Dutch_Defence"],
          ],
          conf: "B",
        },
      ],
    ],
  }),
  course({
    id: "dutch-sidelines",
    name: "Holandesa: gambito Staunton y ...Be7",
    category: "black",
    side: "black",
    levels: ["intermediate"],
    elo: "1000–2000",
    tags: ["Dutch", "Staunton", "gambito"],
    summary:
      "Lo que falta para completar la Holandesa: el gambito Staunton, el Muro de piedra con ...Be7 y las jugadas raras de la segunda: 2.Bg5, 2.Nc3, 2.Bf4, 2.Qd3 y 2.h3.",
    chapters: [
      [
        "El gambito Staunton: 2.e4 y ...g6",
        "Las blancas entregan un peón por desarrollo y ataque. Una defensa muy sólida es 4...g6: prepara ...Bg7 y no teme Bxf6, que deja al negro con la pareja de alfiles. El gambito queda neutralizado.",
        "d4 f5 e4 fxe4 Nc3 Nf6 Bg5 g6",
        {
          alts: [
            [
              "4...e6 5.f3, la línea que da juego al blanco",
              "d4 f5 e4 fxe4 Nc3 Nf6 Bg5 e6 f3 exf3 Nxf3 Be7",
              "Con ...e6 el negro encierra su alfil y el blanco recibe líneas abiertas tras Nxf3: compensación de sobra por el peón.",
            ],
            [
              "5.Bxf6 exf6, el cambio que alivia al negro",
              "d4 f5 e4 fxe4 Nc3 Nf6 Bg5 g6 Bxf6 exf6",
              "El negro queda con peones doblados, pero con los dos alfiles y buen desarrollo: ya está algo mejor.",
            ],
          ],
          keys: [8],
          plans: [
            "f3 y Qd2 con enroque largo, o h4-h5 contra el fianchetto.",
            "...Bg7, ...d5 o ...c5 y enroque; devolver el peón si libera el juego.",
          ],
          trans: ["Si el blanco no juega e4, la partida sigue los esquemas normales de la Holandesa"],
          sources: [
            ["engine", "Stockfish 19, profundidad 18"],
            ["database", "Chess Cloud Database (chessdb.cn)", "https://www.chessdb.cn/"],
            [
              "book",
              "Wikipedia: Dutch Defence, gambito Staunton",
              "https://en.wikipedia.org/wiki/Dutch_Defence",
            ],
          ],
          conf: "B",
        },
      ],
      [
        "El Muro de piedra con ...Be7",
        "Contra el fianchetto, ...d5 y ...c6 sujetan e4 y forman el Muro de piedra. El alfil en e7 es la forma tradicional; muchos prefieren hoy ...Bd6. El blanco busca cambiar los alfiles de casillas negras y ocupar e5.",
        "d4 f5 g3 Nf6 Nf3 e6 Bg2 d5 O-O Be7 c4 c6",
        {
          keys: [12],
          plans: [
            "b3 y Ba3 para cambiar alfiles, Ne5 y Nd2-f3 con dominio de e5.",
            "...Ne4, ...Nd7 y ...Qe8-h5; el alfil de c8 sale por b7 o por d7-e8-h5.",
          ],
          trans: [
            "Con ...d6 en lugar de ...d5 es la Holandesa clásica (curso Holandesa clásica)",
            "Con el alfil en d6 es la versión moderna del Muro de piedra",
          ],
          sources: [
            ["engine", "Stockfish 19, profundidad 18"],
            ["database", "Chess Cloud Database (chessdb.cn)", "https://www.chessdb.cn/"],
            [
              "book",
              "Wikipedia: Dutch Defence, Holandés clásico",
              "https://en.wikipedia.org/wiki/Dutch_Defence",
            ],
          ],
          conf: "B",
        },
      ],
      [
        "Contra 2.Bg5: ...g6 y ...h6",
        "El alfil impide ...Nf6 porque lo cambiaría, y ...e6 perdería la dama. ...g6 resuelve el problema. Tras e4 y los cambios, ...d5 gana tiempos y el caballo sale por h6 camino de f5.",
        "d4 f5 Bg5 g6 Nc3 Bg7 e4 fxe4 Nxe4 d5 Nc5 b6 Nb3 Nh6",
        {
          alts: [
            [
              "3.e3: desarrollo tranquilo",
              "d4 f5 Bg5 g6 e3 Bg7 Nf3 h6 Bf4 d6 h4 Nf6",
              "...h6 obliga a decidir al alfil y luego ...d6 con ...Nf6 dan un esquema Leningrado normal.",
            ],
            [
              "2...h6 3.Bh4 g5: perseguir el alfil",
              "d4 f5 Bg5 h6 Bh4 g5 e4 Bg7 Bg3 e6",
              "El blanco contesta e4. No cojas en h4: Qh5 sería mate. ...Bg7 desarrolla y deja f8 para el rey.",
            ],
          ],
          plans: ["h4-h5 y ataque contra g6.", "...Nf5, ...Qd6 y ...Nc6 contra d4."],
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, EXPANDED],
            [
              "database",
              "Lichess: nombres de aperturas",
              "https://github.com/lichess-org/chess-openings",
              EXPANDED,
            ],
            ["book", "Wikipedia: Dutch Defence", "https://en.wikipedia.org/wiki/Dutch_Defence"],
          ],
          conf: "B",
        },
      ],
      [
        "Contra 2.Nc3: impedir e4",
        "El blanco prepara e4 y ...d5 lo frena. Si cambia en f6, retoma con el peón de e: ...Be6 y ...c6 sostienen el centro, y tienes la pareja de alfiles.",
        "d4 f5 Nc3 Nf6 Bg5 d5 Bxf6 exf6 e3 Be6 Bd3 g6 Qf3 c6 Nge2 Nd7",
        {
          alts: [
            [
              "3.e4: gambito al estilo Blackmar",
              "d4 f5 Nc3 d5 e4 dxe4 Bf4 Nf6 f3 e6 fxe4 fxe4",
              "Toma en e4 y devuelve el peón con ...e6 si hace falta. El blanco tiene desarrollo, pero ninguna amenaza directa.",
            ],
            [
              "3.Bf4 a6",
              "d4 f5 Nc3 d5 Bf4 a6 e3 e6 Nf3 Nf6",
              "El blanco quería Nb5. ...a6 lo impide y luego ...e6 y ...Nf6 completan el muro.",
            ],
          ],
          plans: [
            "Enroque largo y ruptura con g4 o e4.",
            "...Nb6, ...Bd6 y enroque en el lado contrario al ataque.",
          ],
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, EXPANDED],
            [
              "database",
              "Lichess: nombres de aperturas",
              "https://github.com/lichess-org/chess-openings",
              EXPANDED,
            ],
            ["book", "Wikipedia: Dutch Defence", "https://en.wikipedia.org/wiki/Dutch_Defence"],
          ],
          conf: "B",
        },
      ],
      [
        "Contra 2.Bf4, 2.Qd3 y 2.h3",
        "Un Londres contra la Holandesa. ...b6 y ...Bb7 refuerzan e4, la casilla que ya controla f5. Cuando el blanco juega h3 y c4, el caballo salta a e4 y puedes preparar ...d6 o ...g5.",
        "d4 f5 Bf4 Nf6 e3 e6 Nf3 b6 Bd3 Bb7 O-O Be7 h3 O-O c4 Ne4",
        {
          alts: [
            [
              "2.Qd3 e6 3.g4",
              "d4 f5 Qd3 e6 g4 fxg4 h3 Nf6 hxg4 d5",
              "El blanco sacrifica un peón. Toma en g4 y desarrolla: ...Nf6 y ...d5 cierran la diagonal hacia h7.",
            ],
            [
              "2.h3 con g4",
              "d4 f5 h3 Nf6 g4 d5 g5 Ne4",
              "No abras la columna h: ...d5 ocupa el centro y el caballo encuentra una casilla ideal en e4.",
            ],
          ],
          plans: ["Nc3, Rc1 y c5.", "...Bf6, ...d6 y ...Nd7; ataque con ...g5."],
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, EXPANDED],
            [
              "database",
              "Lichess: nombres de aperturas",
              "https://github.com/lichess-org/chess-openings",
              EXPANDED,
            ],
            ["book", "Wikipedia: Dutch Defence", "https://en.wikipedia.org/wiki/Dutch_Defence"],
          ],
          conf: "B",
        },
      ],
    ],
  }),
  course({
    id: "caro-kann",
    name: "Caro-Kann: repertorio sólido",
    category: "black",
    side: "black",
    levels: ["beginner", "intermediate", "advanced"],
    elo: "500–2200",
    tags: ["1...c6", "sólida", "Caro-Kann"],
    summary:
      "Estructura sana, alfil activo fuera de la cadena y finales cómodos: una defensa sólida contra 1.e4 que sirve en todos los niveles. Cubre la Clásica, el Avance en sus versiones tranquila y agresiva, el Cambio, el Panov, los Dos Caballos y la Fantasía.",
    chapters: [
      [
        "La Clásica: 3.Nc3 dxe4 4.Nxe4 Bf5",
        "El alfil sale a f5 antes de ...e6: es la razón de ser de la Caro-Kann. Tras h4-h5 el alfil se cambia en d3 y el negro queda sólido, sin debilidades y con ...c5 como ruptura.",
        "e4 c6 d4 d5 Nc3 dxe4 Nxe4 Bf5 Ng3 Bg6 h4 h6 Nf3 Nd7 h5 Bh7 Bd3 Bxd3 Qxd3 e6",
        {
          plans: [
            "Bd2 o Bf4, enroque largo y Ne5 o Ne4 con más espacio.",
            "...Ngf6, ...Be7 y enroque corto o largo; ...c5 en el momento justo.",
          ],
        },
      ],
      [
        "El Avance: 3.e5",
        "Las blancas cierran el centro. El negro saca el alfil a f5 antes de ...e6 y ataca la cadena con ...c5. Contra Be3 y Nxd4, ...Ne7 protege el alfil y prepara ...Nbc6.",
        "e4 c6 d4 d5 e5 Bf5 Nf3 e6 Be2 c5 Be3 cxd4 Nxd4 Ne7",
        {
          plans: [
            "c4 o Bg5 para abrir la partida antes de que el negro termine el desarrollo.",
            "...Nbc6, ...Bg6 y presión sobre e5; enrocar cuanto antes.",
          ],
        },
      ],
      [
        "La variante del Cambio: 3.exd5",
        "Es la variante Rubinstein del Cambio: menos ambiciosa, pero sólida. El negro desarrolla con ...Nc6, ...Nf6 y ...Bg4 y prepara el ataque de minorías con ...b5-b4.",
        "e4 c6 d4 d5 exd5 cxd5 Bd3 Nc6 c3 Nf6 Bf4 Bg4 Qb3 Qd7",
        {
          plans: [
            "Nd2, Ngf3 y Ne5 con ataque en el flanco de rey.",
            "...e6, ...Bd6 y ...Rb8 con ...b5-b4; cambiar el alfil de f4.",
          ],
        },
      ],
      [
        "El ataque Panov: 4.c4",
        "Con c4 el blanco busca juego activo a cambio de un posible peón aislado en d4. El negro lo bloquea en d5 y cambia piezas para que se note en el final.",
        "e4 c6 d4 d5 exd5 cxd5 c4 Nf6 Nc3 e6 Nf3 Be7 Bf4",
        {
          plans: [
            "Bd3, enroque y Ne5: actividad de piezas antes del final.",
            "...dxc4 cuando el alfil ya haya movido, ...Nc6, ...b6 y bloqueo en d5.",
          ],
        },
      ],
      [
        "El Avance agresivo: 4.h4 y 4.Nc3 con g4",
        "Muchos blancos intentan cazar el alfil de f5. Contra 4.h4, la respuesta es 4...h5: frena g4 y asegura la casilla g6 para el alfil. Luego ...e6, ...Ne7 y ...Nd7 completan el desarrollo, y ...Qb6 presiona b2 y d4.",
        "e4 c6 d4 d5 e5 Bf5 h4 h5 c4 e6 Nc3 Ne7 Nge2 Nd7 Ng3 Bg6 Bg5 Qb6",
        {
          alts: [
            [
              "4.Nc3 e6 5.g4: el ataque Van der Wiel",
              "e4 c6 d4 d5 e5 Bf5 Nc3 e6 g4 Bg6 Nge2 c5 h4 h5 Nf4 Bh7",
              "El alfil se retira a g6 y el negro contesta al flanco con el centro: ...c5 y ...h5. La posición es aguda y está igualada.",
            ],
            [
              "4.Bd3: el cambio de alfiles",
              "e4 c6 d4 d5 e5 Bf5 Bd3 Bxd3 Qxd3 e6 Nf3 Qa5+ c3 Qa6",
              "Sin el alfil blanco de casillas claras, ...Qa5+ y ...Qa6 buscan cambiar también las damas. El negro no tiene problemas.",
            ],
          ],
          plans: [
            "Presión con Nf4 y ruptura cxd5 o c5; ataque sobre h5 y g6.",
            "...Qxb2 si se puede, ...dxc4 en el momento justo y ...c5 contra d4.",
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
              "Wikipedia: Caro–Kann Defence",
              "https://en.wikipedia.org/wiki/Caro%E2%80%93Kann_Defence", RECHECKED,
            ],
          ],
          conf: "B",
        },
      ],
      [
        "Los Dos Caballos: 2.Nc3 d5 3.Nf3 Bg4",
        "El blanco no ocupa d4 y busca juego rápido de piezas. 3...Bg4 es la respuesta lógica: el negro cambia el alfil por el caballo y levanta una pared con ...e6. Con ...Qb6 y ...d4 gana espacio y tiempos sobre las piezas blancas.",
        "e4 c6 Nc3 d5 Nf3 Bg4 h3 Bxf3 Qxf3 Nf6 d3 e6 Bd2 Qb6 O-O-O d4 Ne2 c5",
        {
          alts: [
            [
              "4.d4: ofrecer el peón de d4",
              "e4 c6 Nc3 d5 Nf3 Bg4 d4 e6 h3 Bxf3 Qxf3 dxe4 Nxe4 Qxd4",
              "El negro cambia en f3, toma en e4 y después en d4. El blanco tiene desarrollo a cambio del peón, pero nada más que igualdad.",
            ],
            [
              "2.d3: el ataque Indio de Rey",
              "e4 c6 d3 d5 Nd2 e5 Ngf3 Bd6 g3 Nf6 Bg2 O-O O-O Re8",
              "Sin d4 no hay nada que atacar, así que el negro ocupa el centro con ...e5 y desarrolla con ...Bd6 y ...O-O.",
            ],
          ],
          plans: [
            "g4, Bg2 y f4 para aprovechar la pareja de alfiles.",
            "...c5, ...Nc6 y ...Be7 con el centro cerrado; mantener la posición bloqueada.",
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
              "Wikipedia: Caro–Kann Defence",
              "https://en.wikipedia.org/wiki/Caro%E2%80%93Kann_Defence", RECHECKED,
            ],
          ],
          conf: "B",
        },
      ],
      [
        "La Fantasía: 3.f3",
        "3.f3 sostiene e4 y quiere un centro grande. 3...e6 es la respuesta más sólida: ...Bb4 clava el caballo y recuerda a la Francesa, con el peón de f3 estorbando al caballo blanco. ...b6 y ...Ba6 cambian el alfil malo.",
        "e4 c6 d4 d5 f3 e6 Nc3 Bb4 Bf4 Ne7 Qd3 b6 Nge2 Ba6 Qe3 O-O",
        {
          alts: [
            [
              "5.Bd2 y el jaque en h4",
              "e4 c6 d4 d5 f3 e6 Nc3 Bb4 Bd2 dxe4 fxe4 Bxc3 Bxc3 Qh4+ g3 Qxe4+ Qe2 Qxe2+ Bxe2 Nf6",
              "Si el blanco rompe la clavada con Bd2, el negro cambia en e4 y en c3 y gana el peón con ...Qh4+ y ...Qxe4+.",
            ],
            [
              "3...dxe4 4.fxe4 e5",
              "e4 c6 d4 d5 f3 dxe4 fxe4 e5 Nf3 Bg4 Bc4 Nd7 O-O Ngf6 c3 Bd6",
              "La opción más aguda: el negro golpea el centro antes de que el blanco enroque. También iguala.",
            ],
          ],
          plans: [
            "Nge2, enroque largo y g4; conservar el centro.",
            "...c5 contra d4, ...Ba6 y ...Nbc6 con presión sobre las casillas claras.",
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
              "Wikipedia: Caro–Kann Defence",
              "https://en.wikipedia.org/wiki/Caro%E2%80%93Kann_Defence", RECHECKED,
            ],
          ],
          conf: "B",
        },
      ],
      [
        "La opción 4...Nf6 5.Nxf6+ exf6",
        "Una alternativa a 4...Bf5 con menos teoría. El negro acepta peones doblados y a cambio enroca rápido y abre la columna e. El avance ...h5-h4 molesta al caballo blanco y gana espacio. En un final de peones, la mayoría blanca del ala de dama cuenta: no cambies todo.",
        "e4 c6 d4 d5 Nc3 dxe4 Nxe4 Nf6 Nxf6+ exf6 c3 Bd6 Bd3 O-O Qc2 Re8+ Ne2 h5 O-O h4 h3 Nd7",
        {
          alts: [
            [
              "5.Ng3 h5",
              "e4 c6 d4 d5 Nc3 dxe4 Nxe4 Nf6 Ng3 h5 Nf3 h4 Ne2 h3",
              "Si el blanco no cambia, el peón h persigue al caballo. El negro gana espacio sin riesgo.",
            ],
            [
              "6.Nf3 y 7.Be2",
              "e4 c6 d4 d5 Nc3 dxe4 Nxe4 Nf6 Nxf6+ exf6 Nf3 Bd6 Be2 O-O O-O Re8",
              "El desarrollo tranquilo. El negro juega ...Bd6, ...O-O y ...Re8 y está cerca de la igualdad.",
            ],
          ],
          plans: [
            "Mayoría de peones en el ala de dama con c4 y d5; cambiar piezas hacia el final.",
            "...Nf8, ...Be6 y presión en la columna e; ...h3 cuando debilite al rey.",
          ],
          games: [
            [
              "Víktor Korchnói la usó en su primer campeonato del mundo contra Anatoli Kárpov",
              "Wikipedia: Caro–Kann Defence",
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
              "Wikipedia: Caro–Kann Defence",
              "https://en.wikipedia.org/wiki/Caro%E2%80%93Kann_Defence", RECHECKED,
            ],
          ],
          conf: "B",
        },
      ],
    ],
  }),
  course({
    id: "caro-bonus",
    name: "Caro-Kann contra 2.Nf3 y 2.c4",
    category: "black",
    side: "black",
    levels: ["intermediate"],
    elo: "800–2000",
    tags: ["bonus", "Caro-Kann", "repertorio"],
    summary:
      "Variantes para completar el repertorio de la Caro-Kann: contra 2.Nf3, contra el Panov acelerado con 2.c4 y contra las sorpresas 2.b3, 2.f4 y 2.Bc4.",
    chapters: [
      [
        "Contra 2.Nf3 con transposición al Panov",
        "Si las blancas empiezan con 2.Nf3, el negro juega ...d5 igual. Tras el cambio y c4 se llega a un ataque Panov, donde ...Bg4 cambia el caballo que defiende d4.",
        "e4 c6 Nf3 d5 exd5 cxd5 d4 Nc6 c4 Nf6 Nc3 Bg4",
        {
          plans: [
            "cxd5 y Qb3 contra b7 y f7, antes de que el negro termine el desarrollo.",
            "...Bxf3 y presión sobre d4; el final favorece al negro si el peón queda aislado.",
          ],
        },
      ],
      [
        "Contra 2.c4: el Panov acelerado",
        "Tras 2...d5 y los cambios, el peón extra de d5 se recupera con ...Nf6 y ...Nxd5. El negro bloquea d5 y desarrolla sin problemas. Si el blanco avanza d4, vuelve el peón aislado del Panov.",
        "e4 c6 c4 d5 exd5 cxd5 cxd5 Nf6 Nc3 Nxd5 Nf3 Nc6",
        {
          plans: [
            "d4, Bb5 o Bc4 y enroque, con juego de piezas.",
            "...e6 o ...g6, desarrollar y presionar d4 cuando avance.",
          ],
        },
      ],
      [
        "2.c4 con 5.Qa4+ y 5.Bb5+",
        "El blanco intenta quedarse el peón de d5. El jaque obliga a ...Nbd7, pero no pasa nada: ...g6, ...Bg7 y enroque. Después ...Nb6 ataca a la dama, al alfil y a d5 al mismo tiempo, y recuperas el peón.",
        "e4 c6 c4 d5 exd5 cxd5 cxd5 Nf6 Qa4+ Nbd7 Nc3 g6 Nf3 Bg7 Bc4 O-O O-O Nb6",
        {
          alts: [
            [
              "5.Bb5+ Nbd7",
              "e4 c6 c4 d5 exd5 cxd5 cxd5 Nf6 Bb5+ Nbd7 Nc3 a6 Qa4 Rb8 Bxd7+ Qxd7 Qxd7+ Bxd7",
              "El mismo plan con ...a6. Si el blanco cambia todo en d7, recuperas con el alfil y ...Rb8 defiende b7.",
            ],
            [
              "3.cxd5: el Panov normal",
              "e4 c6 c4 d5 cxd5 cxd5 exd5 Nf6 Nc3 Nxd5 d4 Nc6 Nf3 Bg4",
              "Cambia y recupera en d5 con el caballo. ...Bg4 presiona el peón aislado de d4.",
            ],
          ],
          plans: ["Bb3, d4 y Nge5 para sostener d5.", "...Nbxd5 o ...Nfxd5, y control de d5."],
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
        "Contra 2.b3, 2.f4 y 2.Bc4",
        "El gambito con b3 busca enrocar largo y recuperar en e4. ...Bf5 defiende el peón y ...Qa5 ataca a2. Contra g4, ...h5 frena el avance y ...Be7 completa el desarrollo con un peón de más.",
        "e4 c6 b3 d5 Bb2 dxe4 Nc3 Nf6 Qe2 Bf5 O-O-O Qa5 Kb1 e6 h3 h5 f3 exf3 Nxf3 Be7",
        {
          alts: [
            [
              "2.f4 d5 3.e5",
              "e4 c6 f4 d5 e5 h5 Nf3 Bf5 d4 e6 Be3 Nh6",
              "El blanco encierra su propio alfil. ...h5 frena g4, el alfil ocupa f5 y el caballo sale por h6.",
            ],
            [
              "2.Bc4 d5",
              "e4 c6 Bc4 d5 exd5 cxd5 Bb3 Nf6 d4 Nc6",
              "Ganas un tiempo al alfil y llegas a una variante del Cambio en la que ya has igualado.",
            ],
          ],
          plans: ["Ne5, Bc4 y presión por la columna f.", "...Nbd7, enroque y ...Rfe8."],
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
        "2.Nf3 d5 3.e5, 3.d3 y 3.exd5",
        "Con el caballo en f3 puedes jugar ...Bg4 antes de ...e6: el alfil malo sale de la cadena. Si el blanco lo echa con h3, cámbialo en f3 y ataca d4 con ...c5. El caballo de c6 presiona e5.",
        "e4 c6 Nf3 d5 e5 Bg4 d4 e6 h3 Bxf3 Qxf3 c5 dxc5 Bxc5 Bd3 Nc6",
        {
          alts: [
            [
              "3.d3: el esquema cerrado",
              "e4 c6 Nf3 d5 d3 Bg4 h3 Bh5 Qe2 e6 g4 Bg6 Bg2 Nf6",
              "Clava y retira a h5. Cuando el blanco avanza g4, ...Bg6 sigue en juego y su enroque queda abierto.",
            ],
            [
              "3.exd5 cxd5 4.Ne5",
              "e4 c6 Nf3 d5 exd5 cxd5 Ne5 Nc6 d4 e6 Bb5 Bd7",
              "El caballo salta demasiado pronto. ...Nc6 y ...e6 lo discuten, y ...Bd7 deshace la clavada.",
            ],
          ],
          plans: ["Enroque, c4 y pareja de alfiles.", "...Nge7, ...Ng6 y presión sobre e5."],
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
    id: "grunfeld",
    name: "Grünfeld: atacar el centro",
    category: "black",
    side: "black",
    levels: ["advanced"],
    elo: "1200–2200",
    tags: ["1...Nf6", "Grünfeld", "hipermoderna"],
    summary:
      "Defensa ambiciosa contra 1.d4: ceder el centro para atacarlo después con ...c5 y la gran diagonal. Tiene mucha teoría.",
    chapters: [
      [
        "La variante del Cambio: 4.cxd5 y 5.e4",
        "El negro permite un centro enorme y lo ataca con ...c5, ...Bg7 y ...Nc6. El peón de d4 es el objetivo; el blanco intenta convertir el centro en ataque o en un peón pasado en d.",
        "d4 Nf6 c4 g6 Nc3 d5 cxd5 Nxd5 e4 Nxc3 bxc3 Bg7 Nf3 c5",
        {
          plans: [
            "Rb1 o Be3 para sostener el centro y avanzar d5.",
            "...O-O, ...Nc6, ...Bg4 y ...cxd4: presión máxima sobre d4.",
          ],
        },
      ],
      [
        "Contra 5.g3: el cambio con fianchetto",
        "Tras 4.cxd5 Nxd5 5.g3 el blanco renuncia a e4 y fianchetta. El negro cambia en c3, enroca y golpea con ...c5 o ...e5. Posición igualada.",
        "d4 Nf6 c4 g6 Nc3 d5 cxd5 Nxd5 g3 Bg7 Bg2 Nxc3 bxc3 O-O",
        {
          plans: [
            "Nf3, enroque y Rb1 con presión sobre b7.",
            "...c5, ...Nc6 y ...Bf5 o ...Be6 contra las casillas claras c4 y a2.",
          ],
        },
      ],
      [
        "El sistema Ruso: 5.Qb3",
        "El blanco defiende d5 con la dama. Toma en c4 para que la dama se exponga, y ...a6 prepara ...b5 con ganancia de tiempo. Cuando llegue e6, toma: ganas un peón y el centro blanco desaparece, a cambio de peones doblados.",
        "d4 Nf6 c4 g6 Nc3 d5 Nf3 Bg7 Qb3 dxc4 Qxc4 O-O e4 a6 e5 b5 Qb3 Nfd7 e6 fxe6 Be3 Nf6 Be2 Nc6 O-O Qd6",
        {
          alts: [
            [
              "8.Be2 b5 9.Qb3 c5",
              "d4 Nf6 c4 g6 Nc3 d5 Nf3 Bg7 Qb3 dxc4 Qxc4 O-O e4 a6 Be2 b5 Qb3 c5 dxc5 Nbd7 e5 Nxc5",
              "El blanco desarrolla. ...c5 rompe el centro enseguida y el caballo llega a c5 atacando la dama.",
            ],
          ],
          plans: [
            "Ng5, Ne4 y presión sobre los peones de e6 y e7.",
            "...Kh8, ...e5 y ...Na5 contra la dama.",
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
              "Wikipedia: Grünfeld Defence",
              "https://en.wikipedia.org/wiki/Gr%C3%BCnfeld_Defence",
              EXPANDED,
            ],
          ],
          conf: "B",
        },
      ],
      [
        "Contra 4.Bf4 y 4.Bg5",
        "El alfil en f4 mira a c7. La respuesta es ...c5 sin miedo: si toma, ...Qa5 ataca c3 y a2, y recuperas el peón en c5 con la dama. Quedas con todas las piezas activas.",
        "d4 Nf6 c4 g6 Nc3 d5 Bf4 Bg7 e3 c5 dxc5 Qa5 Rc1 dxc4 Bxc4 O-O Ne2 Qxc5 Qb3 Nc6",
        {
          alts: [
            [
              "4.Bg5 Ne4",
              "d4 Nf6 c4 g6 Nc3 d5 Bg5 Ne4 Bh4 Nxc3 bxc3 dxc4 e3 Be6",
              "El caballo ataca el alfil y cambia en c3. Luego tomas en c4 y ...Be6 defiende el peón durante un tiempo.",
            ],
            [
              "5.Nf3 y enroque negro",
              "d4 Nf6 c4 g6 Nc3 d5 Bf4 Bg7 Nf3 O-O e3 c5 dxc5 Qa5 Rc1 dxc4 Bxc4 Qxc5",
              "El mismo plan con otro orden: ...c5 y ...Qa5 y recuperas en c5.",
            ],
          ],
          plans: [
            "Ng5 o Nd5 y presión en las columnas c y d.",
            "...Bf5, ...Rac8 y cambios por la columna d.",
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
              "Wikipedia: Grünfeld Defence",
              "https://en.wikipedia.org/wiki/Gr%C3%BCnfeld_Defence",
              EXPANDED,
            ],
          ],
          conf: "B",
        },
      ],
      [
        "El Cambio clásico: 7.Bc4 y Ne2",
        "El caballo en e2 evita la clavada con ...Bg4. Ataca d4 con ...c5 y ...Nc6 y enroca. ...b6 y ...Bb7 miran a e4, y la torre en c8 convierte la columna c en un problema para el alfil de c4.",
        "d4 Nf6 c4 g6 Nc3 d5 cxd5 Nxd5 e4 Nxc3 bxc3 Bg7 Bc4 c5 Ne2 Nc6 Be3 O-O O-O b6 Qd2 Bb7 Rad1 Rc8",
        {
          alts: [
            [
              "7.Be3 y Qd2: el centro reforzado",
              "d4 Nf6 c4 g6 Nc3 d5 cxd5 Nxd5 e4 Nxc3 bxc3 Bg7 Be3 c5 Qd2 Qa5 Nf3 O-O Rb1 b6",
              "La dama en a5 clava el peón de c3 contra la dama blanca. ...b6 sostiene c5 y prepara ...Ba6.",
            ],
          ],
          plans: ["Bh6, f4-f5 o d5: usar el centro móvil.", "...cxd4, ...Na5 y presión en la columna c."],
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
              "Wikipedia: Grünfeld Defence",
              "https://en.wikipedia.org/wiki/Gr%C3%BCnfeld_Defence",
              EXPANDED,
            ],
          ],
          conf: "B",
        },
      ],
      [
        "Contra g3 y contra 3.f3",
        "En el Neo-Grünfeld el blanco no juega Nc3. Toma en d5, lleva el caballo a b6 y ataca d4. Si avanza d5, ...Na5 mira a c4 y ...c6 rompe el centro antes de que se consolide.",
        "d4 Nf6 c4 g6 Nf3 Bg7 g3 O-O Bg2 d5 cxd5 Nxd5 O-O Nb6 Nc3 Nc6 d5 Na5 e4 c6",
        {
          alts: [
            [
              "3.g3 c6: la vía sólida",
              "d4 Nf6 c4 g6 g3 c6 Bg2 d5 cxd5 cxd5 Nf3 Bg7 O-O O-O",
              "Si no quieres líneas abiertas, ...c6 y ...d5 dejan una posición simétrica sin debilidades.",
            ],
            [
              "3.f3 d5 4.cxd5 Nxd5",
              "d4 Nf6 c4 g6 f3 d5 cxd5 Nxd5 e4 Nb6 Nc3 Bg7 Be3 O-O",
              "El blanco construye un centro grande. ...Nb6 y ...Bg7 lo atacan, y luego llegan ...e5 o ...f5.",
            ],
          ],
          plans: ["Bf4, Rc1 y sostener d5.", "...cxd5, ...Nac4 y presión sobre b2."],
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
              "Wikipedia: Grünfeld Defence",
              "https://en.wikipedia.org/wiki/Gr%C3%BCnfeld_Defence",
              EXPANDED,
            ],
          ],
          conf: "B",
        },
      ],
    ],
  }),
  course({
    id: "scandi",
    name: "Escandinava: ...d5 desde el principio",
    category: "black",
    side: "black",
    levels: ["beginner", "intermediate"],
    elo: "500–2000",
    tags: ["1...d5", "Qa5", "sólida"],
    summary:
      "Contrajuego desde la primera jugada. La dama en a5 o en d6, ...Nf6 y ...Bf5 dan una estructura parecida a la Caro-Kann, con planes muy claros. También 2...Nf6 y las respuestas raras del blanco.",
    chapters: [
      [
        "La Clásica: 3.Nc3 Qa5",
        "La dama en a5 sale del alcance del caballo y mantiene ideas de clavada sobre c3. ...Bf5 y ...e6 completan el esquema, y ...c6 deja una retirada a la dama. Cuidado con Bd2 y Nd5: descubre un ataque sobre la dama.",
        "e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3 Bf5 Bc4 e6 Bd2",
        {
          plans: [
            "Nd5 o Ne4 a la descubierta, Qe2 y enroque largo o corto.",
            "...c6, ...Bb4 y ...Nbd7; retirar la dama a d8 o c7 cuando haga falta.",
          ],
        },
      ],
      [
        "Contra Bd2 y Qe2 con enroque largo",
        "Si el blanco prepara el enroque largo con Bd2 y Qe2, el negro desarrolla con ...Bb4 y presiona c3. Cambiar en c3 en el momento adecuado quita al blanco su mejor caballo y deja al negro sólido.",
        "e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3 Bf5 Bd2 e6 Qe2 Bb4",
        {
          plans: [
            "a3, enroque largo y g4 con ganancia de tiempo contra el alfil de f5.",
            "...Nbd7, ...c6 y enroque en el lado contrario; cambiar en c3 para controlar d5 y e4.",
          ],
        },
      ],
      [
        "La Escandinava moderna: 2...Nf6",
        "En lugar de sacar la dama, el negro ataca d5 con el caballo y lo recupera con ...Nxd5. ...Bg4 desarrolla antes de ...e6. El blanco puede ganar espacio con c4 y queda algo mejor.",
        "e4 d5 exd5 Nf6 d4 Nxd5 Nf3 Bg4 Be2 e6 O-O Be7",
        {
          plans: [
            "c4 y Nc3 o d5 para ganar espacio; h3 para preguntar al alfil.",
            "...O-O, ...Nc6 y ...Bf6 con presión sobre d4.",
          ],
        },
      ],
      [
        "La dama en d6: 3...Qd6",
        "Una alternativa a 3...Qa5 con mucha aceptación. Desde d6 la dama controla el centro, aunque hay que vigilar Nb5 y Bf4: ...c6 evita los dos problemas. El negro cambia el alfil por el caballo de f3 y levanta la pared ...c6 y ...e6. El blanco conserva una ventaja pequeña.",
        "e4 d5 exd5 Qxd5 Nc3 Qd6 d4 Nf6 Nf3 c6 g3 Bg4 Bg2 e6 O-O Be7 h3 Bxf3 Bxf3 O-O",
        {
          alts: [
            [
              "6.Ne5 Nbd7",
              "e4 d5 exd5 Qxd5 Nc3 Qd6 d4 Nf6 Nf3 c6 Ne5 Nbd7 Nc4 Qc7 Qf3 Nb6",
              "El blanco salta antes de tiempo. El negro ofrece el cambio y contesta a Nc4 retirando la dama a c7.",
            ],
            [
              "5.Bc4 y Nge2",
              "e4 d5 exd5 Qxd5 Nc3 Qd6 d4 Nf6 Bc4 c6 Nge2 Bf5 Bf4 Qb4 Bb3 e6",
              "El blanco guarda f4 para el alfil. ...Bf5 y ...Qb4 ganan un tiempo sobre c4.",
            ],
          ],
          plans: [
            "Re1, Bf4 y c4 para usar el espacio y la pareja de alfiles.",
            "...Nbd7, ...Rd8 y ...c5; cambiar piezas para aliviar la falta de espacio.",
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
              "Wikipedia: Scandinavian Defense",
              "https://en.wikipedia.org/wiki/Scandinavian_Defense", RECHECKED,
            ],
          ],
          conf: "B",
        },
      ],
      [
        "Tras 2...Nf6: 3.c4, 3.Bb5+ y 3.Nf3",
        "Si el blanco intenta quedarse el peón con 3.c4, ...c6 lo ofrece de verdad. Lo normal es 4.d4 cxd5, que lleva al ataque Panov de la Caro-Kann: el negro presiona d4 con ...Nc6 y ...Bg4 y llega a una posición igualada.",
        "e4 d5 exd5 Nf6 c4 c6 d4 cxd5 Nc3 Nc6 Nf3 Bg4 cxd5 Nxd5 Qb3 Bxf3 gxf3 e6",
        {
          alts: [
            [
              "4.dxc6 Nxc6: aceptar el peón",
              "e4 d5 exd5 Nf6 c4 c6 dxc6 Nxc6 Nf3 e5 d3 e4 dxe4 Qxd1+ Kxd1 Nxe4",
              "El blanco gana un peón y pierde el centro. Con ...e5 y ...e4 el negro queda algo mejor.",
            ],
            [
              "3.Bb5+ Bd7 4.Be2",
              "e4 d5 exd5 Nf6 Bb5+ Bd7 Be2 Nxd5 d4 Bf5 Nf3 e6 O-O Be7",
              "El alfil vuelve y el de d7 parece mal puesto. El negro recupera en d5 y lo saca a f5.",
            ],
            [
              "3.Nf3 Nxd5",
              "e4 d5 exd5 Nf6 Nf3 Nxd5 d4 Bf5 Bd3 Bxd3 Qxd3 e6",
              "Desarrollo tranquilo. ...Bf5 ofrece el cambio de alfiles y ...e6 cierra la posición. El blanco tiene algo más de espacio.",
            ],
          ],
          plans: [
            "En el Panov, final con peones doblados pero piezas activas y columna g.",
            "Bloquear d5, terminar el desarrollo y presionar los peones débiles.",
          ],
          trans: ["4.d4 cxd5 es el ataque Panov del curso Caro-Kann: repertorio sólido"],
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, RECHECKED],
            [
              "database",
              "Lichess: nombres de aperturas",
              "https://github.com/lichess-org/chess-openings", RECHECKED,
            ],
            [
              "book",
              "Wikipedia: Scandinavian Defense",
              "https://en.wikipedia.org/wiki/Scandinavian_Defense", RECHECKED,
            ],
          ],
          conf: "B",
        },
      ],
      [
        "Jugadas raras: 3.d4, 3.Nf3, 2.e5 y 2.Nc3",
        "Si el blanco juega 3.d4 sin atacar a la dama, 3...e5 abre la partida. Al comer y cambiar damas, su rey queda en el centro y el negro enroca largo con jaque: la iniciativa vale más que el peón.",
        "e4 d5 exd5 Qxd5 d4 e5 dxe5 Qxd1+ Kxd1 Nc6 f4 Bf5 c3 O-O-O+",
        {
          alts: [
            [
              "3.Nf3 Bg4 4.Be2 Nc6",
              "e4 d5 exd5 Qxd5 Nf3 Bg4 Be2 Nc6 d4 O-O-O Be3 Nf6 O-O Qf5",
              "El negro desarrolla con rapidez y enroca largo. La dama se coloca en f5, donde no molesta.",
            ],
            [
              "2.e5: cerrar el centro",
              "e4 d5 e5 c5 c3 Nc6 d4 Bf5 Nf3 e6",
              "El negro obtiene una Francesa mejorada: ...c5, ...Nc6 y el alfil fuera, en f5, antes de ...e6.",
            ],
            [
              "2.Nc3 dxe4 3.Nxe4 Bf5",
              "e4 d5 Nc3 dxe4 Nxe4 Bf5 Ng3 Bg6 h4 h6 Nf3 Nd7 d4 Ngf6",
              "Se parece a la Caro-Kann clásica, pero con un tiempo de más porque el negro no ha gastado ...c6.",
            ],
          ],
          plans: [
            "Llevar el rey a c2, devolver el peón y desarrollar.",
            "...Bc5, ...Nge7 y ...f6 para abrir la columna e contra el rey.",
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
              "Wikipedia: Scandinavian Defense",
              "https://en.wikipedia.org/wiki/Scandinavian_Defense", RECHECKED,
            ],
          ],
          conf: "B",
        },
      ],
    ],
  }),
  course({
    id: "petroff",
    name: "Petrov y Stafford con negras",
    category: "black",
    side: "black",
    levels: ["intermediate"],
    elo: "900–2000",
    tags: ["Petrov", "Stafford", "1...e5"],
    summary:
      "El Petrov para negras: las líneas principales tras 3.Nxe5 d6, qué hacer contra 3.d4, el gambito Cochrane y los Cuatro Caballos, y el gambito Stafford como arma sorpresa.",
    chapters: [
      [
        "Contra 5.Nc3: el ataque Nimzowitsch",
        "El negro recupera el peón con 3...d6 y 4...Nxe4. Tras 5.Nc3 Nxc3 6.dxc3 el blanco se desarrolla rápido y suele enrocar largo. El negro contesta con ...Be7 y puede enrocar corto o esperar para enrocar también largo.",
        "e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 Nc3 Nxc3 dxc3 Be7 Be3 O-O",
        {
          plans: [
            "Qd2, enroque largo y h4: ataque con piezas y peones.",
            "...Nd7-f6 o ...Nc6 y ...Be6 para cambiar piezas; el final es sólido.",
          ],
        },
      ],
      [
        "Contra 5.d4: la variante clásica",
        "Es la línea crítica. El negro sostiene el caballo de e4 con ...d5 y desarrolla con ...Be7, ...Nc6 y ...Nb4: cambia o expulsa el alfil de d3 a cambio de perder tiempo. Ventaja blanca mínima.",
        "e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 d4 d5 Bd3 Be7 O-O Nc6 c4 Nb4",
        {
          plans: [
            "Be2, Nc3 y a3 para expulsar el caballo y presionar d5.",
            "...O-O, ...Bf5 y ...Re8: el caballo de e4 y las piezas activas compensan.",
          ],
        },
      ],
      [
        "El gambito Stafford: 3...Nc6",
        "El auténtico gambito del Petrov: el negro no recupera el peón y busca ataque con ...Bc5, ...Ng4 y ...Qh4. Es objetivamente malo: con d3, Be2 y c3 el blanco prepara d4, cierra la diagonal y gana. Tiene muchas trampas en partidas rápidas, por eso conviene conocerlo desde los dos lados.",
        "e4 e5 Nf3 Nf6 Nxe5 Nc6 Nxc6 dxc6 d3 Bc5 Be2 h5 c3",
        {
          demo: true,
          plans: [
            "d3, Be2 y c3 con d4: cerrar la diagonal del alfil de c5 y quedarse con el peón.",
            "...Bc5, ...Ng4 y ...Qh4 contra f2 y h2; si el ataque se frena, el negro está peor.",
          ],
          traps: [
            [
              "e4 e5 Nf3 Nf6 Nxe5 Nc6 Nxc6 dxc6 e5 Ne4 d3 Bc5 dxe4 Bxf2+ Ke2 Bg4+",
              "La trampa más conocida: 6.d3?? parece ganar el caballo, pero ...Bc5 amenaza f2. Si 7.dxe4, ...Bxf2+ 8.Ke2 Bg4+ gana la dama.",
            ],
          ],
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, RECHECKED],
            [
              "database",
              "Lichess chess-openings: C42 Petrov's Defense: Stafford Gambit",
              "https://github.com/lichess-org/chess-openings", RECHECKED,
            ],
          ],
          conf: "C",
        },
      ],
      [
        "Contra 3.d4: 3...Nxe4",
        "El blanco abre el centro. Toma en e4 y defiende con ...d5; ...Nd7 cambia el caballo fuerte de e5. Si la dama va a h5 y captura en d5, el peón entregado te da los dos alfiles apuntando a g2 y h2.",
        "e4 e5 Nf3 Nf6 d4 Nxe4 Bd3 d5 Nxe5 Nd7 Nxd7 Bxd7 O-O Bd6 c4 c6 cxd5 cxd5 Qh5 O-O Qxd5 Bc6",
        {
          alts: [
            [
              "4.dxe5 d5 5.Nbd2",
              "e4 e5 Nf3 Nf6 d4 Nxe4 dxe5 d5 Nbd2 Nc5 Nb3 Be7",
              "El blanco discute el caballo de e4. ...Nc5 lo conserva y ...Be7 prepara el enroque.",
            ],
          ],
          plans: [
            "Conservar el peón, Nc3 y cambiar piezas.",
            "...Re8, ...Qc7 y ataque al enroque con los alfiles de c6 y d6.",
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
        "El gambito Cochrane: 4.Nxf7",
        "El blanco da un caballo por dos peones y un rey expuesto. Mantén la calma: toma, contesta a d4 con ...c5 y abre con ...d5. Cuando las damas se cambian, tu pieza de más vale más que sus peones.",
        "e4 e5 Nf3 Nf6 Nxe5 d6 Nxf7 Kxf7 d4 c5 dxc5 d5 exd5 Bxc5 Be2 Qxd5 Qxd5+ Nxd5 O-O Nc6",
        {
          alts: [
            [
              "4.Nc4: retirada menos habitual",
              "e4 e5 Nf3 Nf6 Nxe5 d6 Nc4 Nxe4 Qe2 Qe7 Ne3 Nf6",
              "Toma en e4. Contra Qe2, ...Qe7 devuelve la simetría y el caballo vuelve a f6 sin problemas.",
            ],
            [
              "4.Nd3 Nxe4",
              "e4 e5 Nf3 Nf6 Nxe5 d6 Nd3 Nxe4 Qe2 Qe7 Nf4 Nc6",
              "El caballo en d3 tapa sus propias piezas. ...Qe7 y ...Nc6 desarrollan con comodidad.",
            ],
          ],
          plans: [
            "Mantener las damas, Bc4+ y avanzar los peones centrales.",
            "Cambiar damas, ...Kf7-g8 si hace falta y desarrollar.",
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
        "Contra 3.Nc3, 3.Bc4 y 5.Qe2",
        "Si el blanco defiende e4 con el caballo, ...Nc6 lleva a los Cuatro Caballos. Copia con ...Bb4, enroca y cambia en c3 cuando llegue Bg5. ...Qe7 prepara ...Nd8-e6 para echar al alfil.",
        "e4 e5 Nf3 Nf6 Nc3 Nc6 Bb5 Bb4 O-O O-O d3 d6 Bg5 Bxc3 bxc3 Qe7",
        {
          alts: [
            [
              "4.d4: la Escocesa de los Cuatro Caballos",
              "e4 e5 Nf3 Nf6 Nc3 Nc6 d4 exd4 Nxd4 Bb4 Nxc6 bxc6 Bd3 d5",
              "...Bb4 clava y ...d5 abre el centro. La posición está igualada.",
            ],
            [
              "3.Bc4 Nxe4: el gambito Boden–Kieseritzky",
              "e4 e5 Nf3 Nf6 Bc4 Nxe4 Nc3 Nxc3 dxc3 f6",
              "El blanco da un peón por desarrollo. ...f6 parece feo, pero sostiene e5 y tapa Ng5.",
            ],
            [
              "5.Qe2: la partida corta",
              "e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 Qe2 Qe7 d3 Nf6 Bg5 Nbd7",
              "El blanco busca cambiar damas. ...Qe7 y ...Nf6 mantienen la igualdad; ...Nbd7 defiende el caballo clavado.",
            ],
          ],
          plans: ["d4 y Nh4-f5 en los Cuatro Caballos.", "...Nd8-e6, ...c5 y mantener e5."],
          trans: ["3.Nc3 Nc6 transpone a la apertura de los Cuatro Caballos"],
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
            [
              "book",
              "Wikipedia: Four Knights Game",
              "https://en.wikipedia.org/wiki/Four_Knights_Game",
              EXPANDED,
            ],
          ],
          conf: "B",
        },
      ],
    ],
  }),
  course({
    id: "jaenisch",
    name: "Española Jaenisch: 3...f5",
    category: "black",
    side: "black",
    levels: ["intermediate", "advanced"],
    elo: "1000–2100",
    tags: ["Ruy Lopez", "1...f5", "gambito", "Schliemann"],
    summary:
      "Contra la Española: ...f5 golpea el centro de inmediato. El blanco sale algo mejor en las líneas principales: es un arma práctica de doble filo, no una igualdad garantizada.",
    chapters: [
      [
        "El golpe ...f5 y la línea crítica 4.Nc3",
        "El negro entrega el peón de e5 a cambio de ...d5 y de la dama en g5. Tras 7...Qg5 el blanco elige entre 8.Qe2 y 8.Nxa7+. Juego muy concreto: el blanco sale algo mejor, pero el negro tiene piezas activas.",
        "e4 e5 Nf3 Nc6 Bb5 f5 Nc3 fxe4 Nxe4 d5 Nxe5 dxe4 Nxc6 Qg5 Qe2 Nf6",
        {
          alts: [
            [
              "9.f4 Qxf4 10.Ne5+, la línea de Timman–Speelman",
              "e4 e5 Nf3 Nc6 Bb5 f5 Nc3 fxe4 Nxe4 d5 Nxe5 dxe4 Nxc6 Qg5 Qe2 Nf6 f4 Qxf4 Ne5+ c6 d4 Qh4+ g3 Qh3",
              "La línea principal de la teoría, jugada en Timman–Speelman (semifinal de Candidatos, Londres 1989). Cerca de la igualdad: la actividad compensa.",
            ],
            [
              "5...Nf6 (variante Tartakower)",
              "e4 e5 Nf3 Nc6 Bb5 f5 Nc3 fxe4 Nxe4 Nf6",
              "La alternativa más sólida: el negro desarrolla y acepta un peón de menos en muchas líneas a cambio de juego en las columnas abiertas.",
            ],
          ],
          keys: [7, 13],
          plans: [
            "f4 o Nxa7+ y Bxd7+ para cambiar piezas y conservar el material.",
            "...Bg4, ...Bc5 y enroque largo si es posible; las piezas activas valen el peón.",
          ],
          trans: [
            "3...a6 4.Ba4 f5 es la Jaenisch diferida: peor para el negro porque 5.d4 funciona",
            "4.d3 es el capítulo 2",
          ],
          games: [
            [
              "Timman–Speelman, semifinal de Candidatos, Londres 1989 (8.Qe2 Nf6 9.f4 Qxf4)",
              "Wikipedia: Jaenisch Gambit",
            ],
          ],
          sources: [
            ["engine", "Stockfish 19, profundidad 18"],
            ["database", "Chess Cloud Database (chessdb.cn)", "https://www.chessdb.cn/"],
            [
              "book",
              "Wikipedia: Jaenisch Gambit (C63)",
              "https://en.wikipedia.org/wiki/Jaenisch_Gambit",
            ],
          ],
          conf: "B",
        },
      ],
      [
        "4.d3: la vía posicional",
        "4.d3 defiende e4 sin complicaciones y en los últimos años se juega más que 4.Nc3. Tras 4...fxe4 5.dxe4 Nf6 6.O-O el negro elige entre ...Bc5, activa, y ...d6, sólida. Ventaja blanca pequeña.",
        "e4 e5 Nf3 Nc6 Bb5 f5 d3 fxe4 dxe4 Nf6 O-O Bc5",
        {
          alts: [
            [
              "7.Bxc6 bxc6 8.Nxe5, la línea crítica",
              "e4 e5 Nf3 Nc6 Bb5 f5 d3 fxe4 dxe4 Nf6 O-O Bc5 Bxc6 bxc6 Nxe5 O-O Nc3 d6",
              "El blanco gana un peón; el negro recibe la pareja de alfiles y la columna f. El blanco queda algo mejor.",
            ],
            [
              "6...d6 en lugar de ...Bc5",
              "e4 e5 Nf3 Nc6 Bb5 f5 d3 fxe4 dxe4 Nf6 O-O d6",
              "La opción sólida: sostiene e5 y deja ...Be7, ...O-O y ...Bg4 para el desarrollo.",
            ],
          ],
          keys: [7, 11],
          plans: [
            "Bxc6 y Nxe5 si el negro lo permite, o Nc3 y Bg5 contra el caballo de f6.",
            "...d6, ...O-O y ...Bg4 con presión en la columna f y sobre f2.",
          ],
          sources: [
            ["engine", "Stockfish 19, profundidad 18"],
            ["database", "Chess Cloud Database (chessdb.cn)", "https://www.chessdb.cn/"],
            [
              "book",
              "Wikipedia: Jaenisch Gambit, 4.d3",
              "https://en.wikipedia.org/wiki/Jaenisch_Gambit",
            ],
          ],
          conf: "B",
        },
      ],
      [
        "4.exf5: aceptar el gambito",
        "Tomar en f5 es inferior a 4.Nc3 y 4.d3: ...e4 ataca el caballo y, tras 5.Qe2 Qe7 6.Bxc6 dxc6 7.Nd4 Nh6, la teoría prefiere al negro, que recupera el peón de f5 con buen juego.",
        "e4 e5 Nf3 Nc6 Bb5 f5 exf5 e4 Qe2 Qe7 Bxc6 dxc6 Nd4 Nh6",
        {
          alts: [
            [
              "5.Ng1!? en lugar de 5.Qe2",
              "e4 e5 Nf3 Nc6 Bb5 f5 exf5 e4 Ng1 Nf6 d3",
              "Retirada fea pero jugable: el blanco conserva el peón de f5 un tiempo y el negro desarrolla con ...Nf6 y ...d5. Igualdad.",
            ],
          ],
          keys: [5, 8],
          plans: [
            "Nc3, d3 y Bf4 para abrir el centro antes de que el negro enroque.",
            "...Nxf5, ...Bd7 y enroque largo; la pareja de alfiles y e4 dan ventaja.",
          ],
          traps: [
            [
              "e4 e5 Nf3 Nc6 Bb5 f5 exf5 e4 d3 exf3 Qxf3 Nf6",
              "5.d3?? pierde el caballo: ...exf3 y, tras Qxf3, ...Nf6 deja al negro con pieza de más. Lo correcto es 5.Qe2 o 5.Ng1.",
            ],
          ],
          sources: [
            ["engine", "Stockfish 19, profundidad 18"],
            ["database", "Chess Cloud Database (chessdb.cn)", "https://www.chessdb.cn/"],
            [
              "book",
              "Wikipedia: Jaenisch Gambit, 4.exf5",
              "https://en.wikipedia.org/wiki/Jaenisch_Gambit",
            ],
          ],
          conf: "C",
        },
      ],
      [
        "4.Nc3 fxe4 5.Nxe4 Nf6",
        "Una alternativa más segura que 5...d5. El caballo ataca e4 y obliga a decidir. Tras Qe2 y ...d5, el blanco cambia en f6: tus peones doblados cubren e5 y el alfil de g7 domina la diagonal.",
        "e4 e5 Nf3 Nc6 Bb5 f5 Nc3 fxe4 Nxe4 Nf6 Qe2 d5 Nxf6+ gxf6 d4 Bg7 dxe5 O-O",
        {
          alts: [
            [
              "6.Nxf6+ Qxf6 7.Qe2",
              "e4 e5 Nf3 Nc6 Bb5 f5 Nc3 fxe4 Nxe4 Nf6 Nxf6+ Qxf6 Qe2 Be7 Bxc6 dxc6 Nxe5 Bf5",
              "El blanco va a por e5. Entrega el peón: ...Be7, ...Bf5 y el enroque largo dan actividad a los dos alfiles.",
            ],
          ],
          plans: ["Nh4 o c3, y atacar los peones de e5 y d5.", "...e4, ...Qe8-g6 y columna f."],
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, EXPANDED],
            [
              "database",
              "Lichess: nombres de aperturas",
              "https://github.com/lichess-org/chess-openings",
              EXPANDED,
            ],
            ["book", "Wikipedia: Ruy Lopez", "https://en.wikipedia.org/wiki/Ruy_Lopez", RECHECKED],
          ],
          conf: "B",
        },
      ],
      [
        "Contra 4.d4, 4.Bxc6 y 4.O-O",
        "El golpe en el centro con 4.d4 busca abrir líneas. Toma en e4 y cambia caballos: ...c6 echa al alfil, y si el blanco lo sacrifica en b5, ...d5 y ...Nf6 completan el desarrollo con juego igualado.",
        "e4 e5 Nf3 Nc6 Bb5 f5 d4 fxe4 Nxe5 Nxe5 dxe5 c6 Nc3 cxb5 Nxe4 d5 exd6 Nf6",
        {
          alts: [
            [
              "4.Bxc6 dxc6",
              "e4 e5 Nf3 Nc6 Bb5 f5 Bxc6 dxc6 Nc3 Nf6 Qe2 fxe4 Nxe4 Bg4",
              "El blanco cambia para ganar e5. ...Nf6 y ...Bg4 recuperan la iniciativa y la columna d queda abierta.",
            ],
            [
              "4.O-O fxe4",
              "e4 e5 Nf3 Nc6 Bb5 f5 O-O fxe4 Bxc6 dxc6 Nxe5 Qd4",
              "Un error del blanco: tras tomar en e5, ...Qd4 ataca el caballo y domina el centro.",
            ],
          ],
          plans: ["Enroque, Bg5 y presión por la columna e.", "...Bf5, ...Qa5+ y desarrollo rápido."],
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, EXPANDED],
            [
              "database",
              "Lichess: nombres de aperturas",
              "https://github.com/lichess-org/chess-openings",
              EXPANDED,
            ],
            ["book", "Wikipedia: Ruy Lopez", "https://en.wikipedia.org/wiki/Ruy_Lopez", RECHECKED],
          ],
          conf: "B",
        },
      ],
    ],
  }),
  course({
    id: "budapest",
    name: "Budapest: ...e5 contra 1.d4",
    category: "black",
    side: "black",
    levels: ["intermediate"],
    elo: "700–1900",
    tags: ["1...Nf6", "gambito", "trampas"],
    summary:
      "Un gambito contra 1.d4 y 2.c4 con una celada famosa que da mate en ocho jugadas. El negro suele recuperar el peón; el blanco conserva una ligera ventaja.",
    chapters: [
      [
        "4.Bf4: la variante Rubinstein y la celada Kieninger",
        "El negro ataca e5 con ...Ng4, ...Nc6 y ...Qe7 y recupera el peón. El blanco lo devuelve y se queda con la pareja de alfiles y algo más de espacio. Si intenta ganar el alfil con a3, cae en la celada Kieninger.",
        "d4 Nf6 c4 e5 dxe5 Ng4 Bf4 Nc6 Nf3 Bb4+ Nbd2 Qe7 e3 Ngxe5 Nxe5 Nxe5 Be2 O-O O-O",
        {
          plans: [
            "a3 en el momento justo para obtener la pareja de alfiles, c5 y juego en el flanco de dama.",
            "...d6, ...b6 y ...Bb7 o ...a5; el alfil de b4 se cambia por el caballo de d2.",
          ],
          traps: [
            [
              "d4 Nf6 c4 e5 dxe5 Ng4 Bf4 Nc6 Nf3 Bb4+ Nbd2 Qe7 a3 Ngxe5 axb4 Nd3#",
              "La celada Kieninger: tras 7.a3 el negro ignora la amenaza y juega ...Ngxe5. Si el blanco toma el alfil con 8.axb4??, 8...Nd3 es mate, porque el peón de e2 está clavado.",
            ],
          ],
          games: [
            [
              "Rubinstein–Vidmar, Berlín 1918 (0-1, 24 jugadas): la partida que relanzó el gambito",
              "Wikipedia: Budapest Gambit",
            ],
            [
              "Godai–Kieninger, Viena 1925: partida informal que da nombre a la celada",
              "Wikipedia: Budapest Gambit",
            ],
          ],
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, RECHECKED],
            ["book", "Wikipedia: Budapest Gambit", "https://en.wikipedia.org/wiki/Budapest_Gambit", RECHECKED],
          ],
          conf: "C",
        },
      ],
      [
        "4.Nf3: la variante Adler",
        "Con 4.Nf3 el blanco devuelve el peón y desarrolla. ...Bc5 ataca f2 y obliga a e3, que encierra el alfil de c1. El negro recupera en e5 con ...Re8 y puede llevar la torre a a6-h6 con ...a5 y ...Ra6.",
        "d4 Nf6 c4 e5 dxe5 Ng4 Nf3 Bc5 e3 Nc6 Be2 O-O O-O Re8 Nc3 Ngxe5",
        {
          plans: [
            "b3 y Bb2, Nd5 y control de las casillas centrales.",
            "...a5, ...Ra6-h6 y ...Qh4: ataque de piezas contra el rey blanco.",
          ],
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, RECHECKED],
            ["book", "Wikipedia: Budapest Gambit", "https://en.wikipedia.org/wiki/Budapest_Gambit", RECHECKED],
          ],
          conf: "C",
        },
      ],
      [
        "4.e4: la variante Alekhine",
        "El blanco devuelve el peón y gana espacio con e4 y f4. Retira el caballo a c6 y da jaque en b4: al cambiar en c3 le doblas los peones. El jaque en h4 debilita su enroque y ...Na6-c5 ataca e4.",
        "d4 Nf6 c4 e5 dxe5 Ng4 e4 Nxe5 f4 Nec6 Be3 Bb4+ Nc3 Bxc3+ bxc3 Qh4+ g3 Qe7 Bd3 d6 Nf3 O-O O-O Na6",
        {
          alts: [
            [
              "6.Nf3 Bc5",
              "d4 Nf6 c4 e5 dxe5 Ng4 e4 Nxe5 f4 Nec6 Nf3 Bc5 Nc3 d6",
              "El blanco desarrolla y tu alfil se queda en la diagonal abierta de g1: impide el enroque corto.",
            ],
            [
              "4.Qd4 d6",
              "d4 Nf6 c4 e5 dxe5 Ng4 Qd4 d6 exd6 Bxd6 Nf3 O-O",
              "La dama defiende e5 demasiado pronto. Entrega el peón: ...Bxd6 y enroque dan ventaja de desarrollo.",
            ],
          ],
          plans: ["Enroque, f5 y ataque con los peones.", "...Nc5, ...b6 y presión sobre e4 y c4."],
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
              "Wikipedia: Budapest Gambit",
              "https://en.wikipedia.org/wiki/Budapest_Gambit",
              RECHECKED,
            ],
          ],
          conf: "B",
        },
      ],
      [
        "La Rubinstein con 6.Nc3",
        "Si el blanco quiere conservar el peón, permite que le dobles los peones de c. ...Qe7 y ...Qa3 los atacan, y ...f6 abre la columna f. Tienes un peón menos, pero su estructura no se puede arreglar.",
        "d4 Nf6 c4 e5 dxe5 Ng4 Bf4 Nc6 Nf3 Bb4+ Nc3 Bxc3+ bxc3 Qe7 Qd5 Qa3 Rc1 f6 exf6 Nxf6",
        {
          alts: [
            [
              "4...g5: la vía agresiva",
              "d4 Nf6 c4 e5 dxe5 Ng4 Bf4 g5 Bg3 Bg7 Nf3 Nc6",
              "Atacas el alfil y ganas una casilla para el tuyo en g7. Recuperas e5, pero debilitas f5 y h5: es más arriesgada.",
            ],
          ],
          plans: ["e3, Be2 y c5 para deshacer los peones doblados.", "...d6, ...Bf5 y ...Ne4 contra c3."],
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
              "Wikipedia: Budapest Gambit",
              "https://en.wikipedia.org/wiki/Budapest_Gambit",
              RECHECKED,
            ],
          ],
          conf: "B",
        },
      ],
      [
        "Si el blanco no toma en e5",
        "Muchos rivales avanzan 3.d5. Entonces ...Bc5 ocupa la mejor diagonal y la partida ya es cómoda. Tras e4 y Bd3, el salto ...Ng4 ataca f2 y la dama sale a h4 con iniciativa.",
        "d4 Nf6 c4 e5 d5 Bc5 Nc3 d6 e4 O-O Bd3 Ng4 Nh3 Qh4 Qf3 Na6",
        {
          alts: [
            [
              "3.e3: defender d4",
              "d4 Nf6 c4 e5 e3 exd4 exd4 d5 Nc3 Bb4",
              "Cambia en d4 y juega ...d5: es una posición del Cambio de la Francesa con c4 añadido. ...Bb4 iguala.",
            ],
            [
              "3.Nf3 e4",
              "d4 Nf6 c4 e5 Nf3 e4 Nfd2 d5",
              "Ganas espacio a costa del caballo. ...d5 sostiene la cuña, como en una Francesa del Avance con colores cambiados.",
            ],
          ],
          plans: ["Cerrar con d5 y jugar en el ala de dama.", "...f5, ...Nb4 y ataque en el ala de rey."],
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
              "Wikipedia: Budapest Gambit",
              "https://en.wikipedia.org/wiki/Budapest_Gambit",
              RECHECKED,
            ],
          ],
          conf: "B",
        },
      ],
    ],
  }),
  course({
    id: "englund",
    name: "Englund: trampas y refutación",
    category: "black",
    side: "black",
    levels: ["beginner"],
    elo: "400–1500",
    tags: ["1...e5", "gambito", "trampas", "refutado"],
    summary:
      "El gambito contra 1.d4 con más trampas para principiantes: hay un mate en ocho si el blanco se descuida. Objetivamente es malo: el gran maestro Boris Avrukh lo llama la peor respuesta posible a 1.d4. Aquí tienes la refutación delante.",
    chapters: [
      [
        "La línea principal y su refutación 6.Nc3!",
        "El negro recupera el peón con la dama y tiende una celada, pero 6.Nc3! desarrolla mientras la dama pasea. El blanco queda con ventaja decisiva. Se estudia para saber cuánto aguanta el gambito y cuándo abandonarlo.",
        "d4 e5 dxe5 Nc6 Nf3 Qe7 Bf4 Qb4+ Bd2 Qxb2 Nc3 Bb4 Rb1 Qa3",
        {
          alts: [
            [
              "8.Nd5!, la refutación",
              "d4 e5 dxe5 Nc6 Nf3 Qe7 Bf4 Qb4+ Bd2 Qxb2 Nc3 Bb4 Rb1 Qa3 Nd5 Bxd2+ Qxd2",
              "La analizó Grob y la mejoró Bücker; Avrukh la valora como ventaja decisiva. El caballo entra en d5 con amenazas sobre c7 y b4.",
            ],
          ],
          keys: [11, 13],
          plans: [
            "Nd5, e4 y desarrollo rápido con la dama negra perdida en a3.",
            "No hay un buen plan: cambiar piezas y enrocar si se puede. Mejor desviarse antes.",
          ],
          trans: [
            "2...Nc6 3.Nf3 f6 es el gambito Soller",
            "2...d6 es el gambito Blackburne–Hartlaub (capítulo 3)",
          ],
          traps: [
            [
              "d4 e5 dxe5 Nc6 Nf3 Qe7 Bf4 Qb4+ Bd2 Qxb2 Bc3 Bb4 Qd2 Bxc3 Qxc3 Qc1#",
              "La celada clásica: 6.Bc3?? Bb4! y, si 7.Qd2 Bxc3 8.Qxc3, 8...Qc1 es mate. Es el mate en ocho del gambito.",
            ],
          ],
          games: [
            [
              "Korchnoi–Koning, simultánea de 1978: miniatura con 4.Nc3 Nxe5 5.Nd5 y 8.Bg5",
              "Wikipedia: Englund Gambit",
            ],
          ],
          sources: [
            ["engine", "Stockfish 19, profundidad 18"],
            ["database", "Chess Cloud Database (chessdb.cn)", "https://www.chessdb.cn/"],
            [
              "book",
              "Wikipedia: Englund Gambit (A40)",
              "https://en.wikipedia.org/wiki/Englund_Gambit",
            ],
          ],
          conf: "D",
        },
      ],
      [
        "4.Qd5!? la variante de Estocolmo",
        "El blanco conserva el peón con la dama en d5. El negro suele jugar ...f6: tras 5.exf6 Nxf6 gana tiempos contra la dama y ocupa el centro con ...d5. Compensación parcial: el blanco sigue mejor.",
        "d4 e5 dxe5 Nc6 Nf3 Qe7 Qd5 f6 exf6 Nxf6 Qb3 d5",
        {
          keys: [8],
          plans: [
            "Desarrollar con g3 y Bg2 o Bg5, enrocar y conservar el peón.",
            "...Bf5 o ...Be6 y enroque largo, con juego rápido de piezas.",
          ],
          sources: [
            ["engine", "Stockfish 19, profundidad 18"],
            ["database", "Chess Cloud Database (chessdb.cn)", "https://www.chessdb.cn/"],
            [
              "book",
              "Wikipedia: Englund Gambit, variante de Estocolmo",
              "https://en.wikipedia.org/wiki/Englund_Gambit",
            ],
          ],
          conf: "C",
        },
      ],
      [
        "2...d6: el gambito Blackburne–Hartlaub",
        "En lugar de perseguir el peón, el negro lo entrega por desarrollo con ...Bxd6. La introdujo Henry Charlick a principios de la década de 1890. El blanco se queda con un peón de más y alguna ventaja.",
        "d4 e5 dxe5 d6 exd6 Bxd6 Nf3 Nf6 Bg5",
        {
          alts: [
            [
              "3.Nf3 Bg4 4.Bg5!, la refutación de esta variante",
              "d4 e5 dxe5 d6 Nf3 Bg4 Bg5 Qd7 exd6 Bxd6 Nbd2",
              "Si el blanco no toma en d6 y desarrolla, Bg5 molesta a la dama. Tras Nbd2 la teoría habla de una ventaja blanca grande.",
            ],
          ],
          keys: [5],
          plans: [
            "Nc3, e3 y enroque: el peón de más decide si no hay errores.",
            "...Nc6, ...Bg4 y enroque largo; buscar ataque antes del final.",
          ],
          sources: [
            ["engine", "Stockfish 19, profundidad 18"],
            ["database", "Chess Cloud Database (chessdb.cn)", "https://www.chessdb.cn/"],
            [
              "book",
              "Wikipedia: Englund Gambit, Blackburne–Hartlaub",
              "https://en.wikipedia.org/wiki/Englund_Gambit",
            ],
          ],
          conf: "D",
        },
      ],
      [
        "4.Nc3: el blanco no cae en la trampa",
        "El blanco devuelve el peón a cambio de desarrollo y evita ...Qb4+. Recupera en e5, clava en b4 y enroca. Quedas algo peor, sin espacio, pero sin debilidades: es lo mejor que ofrece esta línea contra un rival informado.",
        "d4 e5 dxe5 Nc6 Nf3 Qe7 Nc3 Nxe5 Nxe5 Qxe5 e4 Bb4 Bd2 Nf6 Bd3 O-O O-O d6",
        {
          alts: [
            [
              "3...Nge7: el gambito Zilbermints",
              "d4 e5 dxe5 Nc6 Nf3 Nge7 Bg5 h6 Bh4 g5 Bg3 Bg7 e4 Ng6",
              "El caballo va a g6 para recuperar e5. Si el blanco clava, ...h6 y ...g5 lo echan, a costa de debilitar tu enroque.",
            ],
            [
              "2...f6: el gambito Soller",
              "d4 e5 dxe5 f6 exf6 Nxf6 Nf3 d5",
              "Ofreces un peón de verdad por desarrollo y la columna f. El blanco conserva la ventaja si juega con calma.",
            ],
          ],
          plans: ["f4 o Qe2, y usar el centro.", "...Bc5, ...Re8 y presión sobre e4."],
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, EXPANDED],
            [
              "database",
              "Lichess: nombres de aperturas",
              "https://github.com/lichess-org/chess-openings",
              EXPANDED,
            ],
            ["book", "Wikipedia: Englund Gambit", "https://en.wikipedia.org/wiki/Englund_Gambit"],
          ],
          conf: "B",
        },
      ],
      [
        "Si el blanco no toma en e5",
        "Entonces la apertura ha cumplido. Contra 2.e4 toma en d4: se llega a la Apertura del Centro, donde ...Nc6 y ...Nf6 ganan tiempos a la dama y ...Bb4 presiona e4. Igualas sin esfuerzo.",
        "d4 e5 e4 exd4 Qxd4 Nc6 Qe3 Nf6 Nc3 Bb4 Bd2 O-O",
        {
          alts: [
            [
              "2.d5 Bc5",
              "d4 e5 d5 Bc5 e4 d6 Nf3 Nf6 Bd3 O-O O-O c6 c4",
              "El alfil ocupa la diagonal que el blanco ha dejado. ...d6, ...Nf6 y ...c6 discuten el centro.",
            ],
            [
              "2.Nf3 e4",
              "d4 e5 Nf3 e4 Nfd2 d5 c4 c6 Nc3 Nf6 e3 Bd6",
              "El caballo retrocede a d2. ...d5 y ...c6 sostienen la cuña y ...Bd6 apunta a h2.",
            ],
          ],
          plans: [
            "Desarrollo tranquilo y espacio en el ala de dama.",
            "...Re8, ...d6 y presión sobre e4.",
          ],
          trans: ["2.e4 exd4 3.Qxd4 es la Apertura del Centro"],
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
    id: "traxler",
    name: "Traxler: contraataque sobre f2",
    category: "black",
    side: "black",
    levels: ["intermediate", "advanced"],
    elo: "900–2000",
    tags: ["Fried Liver", "contraataque", "trampas", "C57"],
    summary:
      "La respuesta más agresiva contra 4.Ng5: ...Bc5 ignora la amenaza sobre f7 y ataca f2. El blanco conserva ventaja con 5.Bxf7+ y 6.Bd5, pero el negro tiene mucho juego práctico.",
    chapters: [
      [
        "5.Bxf7+ y 6.Bd5!, la mejor del blanco",
        "El blanco gana un peón y evita el sacrificio en f2: es lo que prefieren los maestros. Tras 5...Ke7 el alfil debe retirarse, porque ...h6 amenaza ganar pieza; 6.Bd5 presiona c6. El negro responde ...Rf8 y ...d6 y va un poco por delante en desarrollo.",
        "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Bc5 Bxf7+ Ke7 Bd5 Rf8 O-O d6 Nf3",
        {
          alts: [
            [
              "8...Nd4 en lugar de 8...Bg4",
              "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Bc5 Bxf7+ Ke7 Bd5 Rf8 O-O d6 Nf3 Nd4",
              "El caballo salta al centro y ataca f3 y c2. Si el blanco lo cambia, el alfil de c5 gana actividad.",
            ],
          ],
          keys: [10],
          plans: [
            "c3 y d4, o Bxc6 seguido de d3 y Nbd2; conservar el peón y aprovechar el rey de e7.",
            "...Bg4, ...Nd4 y ...Qe8-g6 o -h5 con presión sobre f3 y f2.",
          ],
          trans: [
            "5.Nxf7 es el capítulo 3",
            "4...d5 en lugar de 4...Bc5 lleva al curso Fegatello: sacrificio en f7",
          ],
          sources: [
            ["engine", "Stockfish 19, profundidad 18"],
            ["database", "Chess Cloud Database (chessdb.cn)", "https://www.chessdb.cn/"],
            [
              "book",
              "Wikipedia: Traxler Counterattack (C57)",
              "https://en.wikipedia.org/wiki/Traxler_Counterattack",
            ],
          ],
          conf: "B",
        },
      ],
      [
        "6.Bb3 y la defensa ...Qe8",
        "Si el blanco retira el alfil a b3, el negro juega ...Qe8 para llevar la dama a g6 o h5, y desarrolla con ...d6 y ...Bg4. El blanco sigue con ventaja, pero debe defenderse con cuidado.",
        "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Bc5 Bxf7+ Ke7 Bb3 Qe8 d3 d6 Be3 Bg4",
        {
          keys: [8, 12],
          plans: [
            "Cambiar el alfil de c5 con Be3, jugar f3 o Qd2 y enrocar largo.",
            "...Nd4, ...Rf8 y ...Qh5: todas las piezas contra el rey y f2.",
          ],
          sources: [
            ["engine", "Stockfish 19, profundidad 18"],
            ["database", "Chess Cloud Database (chessdb.cn)", "https://www.chessdb.cn/"],
            [
              "book",
              "Wikipedia: Traxler Counterattack, 6.Bb3",
              "https://en.wikipedia.org/wiki/Traxler_Counterattack",
            ],
          ],
          conf: "B",
        },
      ],
      [
        "5.Nxf7: el contraataque real",
        "Si el blanco toma en f7, el negro entrega el alfil en f2 y saca al rey. Lo mejor es 6.Kf1: el negro juega ...Qe7 y ...d5 y tiene un ataque fuerte por la torre. También existe 6.Kxf2, que lleva a ...Nxe4+ y ...Qh4 con complicaciones enormes.",
        "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Bc5 Nxf7 Bxf2+ Kf1 Qe7 Nxh8 d5",
        {
          alts: [
            [
              "6.Ke2?? Nd4+, el error que pierde",
              "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Bc5 Nxf7 Bxf2+ Ke2 Nd4+ Kd3 b5",
              "El rey blanco acaba cazado por todo el ejército negro. Es la línea de la partida Reinisch–Traxler (1890).",
            ],
            [
              "6.Kxf2 Nxe4+, el rey acepta el reto",
              "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Bc5 Nxf7 Bxf2+ Kxf2 Nxe4+ Kg1 Qh4 g3 Nxg3",
              "Kg1 y Ke3 son las mejores casillas. Tras ...Qh4 y ...Nxg3 el blanco no debe precipitarse a tomar la torre de h8 sin calcular.",
            ],
          ],
          keys: [10, 12],
          plans: [
            "exd5 y d6 para abrir líneas propias, devolver material y poner el rey a salvo.",
            "...Nd4, ...Bh4 o ...Bg4+ y ...O-O-O: el rey de f1 y el caballo de h8 son los objetivos.",
          ],
          traps: [
            [
              "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Bc5 Nxf7 Bxf2+ Ke2 Nd4+ Kd3 b5 Bb3 Nxe4 Nxd8 Nc5+ Kc3 Ne2+ Qxe2 Bd4+ Kb4 a5+ Kxb5 Ba6+ Kxa5 Bd3+ Kb4 Na6+ Ka4 Nb4+ Kxb4 c5#",
              "La caza del rey de la partida Reinisch–Traxler (Hostouň, 1890): el negro entrega la dama y casi todas sus piezas y termina dando mate con el peón de c. 6.Ke2?? es el error.",
            ],
          ],
          games: [
            [
              "J. Reinisch–Karel Traxler, Hostouň 1890 (0-1): la partida que da nombre a la variante",
              "Wikipedia: Traxler Counterattack",
            ],
          ],
          sources: [
            ["engine", "Stockfish 19, profundidad 18"],
            ["database", "Chess Cloud Database (chessdb.cn)", "https://www.chessdb.cn/"],
            [
              "book",
              "Wikipedia: Traxler Counterattack, 5.Nxf7",
              "https://en.wikipedia.org/wiki/Traxler_Counterattack",
            ],
          ],
          conf: "B",
        },
      ],
      [
        "Si el blanco duda: 5.d4 y 5.O-O",
        "5.d4 tapa la diagonal del alfil. ...d5 contesta en el centro, y si el blanco insiste en Nxf7, ...Qe7 y ...Bg4 desarrollan ganando tiempos. Con f3 el blanco abre su propio rey: toma en d5 y prepara ...Qh4+.",
        "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Bc5 d4 d5 Bxd5 Nxd4 Nxf7 Qe7 Nxh8 Bg4 f3 Nxd5",
        {
          alts: [
            [
              "6.exd5 Nxd4",
              "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Bc5 d4 d5 exd5 Nxd4 O-O Bg4 Qe1 O-O",
              "El caballo domina el centro. Enroca después de ...Bg4: el blanco no llega a tiempo a f7.",
            ],
            [
              "5.O-O O-O",
              "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Bc5 O-O O-O d3 h6 Nf3 d6",
              "El blanco no aprovecha su oportunidad. Enroca tú también y ...h6 echa al caballo con igualdad.",
            ],
          ],
          plans: [
            "Volver al plan seguro: Bxf7+ y Bd5, que era la mejor respuesta en la jugada cinco.",
            "...Qh4+, enroque largo y ataque contra el rey.",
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
        "Aceptar todo: 6.Kxf2 y el jaque perpetuo",
        "El rey toma y ...Nxe4+ lo saca de casa. Contra 7.Kg1, ...Qh4 amenaza mate en f2 y ...Nxg3 abre el enroque. El blanco puede salvarse con jaque perpetuo, pero si juega a ganar con Qh5 se encuentra con ...d5 y ...Nb4.",
        "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Bc5 Nxf7 Bxf2+ Kxf2 Nxe4+ Kg1 Qh4 g3 Nxg3 hxg3 Qxg3+ Kf1 Rf8 Qh5 d5 Bxd5 Nb4",
        {
          alts: [
            [
              "7.Ke3: el rey camina",
              "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Bc5 Nxf7 Bxf2+ Kxf2 Nxe4+ Ke3 Qh4 g3 Nxg3 hxg3 Qd4+ Kf3 O-O Rh4 e4+ Kg2 Qxc4",
              "El blanco se queda en el centro. Los jaques en h4 y d4 lo persiguen, y enrocar activa la torre en la columna f.",
            ],
          ],
          plans: [
            "Buscar el perpetuo o devolver material a tiempo.",
            "No detener el ataque: cada jugada debe ser jaque o amenaza.",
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
    id: "alekhine",
    name: "Alekhine: provocar el centro",
    category: "black",
    side: "black",
    levels: ["intermediate"],
    elo: "900–2000",
    tags: ["1...Nf6", "caballo agresivo", "offbeat"],
    summary:
      "Provocación desde la primera jugada: el caballo invita al blanco a avanzar sus peones, y el negro ataca después ese centro.",
    chapters: [
      [
        "La variante Moderna: 4.Nf3 dxe5",
        "Con 4.Nf3 el blanco sostiene e5 sin avanzar más peones. El negro cambia en e5 y juega ...c6 y ...Bf5, un esquema sólido parecido a la Caro-Kann. Después ...Nd7 cuestiona el caballo de e5.",
        "e4 Nf6 e5 Nd5 d4 d6 Nf3 dxe5 Nxe5 c6 Be2 Bf5",
        {
          plans: [
            "Enroque, c4 y Nc3 o Bf3 con más espacio.",
            "...Nd7 para cambiar el caballo de e5, ...e6 y ...Be7 con enroque.",
          ],
        },
      ],
      [
        "El ataque de los Cuatro Peones",
        "La línea más ambiciosa del blanco: cuatro peones en el centro. El negro cambia en e5 y ataca d4 con ...Nc6, ...Bf5 o ...Bg4 y ...e6. Si el centro resiste, el blanco está mejor; si cae, gana el negro.",
        "e4 Nf6 e5 Nd5 d4 d6 c4 Nb6 f4 dxe5 fxe5 Nc6",
        {
          plans: [
            "Be3, Nc3 y Nf3 para sostener d4 y avanzar d5.",
            "...Bf5, ...e6 y ...Be7, y ...f6 o ...Nb4 contra el centro.",
          ],
        },
      ],
      [
        "La variante del Cambio: 5.exd6",
        "El blanco cambia y conserva algo de espacio. Con ...cxd6 tienes más peones centrales. En la variante Voronezh el blanco prepara c5 con Rc1 y b3: contesta ...e5 a tiempo y acepta el cambio de damas.",
        "e4 Nf6 e5 Nd5 d4 d6 c4 Nb6 exd6 cxd6 Nc3 g6 Be3 Bg7 Rc1 O-O b3 e5 dxe5 dxe5 Qxd8 Rxd8",
        {
          alts: [
            [
              "5...exd6: la estructura simétrica",
              "e4 Nf6 e5 Nd5 d4 d6 c4 Nb6 exd6 exd6 Nc3 Be7 Bd3 O-O Nge2 Nc6",
              "Más sólida. ...Be7, enroque y ...Nc6; luego ...Bg4 o ...Bf6 atacan d4.",
            ],
          ],
          plans: [
            "c5 y presión sobre el caballo de b6 y la columna d.",
            "...Nc6, ...Be6 y ...f5; el alfil de g7 mira a c3.",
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
              "Wikipedia: Alekhine's Defence",
              "https://en.wikipedia.org/wiki/Alekhine%27s_Defence",
              EXPANDED,
            ],
          ],
          conf: "B",
        },
      ],
      [
        "El ataque de los Dos Peones: 3.c4 y 4.c5",
        "El caballo vuelve a d5 y ya nadie lo puede echar con peones. Cambia en c3 y golpea con ...d6: el blanco pierde su punta de lanza en e5 y ...Qe7 molesta por la columna e.",
        "e4 Nf6 e5 Nd5 c4 Nb6 c5 Nd5 Nc3 Nxc3 dxc3 d6 cxd6 exd6 Bf4 Qe7",
        {
          alts: [
            [
              "5.Bc4 e6",
              "e4 Nf6 e5 Nd5 c4 Nb6 c5 Nd5 Bc4 e6 Nc3 Nxc3 dxc3 Nc6 Bf4 Bxc5",
              "El blanco entrega c5 por desarrollo. Toma: ...Bxc5 deja un peón de más a cambio de cuidar g7.",
            ],
            [
              "3.Nc3 Nxc3",
              "e4 Nf6 e5 Nd5 Nc3 Nxc3 dxc3 d6 Nf3 Nc6 Bb5 Bd7",
              "Cambia y ataca e5 con ...d6 y ...Nc6. ...Bd7 deshace la clavada.",
            ],
          ],
          plans: ["Bd3, Nf3 y ataque en el ala de rey.", "...dxe5 o ...Nc6 y enroque largo."],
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
      [
        "Contra 2.Nc3 y 2.d3",
        "Si el blanco defiende e4 en vez de avanzar, ...d5 iguala enseguida. El caballo pasa de d5 a b6, ...Nc6 y ...Bf5 desarrollan y el alfil sale antes de cerrar con ...e6.",
        "e4 Nf6 Nc3 d5 exd5 Nxd5 Bc4 Nb6 Bb3 Nc6 Nf3 Bf5 d4 e6",
        {
          alts: [
            [
              "3.e5 Nfd7: a la Francesa",
              "e4 Nf6 Nc3 d5 e5 Nfd7 d4 e6 f4 c5 Nf3 Nc6",
              "El blanco avanza y tú contestas con ...e6 y ...c5: es la Francesa Steinitz.",
            ],
            [
              "2.d3 e5",
              "e4 Nf6 d3 e5 Nf3 Nc6 Be2 d5",
              "Una apertura tranquila. Con ...Nc6 y ...d5 ocupas el centro antes que el blanco.",
            ],
          ],
          plans: ["d5 o a4 para ganar espacio.", "...Be7, enroque y presión sobre d4."],
          trans: ["2.Nc3 d5 3.e5 Nfd7 4.d4 e6 es la Defensa Francesa"],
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
  course({
    id: "albin",
    name: "Albin: la cuña en d4",
    category: "black",
    side: "black",
    levels: ["intermediate"],
    elo: "800–1900",
    tags: ["1...d5", "gambito", "QGD", "D08"],
    summary:
      "...e5 contra el Gambito de Dama: el peón de d4 se convierte en una cuña que molesta al blanco. Con juego exacto el blanco queda claramente mejor, así que el gambito vive de la sorpresa y de sus trampas.",
    chapters: [
      [
        "La cuña en d4 y la línea principal 5.g3",
        "El peón de d4 divide el campo blanco. La teoría considera 5.g3 el intento más seguro de ventaja: Bg2, Nbd2 y enroque. El negro responde ...Be6, ...Qd7, enroque largo y ...Bh3 para atacar.",
        "d4 d5 c4 e5 dxe5 d4 Nf3 Nc6 g3 Be6 Nbd2 Qd7 Bg2 O-O-O O-O Bh3",
        {
          alts: [
            [
              "5.Nbd2 f6, la variante Janowski",
              "d4 d5 c4 e5 dxe5 d4 Nf3 Nc6 Nbd2 f6",
              "El negro ataca e5 de inmediato para abrir líneas; si el blanco toma en f6, gana un peón a cambio de darle desarrollo.",
            ],
            [
              "4.e4, la variante Spassky",
              "d4 d5 c4 e5 dxe5 d4 e4 Nc6 Nf3 Bg4",
              "El blanco evita la celada de Lasker y sostiene e5. El negro desarrolla con ...Nc6 y ...Bg4 y su peón pasado de d4 le da juego.",
            ],
          ],
          keys: [7, 15],
          plans: [
            "Qa4 o b4 contra el enroque largo, Nb3 para atacar d4.",
            "...Bxg2, ...h5-h4 y ...Nge7-g6 para recuperar e5 y atacar.",
          ],
          trans: ["Está emparentado con el gambito Englund (1.d4 e5), que es objetivamente peor"],
          games: [
            [
              "Lasker–Albin, Nueva York 1893: la partida que dio nombre a la apertura. Lasker ganó el torneo con 13 de 13",
              "Wikipedia: Albin Countergambit y Adolf Albin",
            ],
            [
              "Cavallotti–Salvioli, Milán 1881: primera aparición conocida de 2...e5",
              "Wikipedia: Albin Countergambit",
            ],
          ],
          sources: [
            ["engine", "Stockfish 19, profundidad 18"],
            ["database", "Chess Cloud Database (chessdb.cn)", "https://www.chessdb.cn/"],
            [
              "book",
              "Wikipedia: Albin Countergambit (D08–D09)",
              "https://en.wikipedia.org/wiki/Albin_Countergambit",
            ],
          ],
          conf: "B",
        },
      ],
      [
        "5.a3: la partida tranquila",
        "Con 5.a3 el blanco impide ...Bb4+ y prepara b4 y Bb2 contra el peón de d4. El negro lleva el caballo a g6 para recuperar e5 y frena el flanco con ...a5. El blanco conserva una ventaja clara, pero la posición es jugable.",
        "d4 d5 c4 e5 dxe5 d4 Nf3 Nc6 a3 Nge7 b4 Ng6 Bb2 a5 b5 Ncxe5 Nxe5 Nxe5 e3 Be6",
        {
          keys: [11],
          plans: [
            "b4 y Bb2 para atacar d4, e3 en el momento justo y espacio en el flanco de dama.",
            "...Nge7-g6 para recuperar e5, ...a5 contra b4 y ...Be6 con presión sobre c4.",
          ],
          sources: [
            ["engine", "Stockfish 19, profundidad 18"],
            ["database", "Chess Cloud Database (chessdb.cn)", "https://www.chessdb.cn/"],
            [
              "book",
              "Wikipedia: Albin Countergambit, 5.a3",
              "https://en.wikipedia.org/wiki/Albin_Countergambit",
            ],
          ],
          conf: "B",
        },
      ],
      [
        "La celada de Lasker: 4.e3?",
        "La joya del Albin. Si el blanco ataca d4 con 4.e3, el negro responde ...Bb4+ y ...dxe3. Tomar el alfil con 6.Bxb4?? pierde: ...exf2+ y ...fxg1=N+!, y la coronación en caballo da jaque y gana la dama.",
        "d4 d5 c4 e5 dxe5 d4 e3 Bb4+ Bd2 dxe3 Bxb4 exf2+ Ke2 fxg1=N+ Rxg1 Bg4+ Kf2 Bxd1",
        {
          keys: [8, 16],
          plans: [
            "Evitar 4.e3 y jugar 4.Nf3. Si ya está en el tablero, 6.fxe3 es el mal menor.",
            "...Bb4+ y ...dxe3 siempre que el blanco juegue e3; luego ...exf2+ y ...fxg1=N+.",
          ],
          traps: [
            [
              "d4 d5 c4 e5 dxe5 d4 e3 Bb4+ Bd2 dxe3 Bxb4 exf2+ Ke2 fxg1=N+ Rxg1 Bg4+ Kf2 Bxd1",
              "Coronar en caballo es obligado: si el negro pide dama con 7...fxg1=Q, 8.Qxd8+ Kxd8 9.Rxg1 deja la partida igualada en material. Con el caballo hay jaque, y ...Bg4+ gana la dama.",
            ],
          ],
          games: [
            [
              "Lleva el nombre de Emanuel Lasker, aunque el primero en señalarla fue Serafino Dubois",
              "Wikipedia: Albin Countergambit, Lasker Trap",
            ],
          ],
          sources: [
            ["engine", "Stockfish 19, profundidad 18"],
            ["database", "Chess Cloud Database (chessdb.cn)", "https://www.chessdb.cn/"],
            [
              "book",
              "Wikipedia: Albin Countergambit, Lasker Trap",
              "https://en.wikipedia.org/wiki/Albin_Countergambit",
            ],
            [
              "book",
              "Wikipedia: Lasker Trap",
              "https://en.wikipedia.org/wiki/Albin_Countergambit,_Lasker_Trap", RECHECKED,
            ],
          ],
          conf: "A",
        },
      ],
      [
        "5.Nbd2: atacar la cuña por el lado",
        "El caballo va a b3 para atacar d4. No lo defiendas con la dama: ...Nge7-f5 lo sostiene. Si el blanco ataca el caballo con e4, toma al paso. El final te deja un peón menos y buena actividad.",
        "d4 d5 c4 e5 dxe5 d4 Nf3 Nc6 Nbd2 Nge7 Nb3 Nf5 e4 dxe3 Qxd8+ Nxd8",
        {
          alts: [
            [
              "5...Bg4: cambiar un atacante",
              "d4 d5 c4 e5 dxe5 d4 Nf3 Nc6 Nbd2 Bg4 h3 Bxf3 Nxf3 Bb4+ Bd2 Qe7",
              "Eliminas el caballo que presiona d4. El jaque en b4 y ...Qe7 recuperan e5 o preparan el enroque largo.",
            ],
          ],
          plans: [
            "Bxe3, enroque largo y conservar el peón de más.",
            "...Ne6, ...Bd7 y piezas activas en las columnas centrales.",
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
              "Wikipedia: Albin Countergambit",
              "https://en.wikipedia.org/wiki/Albin_Countergambit",
            ],
          ],
          conf: "B",
        },
      ],
      [
        "Si el blanco no toma en e5",
        "3.e3 evita la cuña. Cambia en d4, desarrolla con ...Nf6 y ...Bb4 y espera a que el alfil salga para tomar en c4: el blanco pierde un tiempo y queda con un peón aislado en d4.",
        "d4 d5 c4 e5 e3 exd4 exd4 Nf6 Nc3 Bb4 Nf3 O-O Be2 dxc4 Bxc4 Bg4",
        {
          alts: [
            [
              "3.Nc3 exd4 4.Qxd4",
              "d4 d5 c4 e5 Nc3 exd4 Qxd4 Nc6 Qxd5 Be6 Qxd8+ Rxd8",
              "La dama sale pronto. ...Nc6 la ataca y ...Be6 obliga a cambiar damas con igualdad.",
            ],
            [
              "3.cxd5 Qxd5",
              "d4 d5 c4 e5 cxd5 Qxd5 dxe5 Qxd1+ Kxd1 Nc6",
              "El blanco cambia todo en el centro. Sin damas, ...Nc6 recupera e5.",
            ],
          ],
          plans: ["Bg5, Re1 y piezas activas.", "...Nc6, ...Bxc3 y presión sobre d4."],
          trans: ["3.e3 exd4 4.exd4 es una Francesa del Cambio con c4"],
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
              "Wikipedia: Albin Countergambit",
              "https://en.wikipedia.org/wiki/Albin_Countergambit",
            ],
          ],
          conf: "B",
        },
      ],
    ],
  }),
  course({
    id: "four-knights-sicilian",
    name: "Siciliana de los Cuatro Caballos",
    category: "black",
    side: "black",
    levels: ["intermediate"],
    elo: "900–2000",
    tags: ["Siciliana", "Cuatro Caballos", "desarrollo"],
    summary:
      "La Siciliana de los Cuatro Caballos: ...e6, ...Nf6 y ...Nc6 desarrollan rápido y evitan mucha teoría. El blanco solo tiene dos intentos serios: 6.Ndb5 y 6.Nxc6.",
    chapters: [
      [
        "6.Ndb5 Bb4: la línea principal",
        "El caballo salta a b5 y amenaza entrar en d6. ...Bb4 lo resuelve: tras a3 el negro cambia en c3 y juega ...d5. Queda con un peón aislado, pero desarrollado y sin problemas; el blanco tiene la pareja de alfiles.",
        "e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nf6 Nc3 Nc6 Ndb5 Bb4 a3 Bxc3+ Nxc3 d5 exd5 exd5 Bd3 O-O O-O",
        {
          alts: [
            [
              "6...d6: hacia la Sveshnikov",
              "e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nf6 Nc3 Nc6 Ndb5 d6 Bf4 e5 Bg5 a6 Na3 b5",
              "Con ...d6 y ...e5 se transpone a la Sveshnikov, con un juego más complejo y mucha más teoría.",
            ],
            [
              "7.Bf4 Nxe4: la réplica aguda",
              "e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nf6 Nc3 Nc6 Ndb5 Bb4 Bf4 Nxe4 Qf3 d5 O-O-O",
              "El blanco entrega el peón de e4 para dar jaque en c7 con ataque. El negro debe conocer las jugadas antes de entrar.",
            ],
          ],
          plans: [
            "Bg5 y Re1 con presión sobre d5; la pareja de alfiles se nota en el final.",
            "...d4 para fijar el centro y ganar espacio, ...Re8 y ...Bg4 con piezas activas.",
          ],
          trans: [
            "También se llega desde 2...Nc6 3.d4 cxd4 4.Nxd4 Nf6 5.Nc3 e6",
            "6...d6 7.Bf4 e5 8.Bg5 transpone a la Sveshnikov",
          ],
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, RECHECKED],
            [
              "database",
              "Lichess chess-openings: B45 Sicilian Defense: Four Knights Variation",
              "https://github.com/lichess-org/chess-openings", RECHECKED,
            ],
            ["book", "Hercules Chess: Four Knights Variation", "https://herculeschess.com/?p=1180", RECHECKED],
          ],
          conf: "C",
        },
      ],
      [
        "6.Nxc6 bxc6 7.e5: el intento crítico",
        "El blanco cambia en c6 y gana espacio con e5; el caballo se dirige a d6. El negro ataca con ...Qc7 y ...Qb6 para provocar debilidades, da jaque en b4 y deja al rey blanco en e2. Muy concreto: hay que saber las jugadas.",
        "e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nf6 Nc3 Nc6 Nxc6 bxc6 e5 Nd5 Ne4 Qc7 f4 Qb6 c4 Bb4+ Ke2 f5",
        {
          plans: [
            "Nf2 o Nd6+, Be3 y Kf3: consolidar el rey y usar el espacio.",
            "...Ba6, ...f5 y ...O-O con ...c5: abrir líneas contra el rey del centro.",
          ],
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, RECHECKED],
            [
              "database",
              "Lichess chess-openings: B45 Four Knights Variation, Exchange Variation",
              "https://github.com/lichess-org/chess-openings", RECHECKED,
            ],
            [
              "database",
              "Chess.com: Sicilian Defense, Four Knights Variation",
              "https://www.chess.com/openings/Sicilian-Defense-Four-Knights-Variation...11.Ke2-Ba6-12.Kf3-f5", RECHECKED,
            ],
          ],
          conf: "C",
        },
      ],
      [
        "6.Ndb5 d6: entrar en la Sveshnikov",
        "Si prefieres más lucha que con ...Bb4, ...d6 y ...e5 ganan espacio. Pierdes el control de d5, pero ...b5 encierra el caballo de a3 y ...Bg5 deja tu alfil fuera de la cadena de peones.",
        "e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nf6 Nc3 Nc6 Ndb5 d6 Bf4 e5 Bg5 a6 Na3 b5 Nd5 Be7 Bxf6 Bxf6 c3 O-O Nc2 Bg5",
        {
          plans: ["a4, Nce3 y dominar d5.", "...Ne7 para cambiar el caballo de d5, ...f5 y ...Rb8."],
          trans: ["Es la posición principal de la Siciliana Sveshnikov"],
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
              "Wikipedia: Sicilian Defence, Sveshnikov Variation",
              "https://en.wikipedia.org/wiki/Sicilian_Defence,_Sveshnikov_Variation",
              RECHECKED,
            ],
          ],
          conf: "B",
        },
      ],
      [
        "Contra 6.Be2, 6.g3 y 6.Be3",
        "El desarrollo tranquilo permite ...Bb4. Si el blanco enroca y deja e4, cámbialo por el caballo de c3 y toma. La dama blanca busca g7: ...Qf6 la defiende y ofrece el cambio.",
        "e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nf6 Nc3 Nc6 Be2 Bb4 O-O Bxc3 bxc3 Nxe4 Bd3 Nxc3 Qg4 Qf6",
        {
          alts: [
            [
              "6.g3 d5",
              "e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nf6 Nc3 Nc6 g3 d5 exd5 exd5 Bg2 Bg4",
              "El fianchetto deja sin defensa el centro. Cambia, acepta el peón aislado y activa el alfil en g4.",
            ],
            [
              "6.Be3 Bb4",
              "e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nf6 Nc3 Nc6 Be3 Bb4 Bd3 d5",
              "Atacas e4. Bd3 lo defiende y ...d5 abre la posición a tu favor en desarrollo.",
            ],
          ],
          plans: [
            "Compensación con los dos alfiles y la columna b.",
            "Conservar el peón y cambiar damas.",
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
        "Contra 6.a3, 5.Bd3 y 5.e5",
        "6.a3 impide ...Bb4 y cuesta un tiempo. Pasa a un Scheveningen: ...Be7, enroque y ...d6. Cambia en d4 y pon el alfil en c6, donde ataca e4.",
        "e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nf6 Nc3 Nc6 a3 Be7 Be2 O-O O-O d6 Be3 Bd7 f4 Nxd4 Bxd4 Bc6",
        {
          alts: [
            [
              "5.Bd3: defender sin Nc3",
              "e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nf6 Bd3 Nc6 Nxc6 dxc6 O-O e5",
              "...Nc6 obliga a decidir en d4. Si cambia, retoma con el peón de d y juega ...e5.",
            ],
            [
              "5.e5: el avance prematuro",
              "e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nf6 e5 Qa5+",
              "Recuerda el doble ataque: ...Qa5+ da jaque y gana el peón de e5.",
            ],
          ],
          plans: ["Qe1-g3 y f5.", "...b5-b4, ...Qa5 y presión sobre e4."],
          trans: ["Con ...Be7 y ...d6 se pasa a la Siciliana Scheveningen"],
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
    id: "anti-sicilian-black",
    name: "Siciliana: Alapin, Morra y Rossolimo",
    category: "black",
    side: "black",
    levels: ["intermediate"],
    elo: "900–2000",
    tags: ["Siciliana", "Alapin", "Rossolimo"],
    summary:
      "Un repertorio de Siciliana necesita respuestas a las líneas que evitan la abierta: Alapin, Smith-Morra, Rossolimo, la Cerrada, el ataque Grand Prix y el gambito de ala.",
    chapters: [
      [
        "Contra el Alapin",
        "Contra 2.c3, ...d5 es la respuesta más directa: el caballo blanco no puede atacar la dama desde c3. ...Nc6 y ...Bg4 presionan d4, y ...e6 completa el esquema.",
        "e4 c5 c3 d5 exd5 Qxd5 d4 Nc6 Nf3 Bg4 Be2 e6",
        {
          plans: [
            "h3 y c4 o c4 directamente para ganar tiempo sobre la dama.",
            "...cxd4 y ...Nf6 con juego contra el peón aislado de d4.",
          ],
        },
      ],
      [
        "Contra el Smith-Morra: declinar con 3...Nf6",
        "Una receta práctica es no aceptar el gambito: ...Nf6 ataca e4, y tras e5 Nd5 se llega a una Alapin igualada. El negro golpea e5 con ...d6 y evita el ataque que busca su rival.",
        "e4 c5 d4 cxd4 c3 Nf6 e5 Nd5 Nf3 Nc6 cxd4 d6",
        {
          plans: [
            "Bc4, enroque y exd6 para abrir el centro.",
            "...dxe5 o ...e6, ...Be7 y enroque; presión sobre d4.",
          ],
        },
      ],
      [
        "Contra el Rossolimo",
        "Con ...g6 el negro prepara el fianchetto. Si el blanco cambia en c6, ...dxc6 abre la columna d y la diagonal del alfil de c8 y deja la pareja de alfiles; el blanco jugará contra la estructura con d3, h3 y Nc3.",
        "e4 c5 Nf3 Nc6 Bb5 g6 Bxc6 dxc6 d3 Bg7",
        {
          plans: [
            "h3, Nc3, Be3 y Qd2 con ataque lento en el flanco de rey.",
            "...Nf6-d7-f8-e6 o ...e5 con ...Qe7: controlar d4 y usar los alfiles.",
          ],
        },
      ],
      [
        "Contra la Siciliana Cerrada: 2.Nc3 y g3",
        "El blanco no abre el centro y prepara f4-f5. Copia el fianchetto y controla d4: ...e6 y ...Nge7 frenan f5, y el caballo en d4 es tu mejor pieza.",
        "e4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 d3 d6 f4 e6 Nf3 Nge7 O-O O-O Be3 Nd4",
        {
          alts: [
            [
              "6.Be3 e5",
              "e4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 d3 d6 Be3 e5 Qd2 Nge7 Nge2 Nd4",
              "Cuando el alfil sale a e3, ...e5 fija d4. Después de ...Nge7 y ...Nd4 tienes un puesto permanente.",
            ],
          ],
          plans: ["Qd2, Bh6 y g4 con f5.", "...Rb8, ...b5-b4 y avance en el ala de dama."],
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
        "Contra el ataque Grand Prix: 3.f4",
        "El blanco quiere f5 y mate en el ala de rey. Contra Bc4, ...e6 quita la diagonal al alfil. Si sacrifica con f5, ...Nge7 y ...d5 le quitan todo el ataque y te dan el centro.",
        "e4 c5 Nc3 Nc6 f4 g6 Nf3 Bg7 Bc4 e6 f5 Nge7 fxe6 fxe6 O-O d5",
        {
          alts: [
            [
              "5.Bb5 Nd4",
              "e4 c5 Nc3 Nc6 f4 g6 Nf3 Bg7 Bb5 Nd4 O-O a6 Bd3 d6",
              "El caballo salta y el blanco no puede doblarte los peones. ...a6 echa al alfil y completas con ...d6.",
            ],
            [
              "2.f4 d5 3.exd5 Nf6",
              "e4 c5 f4 d5 exd5 Nf6",
              "El gambito de Tal: no recuperes con la dama. El caballo tomará en d5 con buen desarrollo.",
            ],
          ],
          plans: ["Qe1-h4, d3 y f5.", "...d5, ...O-O y ataque en el centro."],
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
        "Contra el gambito de ala, 2.Bc4 y 2.b3",
        "El blanco da un peón con 2.b4. Toma y contesta a a3 con ...d5: abres el centro antes de que él lo ocupe. ...e5 y los cambios en a3 te dejan con un juego cómodo y material igualado.",
        "e4 c5 b4 cxb4 a3 d5 exd5 Qxd5 Nf3 e5 axb4 Bxb4 Na3 Bxa3 Bxa3 Nc6",
        {
          alts: [
            [
              "2.Bc4 e6",
              "e4 c5 Bc4 e6 Nc3 Nc6 d3 Nf6 Nf3 d5",
              "Quitas la diagonal al alfil y preparas ...d5 con tiempo ganado.",
            ],
            [
              "2.b3 Nc6 3.Bb2 e5",
              "e4 c5 b3 Nc6 Bb2 e5 Bb5 Nge7 Nf3 f6",
              "Tapas la gran diagonal. ...Nge7 y ...f6 sostienen e5 de manera firme.",
            ],
          ],
          plans: ["Peones centrales y columna a.", "...Nf6, enroque y presión sobre e4 y c2."],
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
    id: "qgd",
    name: "Gambito de Dama rehusado",
    category: "black",
    side: "black",
    levels: ["intermediate", "advanced"],
    elo: "1000–2200",
    tags: ["1...d5", "QGD", "Janowski"],
    summary:
      "La defensa clásica contra 1.d4: la Janowski con 3...a6 y, con 3...Nf6, la Tartakower, la Catalana y la estructura del cambio con su ataque de minorías. Incluye el sistema con Bf4.",
    chapters: [
      [
        "La variante Janowski: 3...a6",
        "...a6 es una jugada útil: prepara ...dxc4 y ...b5 con expansión en el flanco de dama, y el alfil de c8 puede salir por b7. Si el blanco sigue con normalidad, el negro completa el desarrollo con ...Nf6, ...Be7 y enroque.",
        "d4 d5 c4 e6 Nc3 a6 Nf3 Nf6 Bg5 Be7 e3 O-O",
        {
          plans: [
            "Rc1 o cxd5 antes de que el negro tome en c4; Bd3 y enroque.",
            "...dxc4 y ...b5 con ...Bb7 y ...c5; o ...b6 si el blanco cambia en d5.",
          ],
        },
      ],
      [
        "Contra 4.cxd5: la estructura del cambio",
        "Si el blanco cambia en d5, el negro recupera con ...exd5 y el alfil de c8 sale a f5 sin problemas: esa es la ventaja de haber jugado ...a6 en lugar de ...Nf6. El blanco presiona b7 y d5 con Qb3.",
        "d4 d5 c4 e6 Nc3 a6 cxd5 exd5 Bf4 Nf6 e3 Bf5",
        {
          plans: [
            "Qb3 contra b7 y d5, Nge2 o Nf3 y el ataque de minorías.",
            "...Nc6 o ...c6, ...Bd6 y enroque; ocupar e4 con el caballo.",
          ],
        },
      ],
      [
        "Contra el sistema con Bf4",
        "Contra 4.Bf4 el negro puede ofrecer el cambio con ...Bd6: elimina el alfil activo y desarrolla con tiempo. Después ...c5 o ...e5 liberan el juego. Posición sólida, con ventaja blanca mínima.",
        "d4 d5 c4 e6 Nc3 Nf6 Bf4 Bd6 Bxd6 Qxd6 e3 O-O",
        {
          plans: [
            "Bd3, Nf3 y Rc1 con algo más de espacio.",
            "...c5 o ...Nbd7 y ...e5; ...b6 para sacar el alfil de c8.",
          ],
        },
      ],
      [
        "4.Bg5: la defensa Tartakower con ...b6",
        "Si el negro juega 3...Nf6, lo más frecuente es 4.Bg5. ...h6 pregunta al alfil y ...b6 resuelve el problema del alfil de c8, que sale a b7. Es una de las defensas más sólidas: tras los cambios el centro negro aguanta y la posición está prácticamente igualada.",
        "d4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 h6 Bh4 b6 Be2 Bb7 Bxf6 Bxf6 cxd5 exd5 O-O Nd7",
        {
          alts: [
            [
              "8.cxd5 Nxd5: simplificar",
              "d4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 h6 Bh4 b6 cxd5 Nxd5 Bxe7 Qxe7 Nxd5 exd5 Rc1 Be6",
              "El negro cambia dos pares de piezas y acepta peones colgantes o fijos en d5 y c5. ...Be6 los sostiene.",
            ],
            [
              "7.Bxf6: ceder el alfil",
              "d4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 h6 Bxf6 Bxf6 Rc1 c6 Bd3 Nd7 O-O dxc4 Bxc4 e5",
              "El blanco evita ...b6. El negro juega ...c6, ...Nd7 y ...dxc4 y libera la posición con ...e5.",
            ],
          ],
          plans: [
            "Presión en la columna c, Qb3 y b4 contra los peones centrales.",
            "...c5 con piezas activas; el alfil de f6 y el de b7 apuntan al centro.",
          ],
          traps: [
            [
              "d4 d5 c4 e6 Nc3 Nf6 Bg5 Nbd7 cxd5 exd5 Nxd5 Nxd5 Bxd8 Bb4+",
              "La trampa del elefante: con ...Nbd7 el peón de d5 parece perdido, pero si el blanco lo toma dos veces, ...Nxd5 entrega la dama y ...Bb4+ la recupera con una pieza de más.",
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
              "Wikipedia: Queen's Gambit Declined",
              "https://en.wikipedia.org/wiki/Queen%27s_Gambit_Declined", RECHECKED,
            ],
            [
              "book",
              "Wikipedia: Elephant Trap",
              "https://en.wikipedia.org/wiki/Queen%27s_Gambit_Declined,_Elephant_Trap", RECHECKED,
            ],
          ],
          conf: "B",
        },
      ],
      [
        "Contra la Catalana: g3 y Bg2",
        "El blanco pone el alfil en g2 y presiona d5 y b7. El negro toma en c4 cuando ya ha enrocado: el blanco recupera el peón con la dama, y ...a6 y ...b5 dan tiempo para colocar el alfil en b7. Desde e4 ese alfil molesta a la dama blanca.",
        "d4 d5 c4 e6 Nf3 Nf6 g3 Be7 Bg2 O-O O-O dxc4 Qc2 a6 Qxc4 b5 Qc2 Bb7 Bd2 Be4 Qc1 Bb7",
        {
          alts: [
            [
              "8.a4 Bd7: frenar ...b5",
              "d4 d5 c4 e6 Nf3 Nf6 g3 Be7 Bg2 O-O O-O dxc4 Qc2 a6 a4 Bd7 Qxc4 Bc6 Bg5 Bd5",
              "Si el blanco impide ...b5, el alfil va a c6 por d7 y discute la gran diagonal.",
            ],
            [
              "7.Ne5 Nc6!",
              "d4 d5 c4 e6 Nf3 Nf6 g3 Be7 Bg2 O-O O-O dxc4 Ne5 Nc6 Bxc6 bxc6 Nxc6 Qe8",
              "El negro devuelve el peón: Bxc6 rompe la estructura, pero el blanco se queda sin su mejor alfil y ...Qe8 ataca al caballo.",
            ],
          ],
          plans: [
            "Presión en la columna c y casilla c5; Rc1 y Nbd2-b3.",
            "...c5 en cuanto se pueda, ...Nbd7 y ...Be4 para cambiar el alfil de g2.",
          ],
          trans: ["También se llega con 1.Nf3 o 1.c4 y g3"],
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
        "El cambio clásico y el ataque de minorías",
        "Con ...Nf6 ya jugado, el cambio en d5 lleva a la estructura Carlsbad. El blanco avanza b4-b5 para debilitar c6: es el ataque de minorías. El negro frena con ...a5, coloca piezas en el ala de rey y usa la casilla e4.",
        "d4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bg5 Be7 e3 c6 Bd3 Nbd7 Qc2 O-O Nf3 Re8 O-O Nf8 Rab1 a5 a3 g6",
        {
          alts: [
            [
              "9.Nge2 y f3: el plan central",
              "d4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bg5 Be7 e3 c6 Bd3 Nbd7 Qc2 O-O Nge2 Re8 O-O Nf8 f3 Be6 Rad1 Rc8",
              "El blanco prepara e4 en lugar de b4. El negro presiona con ...Be6 y ...Rc8 y espera el avance para golpear con ...c5.",
            ],
            [
              "8...Nh5: cambiar alfiles",
              "d4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bg5 Be7 e3 c6 Qc2 Nbd7 Bd3 Nh5 Bxe7 Qxe7 Nge2 g6",
              "El negro cambia los alfiles de casillas negras y alivia la posición. ...g6 cubre f5.",
            ],
          ],
          plans: [
            "b4-b5 y presión sobre c6, o f3 y e4 si el caballo está en e2.",
            "...Ne4 o ...Ne6-g7 con ...Bf5 para cambiar el alfil de d3; ataque con piezas en el ala de rey.",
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
              "Wikipedia: Queen's Gambit Declined",
              "https://en.wikipedia.org/wiki/Queen%27s_Gambit_Declined", RECHECKED,
            ],
          ],
          conf: "B",
        },
      ],
    ],
  }),
  course({
    id: "dragon",
    name: "Siciliana Dragón",
    category: "black",
    side: "black",
    levels: ["intermediate", "advanced"],
    elo: "1000–2200",
    tags: ["Siciliana", "fianchetto", "Yugoslavo"],
    summary:
      "Alfil en g7, presión en la columna c y carrera de ataques contra el enroque largo blanco. El esquema se entiende rápido, pero las líneas críticas exigen memoria.",
    chapters: [
      [
        "El esquema Dragón",
        "El alfil de g7 apunta a d4 y al flanco de dama. ...Nc6 y enroque completan el esquema; después el negro elige entre la ruptura inmediata ...d5 y el plan de la columna c con ...Bd7 y ...Rc8.",
        "e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Be3 Bg7 f3 O-O Qd2 Nc6",
        {
          plans: [
            "Bc4 o enroque largo y h4-h5 con Bh6.",
            "...Bd7, ...Rc8 y ...Ne5-c4; sacrificio de calidad en c3 si abre al rey.",
          ],
        },
      ],
      [
        "Contra el Yugoslavo con 9.O-O-O: la ruptura ...d5",
        "Si el blanco enroca largo sin controlar d5 con Bc4, el negro rompe de inmediato con 9...d5. Entrega un peón en muchas líneas a cambio de abrir la diagonal de g7 y las columnas b y c contra el rey blanco.",
        "e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Be3 Bg7 f3 O-O Qd2 Nc6 O-O-O d5",
        {
          plans: [
            "exd5 y cambio en c6, o Qe1 y Kb1 para mantener la tensión.",
            "...bxc6, ...Rb8 y ...Qa5 o ...e5: actividad contra el rey de c1.",
          ],
        },
      ],
      [
        "La variante Clásica: 6.Be2",
        "Con Be2 y enroque corto el blanco no busca la carrera de ataques. El juego es posicional: el negro desarrolla con ...Nc6, ...Be6 y presión en la columna c, y espera el momento de ...d5.",
        "e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Be2 Bg7 O-O O-O Be3 Nc6",
        {
          plans: [
            "Nb3, f4 y Bf3, con control de d5.",
            "...Be6, ...Na5-c4 y ...Rc8; la ruptura ...d5 iguala.",
          ],
        },
      ],
      [
        "El Yugoslavo con 9.Bc4: la Topalov",
        "Es la línea más peligrosa. El blanco enroca largo y lanza h4-h5. ...Rc8 activa la torre, cambias en d4 y juegas ...b5: con ...a5-a4 atacas el alfil de b3 antes de que él abra la columna h.",
        "e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Be3 Bg7 f3 O-O Qd2 Nc6 Bc4 Bd7 O-O-O Rc8 Bb3 Nxd4 Bxd4 b5 h4 a5",
        {
          alts: [
            [
              "10.h4 h5: la Soltis",
              "e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Be3 Bg7 f3 O-O Qd2 Nc6 Bc4 Bd7 h4 h5 O-O-O Rc8 Bb3 Ne5",
              "Frenas el peón con el tuyo. El caballo va por e5 a c4 y gana tiempo: el blanco necesitará g4 para seguir.",
            ],
          ],
          plans: ["h5, Bh6 y mate por la columna h.", "...a4, ...Qa5 y sacrificio en c3."],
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
        "Contra el Levenfish: 6.f4",
        "El blanco prepara e5. La respuesta más limpia es ...Nc6: si cambia y avanza, el caballo va a d7 y recuperas con ...exd6. Quedan dos estructuras parecidas y un centro abierto sin peligro.",
        "e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 f4 Nc6 Nxc6 bxc6 e5 Nd7 exd6 exd6 Be3 Be7 Qd2 O-O",
        {
          alts: [
            [
              "6...Bg7: cuidado con 7.e5",
              "e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 f4 Bg7 e5 Nh5 Bb5+ Bd7 e6 fxe6 Nxe6 Bxc3+ bxc3 Qc8",
              "Entonces el caballo debe ir a h5. Tras los jaques y el golpe en e6, la posición es viva y hay que conocerla.",
            ],
          ],
          plans: [
            "Enroque largo y presión sobre d6 y c6.",
            "...Bf6, ...Rb8 y ...Nc5; juego en la columna b.",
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
        "Contra 6.g3 y 6.Bc4",
        "El alfil de g2 defiende e4 y mira a d5. Cambia caballos en d4 y desarrolla con ...Be6 y ...Rc8. El blanco colocará un caballo en d5: puedes cambiarlo cuando convenga.",
        "e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 g3 Nc6 Bg2 Nxd4 Qxd4 Bg7 O-O O-O Qd3 Be6 Nd5 Rc8",
        {
          alts: [
            [
              "6.Bc4 con h3",
              "e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Bc4 Bg7 h3 O-O O-O Nc6 Be3 Bd7",
              "Un desarrollo sin prisa. Enroca, ...Nc6 y ...Bd7; luego ...Ne5 o ...Nxd4 con ...Bc6.",
            ],
          ],
          plans: ["Bg5, Rfe1 y presión por la columna e.", "...Bxd5, ...Qa5 y columna c."],
          traps: [
            [
              "e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Be3 Ng4 Bb5+",
              "El error que hay que evitar contra 6.Be3: ...Ng4 parece ganar el alfil, pero Bb5+ obliga a tapar y el caballo de g4 cae. Primero ...Bg7 o ...Nc6.",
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
              "Wikipedia: Sicilian Defence, Dragon Variation",
              "https://en.wikipedia.org/wiki/Sicilian_Defence,_Dragon_Variation",
              EXPANDED,
            ],
          ],
          conf: "B",
        },
      ],
    ],
  }),
  course({
    id: "modern",
    name: "Moderna: ...g6 flexible",
    category: "black",
    side: "black",
    levels: ["intermediate"],
    elo: "900–2100",
    tags: ["1...g6", "fianchetto", "sistema"],
    summary:
      "Fianchetto contra casi cualquier primera jugada: se cede el centro para atacarlo después con piezas y peones. Flexible, a cambio de menos espacio.",
    chapters: [
      [
        "El esquema ...g6 y ...Bg7",
        "El alfil controla la diagonal larga. ...d6 y ...a6 preparan ...b5 y ...Bb7 sin definir todavía el caballo de g8. El blanco tiene más centro y algo de ventaja; el negro busca ...c5 o ...b4.",
        "e4 g6 d4 Bg7 Nc3 d6 f4 a6 Nf3 b5 Bd3 Bb7",
        {
          plans: [
            "Enroque, e5 y Be4, o Qe2 y f5 con juego en el centro.",
            "...Nd7, ...c5 y ...b4 contra e4; ...Nf6 o ...Nh6 más tarde.",
          ],
        },
      ],
      [
        "Contra 4.f4: golpear con ...c5",
        "Con f4 el blanco copia el ataque Austriaco. El negro responde ...c5 antes de que llegue e5: el cambio en d4 abre la diagonal de g7 y ...Nc6 presiona al caballo. Se parece a un Dragón con f4 ya jugado. Posición equilibrada.",
        "e4 g6 d4 Bg7 Nc3 d6 f4 c5 Nf3 cxd4 Nxd4 Nc6",
        {
          plans: [
            "Be3 y Nf3 o Nb3, enroque y f5 con cuidado.",
            "...Nxd4, ...Qb6 y ...Nf6: presión sobre d4 y b2.",
          ],
        },
      ],
      [
        "Contra 4.Be3 y Qd2: el Tigre",
        "El blanco quiere cambiar tu alfil con Bh6. No enroques todavía: ...a6 y ...b5 atacan en el ala de dama y ...Nd7 prepara ...Nb6 y ...c5. Mientras tu rey siga en el centro, h4 no tiene blanco claro.",
        "e4 g6 d4 Bg7 Nc3 d6 Be3 a6 Qd2 Nd7 f3 b5 h4 Ngf6 O-O-O Nb6",
        {
          alts: [
            [
              "4.Bg5: otra salida",
              "e4 g6 d4 Bg7 Nc3 d6 Bg5 a6 Nf3 b5 Bd3 Bb7",
              "El alfil presiona e7. Sigue con ...a6 y ...b5; ...Bb7 ataca e4 y ...h6 molesta cuando convenga.",
            ],
          ],
          plans: ["h5, Bh6 y Kb1.", "...b4, ...Bb7 y ...c5; enroque largo o rey en el centro."],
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
              "Wikipedia: Modern Defense",
              "https://en.wikipedia.org/wiki/Modern_Defense",
              EXPANDED,
            ],
          ],
          conf: "B",
        },
      ],
      [
        "Contra 3.c4: ...Nc6 y ...e5",
        "El blanco ocupa todo el centro. La Kotov lo obliga a cerrarlo: con ...Nc6 y ...e5 llega d5 y el caballo retrocede a e7, lista la ruptura ...f5. Es una India de Rey con el caballo de g8 aún flexible.",
        "e4 g6 d4 Bg7 c4 d6 Nc3 Nc6 Be3 e5 d5 Nce7 Qd2 f5 f3 Nf6",
        {
          alts: [
            [
              "4.Nf3 Bg4",
              "e4 g6 d4 Bg7 c4 d6 Nf3 Bg4 Be2 Nc6 d5 Bxf3 Bxf3 Nd4",
              "Cambia el alfil por el defensor de d4 y salta a esa casilla con el caballo: todas tus piezas dominan casillas oscuras.",
            ],
          ],
          plans: ["c5 y juego en el ala de dama.", "...O-O, ...f4 y ...g5."],
          trans: ["Se parece a la India de Rey: el plan con ...f5 es el mismo"],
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
              "Wikipedia: Modern Defense",
              "https://en.wikipedia.org/wiki/Modern_Defense",
              EXPANDED,
            ],
          ],
          conf: "B",
        },
      ],
      [
        "Contra Nf3 y Be2: pasar a la Pirc",
        "Contra un desarrollo sencillo, lo más simple es ...Nf6 y enrocar. ...c6 controla d5 y prepara ...b5; a4 lo impide, así que cambias de plan: ...Nbd7 y ...e5 ganan tu parte del centro.",
        "e4 g6 d4 Bg7 Nf3 d6 Be2 Nf6 Nc3 O-O O-O c6 a4 Nbd7 Re1 e5",
        {
          alts: [
            [
              "4.Bc4 e6",
              "e4 g6 d4 Bg7 Nc3 d6 Bc4 e6 Nf3 Ne7 O-O O-O",
              "Quitas la diagonal del alfil. ...Ne7 y el enroque completan un esquema difícil de atacar.",
            ],
            [
              "3.c3 con f4",
              "e4 g6 d4 Bg7 c3 d6 f4 Nf6 Bd3 O-O Nf3 c5",
              "El blanco apunta a e5. ...Nf6 y ...c5 atacan d4 antes de que avance.",
            ],
          ],
          plans: ["h3, Be3 y dxe5 o d5.", "...Qc7, ...exd4 y ...Re8 contra e4."],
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
              "Wikipedia: Modern Defense",
              "https://en.wikipedia.org/wiki/Modern_Defense",
              EXPANDED,
            ],
          ],
          conf: "B",
        },
      ],
    ],
  }),
  course({
    id: "beefeater",
    name: "Beefeater: ...Bxc3 y ...f5",
    category: "black",
    side: "black",
    levels: ["intermediate"],
    elo: "1100–2000",
    tags: ["Moderna", "1...g6", "estructura"],
    summary:
      "La variante Beefeater de la Moderna: el negro cambia su alfil de g7 por el caballo de c3, dobla los peones blancos y juega ...f5. En la base de 365Chess puntúa mejor el negro (44,9 % de victorias contra 30,9 %), aunque el motor prefiere al blanco.",
    chapters: [
      [
        "El esquema: 4...Bxc3+ y 5...f5",
        "El negro entrega el alfil del fianchetto para dejar al blanco con peones doblados en c3 y c4. ...f5 frena e4. La respuesta más jugada es 6.h4: el blanco abre la columna h, y el negro contesta ...Nf6 y ...Rg8 para mantener g6.",
        "d4 g6 c4 Bg7 Nc3 c5 d5 Bxc3+ bxc3 f5 h4 Nf6 h5 Rg8 hxg6 hxg6",
        {
          alts: [
            [
              "6.g3: el fianchetto blanco",
              "d4 g6 c4 Bg7 Nc3 c5 d5 Bxc3+ bxc3 f5 g3 Qa5 Qb3 Nf6 Bg2 d6 Nf3 O-O O-O",
              "...Qa5 ataca c3 y Qb3 lo defiende. El negro completa el desarrollo y juega contra los peones doblados con ...Nbd7-b6 o ...Ba6.",
            ],
          ],
          plans: [
            "Qc2 o Qa4, Nh3-f4 y f3 con e4: abrir la posición para la pareja de alfiles.",
            "...d6, ...Qa5 y ...Nbd7: bloquear, cerrar el juego y atacar c4 y c3.",
          ],
          trans: ["1.c4 g6 2.d4 y 1.d4 c5 2.d5 g6 pueden llegar a la misma estructura"],
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, RECHECKED],
            [
              "database",
              "Lichess chess-openings: A40 Modern Defense: Beefeater Variation",
              "https://github.com/lichess-org/chess-openings", RECHECKED,
            ],
            [
              "database",
              "365Chess: A40 Beefeater Defence (847 partidas)",
              "https://www.365chess.com/eco/A40_Beefeater_defence", RECHECKED,
            ],
            [
              "book",
              "Andrew Martin: Master the Modern, the Beefeater Variation (ChessBase)",
              "https://books.chessbase.com/es/master-the-modern-the-breathtaking-beefeater-/introduction", RECHECKED,
            ],
          ],
          conf: "C",
        },
      ],
      [
        "6.Nf3: el desarrollo tranquilo",
        "Con 6.Nf3 el blanco desarrolla y prepara g3 y Bg2. ...Nf6 controla e4 y ...Qa5 obliga a defender c3. El negro seguirá con ...d6 y ...Nbd7, y puede llevar la dama a a4 o a6 contra c4. Ventaja blanca pequeña.",
        "d4 g6 c4 Bg7 Nc3 c5 d5 Bxc3+ bxc3 f5 Nf3 Nf6 g3 Qa5",
        {
          alts: [
            [
              "6.e4: el blanco abre líneas",
              "d4 g6 c4 Bg7 Nc3 c5 d5 Bxc3+ bxc3 f5 e4 fxe4 f3 d6 fxe4 e5",
              "El blanco ofrece un peón para abrir el centro. El negro no lo conserva: ...d6 y ...e5 cierran la posición y reducen el poder de los dos alfiles.",
            ],
          ],
          plans: [
            "Nd2, f3 y e4: usar el centro y los alfiles antes de que el negro bloquee.",
            "...d6, ...O-O y ...Nbd7-e5 o -b6 contra c4; ...e5 para cerrar el centro.",
          ],
          sources: [
            ["engine", "Stockfish 19, red completa", undefined, RECHECKED],
            [
              "database",
              "Lichess chess-openings: A40 Modern Defense: Beefeater Variation",
              "https://github.com/lichess-org/chess-openings", RECHECKED,
            ],
            [
              "database",
              "365Chess: A40 Beefeater Defence (847 partidas)",
              "https://www.365chess.com/eco/A40_Beefeater_defence", RECHECKED,
            ],
          ],
          conf: "C",
        },
      ],
      [
        "6.e4: el gambito en f5",
        "El blanco ofrece un peón para abrir líneas. Acéptalo con ...fxe4: Qc2 lo recupera, y a cambio ...Nf6 y ...d6 terminan tu desarrollo. Ya has cambiado el alfil de g7, así que ...Nbd7-e5 debe cubrir las casillas oscuras.",
        "d4 g6 c4 Bg7 Nc3 c5 d5 Bxc3+ bxc3 f5 e4 fxe4 Qc2 Nf6 Ne2 d6 Ng3 O-O Be2 Nbd7",
        {
          alts: [
            [
              "6.e3: desarrollo lento",
              "d4 g6 c4 Bg7 Nc3 c5 d5 Bxc3+ bxc3 f5 e3 Nf6 Bd3 d6 f4 O-O",
              "El blanco no aprovecha h4. ...d6 y el enroque dejan una posición cerrada donde sus peones doblados son débiles.",
            ],
          ],
          plans: ["Nxe4, h4-h5 y Bh6.", "...Ne5, ...Qa5 y presión sobre c4."],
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
        "Si el blanco no avanza 4.d5",
        "Con Nf3 el blanco mantiene la tensión. Cambia en d4, ataca el caballo con ...Nc6 y cambia en c3 cuando se retire a c2. Los peones doblados de c no se podrán defender bien y ...Be6 los ataca.",
        "d4 g6 c4 Bg7 Nc3 c5 Nf3 cxd4 Nxd4 Nc6 Nc2 Bxc3+ bxc3 d6 e4 Nf6 f3 Be6",
        {
          alts: [
            [
              "4.dxc5 Bxc3+",
              "d4 g6 c4 Bg7 Nc3 c5 dxc5 Bxc3+ bxc3 Qa5 Qd4 Nf6 Bd2 Na6",
              "Doblas y aíslas sus peones. ...Qa5 los ataca y ...Na6 recupera el de c5.",
            ],
            [
              "4.e3 cxd4 5.exd4 d5",
              "d4 g6 c4 Bg7 Nc3 c5 e3 cxd4 exd4 d5 cxd5 Nf6",
              "El juego pasa a un esquema de Caro-Kann con peón aislado. ...Nf6 recupera en d5.",
            ],
          ],
          plans: ["Pareja de alfiles, Ne3 y Bh6.", "...Rc8, ...Na5 y presión sobre c4."],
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
    id: "czech-benoni",
    name: "Benoni Checa: el centro cerrado",
    category: "black",
    side: "black",
    levels: ["intermediate"],
    elo: "900–1900",
    tags: ["Benoni", "estructura cerrada", "1...c5"],
    summary:
      "Cierra el centro con ...e5 y prepara el juego de flanco. Fácil de aprender y con planes claros, a cambio de poco espacio: el blanco tiene ventaja.",
    chapters: [
      [
        "La cadena c5-d6-e5",
        "Con ...c5 y ...e5 el negro cierra el centro. ...Be7, enroque y ...Ne8 preparan ...g6 y ...f5, o ...Bg5 para cambiar el alfil malo. El blanco tiene más espacio y ventaja, pero necesita paciencia.",
        "d4 Nf6 c4 c5 d5 e5 Nc3 d6 e4 Be7 Nf3 O-O Be2 Ne8",
        {
          plans: [
            "a3 y b4 en el flanco de dama, o h3 y g4 para impedir ...f5.",
            "...Bg5 para cambiar el alfil malo, ...g6 y ...f5 bien preparado.",
          ],
        },
      ],
      [
        "La ruptura ...f5",
        "...f5 es la ruptura natural, pero jugada enseguida deja la casilla e4 al blanco después de exf5. Se estudia aquí para reconocer el momento: mejor prepararla con ...g6 y ...Ng7 si el rival lo permite.",
        "d4 Nf6 c4 c5 d5 e5 Nc3 d6 e4 Be7 Nf3 O-O Be2 Ne8 O-O f5",
        {
          plans: [
            "exf5 y ocupar e4 con un caballo.",
            "Recuperar en f5 con el alfil, ...Nd7 y juego en la columna f.",
          ],
        },
      ],
      [
        "Contra h3 y g4, y contra g3",
        "El blanco quita ...f5 con g4. No te quedes quieto: ...Ne8, ...a6 y ...g6 preparan ...Ng7 y ...Rb8. El negro está estrecho y la posición es más cómoda para el blanco, pero las rupturas ...b5 y ...f5 siguen ahí.",
        "d4 Nf6 c4 c5 d5 e5 Nc3 d6 e4 Be7 h3 O-O Nf3 Nbd7 g4 Ne8 Bd3 a6 a4 g6",
        {
          alts: [
            [
              "6.g3: fianchetto",
              "d4 Nf6 c4 c5 d5 e5 Nc3 d6 e4 Be7 g3 O-O Bg2 Ne8 Nge2 g6 O-O Ng7",
              "El blanco pone el alfil detrás de su propio peón. ...Ne8, ...g6 y ...Ng7 preparan ...f5 con calma.",
            ],
          ],
          plans: ["Bh6, Kf1-g2 y ataque en el ala de rey.", "...Ng7, ...Nf6, ...Bd7 y ...b5."],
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
              "Wikipedia: Benoni Defense",
              "https://en.wikipedia.org/wiki/Benoni_Defense",
              EXPANDED,
            ],
          ],
          conf: "B",
        },
      ],
      [
        "Si el blanco no juega 3.d5",
        "Contra 3.Nf3 cambia en d4 y juega ...e5. El caballo salta a b5 y ofreces un peón con ...d5: ...Bc5, enroque y ...e4 dejan al blanco sin desarrollo y con las casillas centrales débiles.",
        "d4 Nf6 c4 c5 Nf3 cxd4 Nxd4 e5 Nb5 d5 cxd5 Bc5 N5c3 O-O e3 e4",
        {
          alts: [
            [
              "3.dxc5 e6",
              "d4 Nf6 c4 c5 dxc5 e6 Nc3 Bxc5 Nf3 O-O",
              "El blanco cede el centro. Recuperas con el alfil y enrocas: la igualdad llega sola.",
            ],
            [
              "3.e3 g6",
              "d4 Nf6 c4 c5 e3 g6 Nc3 Bg7 Nf3 O-O Be2 cxd4 exd4 d5",
              "Un esquema tranquilo. Fianchetta, enroca y cambia en d4 antes de ...d5.",
            ],
          ],
          plans: ["Be2, Nd2 y devolver el peón para desarrollarse.", "...Qe7, ...Rd8 y ...Nbd7-e5."],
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
              "Wikipedia: Benoni Defense",
              "https://en.wikipedia.org/wiki/Benoni_Defense",
              EXPANDED,
            ],
          ],
          conf: "B",
        },
      ],
    ],
  }),
  course({
    id: "qga",
    name: "Gambito de Dama aceptado",
    category: "black",
    side: "black",
    levels: ["intermediate"],
    elo: "800–2000",
    tags: ["1...d5", "QGA", "actividad"],
    summary:
      "Aceptar el peón de c4 y devolverlo a cambio de desarrollo. El negro juega ...c5 para atacar d4 y obtiene piezas activas y una estructura sana.",
    chapters: [
      [
        "La recuperación con ...c5",
        "El negro no intenta conservar el peón: desarrolla y golpea d4 con ...c5. ...a6 prepara ...b5, que gana espacio y un tiempo contra el alfil de c4. Es la línea principal de la variante clásica.",
        "d4 d5 c4 dxc4 Nf3 Nf6 e3 e6 Bxc4 c5 O-O a6",
        {
          plans: [
            "a4 para frenar ...b5, o Qe2, Rd1 y d5 con juego en el centro.",
            "...b5, ...Bb7 y ...Nbd7; cambiar en d4 para dejar un peón aislado.",
          ],
        },
      ],
      [
        "Contra 3.e4 (el centro grande)",
        "El blanco ocupa el centro de inmediato. 3...Nf6 provoca 4.e5; el caballo pasa a d5 y b6 con tiempo sobre el alfil, y ...Nc6 y ...Bg4 atacan el peón de d4.",
        "d4 d5 c4 dxc4 e4 Nf6 e5 Nd5 Bxc4 Nb6 Bd3 Nc6 Ne2 Bg4",
        {
          plans: [
            "Be3, enroque y f3 para sostener el centro; Nbc3 y Be4.",
            "...e6, ...Qd7 y enroque largo; bloquear en d5 con un caballo.",
          ],
        },
      ],
      [
        "La línea clásica: 7.Qe2 b5",
        "Con ...a6 y ...b5 el alfil de c4 pierde su diagonal y el tuyo ocupa b7. El blanco pone la torre en d1 para abrir con d5 o e4. ...Nbd7 y ...Qb6 sostienen el centro y terminas el desarrollo a tiempo.",
        "d4 d5 c4 dxc4 Nf3 Nf6 e3 e6 Bxc4 c5 O-O a6 Qe2 b5 Bb3 Bb7 Rd1 Nbd7 Nc3 Qb6",
        {
          alts: [
            [
              "7.dxc5: jugar sin damas",
              "d4 d5 c4 dxc4 Nf3 Nf6 e3 e6 Bxc4 c5 O-O a6 dxc5 Bxc5 Qxd8+ Kxd8 Be2 Ke7",
              "Cambio de damas. No enroques: el rey está bien en e7 y el final está igualado.",
            ],
            [
              "7.a4: impedir ...b5",
              "d4 d5 c4 dxc4 Nf3 Nf6 e3 e6 Bxc4 c5 O-O a6 a4 Nc6 Qe2 cxd4 Rd1 Be7 exd4 O-O",
              "A cambio el blanco entrega la casilla b4. ...Nc6 y ...cxd4 dejan un peón aislado que puedes bloquear.",
            ],
          ],
          plans: [
            "d5 o e4 en cuanto las piezas estén listas.",
            "...Be7, enroque y ...cxd4; torres a c8 y d8.",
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
              "Wikipedia: Queen's Gambit Accepted",
              "https://en.wikipedia.org/wiki/Queen%27s_Gambit_Accepted",
              EXPANDED,
            ],
          ],
          conf: "B",
        },
      ],
      [
        "Contra 3.e3 y 3.e4 e5",
        "3.e3 permite ...e5 de inmediato. El blanco queda con un peón aislado en d4 y tú con desarrollo libre: ...Bd6, enroque, ...h6 y ...Nc6 dan una posición igualada y clara.",
        "d4 d5 c4 dxc4 e3 e5 Bxc4 exd4 exd4 Nf6 Nf3 Bd6 O-O O-O Bg5 h6 Bh4 Nc6",
        {
          alts: [
            [
              "3.e4 e5 4.Nf3 exd4",
              "d4 d5 c4 dxc4 e4 e5 Nf3 exd4 Bxc4 Nc6 O-O Be6 Bxe6 fxe6 Qb3 Qd7",
              "También puedes golpear así el centro grande. ...Be6 cambia el alfil fuerte y ...Qd7 defiende b7 y e6.",
            ],
          ],
          plans: [
            "Nc3-d5, Re1 y ataque por la columna e.",
            "...Bg4, ...g5 en caso necesario y presión sobre d4.",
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
              "Wikipedia: Queen's Gambit Accepted",
              "https://en.wikipedia.org/wiki/Queen%27s_Gambit_Accepted",
              EXPANDED,
            ],
          ],
          conf: "B",
        },
      ],
      [
        "Contra 4.Nc3 y 4.Qa4+",
        "Con ...a6 y ...b5 intentas quedarte el peón de c4. El blanco obtiene un centro y ataque a cambio. ...Qd5 bloquea la gran diagonal y ...Bb7 con ...Qd7 deja las piezas coordinadas.",
        "d4 d5 c4 dxc4 Nf3 Nf6 Nc3 a6 e4 b5 e5 Nd5 a4 Nxc3 bxc3 Qd5 g3 Bb7 Bg2 Qd7",
        {
          alts: [
            [
              "4.Qa4+: recuperar con la dama",
              "d4 d5 c4 dxc4 Nf3 Nf6 Qa4+ Nc6 Nc3 Nd5 Qxc4 Nb6 Qd3 e5",
              "...Nc6 y ...Nb6 ganan tiempos a la dama, y ...e5 abre el centro con buen juego.",
            ],
            [
              "3.Nc3 a6 4.e4 b5",
              "d4 d5 c4 dxc4 Nc3 a6 e4 b5 a4 b4",
              "El orden es distinto y el plan, el mismo. Contra a4, ...b4 echa al caballo.",
            ],
          ],
          plans: [
            "Ng5, Ba3 y e6 para abrir el enroque.",
            "...e6, ...Be7 y ...c5; el peón de más vale en el final.",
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
              "Wikipedia: Queen's Gambit Accepted",
              "https://en.wikipedia.org/wiki/Queen%27s_Gambit_Accepted",
              EXPANDED,
            ],
          ],
          conf: "B",
        },
      ],
    ],
  }),
  course({
    id: "portuguese",
    name: "Escandinava Portuguesa e Islandesa",
    category: "black",
    side: "black",
    levels: ["intermediate"],
    elo: "900–2000",
    tags: ["1...d5", "gambito", "escandinava"],
    summary:
      "La Escandinava con veneno: 2...Nf6 y ...Bg4, el gambito Portugués, y ...e6, el gambito Islandés. Juego rápido de piezas; con respuestas exactas el blanco queda algo mejor.",
    chapters: [
      [
        "El gambito Portugués: 3.d4 Bg4",
        "Tras ...Nf6 y ...Bg4 el blanco debe elegir. 4.Be2 es la respuesta tranquila: el negro cambia alfiles, recupera el peón con la dama y desarrolla sin problemas. Contra 4.f3 la partida se vuelve mucho más aguda.",
        "e4 d5 exd5 Nf6 d4 Bg4 Be2 Bxe2 Qxe2 Qxd5 Nf3 e6",
        {
          plans: [
            "Enroque, c4 con tiempo sobre la dama y Nc3: más espacio.",
            "...Nc6, enroque largo y presión sobre d4.",
          ],
        },
      ],
      [
        "El gambito Islandés: 3.c4 e6",
        "Si el blanco defiende d5 con c4, ...e6 entrega el peón para abrir líneas. Tras dxe6 Bxe6 el negro tiene desarrollo y presión en las columnas centrales: compensación práctica, aunque el blanco conserva el peón.",
        "e4 d5 exd5 Nf6 c4 e6 dxe6 Bxe6",
        {
          plans: [
            "d4, Be2 y Nf3: desarrollar rápido y enrocar con el peón de más.",
            "...Bb4+, ...Qe7 y enroque largo contra el rey del centro.",
          ],
        },
      ],
      [
        "4.f3 Bf5: el gambito completo",
        "El blanco defiende el peón con f3 y c4, y debilita su rey. ...e6 abre líneas a cualquier precio. Si toma en f7, tu rey sale a f7 sin peligro, y ...Bb4+ y ...Re8 llegan antes que su enroque.",
        "e4 d5 exd5 Nf6 d4 Bg4 f3 Bf5 c4 e6 dxe6 Nc6 exf7+ Kxf7 Be3 Bb4+ Nc3 Re8",
        {
          alts: [
            [
              "5.Bb5+ Nbd7",
              "e4 d5 exd5 Nf6 d4 Bg4 f3 Bf5 Bb5+ Nbd7 c4 a6 Bxd7+ Qxd7",
              "El blanco cambia piezas para conservar el peón. ...a6 obliga a decidir y recuperas en d7 con la dama.",
            ],
            [
              "4.Nf3 Qxd5",
              "e4 d5 exd5 Nf6 d4 Bg4 Nf3 Qxd5 Be2 Nc6",
              "El blanco devuelve el peón. ...Nc6 y el enroque largo dan un desarrollo rápido.",
            ],
          ],
          plans: ["g4, Ne2 y devolver material para enrocar.", "...Nxd4, ...Qe7 y torres a la columna e."],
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
      [
        "Contra 3.Bb5+ y 3.Nc3",
        "El jaque busca romper tu plan. ...Bd7 lo tapa y, si el alfil vuelve a c4, ...Bg4 obliga a f3. Luego ...Bf5, ...Nbd7 y ...Nb6 recuperan d5 con todas las piezas en juego.",
        "e4 d5 exd5 Nf6 Bb5+ Bd7 Bc4 Bg4 f3 Bf5 Nc3 Nbd7 Nge2 Nb6 Bb3 Nbxd5",
        {
          alts: [
            [
              "4.Be2 Nxd5",
              "e4 d5 exd5 Nf6 Bb5+ Bd7 Be2 Nxd5 d4 Bf5 Nf3 e6 O-O Be7",
              "El alfil se retira y recuperas el peón enseguida. ...Bf5 y ...e6: una Escandinava cómoda.",
            ],
            [
              "3.Nc3 Nxd5",
              "e4 d5 exd5 Nf6 Nc3 Nxd5 Bc4 Nb6 Bb3 Nc6 Nf3 Bf5",
              "Una Escandinava Moderna. El caballo va a b6 y ...Bf5 sale antes de ...e6.",
            ],
          ],
          plans: ["d4, Ng3 y espacio en el centro.", "...e6, ...Be7 y control de d5."],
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
    id: "d4-sidelines-black",
    name: "Contra el Londres y la Trompowsky",
    category: "black",
    side: "black",
    levels: ["intermediate"],
    elo: "900–2000",
    tags: ["London", "Trompowsky", "repertorio"],
    summary:
      "Completa tu repertorio contra 1.d4: el London, el Trompowsky, el Colle, la Veresov, la Jobava, el gambito Blackmar–Diemer y las jugadas de flanco que llegan al Gambito de Dama.",
    chapters: [
      [
        "Contra el London",
        "El negro ataca d4 con ...c5 y ...Nc6 y ofrece el cambio del alfil de f4 con ...Bd6. Es un esquema sano contra el London: posición igualada con planes fáciles.",
        "d4 d5 Bf4 Nf6 e3 c5 c3 Nc6 Nd2 e6 Ngf3 Bd6",
        {
          plans: [
            "Bg3 y Ne5 con f4, el ataque típico del London.",
            "...O-O, ...Qc7 o ...Qe7 y ...e5; ...b6 y ...Bb7.",
          ],
        },
      ],
      [
        "Contra el Trompowsky",
        "Con ...e6 y ...h6 el negro obliga al alfil a definirse. Si el blanco cambia en f6, el negro tiene la pareja de alfiles y una posición sólida; el blanco, el centro.",
        "d4 Nf6 Bg5 e6 e4 h6 Bxf6 Qxf6",
        {
          plans: [
            "Nc3, Qd2 y enroque largo con f4 o h4.",
            "...d6, ...g6 y ...Bg7 o ...Bb4: abrir el juego más tarde para los alfiles.",
          ],
        },
      ],
      [
        "Contra 1.Nf3 con transposición al Gambito de Dama",
        "El negro ocupa d5 y desarrolla con ...Nf6, ...e6 y ...Be7 sin importar el orden. Tras Bg5 h6 se está en un Gambito de Dama Declinado normal, con igualdad cercana.",
        "Nf3 d5 d4 Nf6 c4 e6 Nc3 Be7 Bg5 h6",
        {
          plans: [
            "Bh4 o Bxf6, e3 y Rc1 con presión en la columna c.",
            "...O-O y ...b6 (Tartakower) o ...Ne4 (Lasker) para cambiar piezas.",
          ],
        },
      ],
      [
        "Contra el Colle: Nf3 y e3",
        "El blanco encierra su alfil de c1; saca el tuyo a f5 antes de ...e6. Si el blanco lo cambia en f5, tu peón de e pasa a controlar e4 y su plan pierde fuerza. ...Bd6 y ...c6 completan un esquema igualado.",
        "d4 d5 Nf3 Nf6 e3 Bf5 Bd3 e6 O-O Bd6 c4 c6 Nc3 Nbd7",
        {
          alts: [
            [
              "4.c4 c6 5.cxd5: buscar b7",
              "d4 d5 Nf3 Nf6 e3 Bf5 c4 c6 cxd5 cxd5 Qb3 Qc7 Nc3 e6",
              "Qb3 ataca b7, que el alfil ha dejado. ...Qc7 defiende y ...e6 completa el desarrollo.",
            ],
          ],
          plans: ["Ne5 o e4 para abrir el centro.", "Enroque, ...dxc4 y ...e5."],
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
              "Wikipedia: Colle System",
              "https://en.wikipedia.org/wiki/Colle_System",
              EXPANDED,
            ],
          ],
          conf: "B",
        },
      ],
      [
        "Contra la Veresov y la Jobava",
        "Con Nc3 delante del peón de c, el blanco busca e4. ...Nbd7 evita los peones doblados, ...g6 y ...Bg7 desarrollan, y ...c5 ataca d4: el caballo de c3 impide que el blanco lo sostenga con c3.",
        "d4 d5 Nc3 Nf6 Bg5 Nbd7 e3 g6 Nf3 Bg7 Bd3 c5 O-O O-O",
        {
          alts: [
            [
              "4.f3 c6 5.e4",
              "d4 d5 Nc3 Nf6 Bg5 Nbd7 f3 c6 e4 dxe4 fxe4 e5",
              "El blanco abre el centro. Cambia en e4 y contesta ...e5: su rey aún no ha enrocado.",
            ],
            [
              "3.Bf4 a6: la Jobava",
              "d4 d5 Nc3 Nf6 Bf4 a6 e3 e6 Nf3 c5",
              "El blanco amenaza Nb5. ...a6 lo impide y ...c5 llega con comodidad.",
            ],
          ],
          plans: ["Ne5, Qf3 y ataque en el ala de rey.", "...cxd4, ...e5 y presión en la columna c."],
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
              "Wikipedia: Richter–Veresov Attack",
              "https://en.wikipedia.org/wiki/Richter%E2%80%93Veresov_Attack",
              EXPANDED,
            ],
          ],
          conf: "B",
        },
      ],
      [
        "Contra el gambito Blackmar–Diemer",
        "El blanco da un peón por ataque. Acéptalo y fianchetta: el alfil de g7 defiende el enroque y presiona d4. Cuando la dama vaya a h4, ...Bg4 y ...Bxf3 eliminan al atacante más peligroso.",
        "d4 d5 e4 dxe4 Nc3 Nf6 f3 exf3 Nxf3 g6 Bc4 Bg7 O-O O-O Qe1 Nc6 Qh4 Bg4",
        {
          alts: [
            [
              "5.Qxf3: la Ryder",
              "d4 d5 e4 dxe4 Nc3 Nf6 f3 exf3 Qxf3 Qxd4 Be3 Qg4 Qf2 e5",
              "El blanco ofrece otro peón. Tómalo y ...Qg4 cambia o persigue a la dama; ...e5 devuelve actividad.",
            ],
            [
              "2.g3: esquema catalán sin c4",
              "d4 d5 g3 Nf6 Bg2 c6 Nf3 Bf5 O-O e6",
              "...c6 y ...Bf5 cierran la diagonal del alfil de g2 y ...e6 completa el desarrollo.",
            ],
          ],
          plans: ["Bh6, Ng5 y sacrificio en f6.", "...Bxf3, ...Qd6 o ...Nxd4, y cambiar piezas."],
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
              "Wikipedia: Blackmar–Diemer Gambit",
              "https://en.wikipedia.org/wiki/Blackmar%E2%80%93Diemer_Gambit",
              EXPANDED,
            ],
          ],
          conf: "B",
        },
      ],
    ],
  }),
];
